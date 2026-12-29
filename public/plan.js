'use strict'
// Mapa de indicadores y plan semanal para cualquiera de los 91 temarios.
// data.plan = {id, date, set}. data.map['2026-'+id] = {'2.1-3': [nivel, instante, 1 si se aprendió con el plan]}.
const DIA=864e5, SEMANA=7*DIA
const niveles=['Sin marcar','Por estudiar','A medias','Lo domino']
const etapas={Básica:'Educación Básica',Media:'Educación Media','Técnico-profesional':'Media Técnico-Profesional',Especial:'Educación Especial',Parvularia:'Educación Parvularia',EPJA:'Educación de personas jóvenes y adultas'}
const mapas={}
let own=null, openMap=null, mapFilter=''
const curso=id=>cursos.find(c=>c[0]===id)
const cursoDe=code=>cursos.find(c=>c[3]===code)
const mapKey=id=>'2026-'+id
const cellsOf=id=>data.map?.[mapKey(id)]||{}
const planId=()=>curso(data.plan?.id)?data.plan.id:null
const nombre=id=>curso(id)[1].replace(' · ',', ')
const etapa=id=>etapas[curso(id)[2]]
// Matemática, Inglés y otras existen en Básica y en Media.
const completo=id=>nombre(id)+(/^(Básica|Media)$/.test(curso(id)[2])?' de '+etapa(id):'')
// Una asignatura sin preguntas explicadas tiene su propia portada.
const isOwn=()=>{const id=planId();return !!id&&!subjects[curso(id)[3]]&&own!==false}
const decimal=(v,n=1)=>v.toLocaleString('es-CL',{maximumFractionDigits:n})
const plural=(n,one,many)=>n+' '+(n===1?one:many)

// La ECEP 2026 fue el tercer viernes de diciembre. Se usa la misma regla mientras no exista calendario oficial.
function examDate(now=Date.now()){
 for(let y=new Date(now).getFullYear();;y++){
  const d=new Date(y,11,1,12)
  d.setDate(1+(12-d.getDay())%7+14)
  if(d.getTime()-now>DIA)return isoDay(d)
 }
}
const isoDay=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')
const dayTime=iso=>new Date(iso+'T12:00:00').getTime()
const weeksLeft=(iso,now=Date.now())=>Math.max(0,Math.floor((dayTime(iso)-now)/SEMANA))
function monday(now=Date.now()){
 const d=new Date(now);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7)
 return d.getTime()
}
const longDay=t=>new Date(t).toLocaleDateString('es-CL',{day:'numeric',month:'long'})

function validPlan(p){
 return !!p&&typeof p==='object'&&typeof p.id==='string'&&/^[a-z0-9_]{3,90}$/.test(p.id)&&/^20\d\d-\d\d-\d\d$/.test(p.date)&&!isNaN(dayTime(p.date))&&Number.isSafeInteger(p.set)&&p.set>=0
}
function validMap(m){
 const obj=o=>o&&typeof o==='object'&&!Array.isArray(o)
 return !!obj(m)&&Object.entries(m).every(([id,cells])=>/^20\d\d-[a-z0-9_]{3,90}$/.test(id)&&obj(cells)&&Object.entries(cells).every(([k,v])=>/^\d{1,2}\.\d{1,2}-\d{1,2}$/.test(k)&&Array.isArray(v)&&(v.length===2||v.length===3&&v[2]===1)&&[0,1,2,3].includes(v[0])&&Number.isSafeInteger(v[1])&&v[1]>=0))
}

async function loadMap(id){
 if(!mapas[id]){
  const r=await fetch('/temarios/mapas/'+id+'.json')
  if(!r.ok)throw Error()
  mapas[id]=await r.json()
 }
 return mapas[id]
}
// Resultado nacional de 2025 por número de subdominio.
const nacional=id=>Object.fromEntries((informe.subdominios[id]?.filas||[]).filter(f=>f[2]).map(f=>[f[2],f[1]]))
function indicators(id){
 const cells=cellsOf(id)
 return mapas[id].flatMap(([dominio,subs],d)=>subs.flatMap(([n,name,list])=>list.map((text,j)=>{
  const k=n+'-'+(j+1),cell=cells[k]
  return {k,n,name,dominio,d:d+1,text,level:cell?.[0]||0,time:cell?.[1]||0,learned:!!cell?.[2]}
 })))
}
const tally=list=>list.reduce((t,x)=>(t[x.level]++,t),[0,0,0,0])

