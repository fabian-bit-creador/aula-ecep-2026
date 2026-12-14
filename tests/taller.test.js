import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
const sandbox = { module: { exports: {} } }
vm.runInNewContext(readFileSync(new URL('../public/taller.js', import.meta.url), 'utf8'), sandbox)
const T = sandbox.module.exports

test('cada tipo de ejercicio entrega datos, respuesta y pasos válidos', () => {
  for (const [k, g] of Object.entries(T.gens)) {
    for (let i = 0; i < 2000; i++) {
      const e = g.make()
      assert.ok(Number.isFinite(e.ans) && e.ans >= 0, `${k}: respuesta inválida ${e.ans}`)
      assert.ok(e.intro && e.ask && e.data.length, `${k}: faltan datos`)
      assert.ok(e.steps.length >= 2 && e.steps.every(s => typeof s === 'string' && !s.includes('NaN') && !s.includes('undefined')), `${k}: pasos inválidos`)
      for (const [label, v] of e.data) assert.ok(label && v !== undefined && !String(v).includes('NaN'), `${k}: dato inválido`)
    }
  }
})

test('el lector de números acepta formato chileno', () => {
  assert.equal(T.parse('$ 1.234.567'), 1234567)
  assert.equal(T.parse('1234567'), 1234567)
  assert.equal(T.parse('12,5'), 12.5)
  assert.equal(T.parse(''), null)
  assert.equal(T.parse('abc'), null)
})

test('el sueldo base no baja del ingreso mínimo', () => {
  for (const k of ['imponible', 'gratificacion', 'horasExtra', 'liquido']) {
    for (let i = 0; i < 2000; i++) {
      const base = T.gens[k].make().data.find(([label]) => /^Sueldo base/.test(label))
      assert.ok(base && base[1] >= 539000, `${k}: sueldo base ${base?.[1]} bajo el mínimo`)
    }
  }
})
