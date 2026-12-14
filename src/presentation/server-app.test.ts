import { describe, test, expect, jest } from '@jest/globals';
import { RunOptions, ServerApp } from './server-app';


describe('server-app.ts', () => {
    test('should create ServerApp instance', () => {

        const serverApp = new ServerApp();

        expect(serverApp).toBeInstanceOf(ServerApp);
        expect( typeof ServerApp.run ).toBe('function');
    });

    test('should run ServerApp with options', () => {
        const logSpy = jest.spyOn(console, 'log');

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
    });
});