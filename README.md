# L’Écrin Minimal — versión local con base de datos

La aplicación usa SQLite local para guardar citas privadas y pedidos de prueba. Los registros quedan en `data/lecrin.sqlite` dentro de esta carpeta. El archivo se crea automáticamente la primera vez que se inicia el servidor.

## Publicar como práctica en Render

Este servidor también puede servir el frontend ya compilado. En Render, crea un **Web Service** conectado al repositorio y usa:

- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run start`

El servicio necesita Node.js 22.13 o superior. En el despliegue de práctica, Render puede borrar el archivo SQLite al reiniciar o volver a desplegar; los registros no son permanentes.

## Requisitos

- Node.js 22.13 o superior (se recomienda Node.js 24 o 26; este proyecto usa `node:sqlite`).
- npm.

## Iniciar

1. Abre una terminal en la carpeta del proyecto y ejecuta `npm install`.
2. En una terminal ejecuta `npm run server` y déjala abierta.
3. En otra terminal, en la misma carpeta, ejecuta `npm run dev`.
4. Abre `http://127.0.0.1:3000`.

La página envía las citas y pedidos al servidor local en `127.0.0.1:3001`; el servidor los guarda en SQLite. Comprueba que `http://127.0.0.1:3001/api/health` responda `{"ok":true,"database":"SQLite local"}`.

## Datos guardados

- `appointments`: boutique, contacto, fecha, tipo de consulta y solicitud de preparación de prendas.
- `orders`: contacto, método de entrega, dirección (para mensajería), total y referencia.
- `order_items`: productos, tallas, cantidades y precios de cada pedido.

Este checkout conserva el comportamiento de demostración de la web: **no procesa pagos ni envía correos**. Los datos de clientes se guardan únicamente en tu equipo. No publiques este servidor tal cual en internet. Para borrar la base, detén el servidor y elimina `data/lecrin.sqlite`.
