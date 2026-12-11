export interface CreateTableUseCase {
    execute: (options: CreateTableOptions ) => string[];
}

export interface CreateTableOptions {
    base: number;
    limit?: number;
    showTable: boolean;
}

export class CreateTable implements CreateTableUseCase {
    constructor(
        //  DI - Dependency Injection
    ) {}

    execute({ base, limit, showTable }: CreateTableOptions): string[] {
        if (!base) return [];
        return this.createMssge({ base, limit, showTable });
    }

    createMssge({ base, limit, showTable }: CreateTableOptions): string[] {
            let result = 0;
            let counter = 1;
            const lineasMssge: string[] = [];

            if (!limit) limit = 10;
            if (!base) return lineasMssge;

            for(counter; counter <= limit; counter++) {
                result = counter * base;
                if (showTable) {
                console.log(`${base} x ${counter} = ${result}`);
                }
                lineasMssge.push(`${base} x ${counter} = ${result}`);
            }

            return lineasMssge;
        }
}

