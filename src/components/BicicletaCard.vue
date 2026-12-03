<script setup>
defineProps({ bicicleta: { type: Object, required: true } })
const moneda = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })
</script>

<template>
  <article class="tarjeta">
    <span class="etiqueta">{{ bicicleta.tipo }}</span>
    <h3>{{ bicicleta.nombre }}</h3>
    <p class="precio">{{ moneda.format(bicicleta.precio) }} <span>/ día</span></p>
  </article>
</template>
