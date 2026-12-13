import { describe, test, expect, jest } from '@jest/globals';
import { CreateTable } from './create-table.use-case';



describe('CreateTableUseCase', () => {
    test('should create table with default values', () => {

        const createTable = new CreateTable();
        const base = 2;
        const table = createTable.execute({ base: base });
        console.log(table);
        
        expect(createTable).toBeInstanceOf(CreateTable);
        expect(table).toContain(`${base} x 1 = ${base}`);
        expect(table).toContain(`${base} x 10 = ${base*10}`);

        expect(table.length).toBeGreaterThanOrEqual(10);
    });
})