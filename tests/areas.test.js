import {readFileSync} from "node:fs"
import test from "node:test"
import assert from "node:assert/strict"
import vm from "node:vm"

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8")
const index=JSON.parse(read("public/temarios/index.json"))
const scriptNames=[...read("public/index.html").matchAll(/<script src="\/(.+?)"><\/script>/g)].map(m=>m[1])

function answers(body,count=35){
 const rows=/^\d+,\d+,/m.test(body)?[...body.matchAll(/^\d+,(\d+),(?:Cerrada,)?[ \t\u00a0]*([A-D])(?=[,\s]|$)/gm)]:[...body.trim().replace(/,+$/,'').matchAll(/(?<!\d)(\d{1,2})\s*([ABCD])(?=\s|\d|$)/g)]
 rows.sort((a,b)=>+a[1]-b[1])
 if(rows.length<count||rows.length>60||!rows.every((m,i)=>+m[1]===i+1))return null
 return rows.map(r=>r[2]).join('')
}

test("Temarios y cuadernillos de estudio",()=>{
 for(const c of index){
  assert.match(read("public/temarios/"+c.id+".txt"),/2026/)
  assert.match(c.url,/^https:\/\/www\.evaluacionconocimientos\.cl\/coleccion\//)
 }
 const context=vm.createContext({})
 vm.runInContext(read("public/archivo.js"),context)
 vm.runInContext(read("public/recientes.js"),context)
 const forms=vm.runInContext("archive",context)
 const rejected=[]
 for(const year of [2017,2018,2019,2020]){
  const raw=JSON.parse(read("fuentes/claves/"+year+".json"))
  for(const [id,body] of Object.entries(raw)){
   const rows=[...body.replace(/,+$/,"").matchAll(/(?<!\d)(\d{1,2})\s*([ABCD])(?=\s|\d|$)/g)]
   if(rows.length>=58 && rows.length<=60 && rows.every((m,i)=>Number(m[1])===i+1)){
    assert.equal(forms[id].answers,rows.map(r=>r[2]).join(""),id)
   }else{
    rejected.push(id)
    assert.equal(forms[id].answers,null)
   }
  }
 }
 for(const year of [2021,2022,2023,2024]){
  const raw=JSON.parse(read("fuentes/claves/"+year+".json"))
  for(const [ref,body] of Object.entries(raw)){
   const seq=answers(ref==='2023-3'?read('fuentes/claves/2023-3-lectura.txt'):body,['2021-58','2021-59'].includes(ref)?18:35)
   const hold=[...body.matchAll(/\((\d\d)\)/g)].some(m=>m[1]!==ref.slice(2,4))
   assert.equal(forms[ref].answers,hold?null:seq,ref)
  }
 }
 assert.deepEqual(rejected.sort(),["2019-2","2019-3","2020-37"])
})

test("Prácticas, tablas, catálogo, historial, corrección y combinación de hojas",async()=>{
 const context=vm.createContext({URLSearchParams,TextEncoder,assert,index})
 vm.runInContext("const glob={}\nconst nodes={}\nclass El {\n constructor(){this.value='';this.scrollTop=0;this.innerHTML='';this.open=false;this.classList={toggle(){}}}\n querySelector(s){return node(s)}\n querySelectorAll(){return Array(60).fill(this)}\n scrollIntoView(){}\n close(){this.open=false}\n showModal(){this.open=true}\n focus(){}\n addEventListener(){}\n}\nconst node=s=>nodes[s]??=new El()\nconst document={querySelector:node,querySelectorAll:()=>Array(60).fill(node('*')),addEventListener(){}}\nconst window={scrollTo(){},addEventListener(){}}\nconst localStorage={getItem:k=>glob[k]||null,setItem:(k,v)=>{glob[k]=v}}\nconst setInterval=()=>{}, setTimeout=()=>{}\nconst location={hash:'',pathname:'/'}\nconst structuredClone=o=>JSON.parse(JSON.stringify(o))\nconst fetch=async url=>({ok:true,json:async()=>index,text:async()=>'DOMINIO 1'})\n",context)
 for(const name of scriptNames)vm.runInContext(read("public/"+name),context,{filename:name})
 await vm.runInContext(String.raw`(async()=>{

assert(bank.length>=566,'preguntas')
assert(index.length===91,'temarios')
assert(Object.keys(archive).length===602,'archivo')
let total=0
for(const [ref,f] of Object.entries(archive)){
 if(f.answers){
  assert(/^[ABCD]+$/.test(f.answers),ref)
  assert(['2021-58','2021-59'].includes(ref)?f.answers.length===18:f.answers.length>=42&&f.answers.length<=60,ref)
  total+=f.answers.length
 }else assert(f.review?.length>10,ref)
 assert(f.paper&&(f.key||ref==="2023-2"),ref)
}
assert(total===33423,'total de claves '+total)
assert(Object.values(archive).filter(f=>f.answers).length===588,'formas con pauta')
for(const [i,q] of bank.entries()){
 assert(q.opts.length===4&&'ABCD'.includes(q.key),q.id)
 assert(q.topic&&q.exp&&q.hint&&q.raw.every(x=>typeof x==='string'),q.id)
 // Una pregunta propia no se compara con una pauta ni se enlaza a un cuadernillo.
 if(q.src==='propia')assert(q.ind&&!q.ref&&paperFor(q)==='',q.id)
 else if(q.subject)assert(archive[(q.anio||2020)+'-'+q.subject].answers[q.ref-1]===q.key,q.id)
 const orig=q.id.match(/^(?:Forma|ECEP) (201[789]|202[0-4]) · P(\d+)$/)
 if(orig)assert(archive[orig[1]+'-'+(orig[1]==='2017'?27:89)].answers[+orig[2]-1]===q.key,q.id)
 for(const table of [...(q.blocks||[]),...(q.choices||[])].filter(Array.isArray)){
  assert(table.length>=2&&table.every(r=>r.length===table[0].length&&r.every(x=>typeof x==='string')),q.id)
 }
 const content=stem(q)+options(i,0,false)+response(i,1)
 assert(!/undefined|\[object Object\]/.test(content),q.id)
}
assert(options(306,0,false).includes('3.136,80'),'aranceles')
assert(options(359,0,false).includes('Provisión por responsabilidades'),'asiento')
assert(stem(bank[341]).includes('1.011.500'),'centralización')
for(const code of priority){
 useCourse(code)
 assert(all.length>0&&all.every(i=>courseOf(i)===code&&dom[D(i)]),'área '+code)
 assert(!main.innerHTML.includes('undefined'),'inicio')
 library()
 assert(subset.length===all.length,'banco')
 start([all[0],all[1]],'Práctica')
 pick(ans(current()));check();go(1);pick((ans(current())+1)%4);check()
 submitRun()
 assert(grade(data.runs[0]).ok===1&&stats().seen===2,'resultados')
 validateProgress(data);progress()
 assert(myRuns().length===1,'historial')
 calculatePractice()
 assert(data.s.ids.every(id=>courseOf(id)===code&&!bank[id].caution),'tablas')
 data.s=null
}
useCourse(89);start([19,20],'Práctica rápida');useCourse(20);quiz()
assert(area===89&&current()===19,'retomar')
data.s=null
await catalogScreen()
assert($('#catResults').innerHTML.includes('Matemática'),'catálogo')
await courseResources(88)
assert(main.innerHTML.includes('2020-88'),'cuadernillos')
openSheet('2020-12')
markSheet(0,3)
assert(sheetStatus(currentForm).includes('1 de 60'),'marcar')
const base=structuredClone(data)
markSheet(1,3);const remote=structuredClone(data);data=structuredClone(base);markSheet(2,2)
data=mergeProgress(data,remote,base)
assert(Object.keys(data.sheets[currentForm].cells).length===3,'combinar')
finishSheet()
validateProgress(data)
assert(sheetStatus(currentForm).includes('3 de 60'),'entrega')
assert($('#paperInput').innerHTML.includes('Explicación'),'explicaciones')
againSheet()
assert(data.sheets[currentForm].history.length===1&&!data.sheets[currentForm].closed,'nuevo intento')
assert(!validSheets({x:{}}),'rechazar')
validateProgress(blank())
return [total,area,currentForm]
})()`,context)
})
