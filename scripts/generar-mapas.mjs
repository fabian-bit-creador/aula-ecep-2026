// Convierte los 91 temarios en listas de indicadores para la autoevaluación.
// Uso: node scripts/generar-mapas.mjs
// Escribe public/temarios/mapas/<id>.json y public/cursos.js
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'

const root=new URL('../',import.meta.url)
const clean=s=>s.replace(/\s+/g,' ').trim()
const title=s=>clean(s).replace(/[.:]+$/,'')

// Devuelve [[dominio,[[número,subdominio,[indicadores]]]]]
export function parseSyllabus(text){
 const domains=[]
 let sub=null,slot=null,blank=true
 const append=line=>{
  if(slot==='domain')domains.at(-1)[0]+=' '+line
  else if(slot==='sub')sub[1]+=' '+line
  else if(slot==='item')sub[2][sub[2].length-1]+=' '+line
 }
 for(const raw of text.replaceAll('\r','').split('\n')){
  const line=raw.trim()
  if(!line||line==='.'||/^\d{1,2}$/.test(line)||/^MINISTERIO DE EDUCACIÓN/.test(line)){blank=true;continue}
  const domain=line.match(/^DOMINIO\s*\d+\s*[:.]?\s*(.*)$/i)
  const heading=line.match(/^[•●]?\s*(\d{1,2}\.\d{1,2})\.?\s*(\D.*)$/)
  const bullet=line.match(/^[•●]\s*(.*)$/)
  if(domain){domains.push([domain[1],[]]);sub=null;slot='domain'}
  else if(!domains.length)continue
  else if(heading&&!(slot==='item'&&!blank&&/[,(]$|\b(y|o|de|del|la|el|n°)$/i.test(sub[2].at(-1)))){sub=[heading[1],heading[2],[]];domains.at(-1)[1].push(sub);slot='sub'}
  else if(bullet){
   if(!sub){sub=['','',[]];domains.at(-1)[1].push(sub)}
   sub[2].push(bullet[1]);slot='item'
  }
  // Algunos PDF pierden la viñeta: una frase nueva que parte con un verbo es otro indicador.
  else if(sub&&(slot==='sub'&&blank||slot==='item'&&/[.;]$/.test(sub[2].at(-1)))&&/^[A-ZÁÉÍÓÚ][a-záéíóúñ]+(ar|er|ir)\b/.test(line)){sub[2].push(line);slot='item'}
  else append(line)
  blank=false
 }
 return domains.map(([name,subs])=>[title(name),subs.map(([n,s,items])=>[n,title(s),items.map(clean).filter(Boolean)])])
}

export function build(){
 const index=JSON.parse(readFileSync(new URL('public/temarios/index.json',root)))
 const maps={},courses=[]
 for(const c of index){
  const map=parseSyllabus(readFileSync(new URL('public/temarios/'+c.id+'.txt',root),'utf8'))
  maps[c.id]=map
  courses.push([c.id,c.name,c.level,c.codes[0]??0,map.reduce((n,[,subs])=>n+subs.reduce((m,s)=>m+s[2].length,0),0)])
 }
 const script='// Generado por scripts/generar-mapas.mjs. [temario, nombre, nivel, código de prueba, indicadores]\nconst cursos=[\n'+courses.map(c=>' '+JSON.stringify(c)).join(',\n')+'\n]\n'
 return {maps,script}
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
 const {maps,script}=build()
 mkdirSync(new URL('public/temarios/mapas/',root),{recursive:true})
 for(const [id,map] of Object.entries(maps))writeFileSync(new URL('public/temarios/mapas/'+id+'.json',root),JSON.stringify(map)+'\n')
 writeFileSync(new URL('public/cursos.js',root),script)
 console.log(Object.keys(maps).length+' temarios')
}
