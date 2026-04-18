Instrucciones de Instalación y ejecución de Proyecto prueba técnica OrusSystem Next.js

## Prerrequisitos

Tener instalado Node.js (versión LTS recomendada) en tu computadora.
Verificar Node.js: Ejecuta node -v en tu terminal.

## Pasos de Instalación

1. Clonar o descargar el proyecto del repositorio

```bash
git clone https://github.com/CobosFelipe/Prueba-Tecnica-Orus-NextJS.git
cd Prueba-Tecnica-Orus-NextJS
```

2. Instalar dependencias
   Abre una terminal en la carpeta raíz del proyecto y ejecuta:

```bash
npm install
# o
yarn install
# o
pnpm install
```

3. Ejecutar el servidor de desarrollo:
   Desde la terminal en la carpeta raíz del proyecto y ejecuta:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Verificar el funcionamiento
   Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

## Pasos de compilación y build para despliegue

1. Asegurese que archivo package.json contenga los scripts estándar de producción:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

2. Comando para compilación y armado para producción

```bash
npm run build
# o
yarn build
# o
pnpm build
```

Esto generará una carpeta .next con el codigo optimizado

3. Ejecución en Producción
   Una vez finalizado el build, inicia el servidor de producción:

```bash
npm run start
# o
yarn start

```

## Toma de Decisiones técnicas

Para el componente mas grande "TablaDinamica.tsx" busqué generar un componente reutilizable bastante flexible y bien documentado mi tarea principal era cumplir con los requerimientos de la prueba, adicional busqué hacer del componente algo que pudiese utilizar para presentar diferentes tipos de datos, haciendo condicionales elementos como el filtro, la páginación...

Si bien pude haber hecho mas pequeño el archivo creando otros subcomponentes para también hacer mas legible el archivo por falta de tiempo no me fue posible hacerlo de esa manera, aunque queda abierta esa posibilidad para mejor mas el proyecto repartiendo las responsabilidades en otros componentes y hacendo aún mas flexible el componente.

Para este componente creo que lo mas complicado fueron algunos filtros, por la logica que requerian, debía no solo ser funcional sino también mantenible y fácil trabajar con las funciones que se encargan de manejar los datos. Creo que esto se puede manejar de mejor manera con los servicios que expondría un backend real, también haría mas sencillo mantenerlo y optimizaria tiempos de carga en situaciones de la vida real.

Si bien los demás componentes son mas sencillos, también tuve sumo cuidado al hacer pruebas para evitar algunos errores o bugs que facilmente se pueden presentarse al hacer uso de esta aplicación evidencie también varias oportunidades de mejora, pero quería apegarme lo mas posible a los requerimientos de la prueba, procurando que la aplicacion cumpliera a cabalidad temas de experiencia de usuario, como los tiempos de carga, interfacez con alto contraste, y sobre todo que fuese fácil de usar.

## Despliegue en Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
