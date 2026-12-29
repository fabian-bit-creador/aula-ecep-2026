import {readFileSync,readdirSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {build,parseSyllabus} from '../scripts/generar-mapas.mjs'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const index=JSON.parse(read('public/temarios/index.json'))
const scripts=[...read('public/index.html').matchAll(/<script src="\/(.+?)"><\/script>/g)].map(m=>m[1])
const maps=Object.fromEntries(index.map(c=>[c.id,JSON.parse(read('public/temarios/mapas/'+c.id+'.json'))]))

// Ejecuta la página completa con un documento mínimo.
function app(stored={}){
 const nodes={},store={...stored}
 class El{
  constructor(){Object.assign(this,{value:'',innerHTML:'',textContent:'',open:false,parentNode:this,classList:{toggle(){}}})}
  querySelector(s){return node(s)} querySelectorAll(){return []} setAttribute(){} scrollIntoView(){} focus(){} close(){this.open=false} showModal(){this.open=true} addEventListener(){}
 }
 const node=s=>nodes[s]??=new El()
 const context=vm.createContext({
  URLSearchParams,TextEncoder,console,crypto,structuredClone,navigator:{},
  document:{querySelector:node,querySelectorAll:()=>[],addEventListener(){}},window:{scrollTo(){},addEventListener(){}},
  localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=v}},setInterval(){},setTimeout(){},clearTimeout(){},
  location:{hash:'',pathname:'/',origin:'https://ejemplo.cl'},
  fetch:async url=>({ok:true,json:async()=>url.includes('/mapas/')?maps[url.match(/mapas\/(.+)\.json/)[1]]:index,text:async()=>'DOMINIO 1'})
 })
 for(const s of scripts)vm.runInContext(read('public/'+s),context,{filename:s})
 return {run:code=>vm.runInContext(code,context),html:()=>node('main').innerHTML,store}
}
const plain=v=>JSON.parse(JSON.stringify(v))

test('cada temario se convierte completo en indicadores',()=>{
 const {maps:fresh,script}=build()
 assert.equal(read('public/cursos.js'),script,'ejecuta node scripts/generar-mapas.mjs')
 assert.equal(readdirSync(new URL('../public/temarios/mapas',import.meta.url)).length,91)
 let total=0
 for(const c of index){
  assert.deepEqual(maps[c.id],fresh[c.id],c.id)
  const text=read('public/temarios/'+c.id+'.txt'),subs=maps[c.id].flatMap(d=>d[1]),items=subs.flatMap(s=>s[2])
  const bullets=(text.match(/^[ \t]*[•●][ \t]*(?!\d+\.\d)\S/gm)||[]).length
  assert.ok(items.length>=bullets&&items.length<=bullets+3,c.id+': '+items.length+' de '+bullets)
  assert.equal(new Set(subs.map(s=>s[0])).size,subs.length,c.id+' repite un subdominio')
  assert.ok(subs.every(s=>/^\d+\.\d+$/.test(s[0])&&s[1]&&s[2].length),c.id)
  assert.ok(items.every(t=>/^[A-ZÁÉÍÓÚ]/.test(t)&&t.length>17&&!/MINISTERIO DE EDUCACIÓN/.test(t)),c.id)
  total+=items.length
 }
 assert.equal(total,5059)
 assert.deepEqual(parseSyllabus('DOMINIO 1: UNO.\n1.1 Tema.\n• Leer un\ntexto.\nReconocer otro.\n'),[['UNO',[['1.1','Tema',['Leer un texto.','Reconocer otro.']]]]])
})

test('los resultados nacionales cuadran y apuntan a subdominios que existen',()=>{
 const {run}=app(),informe=plain(run('informe'))
 for(const [year,counts] of Object.entries({2022:17805,2023:39403,2024:20789,2025:28348}))assert.equal(informe.nacional[year].reduce((a,b)=>a+b),counts)
 for(const [id,x] of Object.entries(informe.subdominios)){
  const known=maps[id].flatMap(d=>d[1].map(s=>s[0])),used=x.filas.map(f=>f[2]).filter(Boolean)
  assert.equal(new Set(used).size,used.length,id)
  assert.ok(used.every(n=>known.includes(n)),id)
  assert.ok(x.filas.every(f=>f[1]>0&&f[1]<=100),id)
 }
 assert.ok(Object.keys(informe.pedagogico).every(id=>maps[id]&&!informe.subdominios[id]))
 for(const g of ['',...Object.keys(informe.grupos)])for(const y of [2022,2023,2024,2025]){
  run(`hojaGroup='${g}';hojaYear=${y}`)
  assert.equal(run('hojaLetters().length'),100)
 }
 assert.deepEqual(plain(run("hojaGroup='';hojaYear=2025;hundred(hojaCounts())")),[18,38,35,9])
 for(const c of index)assert.match(run(`nationalCard('${c.id}')`),/<h2>.+<p>.+/,c.id)
})

