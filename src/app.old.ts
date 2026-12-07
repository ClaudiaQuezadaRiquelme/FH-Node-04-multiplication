import fs  from 'fs';
import { yarg } from "./config/plugins/args.plugin";

// si show es falso, no se muestra la tabla en consola. Por defecto es false.
// base es base
// limit es el rango en que se va a multiplicar. Por defecto es 10 pero podría ser 1000

const show = yarg.s;

if (show) {
  console.log(yarg);
}
let result = 0;
let counter = 1;
const base = yarg.b;
const limit = yarg.l;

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
  for(counter; counter <= limit; counter++) {
    result = counter * base;
    if (show) {
      console.log(`${base} x ${counter} = ${result}`);
    }
    lineasMssge.push(`${base} x ${counter} = ${result}`);
  }
}



lineasMssge.push(headerMssge);
if (show) {
  console.log(headerMssge);
}
createMssge();
guardarLineas(''+(base), lineasMssge);