// Ordena lo pendiente por la brecha propia y por lo que más costó en el país, y lo reparte por semana.
function route(id,date,now=Date.now()){
 const list=indicators(id),nat=nacional(id),start=monday(now)
 const weeks=Math.max(1,weeksLeft(date,now)),reserve=weeks>=12?4:weeks>=6?2:weeks>2?1:0
 const weight=[.8,1,.5,0],score={}
 for(const x of list){
  const s=score[x.n]??={gap:0,total:0,value:0,started:1}
  s.gap+=weight[x.level];s.total++
  if(x.learned)s.started=9 // Primero se termina el subdominio que ya se empezó.
  s.value=s.started*s.gap/s.total*(100-(nat[x.n]??55))
 }
 const order=list.map(x=>x.n)
 const pending=list.filter(x=>x.level!==3).sort((a,b)=>score[b.n].value-score[a.n].value||order.indexOf(a.n)-order.indexOf(b.n))
 const done=list.filter(x=>x.learned&&x.level===3&&x.time>=start)
 const quota=Math.max(1,Math.ceil((pending.length+done.length)/Math.max(1,weeks-reserve)))
 const months=[]
 pending.forEach((x,i)=>{
  const t=start+Math.floor((i+done.length)/quota)*SEMANA,label=new Date(t+3*DIA).toLocaleDateString('es-CL',{month:'long',year:'numeric'})
  if(months.at(-1)?.label!==label)months.push({label,count:0,subs:[]})
  const m=months.at(-1)
  m.count++;if(!m.subs.includes(x.name))m.subs.push(x.name)
 })
 return {list,pending,done,quota,weeks,reserve,months,start,week:pending.slice(0,Math.max(0,quota-done.length))}
}

const consejos=[
 [/^(calcular|resolver|cubicar|cuantificar|estimar|aplicar|realizar|elaborar|completar)/,'Resuelve dos casos sin mirar apuntes y comprueba la unidad del resultado.'],
 [/^(distinguir|diferenciar|comparar|contrastar|clasificar|discriminar|categorizar)/,'Arma una tabla con lo que se parece y lo que cambia. Tápala y vuelve a completarla.'],
 [/^(seleccionar|determinar|escoger|decidir|proponer|sugerir|disponer|diseñar|implementar|retroalimentar|organizar|secuenciar)/,'Toma un caso, compara dos opciones y justifica cuál responde mejor.'],
 [/^(analizar|interpretar|evaluar|inferir|examinar|valorar|juzgar|predecir|fundamentar|justificar|verificar)/,'Usa un texto, gráfico o caso y di qué evidencia sostiene tu conclusión.'],
 [/^(identificar|reconocer|conocer|detectar|señalar|extraer|asociar|relacionar)/,'Escribe de memoria sus características y un ejemplo. Después contrasta con tu fuente.']
]
const consejo=text=>consejos.find(([re])=>re.test(text.toLowerCase()))?.[1]||'Explícalo en voz alta en un minuto, como si fuera para tu curso.'

function levelButtons(id,x){
 return `<div class="marks" role="group" aria-label="Cómo estás en este indicador">${[1,2,3].map(n=>`<button class="lv${n}" aria-pressed="${x.level===n}" onclick="setCell('${id}','${x.k}',${n},this)">${niveles[n]}</button>`).join('')}</div>`
}
function writeCell(id,k,level,learned=false){
 data.map??={}
 const cells=data.map[mapKey(id)]??={}
 cells[k]=learned?[level,Date.now(),1]:[level,Date.now()]
}
function setCell(id,k,level,button){
 const prev=cellsOf(id)[k],now=prev?.[0]===level?0:level
 // Marcar «Lo domino» en el diagnóstico inicial no cuenta como avance de la semana.
 const learned=now===3&&(view==='plan'||[1,2].includes(prev?.[0])&&Date.now()-prev[1]>DIA/2)
 writeCell(id,k,now,learned);save()
 if(view==='map'||view==='guia'||view==='refuerzo'){
  button.parentNode.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===now))
  if(view==='map')mapCounts(id)
 }else redraw()
}
function setSub(id,n){
 const list=indicators(id).filter(x=>x.n===n),all3=list.every(x=>x.level===3)
 list.forEach(x=>writeCell(id,x.k,all3?0:3));save();redraw()
}
function meter(list){
 const t=tally(list)
 return `<div class="meter" aria-hidden="true">${[3,2,1,0].map(n=>t[n]?`<i class="lv${n}" style="flex:${t[n]}"></i>`:'').join('')}</div>
 <div class="key">${[3,2,1,0].map(n=>`<span><i class="lv${n}"></i>${niveles[n]} <b>${t[n]}</b></span>`).join('')}</div>`
}
function mapCounts(id){
 const list=indicators(id)
 $('#mapMeter').innerHTML=meter(list)
 for(const n of new Set(list.map(x=>x.n)))$('#c'+n.replace('.','_')).textContent=subCount(list.filter(x=>x.n===n))
}
const subCount=ls=>tally(ls)[3]+' de '+ls.length+' dominados'
const offline=action=>`<h2>No se pudo abrir</h2><p>Comprueba tu conexión.</p>${btn('Reintentar',action,'primary')}`

