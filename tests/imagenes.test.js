import {existsSync,readdirSync,readFileSync,statSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'

const base=new URL('../public/img/',import.meta.url)
const creditos=JSON.parse(readFileSync(new URL('creditos.json',base),'utf8'))
const archivos=readdirSync(base,{recursive:true}).map(String).map(f=>f.replaceAll('\\','/')).filter(f=>!statSync(new URL(f,base)).isDirectory()&&f!=='creditos.json')
// Dimensiones reales, leídas de la cabecera del archivo.
function medidas(f){
 const b=readFileSync(new URL(f,base))
 if(f.endsWith('.png'))return b.toString('latin1',1,4)==='PNG'&&[b.readUInt32BE(16),b.readUInt32BE(20)]
 if(b.toString('latin1',0,4)!=='RIFF'||b.toString('latin1',8,12)!=='WEBP')return false
 const tipo=b.toString('latin1',12,16)
 if(tipo==='VP8X')return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]
 if(tipo==='VP8 ')return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]
 const n=b.readUInt32LE(21);return [1+(n&0x3fff),1+((n>>>14)&0x3fff)]
}

test('cada imagen tiene crédito, licencia, tamaño y formato correctos',()=>{
 assert.deepEqual([...archivos].sort(),creditos.map(c=>c.archivo).sort(),'los archivos y creditos.json no coinciden')
 for(const c of creditos){
  assert.match(c.archivo,/^\d+\/[a-z0-9-]+\.(webp|png|svg)$/,c.archivo+': usa código/nombre-en-minusculas.webp')
  for(const k of ['autor','herramienta','licencia','fecha','descripcion'])assert.ok(c[k]?.length>2,c.archivo+' sin '+k)
  assert.match(c.fecha,/^\d{4}-\d\d-\d\d$/,c.archivo)
  assert.ok(statSync(new URL(c.archivo,base)).size<=200*1024,c.archivo+' pesa más de 200 KB')
  if(c.archivo.endsWith('.svg'))assert.ok(!/<script|\son\w+=|https?:\/\/(?!www\.w3\.org)/i.test(readFileSync(new URL(c.archivo,base),'utf8')),c.archivo+' contiene código o enlaces externos')
 }
})

test('las imágenes que usan las preguntas y guías existen y declaran su tamaño real',()=>{
 for(const js of readdirSync(new URL('../public/',import.meta.url)).filter(f=>f.endsWith('.js'))){
  const t=readFileSync(new URL('../public/'+js,import.meta.url),'utf8')
  for(const m of t.matchAll(/\bimagen\('([^']+)',\s*'((?:[^'\\]|\\.)*)',\s*(\d+),\s*(\d+)/g)){
   assert.ok(existsSync(new URL(m[1],base)),js+': falta public/img/'+m[1])
   assert.ok(m[2].length>=40,js+': describe mejor '+m[1])
   if(!m[1].endsWith('.svg'))assert.deepEqual(medidas(m[1]),[+m[3],+m[4]],m[1]+' declara otro tamaño')
  }
 }
})
