Esta es una app de consola que se ejecuta con NodeJS. Su función es una simple multiplicación, pero sirve al objetivo de mostrar el uso práctico de NodeJS, uso de Yargs y la aplicación de arquitectura limpia.

## Ejemplos de uso y parámetros

```
npx ts-node src/app.ts --base 7 --limit 10 --show
```

```
npx ts-node -b 8 -l 5 -s
```

```
npx ts-node src/app.ts --base 7 -d otro-directorio -n otro-nombre-archivo
```


**--base, -b**: Indica la base de la tabla a generar con un número mayor que 0. Sin este dato no se genera una tabla.

**--limit, -l**: Indica cuántos elementos tiene la tabla de multiplicar desde 1 hasta el número indicado en limit. Por defecto su valor es 10.

**--show, -s**: Indica si se mostrará la tabla generada en consola. Por defecto su valor es false. Con solo indicar show, el valor es true, pero se puede explicitar como *--show true* o *-s true* si así lo desea.

**--name, -n**: Indica el nombre del archivo. Por defecto es *multiplication-table*. 

**--destination, -d**: Indica la ruta o carpeta del archivo. Por defecto es *outputs*.
