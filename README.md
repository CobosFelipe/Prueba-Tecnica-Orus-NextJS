Instrucciones de Instalación y ejecución de Proyecto prueba técnica OrusSystem Next.js

## 📋 Prerrequisitos
Tener instalado Node.js (versión LTS recomendada) en tu computadora.
Verificar Node.js: Ejecuta node -v en tu terminal.

## 🚀 Pasos de Instalación
1. Clonar o descargar el proyecto del repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd <NOMBRE_DEL_PROYECTO>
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

## 🚀 Pasos de compilación y build para despliegue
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


## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