test('fecha estimada, reparto semanal y recordatorio',async()=>{
 const {run}=app(),now=new Date(2027,0,4,10).getTime()
 assert.equal(run(`examDate(${new Date(2026,11,10).getTime()})`),'2026-12-18')
 assert.equal(run(`examDate(${now})`),'2027-12-17')
 assert.equal(run(`examDate(${new Date(2027,11,30).getTime()})`),'2028-12-15')
 for(const c of index){
  await run(`loadMap('${c.id}')`)
  const r=plain(run(`route('${c.id}','2027-12-17',${now})`))
  assert.equal(r.months.reduce((n,m)=>n+m.count,0),c.id&&r.list.length)
  assert.ok(r.quota*(r.weeks-r.reserve)>=r.pending.length,c.id)
  assert.equal(r.week.length,Math.min(r.quota,r.pending.length))
 }
 const id='educacion_basica_matematica',cells={}
 // Diagnóstico: domina todo, salvo Estadística y un subdominio fácil.
 for(const [,subs] of maps[id])for(const [n,,items] of subs)items.forEach((_,i)=>cells[n+'-'+(i+1)]=[['4.1','1.3'].includes(n)?1:3,now-1000])
 run(`data.map={'2026-${id}':${JSON.stringify(cells)}}`)
 let r=plain(run(`route('${id}','2027-12-17',${now})`))
 assert.equal(r.pending[0].n,'4.1','parte por lo que más costó en el país')
 assert.equal(r.done.length,0,'el diagnóstico no cuenta como avance semanal')
 run(`data.map['2026-${id}']['1.3-1']=[3,${now},1]`)
 r=plain(run(`route('${id}','2027-12-17',${now})`))
 assert.equal(r.done.length,1)
 assert.equal(r.pending[0].n,'1.3','termina el subdominio empezado')
 const ics=run(`calendarFile('${id}','2027-12-17',2,'19:30',${now})`)
 assert.match(ics,/DTSTART:20270106T193000\r\n/)
 assert.match(ics,/UNTIL=20271217T235959/)
 assert.match(run(`calendarFile('${id}','2027-12-17',0,'09:00',${now})`),/DTSTART:20270111T090000/)
})

test('primera visita, plan y portada propia',async()=>{
 const first=app()
 assert.match(first.html(),/se prepara desde ahora/)
 first.run('home()')
 assert.match(first.html(),/Crear mi plan/)
 const again=app({'aula-entrada':'1'})
 assert.match(again.html(),/Qué entra en la prueba/)
 const old=app({'aula-ecep-admin-26-v1':JSON.stringify({log:{1:{count:1,ok:1,last:true}},marks:[],runs:[],s:null})})
 assert.match(old.html(),/Qué entra en la prueba/,'quien ya estudiaba entra directo')
 await old.run("loadMap('educacion_media_ingles')")
 old.run("createPlan('educacion_media_ingles')")
 assert.match(old.html(),/Mapa de Inglés de Educación Media/)
 old.run('home()')
 assert.match(old.html(),/<h1>Inglés<\/h1>/)
 old.run('useCourse(12)')
 assert.match(old.html(),/<h1>Matemática<\/h1>/)
 await old.run('own=null;planScreen()')
 assert.match(old.html(),/Marca primero tu mapa/)
 old.run("view='plan';setCell('educacion_media_ingles',route('educacion_media_ingles',data.plan.date).pending[0].k,3)")
 assert.match(old.html(),/Listos esta semana/)
 assert.doesNotThrow(()=>old.run('validateProgress(structuredClone(data))'))
 for(const bad of ["{id:'x y',date:'2027-12-17',set:1}","{id:'emtp_contabilidad',date:'17-12',set:1}"])assert.throws(()=>old.run(`validateProgress({...blank(),plan:${bad}})`))
 for(const bad of ["{'2026-emtp_contabilidad':{'1.1-1':[4,1]}}","{'2026-emtp_contabilidad':{'<b>':[1,1]}}","[]"])assert.throws(()=>old.run(`validateProgress({...blank(),map:${bad}})`))
 old.run('data=blank();save()')
 assert.equal(old.run('planId()'),null)
})

test('repaso espaciado',()=>{
 const {run}=app(),day=864e5,t0=1.8e12
 run(`data.log={0:schedule({count:1,ok:1,last:true},${t0}),1:schedule({count:1,ok:0,last:false},${t0}),2:{count:1,ok:0,last:false},3:{count:1,ok:1,last:true}}`)
 assert.deepEqual(plain(run(`dueToday(${t0+day/2})`)),[2])
 assert.deepEqual(plain(run(`dueToday(${t0+day*1.1})`)).sort(),[1,2])
 assert.deepEqual(plain(run(`dueToday(${t0+day*3.1})`)).sort(),[0,1,2])
 assert.equal(run('schedule(data.log[0],1).box'),2)
 assert.equal(run('schedule({...data.log[0],last:false},1).box'),0)
 assert.doesNotThrow(()=>run('validateProgress(structuredClone(data))'))
})
