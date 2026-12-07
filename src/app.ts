import { yarg } from "./config/plugins/args.plugin";


console.log(process.argv);
console.log(yarg);

(() => {
  console.log('ejecutado');
  
})(); // fc anónima autoinvocada

(async() => {
  await main();
  
})(); // fc anónima asíncrona autoinvocada

async function main() {
  console.log('main ejecutado');
  
}