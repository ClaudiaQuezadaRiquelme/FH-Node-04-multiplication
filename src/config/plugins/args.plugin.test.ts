import { describe, test, expect, jest, beforeEach } from '@jest/globals';

const runCommand = async( args: string[] ) => {
    process.argv = [ ...process.argv, ...args ];
    const { yarg } = await import('../plugins/args.plugin');
    return yarg;
}

describe('args.plugin.ts', () => {
    const originalArgv = process.argv;

    beforeEach( () => {
        process.argv = originalArgv;
        jest.resetModules();
    });

    test('should return default values', async() => {
        
        const argv = await runCommand(['-b', '5']);
        
        expect(argv).toEqual(expect.objectContaining({
            b: 5,
            base: 5,
            l: 10,
            limit: 10,
            s: false,
            show: false,
            n: 'multiplication-table',
            name: 'multiplication-table',
            d: 'outputs',
            destination: 'outputs',
        }));
        
    });

    test('should return configuration with custom values', async() => {
        
        const argv = await runCommand(
            [
                '-b', '7',
                '-l', '20',
                '-s', 'true',
                '-n', 'custom-table',
                '-d', 'custom-output'
            ]);
        
        expect(argv).toEqual(expect.objectContaining({
            b: 7,
            base: 7,
            l: 20,
            limit: 20,
            s: true,
            show: true,
            n: 'custom-table',
            name: 'custom-table',
            d: 'custom-output',
            destination: 'custom-output',
        }));
        
        // console.log(process.argv);
        
    });
});