// The browser keeps the personal code. Only a separate proof and encrypted data go to Vercel.
const syncStore='aula-ecep-link-v1'
let linkState=null, syncMessage='Conectar', syncing=false, pendingTimer=0
const encoder=new TextEncoder()
const digest=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(s)))
const hex=b=>Array.from(b,n=>n.toString(16).padStart(2,'0')).join('')
const keyFor=async code=>crypto.subtle.importKey('raw',await digest('aula-data-1:'+code),'AES-GCM',false,['encrypt','decrypt'])
async function seal(value,code){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const blob=await crypto.subtle.encrypt({name:'AES-GCM',iv},await keyFor(code),encoder.encode(JSON.stringify(value)))
 const bytes=new Uint8Array(12+blob.byteLength)
 bytes.set(iv);bytes.set(new Uint8Array(blob),12)
 let out=''
 for(let k=0;k<bytes.length;k+=8192)out+=String.fromCharCode(...bytes.subarray(k,k+8192))
 return btoa(out)
}
async function unseal(envelope,code){
 const arr=Uint8Array.from(atob(envelope),x=>x.charCodeAt(0))
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:arr.subarray(0,12)},await keyFor(code),arr.subarray(12))
 return validateProgress(JSON.parse(new TextDecoder().decode(bytes)))
}
function validateProgress(d){
 const id=v=>Number.isInteger(v)&&v>=0&&v<bank.length
 const ids=ls=>Array.isArray(ls)&&ls.every(id)&&new Set(ls).size===ls.length
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)
 const map=(m,valid)=>obj(m)&&Object.entries(m).every(([k,v])=>String(+k)===k&&id(+k)&&valid(v))
 const choice=a=>Number.isInteger(a)&&a>=0&&a<4
 const record=r=>obj(r)&&ids(r.ids)&&r.ids.length&&typeof r.title==='string'&&/^[\p{L}\p{N} .-]{1,80}$/u.test(r.title)&&map(r.a,choice)
 const flag=v=>typeof v==='boolean'
 const positive=n=>Number.isSafeInteger(n)&&n>=0
 if(!obj(d)||(d.sheets!==undefined&&!validSheets(d.sheets))||(d.plan!==undefined&&!validPlan(d.plan))||(d.map!==undefined&&!validMap(d.map))||!ids(d.marks)||!map(d.log,l=>obj(l)&&positive(l.count)&&positive(l.ok)&&l.ok<=l.count&&flag(l.last)&&(l.at===undefined||positive(l.at)&&Number.isInteger(l.box)&&l.box>=0&&l.box<5))||
 !Array.isArray(d.runs)||!d.runs.every(r=>record(r)&&positive(r.date)&&positive(r.hints||0))||
 !(d.s===null||record(d.s)&&positive(d.s.pos)&&d.s.pos<d.s.ids.length&&map(d.s.hint,flag)&&map(d.s.cut,v=>Array.isArray(v)&&v.every(choice))&&map(d.s.done,flag)&&(d.s.end===null||positive(d.s.end))))throw Error('invalid')
 return d
}
function hasProgress(d){return !!d.plan||Object.keys(d.map||{}).length||Object.keys(d.sheets||{}).length||d.s||d.runs.length||d.marks.length||Object.keys(d.log).length}
async function cloudRequest(code,version,payload){
 const proof=hex(await digest('aula-proof-1:'+code))
 const headers={Authorization:'Bearer '+proof}
 if(version||payload)headers['x-progress-version']=version||'new'
 if(payload)headers['Content-Type']='application/json'
 const r=await fetch('/api/progress',{method:payload?'PUT':'GET',headers,body:payload?JSON.stringify({payload}):undefined,cache:'no-store',signal:AbortSignal.timeout(18000),keepalive:!!payload&&payload.length<60000})
 if(r.status===204)return null
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
function setSync(msg){
 syncMessage=msg
 document.querySelectorAll('[data-online]').forEach(x=>{x.textContent=msg;x.classList.toggle('warning',/Pendiente|Error|Reintentar/.test(msg))})
}
function syncBtn(){
 return '<button class="syncBtn" onclick="account()"><i></i><span data-online>'+syncMessage+'</span></button>'
}
function cacheLink(){
 try{localStorage.setItem(syncStore,JSON.stringify({...linkState,data}))}catch{disk=false}
}
function changed(){
 if(!linkState)return
 linkState.dirty=true;linkState.change=crypto.randomUUID();cacheLink()
 setSync('Guardando…')
 clearTimeout(pendingTimer);pendingTimer=setTimeout(syncNow,420)
}
// Repaint with the new progress without moving the reader: same screen, same scroll.
function redraw(){
 const y=window.scrollY
 if(view==='quiz')data.s?quiz(false):home()
 else if(view==='home')home()
 else if(view==='progress')progress()
 else if(view==='bank')library('',true)
 else if(view==='sheet')paintSheet()
 else if(view==='resources')resourceScreen(activeResource)
 else if(view==='plan')planScreen()
 else if(view==='map')mapScreen()
 else if(view==='guia')guia(guiaTema)
 else return
 window.scrollTo(0,y)
}
function syncFailure(e){
 if(e.message==='401')return 'Código incorrecto. Usa el código completo de tu tarjeta personal.'
 if(e.message==='503')return 'Vercel no pudo acceder al almacenamiento privado. Inténtalo más tarde.'
 if(e.message==='invalid'||e.name==='OperationError')return 'Los datos recibidos no se pudieron validar. Tu copia local sigue intacta.'
 return 'No se pudo conectar con el servidor. Comprueba tu conexión y vuelve a intentarlo.'
}
let lastError='',conflicts=0,retryAt=0,retryTimer=0
// Wait longer after each consecutive conflict so a failing server never causes a tight loop.
function retryLater(ms){clearTimeout(retryTimer);retryAt=Date.now()+ms;retryTimer=setTimeout(syncNow,ms)}
const busyView=()=>dlg.open||view==='summary'||view==='detail'
// Both devices changed since the last shared copy: keep the work of both and upload the result.
function combine(other,version){
 data=mergeProgress(data,other,linkState.base)
 linkState.version=version;linkState.base=other
 linkState.dirty=true;linkState.change=crypto.randomUUID();cacheLink()
 if(!busyView())redraw()
 tick();setSync('Guardando…')
}
async function syncNow(){
 if(!linkState||syncing)return
 if(Date.now()<retryAt){clearTimeout(retryTimer);retryTimer=setTimeout(syncNow,retryAt-Date.now());return}
 if(!navigator.onLine){setSync(linkState.dirty?'Pendiente':'Sin conexión');return}
 syncing=true
 const currentLink=linkState,change=linkState.change
 try{
  if(linkState.dirty){
   setSync('Guardando…')
   const sent=JSON.parse(JSON.stringify(data))
   const payload=await seal(sent,linkState.code)
   const result=await cloudRequest(linkState.code,linkState.version,payload)
   if(linkState!==currentLink)return
   linkState.version=result.version;linkState.base=sent;conflicts=0
   if(change===linkState.change)linkState.dirty=false
   cacheLink()
  }else{
   const fresh=await cloudRequest(linkState.code,linkState.version)
   if(linkState!==currentLink)return
   if(fresh?.payload&&fresh.version!==linkState.version){
    const value=await unseal(fresh.payload,linkState.code)
    if(linkState!==currentLink)return
    if(linkState.dirty)combine(value,fresh.version)
    else if(busyView()){setSync('Nueva versión');return}
    else{linkState.base=value;data=structuredClone(value);linkState.version=fresh.version;cacheLink();redraw();tick()}
   }
  }
  lastError='';setSync(linkState.dirty?'Guardando…':'Sincronizado')
 }catch(e){
  if(linkState!==currentLink)return
  lastError=syncFailure(e)
  if(e.message==='409'){
   conflicts++
   try{
    const fresh=await cloudRequest(linkState.code)
    if(!fresh?.payload||currentLink!==linkState)throw Error()
    const other=await unseal(fresh.payload,currentLink.code)
    if(JSON.stringify(other)===JSON.stringify(data)){
     linkState.version=fresh.version;linkState.base=other;linkState.dirty=false;conflicts=0;cacheLink();setSync('Sincronizado');return
    }
    combine(other,fresh.version)
    lastError=''
    if(conflicts>1){retryLater(Math.min(60000,2000*2**conflicts));lastError='La nube no aceptó el último guardado. Se volverá a intentar en unos segundos; tu avance sigue guardado en este dispositivo.';setSync('Pendiente')}
   }catch{setSync('Pendiente')}
  }else setSync(linkState.dirty?'Pendiente':'Reintentar')
 }finally{
  syncing=false
  if(linkState?.dirty&&change!==linkState.change&&Date.now()>=retryAt)setTimeout(syncNow,50)
 }
}
const describe=d=>d.runs.length+' sesiones · '+d.marks.length+' guardadas'+(d.plan||d.map?' · plan y mapa':'')+(d.s?' · '+d.s.title+', pregunta '+(d.s.pos+1):'')
function account(){
 if(!linkState){
  modal('Conectar mi progreso',`<p>Abre el enlace de tu tarjeta personal en cada dispositivo o escribe tu código. Tu avance se guardará cifrado en Vercel.</p>
  <form onsubmit="event.preventDefault();pair(document.getElementById('code').value)">
  <label for="code">Código personal</label><input type="password" id="code" required autocomplete="off" placeholder="Pega tu código aquí" style="width:100%">
  <small style="margin-top:10px">Este navegador recordará tu código. Úsalo solo en dispositivos de confianza.</small>
  <p id="syncError" role="alert"></p><button class="primary wide" id="pairButton">Conectar dispositivo</button></form>${backupTools()}`)
 }else{
  modal('Mi progreso en la nube',`<p><b data-online>${esc(syncMessage)}</b></p><p>${lastError?esc(lastError):'Tu código personal conecta tus dispositivos. En el siguiente dispositivo abre el mismo enlace privado. Antes de cambiar, espera a ver «Sincronizado».'}</p>
  ${btn('Actualizar ahora','dlg.close();retryAt=0;syncNow()','primary wide')}${backupTools()}
  ${btn('Desconectar este dispositivo','unlinkDevice()','outline wide')}`)
 }
}
async function pair(input){
 const code=input.toLowerCase().replace(/[-\s]/g,'')
 const setError=msg=>{if($('#syncError'))$('#syncError').textContent=msg}
 if(!/^[a-f0-9]{48}$/.test(code))return setError('Comprueba que el código tenga 48 caracteres.')
 if(linkState)return syncNow()
 const submit=$('#pairButton')
 if(submit){submit.disabled=true;submit.textContent='Conectando…'}
 try{
  const fresh=await cloudRequest(code)
  const remote=fresh.payload?await unseal(fresh.payload,code):null
  if(!dlg.open||submit!==$('#pairButton'))return
  const local=hasProgress(data)
  linkState={code,version:fresh.version,dirty:false,change:crypto.randomUUID(),base:remote}
  if(remote){
   if(local&&JSON.stringify(data)!==JSON.stringify(remote)){
    data=mergeProgress(data,remote,null);changed();home();tick();return
   }
   data=structuredClone(remote)
  }
  if(!remote)changed()
  else{cacheLink();setSync('Sincronizado')}
  home();tick()
  if(!remote)syncNow()
 }catch(e){setError(syncFailure(e))}
 finally{if(submit){submit.disabled=false;submit.textContent='Conectar dispositivo'}}
}
function unlinkDevice(){
 if(linkState.dirty||syncing){dlg.close();syncNow();return}
 modal('¿Desconectar este navegador?',`<p>Se quitarán la clave y la copia sincronizada de este navegador. El historial sigue en Vercel. Necesitarás tu tarjeta personal para volver a entrar.</p>
 ${btn('Desconectar','removeLink()','outline wide')}`)
}
function removeLink(){
 if(linkState?.dirty)return
 localStorage.removeItem(syncStore);location.reload()
}
function backupTools(){
 return `<div class="backup">${btn('Exportar avance','backup()','textlink')}${btn('Importar copia',"$('input[type=file]').click()",'textlink')}<input hidden type="file" accept=".json" onchange="restoreFile(this)"></div>`
}
function backup(value=data){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'}));a.download='Mi-avance-ECEP.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
let imported=null
async function restoreFile(input){
 if(!input.files[0])return
 try{
  if(input.files[0].size>1400000)throw Error()
  imported=validateProgress(JSON.parse(await input.files[0].text()))
  modal('Importar mi avance',`<p>${esc(describe(imported))}</p><p>Se reemplazará el avance ${linkState?'sincronizado en todos tus dispositivos':'de este navegador'}.</p>${btn('Guardar copia actual','backup()','textlink')}${btn('Importar y reemplazar','applyImport()','primary wide')}`)
 }catch{modal('Copia no válida','<p>Elige un archivo JSON exportado desde el simulador.</p>')}
}
function applyImport(){data=imported;imported=null;save();home();tick()}
function bootSync(){
 try{
  const saved=JSON.parse(localStorage.getItem(syncStore))
  if(saved?.code){
   data=validateProgress(saved.data);delete saved.data
   try{saved.base=saved.base&&validateProgress(saved.base)}catch{saved.base=null}
   linkState=saved;setSync(saved.dirty?'Pendiente':'Actualizando…')
  }
 }catch{}
 const params=new URLSearchParams(location.hash.slice(1)),code=params.get('vincular'),wanted=params.get('asignatura')
 if(code||wanted)history.replaceState({},'',location.pathname)
 code?home():arrive(wanted)
 if(code&&!linkState){account();pair(code)}
 if(linkState)syncNow()
 setInterval(()=>{if(!document.hidden)syncNow()},30000)
 window.addEventListener('online',syncNow)
 window.addEventListener('offline',()=>setSync(linkState?'Sin conexión':'Conectar'))
 window.addEventListener('focus',syncNow)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden||linkState?.dirty)syncNow()})
 window.addEventListener('storage',e=>{if(e.key===syncStore&&e.newValue===null)location.reload()})
}
