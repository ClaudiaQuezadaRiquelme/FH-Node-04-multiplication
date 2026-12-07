import fs  from 'fs';


let result = 0;
let counter = 1;
const base = 5;
const headerMssge: string = `
============================
        Tabla del ${base}
============================
`;
const lineasMssge: string[] = [];

function guardarLineas(file: string, contenido: string[]):void {
  const outputPath = 'outputs';
  fs.mkdirSync(outputPath, { recursive: true });
  fs.writeFileSync(`${outputPath}/tabla-${file}.txt`, contenido.join('\n') + '\n', 'utf8');
}

function createMssge(): void {
  for(counter; counter <= 10; counter++) {
    result = counter * base;
    console.log(`${base} x ${counter} = ${result}`);
    lineasMssge.push(`${base} x ${counter} = ${result}`);
  }
}



lineasMssge.push(headerMssge);
console.log(headerMssge);
createMssge();
guardarLineas(''+(base), lineasMssge);

