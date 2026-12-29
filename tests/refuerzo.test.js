import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const read=file=>readFileSync(new URL('../public/'+file,import.meta.url),'utf8')
const indice=JSON.parse(read('temarios/index.json'))
const laminas=vm.runInNewContext(read('dibujo.js')+'\n'+read('laminas.js')+'\nlaminas')

test('Cada lámina corresponde a su indicador y tiene dos preguntas con retroalimentación',()=>{
 const claves={A:0,B:0,C:0,D:0}
 for(const t of laminas){
  const curso=indice.find(c=>c.codes[0]===t.code)
  const mapa=JSON.parse(read('temarios/mapas/'+curso.id+'.json'))
  const [n,k]=t.ind.split('-')
  assert.ok(mapa.flatMap(d=>d[1]).find(s=>s[0]===n)?.[2][Number(k)-1],t.tema)
  assert.ok(t.guia.length>80&&t.figura.alt.length>=40,t.tema)
  assert.doesNotMatch(t.figura.svg,/NaN|undefined/)
  for(const [,url] of [t.fuente,...(t.otras||[])])assert.equal(new URL(url).protocol,'https:')
  assert.equal(t.preguntas.length,2,t.tema)
  for(const q of t.preguntas){
   assert.equal(q.src,'propia')
   assert.match(q.key,/^[ABCD]$/)
   assert.equal(q.opts.length,4)
   assert.equal(new Set(q.opts).size,4)
   assert.ok(q.hint.length>=20&&q.steps.length>=3)
   assert.equal(q.why.length,4)
   assert.ok(q.why.every((s,i)=>'ABCD'[i]===q.key?s==='':s.length>12),q.topic)
   claves[q.key]++
  }
 }
 for(const c of [89,88,26,66,63,12,20,65])assert.ok(laminas.some(t=>t.code===c))
 assert.ok(Math.max(...Object.values(claves))-Math.min(...Object.values(claves))<=1)
})

test('Las láminas de Ciencias conservan el dibujo al sustituir los rótulos por letras',()=>{
 for(const t of laminas.filter(t=>t.code===65)){
  const archivos=[t.figura,t.rotulos].map(f=>read(f.svg.match(/src="\/([^"]+)"/)[1]))
  for(const s of archivos){
   assert.match(s,/viewBox="0 0 600 400"/)
   assert.match(s,/font-family="Arial, sans-serif"/)
   assert.ok([...s.matchAll(/font-size="(\d+)"/g)].every(m=>Number(m[1])>=22))
  }
  const geometria=s=>s.slice(s.indexOf('<defs>'),s.lastIndexOf('<g fill="#162340" font-weight'))
  assert.equal(geometria(archivos[0]),geometria(archivos[1]))
  const textos=s=>[...s.matchAll(/<text [^>]+>(.*?)<\/text>/g)].map(m=>m[1])
  const marcas=textos(archivos[0])
  // La membrana identifica cinco filas. Sus encabezados y la leyenda no se evalúan.
  const membrana=t.ind==='1.1-1'
  const partes=membrana?5:t.tema.includes('corazón')?12:8
  assert.equal(marcas.length,partes)
  assert.equal(textos(archivos[1]).length,membrana?14:partes)
  assert.equal(marcas.join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0,marcas.length))
  assert.doesNotMatch(t.figura.alt,/mitral|tricúspide|ósmosis|oxígeno|dióxido|difusión/i)
 }
})
