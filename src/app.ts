import { writeFile } from 'node:fs/promises';


let result = 0;
let counter = 1;
const tabla = 5;
const lineas: string[] = [];

async function guardarLineas(ruta: string, contenido: string[]): Promise<void> {
  await writeFile(ruta, contenido.join('\n') + '\n', 'utf8');
}

console.log('============================');
console.log(`        Tabla del ${tabla}`);
console.log('============================');
lineas.push('============================');
lineas.push(`        Tabla del ${tabla}`);
lineas.push('============================');
for(counter; counter <= 10; counter++) {
    result = counter * tabla;
    console.log(`${tabla} x ${counter} = ${result}`);
    lineas.push(`${tabla} x ${counter} = ${result}`);
}




guardarLineas('salida.txt', lineas);

