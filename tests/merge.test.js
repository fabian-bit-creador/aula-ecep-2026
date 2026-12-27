import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
const sandbox = { module: { exports: {} } }
vm.runInNewContext(readFileSync(new URL('../public/merge.js', import.meta.url), 'utf8'), sandbox)
const merge = (...args) => JSON.parse(JSON.stringify(sandbox.module.exports(...args)))
const blank = () => ({ log: {}, marks: [], runs: [], s: null })
const run = (date, title = 'Práctica', ids = [1, 2]) => ({ ids, a: { 1: 0 }, title, date, expired: false, hints: 0 })
const session = (started, extra = {}) => ({ ids: [5, 6, 7], title: 'Simulacro', pos: 0, a: {}, cut: {}, hint: {}, done: {}, end: null, started, ...extra })

test('conserva las sesiones terminadas en ambos dispositivos, sin repetir', () => {
  const base = { ...blank(), runs: [run(100)] }
  const phone = { ...blank(), runs: [run(300, 'Celular'), run(100)] }
  const laptop = { ...blank(), runs: [run(200, 'Notebook'), run(100)] }
  const out = merge(phone, laptop, base)
  assert.deepEqual(out.runs.map(r => r.title), ['Celular', 'Notebook', 'Práctica'])
})

test('suma los intentos hechos en cada dispositivo desde la última copia común', () => {
  const base = { ...blank(), log: { 3: { count: 2, ok: 1, last: true } } }
  const phone = { ...blank(), log: { 3: { count: 3, ok: 2, last: true }, 4: { count: 1, ok: 0, last: false } } }
  const laptop = { ...blank(), log: { 3: { count: 4, ok: 1, last: false } } }
  const out = merge(phone, laptop, base)
  assert.deepEqual(out.log[3], { count: 5, ok: 2, last: true })
  assert.deepEqual(out.log[4], { count: 1, ok: 0, last: false })
})

test('sin copia común (primera conexión) junta todo el historial', () => {
  const phone = { ...blank(), marks: [1, 2], log: { 3: { count: 1, ok: 1, last: true } }, runs: [run(10, 'A')] }
  const laptop = { ...blank(), marks: [2, 9], log: { 3: { count: 2, ok: 0, last: false } }, runs: [run(20, 'B')] }
  const out = merge(phone, laptop, null)
  assert.deepEqual(out.marks.sort((a, b) => a - b), [1, 2, 9])
  assert.deepEqual(out.log[3], { count: 3, ok: 1, last: true })
  assert.equal(out.runs.length, 2)
})

test('respeta las preguntas guardadas que se quitaron en un dispositivo', () => {
  const base = { ...blank(), marks: [1, 2] }
  const out = merge({ ...blank(), marks: [2] }, { ...blank(), marks: [1, 2, 8] }, base)
  assert.deepEqual(out.marks.sort((a, b) => a - b), [2, 8])
})

test('la misma práctica abierta en dos dispositivos junta las respuestas', () => {
  const base = { ...blank(), s: session(50) }
  const phone = { ...blank(), s: session(50, { pos: 2, a: { 5: 1 }, done: { 5: true } }) }
  const laptop = { ...blank(), s: session(50, { pos: 1, a: { 6: 3 } }) }
  const out = merge(phone, laptop, base)
  assert.deepEqual(out.s.a, { 5: 1, 6: 3 })
  assert.deepEqual(out.s.done, { 5: true })
  assert.equal(out.s.pos, 2)
})

test('dos prácticas distintas: sigue la más nueva y guarda la otra en el historial', () => {
  const phone = { ...blank(), s: session(70, { title: 'Nueva', a: { 5: 0 } }) }
  const laptop = { ...blank(), s: session(40, { title: 'Antigua', a: { 6: 2 } }) }
  const out = merge(phone, laptop, blank())
  assert.equal(out.s.title, 'Nueva')
  assert.deepEqual(out.runs.map(r => [r.title, r.date]), [['Antigua', 40]])
})

test('una práctica terminada en otro dispositivo no vuelve a abrirse', () => {
  const base = { ...blank(), s: session(50) }
  const phone = { ...blank(), s: session(50, { a: { 5: 1 } }) }
  const laptop = { ...blank(), runs: [run(90, 'Simulacro', [5, 6, 7])] }
  const out = merge(phone, laptop, base)
  assert.equal(out.s, null)
  assert.equal(out.runs.length, 1)
})

test('no modifica las copias que recibe', () => {
  const phone = { ...blank(), marks: [1] }, laptop = { ...blank(), marks: [2] }
  merge(phone, laptop, null)
  assert.deepEqual(phone.marks, [1])
  assert.deepEqual(laptop.marks, [2])
})

test('plan, mapa y repaso combinan ambos dispositivos',()=>{
 const empty={log:{},marks:[],runs:[],s:null},id='2026-educacion_media_ingles'
 const plan=(set,date='2027-12-17')=>({id:'educacion_media_ingles',date,set})
 const base={...empty,plan:plan(1),map:{[id]:{'1.1-1':[1,1],'1.1-2':[1,1]}}}
 const phone={...empty,plan:plan(1),map:{[id]:{'1.1-1':[3,9,1],'1.1-2':[1,1]}},log:{4:{count:2,ok:1,last:false,box:0,at:20}}}
 const pc={...empty,plan:plan(5,'2027-12-10'),map:{[id]:{'1.1-1':[2,5],'1.1-2':[2,6],'1.2-1':[3,7]}},log:{4:{count:1,ok:1,last:true,box:1,at:10}}}
 for(const [a,b] of [[phone,pc],[pc,phone]]){
  const m=merge(a,b,base)
  assert.deepEqual(m.plan,plan(5,'2027-12-10'))
  assert.deepEqual(m.map[id],{'1.1-1':[3,9,1],'1.1-2':[2,6],'1.2-1':[3,7]})
  assert.deepEqual(m.log[4],{count:3,ok:2,last:false,box:0,at:20})
 }
 // Borrar todo en un dispositivo no revive el plan ni el mapa sin cambios del otro.
 const erased=merge(empty,base,base)
 assert.equal(erased.plan,undefined)
 assert.deepEqual(erased.map,{})
 // Un dispositivo sin plan recibe el del otro.
 assert.deepEqual(merge(empty,pc,null).plan,pc.plan)
})
