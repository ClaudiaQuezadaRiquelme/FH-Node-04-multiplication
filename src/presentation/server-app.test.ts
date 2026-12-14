import { describe, test, expect, jest } from '@jest/globals';
import { RunOptions, ServerApp } from './server-app';
import { CreateTable, CreateTableOptions } from '../domain/use-cases/create-table.use-case';
import { SaveFile, SaveFileOptions } from '../domain/use-cases/save-file.use-case';
import { beforeEach } from 'node:test';


describe('server-app.ts', () => {
    beforeEach( () => {
        jest.clearAllMocks();
    });

    test('should create ServerApp instance', () => {

        const serverApp = new ServerApp();

        expect(serverApp).toBeInstanceOf(ServerApp);
        expect( typeof ServerApp.run ).toBe('function');
    });

    test('should run ServerApp with options', () => {
        const logSpy = jest.spyOn(console, 'log');
        const createTableSpy = jest.spyOn(CreateTable.prototype, 'execute');
        const saveFileSpy = jest.spyOn(SaveFile.prototype, 'execute');

        const options: RunOptions = {
            base: 2,
            limit: 10,
            showTable: false,
            name: 'test-file-name',
            destination: 'test-destination'
        }

        ServerApp.run(options);
        expect( logSpy ).toHaveBeenCalledTimes(2);
        expect( logSpy ).toHaveBeenCalledWith('Server running...');
        expect( logSpy ).toHaveBeenLastCalledWith('File created!');

        expect( createTableSpy ).toHaveBeenCalledTimes(1);
        expect( createTableSpy ).toHaveBeenCalledWith({base: 2, limit: 10, showTable: false});

        expect( saveFileSpy ).toHaveBeenCalledTimes(1);
        expect( saveFileSpy ).toHaveBeenCalledWith({
            fileContent: expect.any(Array<String>),
            fileDestination: options.destination,
            fileName:options.name,
        })
    });

    test('should run ServerApp with custom values mocked', () => {

        const logMock = jest.fn();
        const logErrorMock = jest.fn();
        const createMock = jest.fn().mockReturnValue(['custom-value']) as ({base, limit}:CreateTableOptions) => string[];
        const saveFileMock = jest.fn().mockReturnValue(true) as ({fileContent, fileDestination, fileName}:SaveFileOptions)=>boolean;

        global.console.log = logMock;
        CreateTable.prototype.execute = createMock;
        SaveFile.prototype.execute = saveFileMock;

        const options: RunOptions = {
            base: 2,
            limit: 10,
            showTable: false,
            name: 'test-file-name',
            destination: 'test-destination'
        }

        ServerApp.run(options);

        expect( logMock ).toHaveBeenCalledWith("Server running...");
        expect( createMock ).toHaveBeenCalledWith(
            { 
                "base": options.base, 
                "limit": options.limit, 
                "showTable": options.showTable 
            });
        expect( saveFileMock ).toHaveBeenCalledWith(
            {
                "fileContent": ["custom-value"], 
                "fileDestination": "test-destination", 
                "fileName": "test-file-name"
            });

        // expect( logMock ).toHaveBeenCalledWith("File created!");
        expect( logErrorMock ).not.toHaveBeenCalled();
    });
});