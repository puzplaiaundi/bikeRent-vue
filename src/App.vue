<script setup>
import { ref } from 'vue'
import BicicletaCard from './components/BicicletaCard.vue'
import BicicletaForm from './components/BicicletaForm.vue'
import { useBicicletas } from './composables/useBicicletas.js'
import { tipos } from './data/bicicletas.js'

const { bicicletas, tipoSeleccionado, busqueda, bicicletasVisibles, crearBicicleta } = useBicicletas()
const mensaje = ref('')

function mostrarAlta(datos) {
  crearBicicleta(datos)
  mensaje.value = `Bicicleta «${datos.nombre}» añadida. Se han restablecido los filtros.`
}
</script>

<template>
  <header class="cabecera">
    <div class="contenedor">
      <p class="antetitulo">Cliente · Diseño de interfaces · Vue 3</p>
      <h1>Tu próxima ruta empieza aquí</h1>
      <p>Explora el catálogo y añade tu propia bicicleta.</p>
    </div>
  </header>
  <main class="contenedor">
    <p class="aviso">Ejemplo en memoria: al recargar la página se recuperan las seis bicicletas iniciales.</p>
    <p role="status" class="confirmacion">{{ mensaje }}</p>
    <div class="distribucion">
      <section aria-labelledby="titulo-catalogo">
        <h2 id="titulo-catalogo">Catálogo de bicicletas</h2>
        <div class="filtros">
          <div class="campo">
            <label for="busqueda">Buscar por nombre</label>
            <input id="busqueda" v-model="busqueda" type="search">
          </div>
          <div class="campo">
            <label for="filtro-tipo">Filtrar por tipo</label>
            <select id="filtro-tipo" v-model="tipoSeleccionado">
              <option value="">Todos los tipos</option>
              <option v-for="tipo in tipos" :key="tipo" :value="tipo">{{ tipo }}</option>
            </select>
          </div>
        </div>
        <p aria-live="polite">Mostrando {{ bicicletasVisibles.length }} de {{ bicicletas.length }} bicicletas.</p>
        <div v-if="bicicletasVisibles.length" class="catalogo">
          <BicicletaCard v-for="bicicleta in bicicletasVisibles" :key="bicicleta.id" :bicicleta="bicicleta" />
        </div>
        <p v-else class="panel">No hay bicicletas que coincidan con los filtros.</p>
      </section>
      <BicicletaForm @crear="mostrarAlta" />
    </div>
  </main>
  <footer class="contenedor">Práctica de Vue · Datos locales, componentes y formularios</footer>
</template>
