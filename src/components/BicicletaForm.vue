<script setup>
import { nextTick, reactive, ref } from 'vue'
import { tipos } from '../data/bicicletas.js'
import { validarBicicleta } from '../utils/validacion.js'

const emit = defineEmits(['crear'])
const formulario = reactive({ nombre: '', tipo: '', precio: '' })
const errores = ref({})
const elementoFormulario = ref(null)

async function enviar() {
  errores.value = validarBicicleta(formulario)
  if (Object.keys(errores.value).length) {
    await nextTick()
    elementoFormulario.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  // El hijo comunica los datos; el padre es quien modifica el catálogo.
  emit('crear', {
    nombre: formulario.nombre.trim(),
    tipo: formulario.tipo,
    precio: Number(formulario.precio),
  })
  Object.assign(formulario, { nombre: '', tipo: '', precio: '' })
}
</script>

<template>
  <section class="panel" aria-labelledby="titulo-formulario">
    <h2 id="titulo-formulario">Añadir una bicicleta</h2>
    <p>Todos los campos son obligatorios. El precio es por día.</p>
    <!-- novalidate permite mostrar nuestros mensajes de validación en español. -->
    <form ref="elementoFormulario" novalidate @submit.prevent="enviar">
      <div class="campo">
        <label for="nombre">Nombre</label>
        <input id="nombre" v-model="formulario.nombre" name="nombre" required minlength="3" maxlength="60"
          :aria-invalid="Boolean(errores.nombre)" :aria-describedby="errores.nombre ? 'error-nombre' : undefined">
        <p v-if="errores.nombre" id="error-nombre" class="error">{{ errores.nombre }}</p>
      </div>
      <div class="campo">
        <label for="tipo">Tipo</label>
        <select id="tipo" v-model="formulario.tipo" name="tipo" required
          :aria-invalid="Boolean(errores.tipo)" :aria-describedby="errores.tipo ? 'error-tipo' : undefined">
          <option value="">Selecciona un tipo</option>
          <option v-for="tipo in tipos" :key="tipo" :value="tipo">{{ tipo }}</option>
        </select>
        <p v-if="errores.tipo" id="error-tipo" class="error">{{ errores.tipo }}</p>
      </div>
      <div class="campo">
        <label for="precio">Precio por día (€)</label>
        <input id="precio" v-model="formulario.precio" name="precio" type="number" min="0.01" max="500" step="0.01" required
          :aria-invalid="Boolean(errores.precio)" :aria-describedby="errores.precio ? 'error-precio' : undefined">
        <p v-if="errores.precio" id="error-precio" class="error">{{ errores.precio }}</p>
      </div>
      <button type="submit">Añadir bicicleta</button>
    </form>
  </section>
</template>
