# Vue · Catálogo y alta de bicicletas en memoria

Ejemplo docente para Cliente y Diseño de Interfaces de 2.º DAW. Vue 3, Composition API con `<script setup>`, Vite, JavaScript y CSS. Sin backend, router ni frameworks de estilos.

## Arranque

Necesitas Node.js 22.12 o posterior de la rama 22, o Node.js 24 o posterior. Abre esta carpeta en VSCode y ejecuta:

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite (habitualmente http://127.0.0.1:5173). Para acceso desde otra máquina, usa `npm run dev -- --host 0.0.0.0` en una red de confianza.

```bash
npm test        # pruebas de reglas de validación
npm run build   # genera dist/
npm run preview # sirve el resultado de build
```

No abras index.html ni dist/index.html directamente con file://.

## Qué hace

- Muestra seis bicicletas procedentes de un array JavaScript local.
- Filtra por tipo y nombre, combinando ambos criterios con `computed`.
- Muestra el número de resultados y un estado vacío.
- Valida nombre (3–60 caracteres), tipo permitido y precio (mayor que 0, hasta 500 €, máximo dos decimales).
- Añade una bicicleta al array reactivo y actualiza el catálogo automáticamente.
- Limpia el formulario y restablece los filtros al crear, para mostrar la nueva bicicleta.
- Incluye etiquetas, errores asociados a campos, foco en el primer error, avisos accesibles y CSS responsive.

Los cambios solo existen en memoria: al recargar desaparecen. No se usa localStorage ni una API. Los datos iniciales son objetos JavaScript, no un archivo JSON.

## Estructura y lectura recomendada

1. `src/main.js`: monta App en #app.
2. `src/data/bicicletas.js`: array de prueba y tipos disponibles.
3. `src/App.vue`: conecta el catálogo y el formulario con el composable.
4. `src/components/BicicletaCard.vue`: recibe una bicicleta mediante props.
5. `src/components/BicicletaForm.vue`: v-model, reactive, submit.prevent y evento crear.
6. `src/utils/validacion.js`: reglas de validación independientes de Vue.
7. `src/composables/useBicicletas.js`: estado con `ref`, filtros con `computed` y alta con `push`.
8. `src/style.css`: estilos mobile-first.

El formulario emite los datos a `App.vue`. El componente llama a `crearBicicleta` y muestra la confirmación. El composable añade la bicicleta con un ID único y restablece los filtros. Cada llamada a `useBicicletas()` crea un catálogo independiente.

Para comparar con la primera versión, ejecuta `git diff v0.1..features -- src/App.vue src/composables/useBicicletas.js`.

No hace falta manipular el DOM para pintar las tarjetas. El único acceso directo al DOM mueve el foco al primer campo inválido por accesibilidad.

## Propuesta de progresión en clase

1. Leer el array y mostrar tarjetas con v-for y :key.
2. Añadir v-model y el filtro por tipo; razonar por qué computed depende de datos reactivos.
3. Combinar búsqueda y filtro y mostrar el estado sin resultados.
4. Estudiar props separando cada tarjeta en un componente.
5. Construir el formulario, validar y comunicar hijo y padre mediante emit.
6. Revisar teclado, foco, mensajes y adaptación móvil en Diseño.

Prueba manual: envía el formulario vacío; comprueba el foco y errores. Intenta un nombre de dos letras y un precio negativo o con tres decimales. Crea una bicicleta válida con un filtro activo: debe aparecer y el total debe subir a siete. Vuelve a filtrar y recarga para comprobar que se recuperan las seis iniciales.

## Más adelante: Flask

Sustituir la copia del array inicial por una petición GET y el alta por una petición POST. Incorporar estados de carga y error y repetir las validaciones en el servidor. No se incluye aún esta integración.

## Subir a GitHub

Crea un repositorio vacío en tu cuenta. Desde esta carpeta:

```bash
git init
git add .
git commit -m "Ejemplo Vue: catálogo y formulario en memoria"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```

El ZIP no incluye node_modules ni dist. `npm ci` instala las versiones del lockfile.