async function withMap(id,name,action,nav=5){
 page(name,'<p>Cargando indicadores…</p>',nav)
 try{await loadMap(id)}catch{if(view===name)main.innerHTML=offline(action);return false}
 return view===name
}
async function mapScreen(id=openMap||planId()){
 if(!id)return planScreen()
 openMap=id
 const nav=isOwn()?6:5
 // Con el mapa ya descargado se pinta en el acto, para que redraw() conserve la posición.
 if(!mapas[id]&&(!await withMap(id,'map',"mapScreen('"+id+"')",nav)||openMap!==id))return
 const list=indicators(id),nat=nacional(id),code=curso(id)[3],mine=planId()===id
 page('map',`<div class="narrow mapa">${btn(ic('arrow-left',16)+(mine?'Mi plan':'Volver'),mine?'planScreen()':"openResources('"+id+"')",'textlink')}
 <h1>Mapa de ${esc(completo(id))}</h1><p>Marca cómo estás hoy en cada indicador del temario 2026. Tu plan se ordena con estas respuestas y puedes cambiarlas cuando quieras.</p>
 <section class="card resumen"><div id="mapMeter">${meter(list)}</div>
 <label for="mf">Mostrar</label><select id="mf" onchange="mapFilter=this.value;redraw()">${choice('Todos los indicadores','')}${[0,1,2,3].map(n=>choice(niveles[n],n)).join('')}</select>
 ${mine?btn('Ver mi plan','planScreen()','primary'):btn('Crear mi plan con este temario',"createPlan('"+id+"')",'primary')}</section>
 ${mapas[id].map(([dominio,subs],d)=>{
  const groups=subs.map(([n,name])=>{
   const all=list.filter(x=>x.n===n),shown=all.filter(x=>mapFilter===''||x.level===+mapFilter)
   return shown.length?`<section class="card subdom"><div class="subHead"><div><h3>${n} ${esc(name)}</h3><small><span id="c${n.replace('.','_')}">${subCount(all)}</span>${nat[n]?`<span class="nat">Logro promedio del país en 2025: ${decimal(nat[n])} %</span>`:''}</small></div><div class="subActs">${topicIds(code,n).length?btn('Practicar '+n,`practiceTopic(${code},'${n}')`,'textlink'):''}${btn(all.every(x=>x.level===3)?'Desmarcar todo':'Domino todo',"setSub('"+id+"','"+n+"')",'textlink')}</div></div>
   <ul>${shown.map(x=>`<li><p>${esc(x.text)}${Refuerzo.enlacesMapa(code,x.k)}</p>${levelButtons(id,x)}</li>`).join('')}</ul></section>`:`<span hidden id="c${n.replace('.','_')}"></span>`
  }).join('')
  return `<div class="dominio" ${groups.includes('card subdom')?'':'hidden'}><div class="spread"><h2>${esc(sentence(dominio))}</h2>${subjects[code]?btn('Practicar',`practiceDomain(${code},${d+1})`,'textlink'):''}</div></div>${groups}`
 }).join('')}
 ${mapFilter!==''&&!list.some(x=>x.level===+mapFilter)?'<p>No hay indicadores con esta marca.</p>':''}</div>`,nav)
 $('#mf').value=mapFilter
}
// Los dominios vienen en mayúsculas en los PDF.
function sentence(s){
 const siglas=/\b(emtp|rrhh|tic|ods|dua|tel|tea|pie)\b/g
 const low=s.toLowerCase().replace(siglas,x=>x.toUpperCase()).replace(/\b(américa|chile)\b/g,x=>x[0].toUpperCase()+x.slice(1))
 return low[0].toUpperCase()+low.slice(1)
}
function practiceDomain(code,d){setCourse(code);own=false;configure(d)}
async function openResources(id){
 try{await loadCatalogue();resourceScreen(catalogue.findIndex(c=>c.id===id))}catch{modal('Catálogo','<p>No se pudo descargar el índice. Comprueba tu conexión.</p>')}
}

