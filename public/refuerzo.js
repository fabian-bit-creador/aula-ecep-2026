'use strict'
// Cada práctica es independiente de una sesión del banco. Las marcas voluntarias usan el mapa del temario.
const Refuerzo=(()=>{
 const porArea=code=>laminas.filter(t=>t.code===code)
 const enlace=([nombre,url])=>`<a href="${esc(url)}" class="textlink" target="_blank" rel="noopener noreferrer">${esc(nombre)} ${ic('external-link',15)}</a>`
 const acceso=code=>{
  const lista=porArea(code)
  if(!lista.length)return ''
  return `<button class="domain accesoVisual" onclick="Refuerzo.abrir(${code})">${badge(2,'book-open')}<span class="domainText"><b>Refuerzo visual</b><small>${lista.length===1?esc(lista[0].tema):lista.length+' láminas'} · ${lista.reduce((s,t)=>s+t.preguntas.length,0)} preguntas</small></span>${ic('chevron-right',18)}</button>`
 }
 let sesion
 async function abrir(code,pos=0){
  const lista=porArea(code),tema=lista[pos],id=cursoDe(code)[0]
  const actual=sesion={tema,id,pos,lista,indice:0,respuestas:[]}
  page('refuerzo',`<div class="narrow visual"><div class="spread">
   ${btn(ic('arrow-left',16)+'Inicio','home()','textlink')}
   <label>Asignatura <select id="areaVisual" onchange="Refuerzo.abrir(+this.value)">${[...new Set(laminas.map(t=>t.code))].map(c=>choice(c===65?'Ciencias Naturales Básica':shortName(c),c)).join('')}</select></label>
   </div><div class="docs">${lista.length<2?'':lista.map((t,j)=>btn(esc(t.tema),'Refuerzo.abrir('+code+','+j+')',j===pos?'primary':'outline')).join('')}</div>
   <article class="card"><small>Refuerzo visual · Indicador ${tema.ind} · Preguntas propias</small>
   <h1>${esc(tema.tema)}</h1><p>${esc(tema.intro)}</p>
   ${figuraAmpliable(tema.figura)}
   <div id="ejercicioVisual"></div></article>
   <section class="card"><h2>Para estudiar</h2>
   <details><summary>Leer la explicación${tema.rotulos?' y ver los rótulos':''}</summary><p>${esc(tema.guia)}</p>${tema.rotulos?figuraAmpliable(tema.rotulos):''}</details>
   <div id="indicadorVisual"></div>
   <div class="docs">${[tema.fuente,...(tema.otras||[])].map(enlace).join('')}</div>
   <small>Ejercicios propios. ${tema.code===88?'':'Lecturas de OpenStax en inglés.'}</small></section></div>`)
  $('#areaVisual').value=code
  dibujar()
  const [mapa,indice]=await Promise.allSettled([loadMap(id),loadCatalogue()])
  if(view!=='refuerzo'||sesion!==actual)return
  const x=mapa.status==='fulfilled'&&indicators(id).find(i=>i.k===tema.ind)
  const c=indice.status==='fulfilled'&&indice.value.find(c=>c.id===id)
  $('#indicadorVisual').innerHTML=`<h3>Indicador ${tema.ind} del temario 2026</h3>
    ${x?`<p>${esc(x.text)}</p><b>Mi nivel en el mapa</b>${levelButtons(id,x)}<small>Se guarda el nivel que marques. Las respuestas de esta práctica son temporales.</small>`:'<p>El mapa no está disponible. Puedes seguir practicando.</p>'}
    <div class="docs">${btn('Abrir mapa',"mapScreen('"+id+"')",'textlink')}${c?enlace(['Temario oficial',c.url]):''}</div>`
 }
 function dibujar(){
  const {tema,indice,respuestas}=sesion,q=tema.preguntas[indice],elegida=respuestas[indice]
  const hecha=elegida!==undefined,ok=elegida===q.key
  const total=tema.preguntas.length,fin=indice+1===total
  $('#ejercicioVisual').innerHTML=`<div class="spread"><b>Pregunta ${indice+1} de ${total}</b><small>${esc(q.topic)}</small></div>
   <p>${esc(q.ask)}</p>
   <details><summary>Ver pista</summary><p>${esc(q.hint)}</p></details>
   <div class="opts">${q.opts.map((o,i)=>{
    const letra=letters[i],clase=hecha?(q.key===letra?'yes':elegida===letra?'no':''):''
    return `<div class="opt ${clase}"><button class="option" ${hecha?'disabled':''} onclick="Refuerzo.responder(${i})"><span class="letter">${letra}</span><span>${esc(o)}</span></button></div>`
   }).join('')}</div>
   ${hecha?`<section class="feedback" tabindex="-1" aria-live="polite"><h3>${ok?'Correcto':'Revisa tu elección'} · Respuesta ${q.key}</h3>
    ${ok?'':`<p class="wrong">Elegiste ${elegida}. ${esc(q.why[letters.indexOf(elegida)])}</p>`}
    ${explanation(q)}
    <details><summary>Revisar las demás alternativas</summary>${q.why.map((w,i)=>w?'<p><b>'+letters[i]+'</b> · '+esc(w)+'</p>':'').join('')}</details>
    ${fin?`<p><b>Resultado de la lámina · ${respuestas.filter((l,i)=>l===tema.preguntas[i].key).length} de ${total} correctas</b></p>`:''}
    ${btn(fin?'Volver a practicar':'Siguiente pregunta','Refuerzo.avanzar()','primary wide')}</section>`:''}`
 }
 function responder(i){
  if(view!=='refuerzo'||sesion.respuestas[sesion.indice]!==undefined)return
  sesion.respuestas[sesion.indice]=letters[i]
  dibujar()
  const salida=$('#ejercicioVisual .feedback')
  salida.focus({preventScroll:true});salida.scrollIntoView({block:'nearest'})
 }
 function avanzar(){
  if(++sesion.indice>=sesion.tema.preguntas.length){sesion.indice=0;sesion.respuestas=[]}
  dibujar()
  $('.visual article').scrollIntoView({block:'start'})
  $('#ejercicioVisual .option').focus({preventScroll:true})
 }
 function enlacesMapa(code,k){
  return porArea(code).map((t,j)=>t.ind===k?' '+btn(esc(t.tema),'Refuerzo.abrir('+code+','+j+')','textlink'):'').join('')
 }
 return {acceso,abrir,responder,avanzar,enlacesMapa}
})()

function figuraAmpliable(f){
 return `<figure class="figura ampliable">${f.svg}<figcaption>${btn('Ampliar imagen','ampliarFigura(this)','textlink')}</figcaption></figure>`
}
function ampliarFigura(b){
 const imagen=b.closest('figure').firstElementChild
 modal('Imagen ampliada',`<div class="lupaVisual" tabindex="0" role="region" aria-label="Imagen ampliada con desplazamiento">${imagen.outerHTML}</div><p>${esc(imagen.getAttribute('alt')||imagen.getAttribute('aria-label')||'')}</p>`)
}
