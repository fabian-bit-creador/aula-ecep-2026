import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const index=JSON.parse(read('public/temarios/index.json'))
const mapa=JSON.parse(read('public/temarios/mapas/educacion_basica_matematica.json'))
const scripts=[...read('public/index.html').matchAll(/<script src="\/(.+?)"><\/script>/g)].map(m=>m[1])
const nodes={}
class El{
 constructor(){Object.assign(this,{value:'',innerHTML:'',textContent:'',open:false,parentNode:this,classList:{toggle(){}}})}
 querySelector(s){return node(s)} querySelectorAll(){return []} setAttribute(){} scrollIntoView(){} focus(){} close(){this.open=false} showModal(){this.open=true} addEventListener(){}
}
const node=s=>nodes[s]??=new El()
const context=vm.createContext({
 URLSearchParams,TextEncoder,console,crypto,structuredClone,navigator:{},
 document:{querySelector:node,querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){}},scrollTo(){},addEventListener(){},
 localStorage:{getItem:()=>null,setItem(){}},setInterval(){},setTimeout(){},clearTimeout(){},location:{hash:'',pathname:'/',origin:'https://ejemplo.cl'},
 fetch:async url=>({ok:true,json:async()=>url.includes('/mapas/')?mapa:index,text:async()=>'DOMINIO 1'})
})
context.window=context
for(const s of scripts)vm.runInContext(read('public/'+s),context,{filename:s})
const run=code=>vm.runInContext(code,context)
const html=()=>node('main').innerHTML
const limpio=(t,donde)=>assert.ok(!/undefined|NaN|\[object Object\]|\^\{|\{[^{}]*\|/.test(t),donde+': '+(t.match(/.{30}(undefined|NaN|\[object Object\]|\^\{|\{[^{}]*\|).{30}/s)||[''])[0])

test('dos preguntas propias por cada indicador de Matemática Básica',()=>{
 const qs=run('bank').filter(q=>q.src==='propia'&&q.subject===66),inds=mapa.flatMap(d=>d[1]).flatMap(([n,,list])=>list.map((_,j)=>n+'-'+(j+1)))
 assert.equal(inds.length,49)
 assert.equal(qs.length,98)
 for(const k of inds)assert.equal(qs.filter(q=>q.ind===k).length,2,k)
 assert.equal(new Set(qs.map(q=>q.id)).size,98)
 for(const q of qs){
  const k='ABCD'.indexOf(q.key)
  assert.equal(q.src,'propia')
  assert.equal(q.d,'D'+q.ind[0],q.id)
  assert.equal(new Set(q.opts).size,4,q.id+' repite una alternativa')
  assert.ok(q.steps.length>=2&&q.hint,q.id)
  assert.ok(q.why.every((w,j)=>j===k?w==='':w.length>12),q.id+' sin explicación de un distractor')
  for(const f of [...q.blocks,...(q.choices||[])].filter(b=>b.svg))assert.ok(f.alt.length>15&&/viewBox|<img /.test(f.svg)&&!/NaN|undefined/.test(f.svg),q.id)
 }
 const claves=[...'ABCD'].map(l=>qs.filter(q=>q.key===l).length)
 assert.ok(Math.min(...claves)>=18,'claves '+claves)
 // En las preguntas de enseñanza, elegir siempre la alternativa más larga no debe servir.
 const did=qs.filter(q=>q.d==='D5'),larga=did.filter(q=>{const n=q.opts.map(o=>o.length);return n['ABCD'.indexOf(q.key)]===Math.max(...n)}).length
 assert.ok(larga<=did.length/2,'la clave es la más larga en '+larga+' de '+did.length)
})

test('las 60 preguntas oficiales de 2024 siguen la pauta y están en la guía',()=>{
 const qs=[...run('bank')].filter(q=>q.subject===66&&q.anio===2024)
 assert.equal(qs.map(q=>q.key).join(''),run("archive['2024-66'].answers"))
 assert.deepEqual([...qs.map(q=>q.ref)],Array.from({length:60},(_,i)=>i+1))
 for(const q of qs){
  assert.equal(run('paperFor')(q),'2024-66')
  assert.equal(new Set(q.opts).size,4,q.id)
  assert.ok(q.hint&&q.steps.length>=2&&q.why.filter(w=>w.length>12).length>=3,q.id)
  assert.ok(mapa.flatMap(d=>d[1]).some(([n,,l])=>q.ind.startsWith(n+'-')&&+q.ind.split('-')[1]<=l.length),q.ind)
 }
 const total=run('Object.values(GUIAS[66].tema).flatMap(t=>t.p)')
 assert.equal(new Set(total).size,60)
 // La guía de Recursos Humanos solo usa preguntas oficiales sin reservas y del dominio correcto.
 for(const [k,t] of Object.entries(run('GUIAS[89].tema')))for(const i of t.p){
  const q=run('bank')[i]
  assert.ok(q&&!q.subject&&!q.caution&&/20\d\d · P\d+/.test(q.id),k+' '+i)
 }
})

test('responder dentro de la guía queda en el progreso',()=>{
 run("useCourse(66);data.s=null;guia('4.1')")
 const i=run("GUIAS[66].tema['4.1'].p[0]")
 run(`oficialElige(ans(${i}));oficialRevisa()`)
 assert.equal(run(`data.log[${i}].last`),true)
 assert.equal(run(`data.log[${i}].count`),1)
 run('oficialRevisa()')
 assert.equal(run(`data.log[${i}].count`),1,'no se cuenta dos veces')
 run(`delete data.log[${i}]`)
})

test('fracciones y exponentes se escriben sin restos de marcas',()=>{
 assert.equal(run("llano('{3|4} de 10^{−2}')"),'3/4 de 10^−2')
 assert.equal(run("mate('a^{2} < {1|2}')"),'a<sup>2</sup> &lt; <span class="frac"><span>1</span><span class="barra">/</span><span>2</span></span>')
 for(const i of run('bank.map((q,i)=>i).filter(i=>bank[i].subject===66)'))limpio(run(`setCourse(66);stem(bank[${i}])+options(${i},0,false)+[0,1,2,3].map(a=>response(${i},a)).join('')`),run(`bank[${i}].id`))
})

test('simulacro, práctica por indicador, guía y taller del área',async()=>{
 run('useCourse(66)')
 assert.match(html(),/data-area="66" aria-pressed="true"/)
 assert.match(html(),/158 preguntas explicadas/)
 assert.match(html(),/exam\(\)/)
 assert.match(html(),/guia\(\)/)
 for(let n=0;n<20;n++){
  node('#origin').value='propia'
  run('data.s=null;startExam()')
  const ids=run('data.s.ids'),dom={}
  assert.equal(new Set(ids).size,60)
  for(const i of ids){const d=run(`bank[${i}].d`);dom[d]=(dom[d]||0)+1}
  assert.deepEqual(dom,{D1:10,D2:10,D3:13,D4:9,D5:18})
  assert.ok(ids.every(i=>run(`bank[${i}].src`)==='propia'))
 }
 node('#origin').value='2024'
 run('data.s=null;startExam()')
 assert.deepEqual([...run('data.s.ids.map(i=>bank[i].ref)')],Array.from({length:60},(_,i)=>i+1),'la oficial va completa y en orden')
 run("data.s=null;practiceTopic(66,'1.1-1')")
 assert.ok(run('data.s.ids.length')>=2&&run("data.s.ids.every(i=>bank[i].ind==='1.1-1')"))
 run("data.s=null;practiceTopic(66,'5.1')")
 assert.equal(run('data.s.ids.length'),12)
 run('data.s=null;guia()')
 limpio(html(),'guía')
 for(const k of run('Object.keys(GUIAS[66].render)')){run(`data.s=null;guia('${k}')`);limpio(html(),'guía '+k)}
 assert.equal(run('GUIAS[66].sections.length'),16)
 assert.deepEqual([...run('GUIAS[66].temas.map(t=>t[0])')],mapa.flatMap(d=>d[1]).map(s=>s[0]))
 run('taller()');limpio(html(),'taller')
 // El plan ofrece practicar el indicador de la semana.
 run("createPlan('educacion_basica_matematica');writeCell(planId(),'1.1-1',2)")
 await new Promise(r=>setImmediate(r))
 run('planScreen()')
 assert.match(html(),/Practicar este indicador/)
 run('mapScreen()')
 assert.match(html(),/practiceTopic\(66,'3\.2'\)/)
})

test('cada ejercicio del taller cierra con su resultado',()=>{
 const gens=run('TALLERES[66]'),subs=mapa.flatMap(d=>d[1]).map(s=>s[0]).filter(n=>n[0]!=='5')
 assert.deepEqual([...new Set(Object.values(gens).map(g=>g.s))].sort(),subs)
 for(const [k,g] of Object.entries(gens)){
  assert.ok(k.startsWith('mb_')&&!run('TALLER.gens')[k]&&g.s[0]===String(g.d),k)
  for(let i=0;i<400;i++){
   const e=g.make(),todo=[e.intro,e.ask,...e.steps,...e.data.flat()]
   assert.ok(Number.isFinite(e.ans)&&typeof e.u==='string'&&e.steps.length>=2,k)
   assert.ok(todo.every(t=>typeof t==='string'&&!/NaN|undefined|Infinity/.test(t)),k+' '+todo.join(' / '))
   const r=e.ans.toLocaleString('es-CL',{maximumFractionDigits:4}).replace('-','−')
   assert.ok(e.steps.at(-1).includes(r),k+': '+e.steps.at(-1)+' no contiene '+r)
   limpio(e.steps.map(s=>run('mate')(s)).join(' '),k)
  }
 }
 assert.equal(run("TALLER.parse('3/4')"),.75)
 assert.equal(run("TALLER.parse('−12,5')"),-12.5)
 assert.equal(run("TALLER.parse('0.5')"),.5)
 assert.equal(run("TALLER.parse('1.500')"),1500)
})
