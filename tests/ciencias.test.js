import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const index=JSON.parse(read('public/temarios/index.json'))
const mapa=JSON.parse(read('public/temarios/mapas/educacion_basica_ciencias_naturales.json'))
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
const limpio=(t,donde)=>assert.ok(!/undefined|NaN|\[object Object\]|\[\[|\]\]|\^\{|\{[^{}]*\|/.test(t),donde+': '+(t.match(/.{30}(undefined|NaN|\[object Object\]|\[\[|\]\]|\^\{|\{[^{}]*\|).{30}/s)||[''])[0])
const subs=mapa.flatMap(d=>d[1]),inds=subs.flatMap(([n,,list])=>list.map((_,j)=>n+'-'+(j+1)))
const propias=[...run('bank')].filter(q=>q.subject===65&&q.src==='propia'),oficiales=[...run('bank')].filter(q=>q.subject===65&&q.anio===2024)

test('al menos dos preguntas propias por cada indicador de Ciencias Naturales',()=>{
 assert.equal(inds.length,43)
 assert.equal(propias.length,100)
 const ids=run('bank.map(q=>q.id)')
 assert.ok(propias.every(q=>ids.filter(x=>x===q.id).length===1),'identificadores repetidos')
 for(const k of inds)assert.ok(propias.filter(q=>q.ind===k).length>=2,k)
 for(const q of propias){
  const k='ABCD'.indexOf(q.key)
  assert.ok(inds.includes(q.ind)&&q.d==='D'+q.ind[0],q.id)
  assert.equal(new Set(q.opts).size,4,q.id+' repite una alternativa')
  assert.ok(q.steps.length>=3&&q.hint.length>20,q.id)
  assert.ok(q.why.length===4&&q.why.every((w,j)=>j===k?w==='':w.length>12),q.id+' sin explicación de un distractor')
  assert.equal(typeof q.blocks.at(-1),'string',q.id+' debe terminar en la pregunta')
  assert.match(q.blocks.at(-1),/\?$/,q.id)
  assert.ok(q.raw.every(r=>typeof r==='string'&&!/\[\[/.test(r)),q.id)
  for(const f of q.blocks.filter(b=>b.svg))assert.ok(f.alt.length>40&&/viewBox|<img /.test(f.svg)&&!/NaN|undefined/.test(f.svg),q.id)
 }
 const claves=[...'ABCD'].map(l=>propias.filter(q=>q.key===l).length)
 assert.ok(Math.min(...claves)>=20,'claves '+claves)
 // Quien elige siempre la alternativa más larga no debe tener ventaja.
 const larga=propias.filter(q=>{const n=q.opts.map(o=>o.length),k='ABCD'.indexOf(q.key);return n[k]===Math.max(...n)}).length
 assert.ok(larga/propias.length<.5,'la clave es la más larga en '+larga)
})

test('la pauta comentada de 2024 sigue la clave y no copia el cuadernillo',()=>{
 assert.equal(oficiales.map(q=>q.key).join(''),run("archive['2024-65'].answers"))
 assert.deepEqual(oficiales.map(q=>q.ref),Array.from({length:60},(_,i)=>i+1))
 oficiales.reduce((antes,q)=>{assert.ok(q.pag>=antes,q.id+' retrocede de página');return q.pag},4)
 for(const q of oficiales){
  assert.ok(q.consulta&&inds.includes(q.ind),q.id)
  assert.equal(run('paperFor')(q),'2024-65')
  // Solo hay una descripción breve y rótulos. El enunciado, la lectura y las alternativas se leen en el PDF.
  assert.ok(q.blocks.length===1&&q.blocks[0].length<240,q.id)
  assert.deepEqual([...q.opts],['Alternativa A','Alternativa B','Alternativa C','Alternativa D'])
  assert.ok(q.hint&&q.steps.length>=2&&q.why.filter(w=>w.length>12).length===3,q.id)
  const h=run('stem')(q)
  assert.match(h,new RegExp('pregunta '+q.ref+' en la página '+q.pag+' '))
  assert.match(h,/drive\.google\.com/)
 }
 assert.equal(new Set(run('Object.values(GUIAS[65].tema).flatMap(t=>t.p)')).size,60)
 assert.deepEqual([...run('GUIAS[65].temas.map(t=>t[2])')],subs.map(([n])=>oficiales.filter(q=>q.ind.startsWith(n+'-')).length))
 assert.equal(new Set(run('Object.values(GUIAS[66].tema).flatMap(t=>t.p)')).size,60,'la guía de Matemática no mezcla áreas')
})

test('las preguntas de Ciencias se muestran completas',()=>{
 for(const i of run('bank.map((q,i)=>i).filter(i=>bank[i].subject===65)'))limpio(run(`setCourse(65);stem(bank[${i}])+options(${i},0,false)+[0,1,2,3].map(a=>response(${i},a)).join('')`),run(`bank[${i}].id`))
})

test('práctica, simulacro, hoja oficial y guía del área',async()=>{
 run('useCourse(65)')
 assert.match(html(),/data-area="65" aria-pressed="true"/)
 assert.match(html(),/100 preguntas explicadas/)
 assert.match(html(),/Prueba oficial 2024 o simulacro/)
 limpio(html(),'portada')
 // La práctica normal no pide abrir un PDF.
 node('#dom').value=0;node('#origin').value=''
 assert.ok(run('selection()').every(i=>!run(`bank[${i}].consulta`)))
 node('#origin').value='2024'
 assert.equal(run('selection().length'),60)
 for(let n=0;n<20;n++){
  node('#origin').value='propia'
  run('data.s=null;startExam()')
  const ids=run('data.s.ids'),dom={}
  assert.equal(new Set(ids).size,60)
  for(const i of ids){const d=run(`bank[${i}].d`);dom[d]=(dom[d]||0)+1}
  assert.deepEqual(dom,{D1:15,D2:3,D3:5,D4:10,D5:4,D6:5,D7:18})
 }
 node('#origin').value='2024'
 run('data.s=null;startExam()')
 assert.equal(run('view'),'sheet','la oficial se responde junto al PDF')
 assert.equal(run('data.s'),null)
 run("data.sheets['2024-65'].cells={0:[0,1],1:[3,1]};finishSheet()")
 const hoja=node('#paperInput').innerHTML
 assert.match(hoja,/Explicación de la pregunta 60/)
 assert.match(hoja,/Por qué no es A\./)
 limpio(hoja,'hoja')
 for(const k of inds){
  run(`data.s=null;practiceTopic(65,'${k}')`)
  assert.ok(run('data.s.ids.length')>=2&&run(`data.s.ids.every(i=>bank[i].ind==='${k}'&&!bank[i].consulta)`),k)
 }
 run('data.s=null;calculatePractice()')
 assert.ok(run("data.s.ids.length>=8&&data.s.ids.every(i=>bank[i].blocks.some(b=>Array.isArray(b)||b.svg))"))
 run('data.s=null;guia()')
 limpio(html(),'guía')
 for(const k of run('Object.keys(GUIAS[65].render)')){run(`data.s=null;guia('${k}')`);limpio(html(),'guía '+k)}
 assert.deepEqual([...run('GUIAS[65].temas.map(t=>t[0])')],subs.map(s=>s[0]))
 run("guia('4.2')")
 const i=run("GUIAS[65].tema['4.2'].p[0]")
 run(`oficialElige(ans(${i}));oficialRevisa()`)
 assert.equal(run(`data.log[${i}].last`),true)
 run(`delete data.log[${i}]`)
})

test('cada ejercicio del taller de Ciencias se puede recalcular desde sus datos',()=>{
 const gens=run('TALLERES[65]'),num=t=>+String(t).replace(/\./g,'').replace('−','-').replace(',','.').match(/-?[\d.]+/)[0]
 // Resultado independiente: usa solo los datos que ve la persona y el texto de la pregunta.
 const otra={
  cn_energia:d=>d[0]*4+d[1]*9+d[2]*4,cn_ciclo:d=>d[0]-14,cn_poblacion:d=>Math.abs(d[1]-d[0])/d[0]*100,
  cn_particulas:(d,e)=>/neutrones/.test(e.ask)?d[1]-d[0]:d[0]-num(e.data[2][1].replace('+','')),
  cn_gas:(d,e)=>{const k=i=>d[i]+(/°C/.test(e.data[i][1])?273:0);return d[0]*k(2)/k(1)},
  cn_peso:(d,e)=>d[0]/9.8*(/masa/.test(e.ask)?1:d[2]),cn_neta:d=>d.slice(0,-1).reduce((a,b)=>a+b)-d.at(-1),
  cn_resistencia:(d,e)=>/en serie/.test(e.intro)?d[0]+d[1]:1/(1/d[0]+1/d[1]),cn_corriente:d=>d[0]/d[1],
  cn_suelo:d=>(d[0]-d[1])/d[0]*100,
  cn_promedio:(d,e)=>{const m=i=>e.data[i][1].split(', ').map(Number).reduce((a,b)=>a+b)/3;return m(0)-m(1)}}
 assert.deepEqual(Object.keys(gens).sort(),Object.keys(otra).sort())
 for(const [k,g] of Object.entries(gens)){
  assert.ok(subs.some(([n])=>n===g.s)&&g.s[0]===String(g.d),k)
  for(let i=0;i<400;i++){
   const e=g.make(),todo=[e.intro,e.ask,...e.steps,...e.data.flat()]
   assert.ok(Number.isFinite(e.ans)&&e.ans>0&&typeof e.u==='string'&&e.steps.length>=3,k)
   assert.ok(todo.every(t=>typeof t==='string'&&!/NaN|undefined|Infinity/.test(t)),k+' '+todo.join(' / '))
   const v=otra[k](e.data.map(x=>num(x[1])),e)
   assert.ok(Math.abs(v-e.ans)<=e.tol+1e-9,k+': '+v+' frente a '+e.ans+' en '+JSON.stringify(e.data))
   assert.ok(e.steps.at(-1).includes(e.ans.toLocaleString('es-CL',{maximumFractionDigits:4})),k+': '+e.steps.at(-1))
   limpio(e.steps.map(s=>run('mate')(s)).join(' '),k)
  }
 }
})
