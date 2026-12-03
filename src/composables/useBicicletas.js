import { computed, ref } from 'vue'
import { bicicletasIniciales } from '../data/bicicletas.js'

export function useBicicletas() {
  // Datos locales: no hay peticiones HTTP ni almacenamiento persistente.
  const bicicletas = ref(bicicletasIniciales.map(bicicleta => ({ ...bicicleta })))
  const tipoSeleccionado = ref('')
  const busqueda = ref('')
  let siguienteId = Math.max(...bicicletasIniciales.map(bicicleta => bicicleta.id)) + 1

  const bicicletasVisibles = computed(() => bicicletas.value.filter(bicicleta => {
    const coincideTipo = !tipoSeleccionado.value || bicicleta.tipo === tipoSeleccionado.value
    const coincideNombre = bicicleta.nombre.toLocaleLowerCase('es').includes(busqueda.value.trim().toLocaleLowerCase('es'))
    return coincideTipo && coincideNombre
  }))

  function crearBicicleta(datos) {
    bicicletas.value.push({ id: siguienteId++, ...datos })
    // Restablecemos filtros para que siempre se vea la bicicleta creada.
    tipoSeleccionado.value = ''
    busqueda.value = ''
  }

  return { bicicletas, tipoSeleccionado, busqueda, bicicletasVisibles, crearBicicleta }
}
