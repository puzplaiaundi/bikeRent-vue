import { tipos } from '../data/bicicletas.js'

// Función pura: permite estudiar y probar las reglas sin depender del formulario.
export function validarBicicleta(datos) {
  const errores = {}
  const nombre = datos.nombre.trim()
  if (nombre.length < 3 || nombre.length > 60) {
    errores.nombre = 'Escribe un nombre de entre 3 y 60 caracteres.'
  }
  if (!tipos.includes(datos.tipo)) errores.tipo = 'Selecciona un tipo de bicicleta.'
  const precio = Number(datos.precio)
  if (datos.precio === '' || !Number.isFinite(precio) || precio <= 0 || precio > 500) {
    errores.precio = 'Introduce un precio mayor que 0 y de hasta 500 €.'
  } else if (Math.abs(precio * 100 - Math.round(precio * 100)) > 0.000001) {
    errores.precio = 'El precio puede tener como máximo dos decimales.'
  }
  return errores
}
