import fs  from 'fs';

export interface SaveFileUseCase {
    execute: ( options: SaveFileOptions ) => boolean;
}

export interface SaveFileOptions {
    fileContent: string[];
    fileDestination?: string;
    fileName?: string;
}

export class SaveFile implements SaveFileUseCase {
    constructor(
        // repository: StorageRepository
    ) {}

    execute({ fileContent, fileDestination, fileName }: SaveFileOptions): boolean {
        return this.guardarLineas({ fileContent, fileDestination, fileName });
    }

    private guardarLineas({
        fileDestination = 'outputs',
        fileName = 'table', 
        fileContent
    }: SaveFileOptions):boolean {
      

      try {
        fs.mkdirSync(fileDestination, { recursive: true });
        fs.writeFileSync(`${fileDestination}/${fileName}.txt`, fileContent.join('\n') + '\n', 'utf8');
        console.log('File created!');
        
        return true;
      } catch (error) {
        console.error(error);
        return false;
      }
    }
}