function createPlan(id,date=data.plan?.date){
 if(!date||dayTime(date)<Date.now())date=examDate()
 data.plan={id,date,set:Date.now()}
 own=null
 if(subjects[curso(id)[3]])setCourse(curso(id)[3])
 try{localStorage.setItem('aula-entrada','1')}catch{}
 save()
 Object.keys(cellsOf(id)).length?planScreen():mapScreen(id)
}
function editPlan(){
 const levels=[...new Set(cursos.map(c=>c[2]))]
 modal('Cambiar mi plan',`<label>Prueba que rindes<select id="pc">${levels.map(l=>`<optgroup label="${esc(etapas[l])}">${cursos.filter(c=>c[2]===l).map(c=>choice(esc(c[1]),c[0])).join('')}</optgroup>`).join('')}</select></label>
 <label>Fecha de la prueba<input type="date" id="pd" min="${isoDay(new Date(Date.now()+2*DIA))}" style="width:100%;margin-top:7px"></label>
 <small>La fecha oficial de 2027 todavía no se publica. La estimación sigue el calendario de 2026, que fue el 18 y 19 de diciembre. Tus marcas de otras asignaturas se conservan.</small>
 ${btn('Guardar plan','savePlan()','primary wide')}`)
 $('#pc').value=planId()||cursos[0][0];$('#pd').value=data.plan?.date||examDate()
}
function savePlan(){
 const date=$('#pd').value
 if(!/^20\d\d-\d\d-\d\d$/.test(date)||dayTime(date)<Date.now()){$('#pd').focus();return}
 createPlan($('#pc').value,date)
}

function weekItem(id,x){
 const code=curso(id)[3],q=topicIds(code,x.k).length
 return `<li><small>${x.n} ${esc(x.name)}</small><p>${esc(x.text)}</p><p class="consejo">${consejo(x.text)}</p>${q?`<div class="estudiar">${btn(ic('zap',16)+'Practicar este indicador',`practiceTopic(${code},'${x.k}')`,'outline')}${GUIAS[code]?btn(ic('book-open',16)+'Ver '+x.n+' en la guía',`setCourse(${code});guia('${x.n}')`,'textlink'):''}</div>`:''}${levelButtons(id,x)}</li>`
}
async function planScreen(){
 const id=planId()
 if(!id){
  page('plan',`<div class="narrow"><h1>Arma tu plan</h1><p>Elige la prueba que rindes. Recibirás los indicadores de tu temario repartidos por semana hasta diciembre.</p>${picker()}</div>`,5)
  return drawPicker()
 }
 if(!mapas[id]&&!await withMap(id,'plan','planScreen()'))return
 const p=data.plan,r=route(id,p.date),t=tally(r.list),marked=r.list.length-t[0],code=curso(id)[3],past=dayTime(p.date)<Date.now()
 page('plan',`<div class="spread intro"><div><h1>Mi plan</h1><p>${esc(nombre(id))}, ${esc(etapa(id))}. Prueba estimada para el ${longDay(dayTime(p.date))} de ${p.date.slice(0,4)}.</p></div>${btn('Cambiar prueba o fecha','editPlan()','outline')}</div>
 ${past?`<div class="notice aviso">${ic('info')}<div>La fecha de tu plan ya pasó. Cámbiala para preparar el siguiente proceso.</div></div>`:''}
 <div class="layout planGrid"><div class="stack">
 <section class="card semana"><div class="spread"><h2>Semana del ${longDay(r.start)}</h2><small>${r.done.length} de ${Math.min(r.quota,r.done.length+r.pending.length)} ${r.done.length===1&&r.quota===1?'listo':'listos'}</small></div>
 ${marked?'':`<div class="notice aviso">${ic('list-checks')}<div><b>Marca primero tu mapa.</b> Con eso el plan deja fuera lo que ya dominas y parte por lo que más te falta.<br>${btn('Marcar mis '+r.list.length+' indicadores','mapScreen()','primary')}</div></div>`}
 ${r.week.length?`<ol>${r.week.map(x=>weekItem(id,x)).join('')}</ol>`:`<p>${r.pending.length?'Completaste la meta de esta semana. Puedes adelantar la siguiente o repasar.':'Dominas todos los indicadores. Dedica el tiempo a responder cuadernillos completos.'}</p>`}
 ${r.done.length?`<div class="listos"><b>Listos esta semana</b>${r.done.map(x=>`<p>${ic('circle-check',17)}<span>${esc(x.text)}</span></p>`).join('')}</div>`:''}
 <div class="acciones">${subjects[code]?btn('Practicar preguntas','own=false;setCourse('+code+');configure(0)','primary'):btn('Responder un cuadernillo',"openResources('"+id+"')",'primary')}${btn('Abrir mi mapa','mapScreen()','outline')}</div></section>
 ${nationalCard(id)}</div>
 <aside><section class="card avance"><h2>Mi mapa</h2>${meter(r.list)}</section>
 <section class="card ruta"><h2>Ruta hasta la prueba</h2><p>${weeksLeft(p.date)?'Quedan '+plural(r.weeks,'semana','semanas')+'.':'Es la semana de la prueba.'} ${r.pending.length?'Con '+plural(r.quota,'indicador','indicadores')+' por semana terminas en '+r.months.at(-1).label+'. Lo que sigue queda para cuadernillos completos y repaso.':'Ya puedes dedicarte a cuadernillos completos y repaso.'}</p>
 <ol>${r.months.map(m=>`<li><b>${m.label}</b><span class="n">${plural(m.count,'indicador','indicadores')}</span><small>${m.subs.slice(0,3).map(esc).join('. ')}${m.subs.length>3?' y '+(m.subs.length-3)+' más':''}</small></li>`).join('')}<li><b>Hasta el ${longDay(dayTime(p.date))}</b><small>Cuadernillos completos con tiempo y repaso de errores</small></li></ol></section>
 <section class="card recordar"><h2>Recordatorio semanal</h2><p>Agrega una hora fija de estudio al calendario de tu teléfono.</p>${btn('Agregar al calendario','reminder()','outline')}</section></aside></div>`,5)
}

