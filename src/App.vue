<script setup>
import { computed, ref } from 'vue'
import BicicletaCard from './components/BicicletaCard.vue'
import BicicletaForm from './components/BicicletaForm.vue'
import { bicicletasIniciales, tipos } from './data/bicicletas.js'

//Creación de los datos reactivos y de la función para crear bicicletas. Se hace una copia de los datos iniciales para que no se modifiquen.
const bicicletas = ref(bicicletasIniciales.map(bicicleta => ({ ...bicicleta })));
const tipoSeleccionado = ref('');
const busqueda = ref('');
const mensaje = ref('');
// Calcula el id en la carga. 
// Este ejemplo no es una buena solución para calcular el id, 
// ya que si se eliminan bicicletas, el id puede repetirse. 
// En un caso real, lo ideal sería que el backend generara el id.
const ids = bicicletasIniciales.map(bicicleta => bicicleta.id);

let siguienteId = Math.max(...ids) + 1;

function filtrarBicicletas(catalogo, tipo, busqueda) {
  const textoBuscado = busqueda.trim().toLowerCase()
  return catalogo.filter(bicicleta => {
    const coincideTipo = tipo === '' || bicicleta.tipo === tipo
    const coincideNombre = bicicleta.nombre.toLowerCase().includes(textoBuscado)

    return coincideTipo && coincideNombre
  })
}

const bicicletasVisibles = computed(() => {
  return filtrarBicicletas(bicicletas.value, tipoSeleccionado.value, busqueda.value)
})

function crearBicicleta(datos) {
  bicicletas.value.push({ id: siguienteId++, ...datos })
  // Restablecemos filtros para que siempre se vea la bicicleta creada.
/*   tipoSeleccionado.value = ''
  busqueda.value = '' */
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
    <p role="status" class="confirmacion" :class="{'confirmación-activa':mensaje}">{{ mensaje }}</p>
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
      <BicicletaForm @crear="crearBicicleta" />
    </div>
  </main>
  <footer class="contenedor">Práctica de Vue · Datos locales, componentes y formularios</footer>
</template>
