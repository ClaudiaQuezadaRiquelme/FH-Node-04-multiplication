import { describe, test, expect, jest, beforeEach, afterEach } from '@jest/globals';
import fs  from 'fs';
import { SaveFile } from './save-file.use-case';


describe('SaveFileUseCase', () => {
    beforeEach( () => { // evitar falso positivo en caso de existir outputs
        if(fs.existsSync('outputs/'))
        fs.rmSync('outputs', { recursive: true });
        if(fs.existsSync('output-new/'))
        fs.rmSync('output-new', { recursive: true });
    });

    afterEach( () => { // evitar falso positivo en caso de existir outputs
        if(fs.existsSync('outputs/'))
        fs.rmSync('outputs', { recursive: true });
        if(fs.existsSync('output-new/'))
        fs.rmSync('output-new', { recursive: true });
    });

    test('should save file with default values', () => {
        const saveFile = new SaveFile();
        const fileOption = ['test content'];
        const result = saveFile.execute({ fileContent: fileOption });
        expect(result).toBeTruthy(); // archivo creado

        const filePath = 'outputs/table.txt';
        const fileExist = fs.existsSync(filePath); // podría dar un falso positivo si no es la primera vez que ejecutamos
        const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });
        
        expect(fileExist).toBeTruthy();
        expect(fileContent).toContain(fileOption[0]);
    });

    test('should save file with custom values', () => {
        const saveFile = new SaveFile();
        const fileOptions = {
            fileContent: ['custom content'],
            fileDestination: 'output-new',
            fileName: 'custom-name'
        };
        const result = saveFile.execute(fileOptions);

        const filePath = `${fileOptions.fileDestination}/${fileOptions.fileName}.txt`;        
        const fileExist = fs.existsSync(filePath); // podría dar un falso positivo si no es la primera vez que ejecutamos
        const fileContent = fs.readFileSync(filePath, { encoding: 'utf-8' });
        
        expect(fileExist).toBeTruthy();
        expect(fileContent).toContain(fileOptions.fileContent[0]);
    });

    test('should return false if directory could not be created', () => {
        const saveFile = new SaveFile();
        const mkdirSpy = jest.spyOn(fs, 'mkdirSync').mockImplementation( () => { throw new Error('Custom error message from testing mkdirSync') }); // simular error en creación de archivo
        const result = saveFile.execute({ fileContent: ['test content'] });

        expect(result).toBeFalsy();

        mkdirSpy.mockRestore(); // limpiar mockImplementation para que el siguiente test pueda usarlo
    });

    test('should return false if file could not be saved', () => {
        const saveFile = new SaveFile();
        const writeFileSpy = jest.spyOn(fs, 'writeFileSync').mockImplementation( () => { throw new Error('Custom error message from testing writeFileSync') }); // simular error en creación de archivo
        const result = saveFile.execute({ fileContent: ['test content'] });

        expect(result).toBeFalsy();

        writeFileSpy.mockRestore(); // limpiar mockImplementation para que el siguiente test pueda usarlo
    });
});
