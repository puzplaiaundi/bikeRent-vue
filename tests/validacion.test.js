import test from 'node:test'
import assert from 'node:assert/strict'
import { validarBicicleta } from '../src/utils/validacion.js'
const valido = { nombre: 'Bici nueva', tipo: 'Urbana', precio: '12.50' }
test('acepta los datos válidos', () => assert.deepEqual(validarBicicleta(valido), {}))
test('rechaza formulario vacío y nombres con espacios', () => {
  assert.deepEqual(Object.keys(validarBicicleta({ nombre: '   ', tipo: '', precio: '' })).sort(), ['nombre','precio','tipo'])
})
test('rechaza tipos ajenos y nombres cortos o largos', () => {
  assert.ok(validarBicicleta({ ...valido, tipo: 'Avión' }).tipo)
  for (const nombre of ['ab', 'x'.repeat(61)]) assert.ok(validarBicicleta({ ...valido, nombre }).nombre)
})
test('rechaza precios fuera de rango, no numéricos y más de dos decimales', () => {
  for (const precio of ['', 0, -1, 501, 'abc', Infinity, 1.234]) assert.ok(validarBicicleta({ ...valido, precio }).precio)
})
test('acepta límites y evita falsos errores de coma flotante', () => {
  for (const precio of [0.01, 500, 19.99]) assert.deepEqual(validarBicicleta({ ...valido, precio }), {})
})
