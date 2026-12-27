// Descarga local y opcional de originales públicos. No usa credenciales ni lee el progreso.
import {readFile, writeFile, mkdir, stat} from 'node:fs/promises'
import {resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import vm from 'node:vm'
const root=fileURLToPath(new URL('../',import.meta.url))
const read=name=>readFile(resolve(root,name),'utf8')
const catalogue=JSON.parse(await read('public/temarios/index.json'))
const archive=vm.runInNewContext((await read('public/archivo.js'))+'\n'+await read('public/recientes.js')+'\narchive',{}, {timeout:2000})
const [subject,year]=process.argv.slice(2)
if(!subject){
 console.log('Uso: node scripts/descargar.mjs emtp_administracion_rrhh 2020')
 console.log('Sin año descarga todas las formas del área. La opción --todo incluye el archivo completo.')
 console.log(catalogue.map(c=>c.id).join('\n'))
 process.exit(0)
}
const all=subject==='--todo'
const subjects=catalogue.filter(c=>all||c.id===subject)
if(!subjects.length)throw Error('Identificador desconocido. Ejecuta sin argumentos para ver el índice.')
if(year&&!Object.keys(archive).some(k=>k.startsWith(year+'-')))throw Error('Año no disponible')
const jobs=[]
for(const c of subjects){
 if(!/^https:\/\/(www\.)?evaluacionconocimientos\.cl\/coleccion\//.test(c.url)||!/^[a-z0-9_]+$/.test(c.id))throw Error('Temario no válido')
 jobs.push([c.url,'temarios/'+c.id+'.pdf'])
}
for(const [ref,item] of Object.entries(archive)){
 if(!/^\d{4}-\d+$/.test(ref))throw Error('Referencia no válida')
 const [y,n]=ref.split('-')
 if(year&&y!==year||!all&&!subjects.some(c=>c.codes.includes(+n)))continue
 for(const k of ['paper','key']){
  const id=item[k]
  if(!id)continue
  if(!/^[\w-]+$/.test(id))throw Error('Identificador no válido')
  const ext=k==='key'&&item.xlsx?'xlsx':'pdf'
  jobs.push(['https://drive.google.com/uc?export=download&id='+id,y+'/'+ref+'-'+k+'.'+ext])
 }
}
for(const [url,path] of jobs){
 const file=resolve(root,'originales',path)
 if(await stat(file).catch(()=>false))continue
 try{
  const res=await fetch(url,{signal:AbortSignal.timeout(60000)})
  if(!res.ok)throw Error('HTTP '+res.status)
  const bytes=Buffer.from(await res.arrayBuffer())
  const prefix=path.endsWith('.pdf')?'%PDF-':'PK'
  if(!bytes.subarray(0,prefix.length).equals(Buffer.from(prefix)))throw Error('Se recibió un formato inesperado. Revisa el enlace en el navegador.')
  await mkdir(dirname(file),{recursive:true})
  await writeFile(file,bytes,{flag:'wx'})
  console.log(path,bytes.length)
 }catch(e){
  console.error(path,e.message,url)
  process.exitCode=1
 }
 await new Promise(resolve=>setTimeout(resolve,450))
}
