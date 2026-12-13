import { describe, test, expect, jest } from '@jest/globals';
import { CreateTable } from './create-table.use-case';



describe('CreateTableUseCase', () => {
    test('should create table with default values', () => {

        const createTable = new CreateTable();
        const base = 2;
        const table = createTable.execute({ base: base });
        
        expect(createTable).toBeInstanceOf(CreateTable);
        expect(table).toContain(`${base} x 1 = ${base}`);
        expect(table).toContain(`${base} x 10 = ${base*10}`);

        expect(table.length).toBeGreaterThanOrEqual(10);
    });

    test('should create table with custom values', () => {

        const createTable = new CreateTable();
        const options = {
            base: 3,
            limit: 20
        };
        const table = createTable.execute(options);
        
        expect(table).toContain(`${options.base} x 1 = ${options.base}`);
        expect(table).toContain(`${options.base} x 10 = ${options.base*10}`);
        expect(table).toContain(`${options.base} x ${options.limit} = ${options.base*options.limit}`);

        expect(table.length).toBeGreaterThanOrEqual(options.limit);
    });
})