function reminder(){
 modal('Recordatorio semanal',`<label>Día<select id="rd">${['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo'].map((d,i)=>choice(d,i)).join('')}</select></label>
 <label>Hora<input type="time" id="rh" value="19:00" style="width:100%;margin-top:7px"></label><small>Se descarga un archivo que abre Google Calendar, Apple Calendar u Outlook. Se repite cada semana hasta tu prueba.</small>${btn('Descargar recordatorio','downloadReminder()','primary wide')}`)
}
function calendarFile(id,date,day,time,now=Date.now()){
 const stamp=t=>{const d=new Date(t);return isoDay(d).replaceAll('-','')+'T'+[d.getHours(),d.getMinutes(),0].map(x=>String(x).padStart(2,'0')).join('')}
 const [h,m]=time.split(':').map(Number),first=new Date(monday(now)+day*DIA+6*36e5);first.setHours(h,m,0,0)
 if(first.getTime()<now)first.setDate(first.getDate()+7)
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Aula ECEP//ES','BEGIN:VEVENT','UID:'+id+'-'+now+'@aula-ecep','DTSTAMP:'+new Date(now).toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+stamp(first.getTime()),'DURATION:PT1H','RRULE:FREQ=WEEKLY;UNTIL='+date.replaceAll('-','')+'T235959','SUMMARY:Estudiar para la ECEP','DESCRIPTION:'+nombre(id).replace(/[,;]/g,'\\$&')+'. Abre tu plan en '+location.origin,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Estudiar para la ECEP','TRIGGER:-PT15M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
function downloadReminder(){
 if(!$('#rh').value)return
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([calendarFile(planId(),data.plan.date,+$('#rd').value,$('#rh').value)],{type:'text/calendar'}))
 a.download='Estudio-ECEP.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);dlg.close()
}

