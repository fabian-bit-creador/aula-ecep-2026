'use strict'
// Una hoja por forma. Los intentos anteriores se conservan en el historial.
let currentForm
function validSheets(sheets){
 if(sheets===undefined)return true
 const obj=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
 const time=v=>Number.isSafeInteger(v)&&v>=0
 return obj(sheets)&&Object.entries(sheets).every(([id,s])=>{
  const key=archive[id]?.answers
  return !!key&&obj(s)&&time(s.started)&&time(s.closed)&&obj(s.cells)&&
   Object.entries(s.cells).every(([j,v])=>/^(0|[1-9]\d?)$/.test(j)&&+j<key.length&&Array.isArray(v)&&v.length===2&&Number.isInteger(v[0])&&v[0]>=-1&&v[0]<4&&time(v[1]))&&
   Array.isArray(s.history)&&s.history.every(r=>Array.isArray(r)&&r.length===2&&time(r[0])&&typeof r[1]==='string'&&r[1].length===key.length&&/^[ABCD-]+$/.test(r[1]))
 })
}
function answersOf(s,key){
 return [...key].map((_,j)=>letters[s.cells[j]?.[0]]||'-').join('')
}
function sheetStats(str,key){
 let ok=0,missing=0
 for(let j=0;j<key.length;j++){if(str[j]===key[j])ok++;else if(str[j]==='-')missing++}
 return {ok,missing,bad:key.length-ok-missing}
}
function sheetStatus(ref){
 const s=data.sheets[ref],key=archive[ref].answers
 const {ok,missing,bad}=sheetStats(answersOf(s,key),key)
 return s.closed?`${ok} de ${key.length} correctas · ${bad} errores · ${missing} sin responder`:`${key.length-missing} de ${key.length} respondidas`
}
function sheetsHistory(){
 const ids=Object.keys(data.sheets||{}).sort((a,b)=>data.sheets[b].started-data.sheets[a].started)
 return ids.length?`<section class="card history"><h2>Cuadernillos de todas las áreas</h2>${ids.map(ref=>`<button class="resultline" onclick="openSheet('${ref}')"><div><b>${esc(archive[ref].name)}</b><small>${sheetStatus(ref)}</small></div>${ic('chevron-right',17)}</button>`).join('')}</section>`:''
}
function newSheet(ref){
 const history=data.sheets?.[ref]?.history||[]
 data.sheets??={}
 data.sheets[ref]={started:Date.now(),closed:0,cells:{},history}
 save()
}
function openSheet(ref){
 const f=archive[ref]
 if(!f?.answers)return
 currentForm=ref
 if(!data.sheets?.[ref])newSheet(ref)
 const year=+ref.slice(0,4),code=+ref.split('-')[1]
 page('sheet',`<div class="spread intro"><div><h1>Cuadernillo ${year}</h1><p>${esc(f.name)}</p></div>${btn('Ver áreas','catalogScreen()','outline')}</div>
 <div class="sheetLayout"><section><div class="sheetTools">${officialLink(f.paper,'Abrir PDF aparte')}${year<=2020?`<a class="textlink" target="_blank" rel="noopener noreferrer" href="https://drive.google.com/drive/folders/${annualFolders[year-2017]}">Carpeta y audios</a>`:'<small>Las formas que requieren audio pueden necesitar material adicional.</small>'}</div>
 <iframe title="Prueba original ${year}, código ${code}" src="https://drive.google.com/file/d/${f.paper}/preview" referrerpolicy="no-referrer" allowfullscreen></iframe>
 <small>Si el visor no carga, abre el PDF aparte y vuelve aquí para marcar tus respuestas. Puedes salir y continuar en Mi progreso.</small></section>
 <section class="card answerSheet"><h2>Hoja de respuestas</h2><div id="paperInput"></div></section></div>`,3)
 paintSheet()
}
const annualFolders=["1L03bjHpBucUenzpjgsXkTf_fkpwRkxfU","1KRQtalGdrfjYFa-EWbVhoRT9QRWkTDOk","1curOaOZEhvCSWFeretaGl8NPE2LV4ga4","1pib8VVcXikEAZ0tF5z7ip4jsd7ym7UCi"]
function paintSheet(){
 if(view!=='sheet')return
 const ref=currentForm,f=archive[ref],s=data.sheets?.[ref]
 if(!s)return home()
 const target=$('#paperInput'),scroll=target.querySelector('.paperGrid')?.scrollTop||0
 const str=answersOf(s,f.answers)
 target.innerHTML=`<p aria-live="polite">${sheetStatus(ref)}</p><div class="paperGrid ${s.closed?'graded':''}">${[...f.answers].map((letter,i)=>{
  const result=s.closed?(str[i]===letter?'hit':'miss'):''
  const related=s.closed?bank.find(q=>paperFor(q)===ref&&Number(q.ref||q.id.split(' · P')[1])===i+1&&q.key===letter):null
  return `<div class="paperLine ${result}"><b>${i+1}</b>${s.closed?`<span>Marcaste ${str[i]==='-'?'—':str[i]} · Clave ${letter}</span><strong>${result==='hit'?'✓':'×'}</strong>`:[...letters].map((x,j)=>`<button aria-label="Pregunta ${i+1}, opción ${x}" aria-pressed="${str[i]===x}" onclick="markSheet(${i},${j})">${x}</button>`).join('')}</div>${related?`<details><summary>Explicación de la pregunta ${i+1}</summary>${explanation(related)}${related.why?.[letters.indexOf(str[i])]?`<p class="porQue"><b>Por qué no es ${str[i]}.</b> ${mate(related.why[letters.indexOf(str[i])])}</p>`:''}${related.caution?'<p class="porQue">Caso con reservas. Se mantiene la clave oficial.</p>':''}</details>`:''}`
 }).join('')}</div>
 ${s.closed?`<div class="docs">${officialLink(f.key,'Comprobar pauta oficial')}</div>${btn('Nuevo intento','againSheet()','outline wide')}`:btn('Entregar y corregir','askSheet()','primary wide')}
 ${s.history.length?`<details><summary>Intentos entregados (${s.history.length})</summary>${[...s.history].reverse().map(([t,ans])=>`<p>${new Date(t).toLocaleDateString('es-CL')} · ${sheetStats(ans,f.answers).ok}/${f.answers.length} correctas</p>`).join('')}</details>`:''}`
 target.querySelector('.paperGrid').scrollTop=scroll
}
function markSheet(i,j){
 const s=data.sheets?.[currentForm]
 if(!s||s.closed)return
 s.cells[i]=[s.cells[i]?.[0]===j?-1:j,Date.now()]
 save();paintSheet()
 document.querySelectorAll('.paperLine')[i]?.querySelectorAll('button')[j]?.focus({preventScroll:true})
}
function askSheet(){modal('¿Entregar cuadernillo?',`<p>${sheetStatus(currentForm)}. Las preguntas sin responder quedarán como omitidas.</p>${btn('Corregir ahora','finishSheet()','primary wide')}`)}
function finishSheet(){
 const s=data.sheets?.[currentForm]
 if(!s||s.closed)return dlg.close()
 s.closed=Date.now()
 s.history.push([s.closed,answersOf(s,archive[currentForm].answers)])
 save();dlg.close();paintSheet()
 $('#paperInput .paperGrid').scrollTop=0
}
function againSheet(){
 if(!data.sheets?.[currentForm]?.closed)return
 newSheet(currentForm);openSheet(currentForm)
}