// Portada: resumen del plan para la asignatura visible.
function planCard(){
 const id=planId(),shown=isOwn()?id:cursoDe(area)?.[0]
 if(id&&id===shown)return `<section class="card semana corto" id="planCard">${mapas[id]?planCardBody(id):'<p>Cargando tu plan…</p>'}</section>`
 const c=curso(shown),weeks=weeksLeft(examDate())
 return `<section class="card invita"><div><h2>${weeks?'Quedan '+weeks+' semanas para la ECEP '+examDate().slice(0,4):'La ECEP '+examDate().slice(0,4)+' está cerca'}</h2><p>Tu temario tiene ${c[4]} indicadores.${weeks>15?' Si empiezas hoy, son '+decimal(c[4]/weeks)+' por semana. Si esperas a octubre, serán '+decimal(c[4]/monthWeeks(9))+'.':weeks>1?' Son '+decimal(c[4]/weeks)+' por semana.':''}</p></div><div class="acciones">${btn('Crear mi plan',"createPlan('"+shown+"')",'primary')}${btn('Por qué empezar ahora','bienvenida()','textlink')}</div></section>`
}
// Semanas entre el primer día de un mes (0 a 11) del año de la prueba y la prueba.
function monthWeeks(month,exam=examDate()){return Math.max(1,(dayTime(exam)-new Date(+exam.slice(0,4),month,1,12).getTime())/SEMANA)}
function planCardBody(id){
 const r=route(id,data.plan.date),t=tally(r.list),due=isOwn()?[]:dueToday()
 return `<div class="spread"><h2>Esta semana</h2><small>${r.weeks?'Quedan '+plural(r.weeks,'semana','semanas'):'Semana de la prueba'}</small></div>
 ${r.week.length?`<ul>${r.week.slice(0,3).map(x=>`<li><small>${x.n} ${esc(x.name)}</small><p>${esc(x.text)}</p></li>`).join('')}</ul>${r.week.length>3?`<small class="mas">Y ${r.week.length-3} más en tu plan</small>`:''}`:`<p>${r.pending.length?'Cumpliste la meta de esta semana.':'Dominas todos los indicadores de tu temario.'}</p>`}
 <div class="acciones">${btn('Abrir mi plan','planScreen()','primary')}${btn('Mapa: '+t[3]+' de '+r.list.length+' dominados',"mapScreen('"+id+"')",'outline')}${due.length?btn('Repaso de hoy: '+due.length,'reviewToday()','outline'):''}</div>`
}
async function fillPlan(){
 const id=planId(),box=$('#planCard')
 if(!id||!box||mapas[id])return
 try{await loadMap(id);if($('#planCard'))$('#planCard').innerHTML=planCardBody(id)}
 catch{if($('#planCard'))$('#planCard').innerHTML='<p>Tu plan se mostrará cuando tengas conexión.</p>'}
}
function ownHome(){
 const id=planId(),c=curso(id)
 page('home',`${switcher()}<div class="spread intro"><div><h1>${esc(nombre(id))}</h1><p>${esc(etapa(id))}. Temario 2026 con ${c[4]} indicadores.</p></div>${btn('Pruebas anteriores',"openResources('"+id+"')",'outline')}</div>
 ${planCard()}<div class="layout"><div class="stack">${nationalCard(id)}</div><aside>
 <section class="card review"><h2>Material de tu asignatura</h2>${Refuerzo.acceso(c[3])}<button class="shortcut" onclick="mapScreen('${id}')">${badge(2)}Mapa del temario ${ic('chevron-right',17)}</button><button class="shortcut" onclick="openResources('${id}')">${badge(1)}Cuadernillos con pauta ${ic('chevron-right',17)}</button><button class="shortcut" onclick="catalogScreen()">${badge(7)}Explorar las 91 áreas ${ic('chevron-right',17)}</button></section>
 <section class="tip"><div class="row">${ic('lightbulb',22)}<b>Preguntas explicadas</b></div><p>Por ahora están en ${areaList()}. En tu asignatura puedes practicar con los cuadernillos originales y corregirlos aquí.</p></section></aside></div>`,0)
 fillPlan()
}

// Repaso espaciado: cada acierto aleja la siguiente revisión y cada error la acerca.
const espera=[1,3,7,16,35]
function schedule(l,now=Date.now()){l.box=l.last?Math.min(espera.length-1,(l.box||0)+1):0;l.at=now;return l}
function dueToday(now=Date.now()){
 return all.filter(i=>{const l=data.log[i];return l&&(l.at?now>=l.at+espera[l.box]*DIA:!l.last)}).sort((i,j)=>(data.log[i].at||0)-(data.log[j].at||0))
}
function reviewToday(){
 const ids=dueToday()
 if(!ids.length)return modal('Nada pendiente por hoy','<p>Las preguntas que respondas volverán aquí a los 3, 7, 16 y 35 días si las aciertas, y al día siguiente si te equivocas.</p>'+btn('Práctica rápida','configure(0)','primary wide'))
 checkActive(()=>start(ids.slice(0,10),'Repaso de hoy'))
}
