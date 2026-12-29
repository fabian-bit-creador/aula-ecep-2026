'use strict'
const $=s=>document.querySelector(s), main=$('main'), dlg=$('dialog'), key='aula-ecep-admin-26-v1'
const originalDomains=['Todos los dominios','Contabilidad y gestión tributaria','Planificación y atención de clientes','Organización de la empresa','Gestión de Recursos Humanos','Desarrollo y seguridad de las personas','Competencias genéricas','Currículum y enseñanza EMTP']
const dIcons=['layers','calculator','target','building-2','users-round','shield-check','laptop','graduation-cap','book-open']
const D=i=>+bank[i].d[1], pool=(d,ids=all)=>ids.filter(i=>!+d||D(i)==d)
const letters='ABCD', correct=(i,a)=>bank[i].key===letters[a], ans=i=>letters.indexOf(bank[i].key)
const src=q=>q.src==='propia'?'Pregunta propia de Aula ECEP, no oficial':q.consulta?'Clave de la forma CPEIP '+q.anio+'. La pregunta está en el cuadernillo oficial y la explicación es propia':q.anio?'Enunciado y clave de la forma CPEIP '+q.anio+'. La explicación y las figuras son propias':q.subject?'Adaptación de la forma CPEIP 2020 · explicación propia':q.src==='oficial'?'Clave oficial · CPEIP':q.src==='2024'?'Clave oficial · CPEIP 2024':'Práctica · no oficial'
const ic=(id,size=19)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true"><use href="#${id}"/></svg>`
const btn=(title,click,cls='plain',label='')=>`<button class="${cls}" onclick="${click}" ${label?'aria-label="'+label+'" title="'+label+'"':''}>${title}</button>`
const pct=(v,t)=>t?Math.round(100*v/t):0
const blank=()=>({log:{},marks:[],runs:[],s:null})
let data=blank(),disk=true,view='',detail=null,idx=0,subset=[],filter={d:0,term:'',s:'',state:'',page:0}
try{let temp=JSON.parse(localStorage.getItem(key));if(temp?.log)data=temp}catch{}
function save(){if(linkState){changed();return}try{localStorage.setItem(key,JSON.stringify(data))}catch{disk=false}}
save()
function stats(ids=all){
 let seen=0,ok=0,count=0,errors=[]
 ids.forEach(i=>{let l=data.log[i];if(l){seen++;ok+=l.ok;count+=l.count;if(!l.last)errors.push(i)}})
 return {seen,ok,count,errors,rate:count?pct(ok,count)+' %':'—',p:pct(seen,ids.length)}
}
const mark=i=>data.marks.includes(i)
function badge(i,icon=dIcons[i]){return `<span class="square c${i}">${ic(icon,22)}</span>`}
// [nombre, icono, acción, número de sección]
function menu(){
 const start=[['Inicio','house','home()',0],['Mi plan','target','planScreen()',5]]
 if(isOwn())return [...start,['Mapa','list-checks',"mapScreen('"+planId()+"')",6],['Pruebas','files',"openResources('"+planId()+"')",7],['Áreas','layers','catalogScreen()',3]]
 return [...start,['Preguntas','library-big','library()',1],['Progreso','chart-no-axes-column','progress()',2],['Áreas','layers','catalogScreen()',3],GUIAS[area]?['Guía','book-open','guia()',4]:['Temario','book-open','courseResources('+area+')',4]]
}
function head(active=0){
 $('header').innerHTML=`<div class="wrap top"><button class="brand" onclick="home()"><span class="logo">${ic('graduation-cap',27)}</span>Aula<span>ECEP</span></button><nav>${menu().map(([x,icon,action,n])=>btn(ic(icon,18)+x,action,n===active?'active':'')).join('')}</nav><div class="row navTools">${syncBtn()}${btn(ic('circle-help',19)+'<span>Ayuda</span>','help()','plain help','Ayuda y fuentes')}</div></div>`
 $('footer').innerHTML=`<div class="wrap foot"><span>${ic(disk?'save':'circle-alert',15)} ${disk?(linkState?'Progreso vinculado a tu cuenta personal':'Avance local · Conecta tus dispositivos para sincronizar'):'Almacenamiento no disponible. El progreso se perderá al cerrar.'}</span><div>${btn('Por qué empezar ahora','bienvenida()')}${btn('Fuentes y notas del banco','help()')}</div></div>`
}
function move(){window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true})}
function page(name,html,a=0){view=name;pintaArea();dlg.close();head(a);main.innerHTML=html;move()}
function modal(title,html){
 dlg.innerHTML=`<div class="spread"><h2 id="modalTitle">${title}</h2>${btn(ic('x'),'dlg.close()','round','Cerrar')}</div>${html}`
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function help(){
 modal('Cómo estudiar',`<div class="guide"><b>Mapa y plan semanal</b><p>Elige la prueba que rindes y marca cómo estás en cada indicador del temario. El plan reparte lo pendiente por semana, parte por lo que más te falta y más costó en el país, y se recalcula cuando avanzas.</p>
 <b>Práctica con explicaciones</b><p>Elige un dominio o mezcla preguntas. Puedes pedir una pista, descartar alternativas con la × y comprobar tu respuesta. Tus errores pasan a repaso hasta que los aciertes. El marcador te permite guardar cualquier pregunta.</p>
 <b>Simulacro y repaso</b><p>Los simulacros de Recursos Humanos, Matemática Básica y Lenguaje Básica dan 150 minutos para 60 preguntas. En Áreas puedes abrir un cuadernillo original, responder junto al PDF y entregar sin límite de tiempo. Puedes cambiar tus elecciones antes de entregar. El tiempo sigue corriendo aunque cierres el archivo. Al finalizar, revisa la explicación de cada pregunta y practica tus errores u omisiones.</p>
 <b>Teclado</b><p>Usa A–D o 1–4 para elegir, M para marcar y las flechas ← → para navegar. Esc cierra esta ventana.</p>
 <b>Mi avance en otros dispositivos</b><p>Abre el enlace privado de tu tarjeta personal en cada dispositivo. Espera a ver «Sincronizado» antes de cambiar. El código es privado. Cualquier persona que tenga el enlace podrá ver y cambiar tu avance.</p><a href="/Solucionario-ECEP-2026.pdf" class="link" target="_blank" rel="noopener">Abrir solucionario en PDF</a><br><b>Procedencia y vigencia</b><p>Adaptación del <a href="https://claude.ai/artifact/V5wL1JWe817PuKzjzB6bXb" target="_blank" rel="noopener">simulador compartido</a>. El banco reúne 322 preguntas de las formas liberadas 2017, 2018, 2019, 2020, 2022, 2023 y 2024, todas con la clave oficial del CPEIP, y 38 de práctica. La forma 2021 es igual a la 2020 y la 2025 no está publicada. Las de 2022 y 2023 vienen de un escaneo, así que alguna tabla puede verse desordenada. Las explicaciones son didácticas.</p><p>Matemática Básica incluye las ${bank.filter(q=>q.subject===66&&q.anio).length} preguntas de la forma liberada de 2024, con su clave oficial, y ${bank.filter(q=>q.subject===66&&!q.anio).length} preguntas propias, dos por cada indicador del temario 2026. Las propias no provienen de una prueba oficial.</p><p>Lenguaje Básica tiene ${bank.filter(q=>q.subject===63&&!q.anio).length} preguntas propias, al menos dos por indicador. La forma de 2024 se responde con el cuadernillo oficial en PDF, porque incluye textos de otros autores. Aquí encontrarás la clave y la explicación de cada una.</p><p>Las cifras y normas históricas corresponden al contexto de cada pregunta. Los casos con reservas se identifican en la revisión. Solo aparecen en un simulacro cuando eliges la prueba oficial completa. La distribución por dominio es orientativa. El porcentaje de aciertos no predice un nivel oficial.</p>
 <b>Fuentes para contrastar</b>${[
 ['Todos los temarios ECEP 2026','https://www.evaluacionconocimientos.cl/#temarios'],
 ['Temario de Recursos Humanos 2026','https://evaluacionconocimientos.cl/coleccion/eee5b8a3-f463-48ec-b20e-15e8dfbf8d92/emtp_administracion_rrhh'],
 ['Código del Trabajo','https://www.bcn.cl/leychile/navegar?idNorma=207436'],
 ['DT · Jornada ordinaria de 42 horas','https://www.dt.gob.cl/legislacion/1624/w3-article-129189.html'],
 ['SII · Actualización de actividades','https://www.sii.cl/servicios_online/docs/guia_actualizar_domicilio_actividad_economica_sucursales.pdf'],
 ['Prevención de riesgos · DS 44','https://www.bcn.cl/leychile/navegar?idNorma=1205298']
 ].map(([x,u])=>`<a class="link" href="${u}" target="_blank" rel="noopener">${x} ${ic('external-link',15)}</a>`).join('')}</div>`)
}
function progressCard(){
 const t=stats()
 return `<article class="card prog"><div class="spread"><h2>Mi progreso</h2>${ic('chart-no-axes-column',22)}</div>
 <div class="stats"><div class="ring" style="--p:${t.p}%"><div><strong>${t.p}%</strong><small>del banco</small></div></div>
 <div class="numbers">${[['Vistas',t.seen+' <em>/ '+all.length+'</em>','files'],['Precisión',t.rate,'target'],['Sesiones',myRuns().length,'history']].map(([x,y,z])=>`<div>${ic(z,17)} ${x}<b>${y}</b></div>`).join('')}</div></div>
 ${btn('Ver estadísticas '+ic('arrow-right',16),'progress()','textlink full')}</article>`
}
function domainRows(report=false){
 return dom.slice(1).map((name,j)=>{let d=j+1,ls=pool(d),t=stats(ls);if(!ls.length)return ""
 const peso=!report&&subjects[area].peso?.[j]
 return `<button class="domain" onclick="configure(${d})">${domBadge(d)}<div class="domainText"><b>${name}</b><small>${report?t.seen+' de '+ls.length+' vistas · Precisión '+t.rate:subjects[area].temas[j]}</small></div>${report?`<div class="track" aria-hidden="true"><div style="width:${t.p}%"></div></div><span class="dpct">${t.p}%</span>`:`<span class="cuota">${peso?`<b>${peso}</b> de 60`:`<b>${ls.length}</b> para practicar`}</span>`}${ic('chevron-right',18)}</button>`}).join('')
}
function home(){
 try{localStorage.setItem('aula-entrada','1')}catch{}
 document.title='Aula ECEP · '+(isOwn()?nombre(planId()):shortName(area))
 if(isOwn())return ownHome()
 let t=stats(),s=data.s
 page('home',`${courseIntro()}
 ${s?`<div class="card resume">${ic('history')}<div><b>${shortName(courseOf(s.ids[0]))} · ${esc(s.title)} en curso</b><small>Pregunta ${s.pos+1} de ${s.ids.length} ${s.end?'· El tiempo sigue corriendo':''}</small></div>${btn('Continuar '+ic('arrow-right',16),'quiz()','primary')}</div>`:''}
 ${planCard()}
 <div class="layout">
 <div class="stack"><section class="card domains"><div class="secthead"><div><h2>Qué entra en la prueba</h2><p>Toca un dominio para practicarlo.${subjects[area].peso?subjects[area].estimado?' La cantidad de preguntas es una estimación.':' La cantidad de preguntas es la de la forma 2024.':''}</p></div></div>${Refuerzo.acceso(area)}${domainRows()}<button class="domain" onclick="calculatePractice()">${badge(1)}<div class="domainText"><b>${dataTitle()}</b><small>${subjects[area].observa||'Practica la lectura de datos paso a paso'}</small></div>${ic("chevron-right",18)}</button></section>${nationalCard(cursoDe(area)[0])}</div>
 <aside><section class="card review"><h2>Repaso inteligente</h2>
 <button class="shortcut" onclick="reviewToday()"><span class="square c1">${ic('calendar-days',20)}</span>Repaso de hoy<span class="num">${dueToday().length}</span>${ic('chevron-right',17)}</button>
 ${[['Mis errores',t.errors.length,'rotate-ccw','errors'],['Guardadas',myMarks().length,'bookmark','saved']].map(([label,num,icon,k],j)=>`<button class="shortcut" onclick="special('${k}')"><span class="square ${j?'c7':'coral'}">${ic(icon,20)}</span>${label}<span class="num">${num}</span>${ic('chevron-right',17)}</button>`).join('')}</section>${progressCard()}${resourcesCard()}
 <section class="tip"><div class="row">${ic('lightbulb',22)}<b>Consejo de estudio</b></div><p>${t.errors.length?'Antes de reintentar, explica con tus palabras qué dato del enunciado cambia la respuesta.':subjects[area].consejo?subjects[area].consejo:area!==89?'Anota primero qué se pide. Contrasta la unidad del resultado con la de cada alternativa.':'Al calcular remuneraciones, separa los haberes imponibles de las asignaciones antes de aplicar los descuentos.'}</p>${btn(t.errors.length?'Repasar errores '+ic('arrow-right',16):area!==89?'Resolver un caso ': 'Practicar remuneraciones '+ic('arrow-right',16),t.errors.length?"special('errors')":area!==89?'calculatePractice()':'salary()','textlink')}</section></aside></div>`)
 fillPlan()
}
function choice(x,v){return `<option value="${v}">${x}</option>`}
function checkActive(fn){
 if(!data.s)return fn()
 modal('Hay una sesión en curso',`<p>Puedes continuarla o iniciar otra. Si la reemplazas, perderás las respuestas sin corregir. Los aciertos y errores ya comprobados se conservan.</p><div class="actions">${btn('Reemplazar sesión','replace()','outline')}${btn('Continuar sesión','quiz()','primary')}</div>`)
 window.replace=fn
}
function exam(){
 const mb=!!subjects[area].exam,pdf=conPdf(area)
 checkActive(()=>modal(mb?'Ponte a prueba':'Simulacro completo',`${pdf?'<p id="conHoja">Las 60 preguntas de 2024 se leen en el cuadernillo oficial y se responden en una hoja al lado, sin cronómetro. Puedes dejarla a medias. Al entregarla verás la explicación de cada clave.</p>':''}<div id="conReloj"${pdf?' hidden':''}><p>60 preguntas de los ${['','','','tres','cuatro','cinco','seis','siete'][dom.length-1]} dominios. Tendrás 2 horas y 30 minutos. Podrás marcar preguntas y modificar tus respuestas hasta entregar.</p><div class="notice">${ic('clock-3')}<div>La corrección se muestra al final. El tiempo sigue corriendo si sales y la prueba se entrega al agotarse.</div></div></div>
 ${mb?`<label>Qué prueba quieres rendir<select id="origin"${pdf?` onchange="$('#conHoja').hidden=!($('#conReloj').hidden=this.value==='2024')"`:''}>${choice('Prueba oficial 2024 completa','2024')}${choice('Simulacro con preguntas propias','propia')}</select></label><small>${pdf?'':'La oficial es la última forma liberada e incluye cinco casos con reservas, que se comentan en la corrección. Responde sin calculadora. '}El simulacro propio reparte los temas como la prueba de 2024 y muestra primero lo que no has visto.</small>`:`<label>Origen de las preguntas<select id="origin">${choice('Formas oficiales CPEIP 2017–2024','formas')}${choice('Todo el banco, incluida la práctica','all')}</select></label>
 <small>Todas las formas usan la clave oficial del CPEIP. Usa los datos y normas de cada año. Se excluyen los casos con reservas. El reparto por dominio es orientativo.</small>`}${btn('Comenzar ahora '+ic('arrow-right',18),'startExam()','primary wide')}`))
}
function shuffle(ids){let a=[...ids];for(let k=a.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[a[j],a[k]]=[a[k],a[j]]}return a}
function startExam(){
 const plan=subjects[area].exam
 if(plan&&$('#origin').value==='2024'&&conPdf(area))return openSheet('2024-'+area)
 if(plan&&$('#origin').value==='2024')return start(all.filter(i=>bank[i].src==='2024'),'Prueba oficial 2024',true)
 if(plan)return start(shuffle(Object.entries(plan).flatMap(([n,q])=>shuffle(topicIds(area,n).filter(i=>bank[i].src==='propia')).sort((i,j)=>Number(!!data.log[i])-Number(!!data.log[j])).slice(0,q))),'Simulacro',true)
 let ls=all.filter(i=>!bank[i].caution&&($('#origin').value==='all'||bank[i].src!=='nueva'))
 let ids=[8,6,4,21,4,5,12].flatMap((n,j)=>shuffle(pool(j+1,ls)).slice(0,n))
 ids.push(...shuffle(ls.filter(i=>!ids.includes(i))).slice(0,60-ids.length))
 start(shuffle(ids),'Simulacro',true)
}
function configure(d=0){
 checkActive(()=>{modal(d?'Práctica por dominio':'Práctica rápida',`<p>Recibe una explicación después de cada respuesta. Puedes usar pistas y avanzar a tu ritmo.</p>
 <label>Dominio<select id="dom" onchange="counts()">${dom.map((v,j)=>!j||pool(j).length?choice(v,j):'').join('')}</select></label>
 <label>Origen<select id="origin" onchange="counts()">${choice('Todas las preguntas','')}${originOptions()}</select></label>
 <label>Preguntas<select id="n"></select></label>
 <label class="flexcheck"><input type="checkbox" id="first" checked> Priorizar preguntas que aún no he visto</label>${btn('Comenzar práctica '+ic('arrow-right',18),'train()','primary wide')}`)
 $('#dom').value=d;counts()})
}
function selection(){return pool($('#dom').value).filter(i=>$('#origin').value?bank[i].src===$('#origin').value:!bank[i].consulta)}
function counts(){
 let n=selection().length
 $('#n').innerHTML=[5,10,20,40].filter(v=>v<n).map(v=>choice(v+' preguntas',v)).join('')+choice(n?'Todas ('+n+')':'Sin preguntas',n)
 $('#n').value=Math.min(10,n);dlg.querySelector('.wide').disabled=!n
}
function train(){
 let ids=shuffle(selection())
 if($('#first').checked)ids.sort((i,j)=>Number(!!data.log[i])-Number(!!data.log[j]))
 start(ids.slice(0,+$('#n').value),+$('#dom').value?'Dominio '+$('#dom').value:'Práctica rápida')
}
function salary(){checkActive(()=>start(shuffle([17,18,19,20,31,68,70,71,72,76,145,146,147,148,149,150,151,195,240,241]).slice(0,10),'Remuneraciones'))}
function special(k){
 const errors=k==='errors',ids=errors?stats().errors:myMarks()
 if(!ids.length)return modal(errors?'Sin errores pendientes':'Sin preguntas guardadas',`<p>${errors?'Aquí aparecerán las preguntas que respondas mal. Saldrán de esta lista cuando las aciertes.':'Usa el marcador de una pregunta para guardarla y volver a estudiarla aquí.'}</p>${btn('Explorar preguntas','library()','primary wide')}`)
 library(k)
}
function start(ids,title,timed=false){
 if(!ids.length)return
 data.s={ids,title:area===89?title:shortName(area)+" - "+title,pos:0,a:{},cut:{},hint:{},done:{},end:timed?Date.now()+9000000:null,started:Date.now()}
 save();quiz()
}
function stem(q){
 if(q.blocks)return structuredStem(q)
 let out=[],block=[],tab=false
 function flush(){
  if(!block.length)return
  if(tab){let len=Math.min(...block.map(x=>x.search(/\S/))),lines=block.map(x=>x.slice(len))
   if(lines.length>1&&lines.every(x=>x.trim().split(/\s{2,}/).length===2)){
    out.push('<div class="gridtable">'+lines.map(x=>x.trim().split(/\s{2,}/).map(v=>'<span>'+esc(v)+'</span>').join('')).join('')+'</div>')
   }else out.push('<pre tabindex="0">'+esc(lines.join('\n'))+'</pre>')
  }else out.push('<p>'+esc(block.map(x=>x.trim()).join(' '))+'</p>')
  block=[]
 }
 q.raw.forEach(x=>{if(!x.trim()){if(!tab)flush();return}
  const istab=/\S {3,}\S/.test(x)||x.search(/\S/)>9
  if(tab!==istab)flush();tab=istab;block.push(x)
 });flush()
 return '<div class="stem">'+out.join('')+'</div>'
}
function saveButton(i){
 return btn(ic(mark(i)?'bookmark-check':'bookmark',21),`toggleMark(${i})`,'round flag '+(mark(i)?'marked':''),mark(i)?'Quitar de guardadas':'Guardar pregunta')
}
function toggleMark(i){
 data.marks=mark(i)?data.marks.filter(x=>x!==i):[...data.marks,i];save()
 if(view==='quiz')quiz(false);else if(view==='detail')showDetail(false);else if(view==='guia')pintaOficial();else paintBank()
}
function response(i,a,study=false){
 const q=bank[i],ok=correct(i,a),empty=a==null,k=ans(i)
 let distractor=q.why?.[a]||''
 if(!distractor&&!empty&&!ok&&!q.caution&&q.opts.every(x=>/^\$[\s\d.]+$/.test(x))){
 let amount=j=>Number(q.opts[j].replace(/[^0-9]/g,'')),delta=amount(a)-amount(k)
 if(delta)distractor='Tu resultado queda $'+Math.abs(delta).toLocaleString('es-CL')+' por '+(delta>0?'encima':'debajo')+' de la clave. Compara esa diferencia con las partidas del cálculo.'
 }
 let title=study?'Solución':empty?'Sin responder':ok?'¡Correcto!':'Revisa tu respuesta'
 if(q.caution&&!study)title=empty?'Sin responder':ok?'Coincide con la clave':'Difiere de la clave'
 return `<section class="feedback" id="feedback" aria-live="polite" tabindex="-1">
 <div class="resTitle ${ok||study?'green':'red'}">${ic(ok||study?'circle-check':'circle-alert',23)} ${title}</div>
 <h3>${q.caution?'Clave del banco':'Respuesta correcta'} · ${q.key}</h3><p>${optionBody(q,k)}</p>
 ${!empty&&!ok?`<div class="wrong"><b>Elegiste ${letters[a]}</b>${q.choices?'':' · '}${optionBody(q,a)}${distractor?`<div style="margin-top:5px">${mate(distractor)}</div>`:''}</div>`:''}
 ${explanation(q)}
 <div class="remember">${ic('lightbulb',20)}<div><b>Para recordarlo</b><p>${mate(q.hint)}</p></div></div>
 ${q.caution?`<small class="caution">Caso con reservas. La clave original se conserva para estudiar sus supuestos${q.anio?'':' y se excluye del simulacro'}.</small>`:''}
 ${sourceNote(q)}</section>`
}
function options(i,a,lock,cut=[],study=false){
 return '<div class="opts">'+bank[i].opts.map((x,j)=>{
 const yes=lock&&ans(i)===j,no=lock&&!study&&a===j&&!yes
 return `<div class="opt ${yes?'yes':no?'no':a===j?'picked':!lock&&cut.includes(j)?'cut':''}"><button class="option" aria-pressed="${a===j}" ${lock?'disabled':''} onclick="pick(${j})"><span class="letter">${letters[j]}</span><span>${optionBody(bank[i],j)}</span>${yes||no?ic(yes?'circle-check':'circle-x',20):''}</button>${lock?'':btn(ic(cut.includes(j)?'rotate-ccw':'x',16),'strike('+j+')','strike',(cut.includes(j)?'Restituir ':'Descartar ')+letters[j])}</div>`
 }).join('')+'</div>'
}
function current(){let s=data.s;return s?.ids[s.pos]}
function quiz(top=true){
 const s=data.s;if(!s)return home()
 if(courseOf(s.ids[0])!==area)setCourse(courseOf(s.ids[0]))
 view='quiz';dlg.close()
 let i=current(),q=bank[i],a=s.a[i],lock=s.done[i],end=s.pos===s.ids.length-1,count=Object.keys(s.a).length
 const at=s.pos+1+' de '+s.ids.length
 $('header').innerHTML=`<div class="wrap top quizhead">${btn(ic('arrow-left')+'Inicio','home()','plain')}<b>${s.title}</b>${syncBtn()}${s.end?'<b id="clock"></b>':btn(ic('pause',16)+'Salir y guardar','home()','plain pause')}</div>`
 $('footer').innerHTML=''
 main.innerHTML=`<div class="quizLayout"><article class="card question"><div class="spread"><span class="tag">Pregunta ${at}</span><div class="row">${btn(ic('grid-3x3',18),'mapDialog()','round mapToggle','Navegar preguntas')}${saveButton(i)}</div></div>
 <div class="sub">${bank[i].d} · ${dom[D(i)]} &nbsp; / &nbsp; ${q.id}</div>
 ${q.caution?'<small class="caution">Caso con reservas · Revisa los supuestos de la clave al comprobar.</small>':''}
 ${stem(q)}
 ${!s.end&&!lock?btn(ic('lightbulb',17)+(s.hint[i]?'Ocultar pista':'Ver pista'),'hint()','textlink hintbtn')+(s.hint[i]?'<div class="hint">'+mate(q.hint)+'</div>':''):''}
 ${options(i,a,lock,s.cut[i])}
 ${lock?response(i,a):''}
 <div class="spread controls">${btn(ic('arrow-left',17)+'Anterior','go(-1)','plain back')}
 <div class="row">${!s.end&&!lock?btn(end?'Finalizar':'Saltar',end?'finish()':'go(1)','plain')+btn('Comprobar','check()','primary validate'):btn((end?'Finalizar':'Siguiente')+ic('arrow-right',17),end?'finish()':'go(1)','primary')}</div></div>
 <button class="mobileFinish textlink" onclick="finish()">Terminar sesión</button></article>
 <aside class="card map">${mapHTML()}<small>${s.end?'Puedes cambiar tus respuestas hasta entregar.':'Comprueba cada respuesta para ver su explicación.'}</small>${btn(s.end?'Entregar simulacro':'Terminar práctica','finish()','outline wide')}</aside></div>`
 $('.back').disabled=s.pos===0
 if($('.validate'))$('.validate').disabled=a==null
 if(top)move()
 tick()
}
function mapHTML(){
 let s=data.s,c=Object.keys(s.a).length,n=s.ids.length
 return `<div class="spread"><h2>Preguntas</h2><b>${c} / ${n}</b></div><div class="track"><div style="width:${pct(c,n)}%"></div></div>
 <div class="mapgrid">${s.ids.map((i,j)=>btn(j+1,'jump('+j+')',(j===s.pos?'here ':'')+(s.done[i]?correct(i,s.a[i])?'pass':'fail':s.a[i]!=null?'filled':'')+(mark(i)?' flagged':''))).join('')}</div><div class="legend"><i></i>Guardada <span></span>Actual</div>`
}
function mapDialog(){modal('Navegación',mapHTML())}
function jump(j){let s=data.s;if(j<0||j>=s.ids.length)return;s.pos=j;save();quiz()}
function go(step){jump(data.s.pos+step)}
function hint(){let s=data.s,i=current();s.hint[i]=!s.hint[i];save();quiz(false);if(s.hint[i])$('.hint').scrollIntoView({block:'nearest'})}
function pick(j){let s=data.s,i=current();if(s.done[i])return;s.cut[i]=(s.cut[i]||[]).filter(x=>x!==j);s.a[i]=j;save();quiz(false)}
function strike(j){
 let s=data.s,i=current(),ls=s.cut[i]||[]
 s.cut[i]=ls.includes(j)?ls.filter(x=>x!==j):[...ls,j]
 if(s.a[i]===j)delete s.a[i];save();quiz(false)
}
function anotar(i,a){const l=data.log[i]||{ok:0,count:0};l.last=correct(i,a);l.ok+=Number(l.last);l.count++;data.log[i]=schedule(l)}
function record(i){anotar(i,data.s.a[i]);data.s.done[i]=true}
function check(){
 const s=data.s,i=current();if(s.end||s.done[i]||s.a[i]==null)return
 record(i);save();quiz(false)
 if($('#feedback')){ $('#feedback').focus({preventScroll:true});$('#feedback').scrollIntoView({block:'nearest'})}
}
function finish(){
 let s=data.s,left=s.ids.length-Object.keys(s.a).length
 modal(s.end?'¿Entregar simulacro?':'¿Finalizar práctica?',`<p>${left?'Te quedan '+left+' sin responder. Se contarán como omitidas y podrás repasarlas al terminar.':'Respondiste todas las preguntas.'} Se corregirán todas tus elecciones y se guardará el resultado.</p><div class="actions">${btn('Volver','dlg.close()','outline')}${btn('Ver resultados','submitRun()','primary')}</div>`)
}
function tick(){
 let s=data.s;if(!s?.end)return
 let t=Math.ceil((s.end-Date.now())/1000)
 if(t<=0)return submitRun(true)
 if($('#clock'))$('#clock').textContent=[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(x=>String(x).padStart(2,'0')).join(':')
}
function submitRun(expired=false){
 let s=data.s;if(!s)return
 s.ids.forEach(i=>{if(!s.done[i]&&s.a[i]!=null)record(i)})
 let r={ids:s.ids,a:s.a,title:s.title,date:Date.now(),expired,hints:Object.keys(s.hint).length}
 data.runs.unshift(r);data.s=null;save();summary(0)
}
function grade(r,ls=r.ids){
 let ok=ls.filter(i=>correct(i,r.a[i])).length,miss=ls.filter(i=>r.a[i]==null).length,n=ls.length
 return {ok,miss,wrong:n-ok-miss,n,p:pct(ok,n),retry:ls.filter(i=>!correct(i,r.a[i]))}
}
let run,chosen='all'
function summary(n){
 run=data.runs[n];setCourse(courseOf(run.ids[0]));let r=run,g=grade(r);chosen='all'
 let areas=dom.slice(1).map((x,j)=>[j+1,grade(r,pool(j+1,r.ids))]).filter(([d,v])=>v.n).sort((a,b)=>a[1].p-b[1].p)
 let [weak,v]=areas[0]
 page('summary',`<div class="narrow">${btn(ic('arrow-left',16)+' Mi progreso','progress()','textlink')}<div class="title"><h1>Resultados</h1><span class="tag">${r.title}</span></div>
 <section class="card report">${r.expired?'<p class="caution">Se agotó el tiempo. Se guardaron las respuestas seleccionadas.</p>':''}
 <div class="row"><strong>${g.p}%</strong><div><b>${g.ok} de ${g.n} correctas</b><small>${g.wrong} incorrectas · ${g.miss} omitidas · ${r.hints||0} con pista</small></div></div>
 <p>${g.retry.length?'Conviene reforzar <b>'+dom[weak]+'</b>. Acertaste '+v.ok+' de '+v.n+' en este dominio. Revisa primero «'+esc(bank[v.retry[0]].topic)+'».':'¡Acertaste todas! Sigue con otro dominio para ampliar tu práctica.'}</p>
 ${g.retry.length?btn(ic('rotate-ccw',17)+'Reintentar errores y omisiones ('+g.retry.length+')','retry()','primary'):btn('Nueva práctica','configure()','primary')}
 <details><summary>Desglose por dominio</summary>${areas.map(([d,v])=>`<p class="spread">${dom[d]} <b>${v.ok}/${v.n}</b></p>`).join('')}</details></section>
 <div class="spread"><h2>Revisar respuestas</h2><select id="rf" onchange="showReview()">${choice('Todas','all')}${choice('Errores y omisiones','retry')}${choice('Guardadas','saved')}</select></div><div id="reviewList"></div></div>`,2)
 showReview()
}
function retry(){let ids=grade(run).retry;checkActive(()=>start(shuffle(ids),'Repaso de sesión'))}
function showReview(){
 chosen=$('#rf').value
 subset=run.ids.filter(i=>chosen==='all'||(chosen==='saved'?mark(i):!correct(i,run.a[i])))
 $('#reviewList').innerHTML=subset.map((i,j)=>`<button class="resultline" onclick="readQuestion(${j},true)">${ic(run.a[i]==null?'circle-help':correct(i,run.a[i])?'circle-check':'circle-x')}<div><b>${run.ids.indexOf(i)+1}. ${esc(bank[i].topic)}</b><small>Tu respuesta · ${letters[run.a[i]]||'Omitida'} &nbsp; Clave · ${bank[i].key}</small></div>${ic('chevron-right')}</button>`).join('')||'<p>No hay preguntas para este filtro.</p>'
}
function progress(){
 let t=stats()
 page('progress',`<div class="spread"><h1>Mi progreso · ${shortName(area)}</h1>${btn(ic('save',17)+(linkState?'Gestionar sincronización':'Conectar dispositivos'),'account()','primary')}</div><p>La precisión considera todos tus intentos corregidos. Las omisiones solo afectan el resultado de la sesión.</p>
 <div class="layout proglayout"><section class="card domains"><div class="secthead"><h2>Avance por dominio</h2><small>Preguntas vistas</small></div>${domainRows(true)}</section>
 <aside>${progressCard()}${sheetsHistory()}<section class="card history"><h2>Sesiones terminadas</h2>${myRuns().map(({r,index:j})=>`<button onclick="summary(${j})" class="resultline"><div><b>${r.title}</b><small>${new Date(r.date).toLocaleDateString('es-CL')} · ${r.ids.length} preguntas</small></div><b>${grade(r).p}%</b>${ic('chevron-right',16)}</button>`).join('')||'<p>Cuando termines tu primera práctica, aquí podrás revisar tus respuestas.</p>'}</section>
 ${btn(ic('trash-2',15)+'Borrar historial de todas las áreas','resetData()','plain')}</aside></div>`,2)
 $('.prog .full').outerHTML=btn('Repasar errores ('+t.errors.length+') '+ic('arrow-right',16),"special('errors')",'textlink full')
}
function resetData(){
 modal('¿Borrar todo el historial?',`<p>Se eliminarán tu plan, tus mapas, tus cuadernillos y resultados de todas las áreas, los marcadores y la sesión en curso ${linkState?'en todos tus dispositivos sincronizados':'de este navegador'}. Esta acción es irreversible.</p><div class="actions">${btn('Cancelar','dlg.close()','outline')}${btn('Borrar todo','erase()','danger')}</div>`)
}
function erase(){data=blank();save();home()}
function library(state='',back=false){
 if(!back)filter={d:0,term:'',s:'',state,page:0}
 page('bank',`<div class="spread"><h1>Banco · ${shortName(area)}</h1>${btn(ic('zap',18)+'Practicar selección','practiceFound()','primary fromBank')}</div>
 <p>Explora las soluciones sin afectar tus estadísticas o practica hasta 20 preguntas de tu selección.</p>
 <div class="filters"><div class="search">${ic('search',18)}<input type="search" placeholder="Buscar tema o pregunta" aria-label="Buscar" id="term" oninput="changeFilter()"></div>
 <select aria-label="Dominio" id="area" onchange="changeFilter()">${dom.map((v,j)=>!j||pool(j).length?choice(v,j):'').join('')}</select>
 <select aria-label="Origen" id="source" onchange="changeFilter()">${choice('Todos los orígenes','')}${originOptions()}</select>
 <select id="state" aria-label="Estado" onchange="changeFilter()">${choice('Todas','')}${choice('Guardadas','saved')}${choice('Mis errores','errors')}${choice('Sin ver','new')}${choice('Con reservas','caution')}</select></div><div id="results"></div>`,1)
 $('#area').value=filter.d;$('#term').value=filter.term;$('#source').value=filter.s;$('#state').value=filter.state;paintBank()
}
function changeFilter(){filter={d:$('#area').value,s:$('#source').value,state:$('#state').value,term:$('#term').value,page:0};paintBank()}
const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ')
function paintBank(){
 let f=filter,term=norm(f.term).trim()
 subset=pool(f.d).filter(i=>{
  let q=bank[i]
  return (!f.s||q.src===f.s)&&(!f.state||({saved:mark(i),errors:data.log[i]?.last===false,new:!data.log[i],caution:q.caution})[f.state])&&(!term||norm(llano([q.id,q.topic,...q.raw,...q.opts].join(' '))).includes(term))
 })
 $('.fromBank').disabled=!subset.length
 let n=subset.length,total=Math.ceil(n/12)
 f.page=Math.max(0,Math.min(total-1,f.page))
 $('#results').innerHTML=`<div class="spread"><small>${n} preguntas</small>${btn('Limpiar filtros','library()','textlink')}</div><section class="card banklist">${subset.slice(f.page*12,f.page*12+12).map((i,j)=>{
 let q=bank[i]
 return `<div class="item"><button class="itembtn" onclick="readQuestion(${f.page*12+j})">${domBadge(D(i))}<div><small>${q.id} · D${D(i)} ${q.caution?'· Con reservas':''}</small><b>${esc(q.topic)}</b><span>${esc(llano(q.raw.join(' ')).replace(/\s+/g,' ').slice(0,175))}</span></div></button>${saveButton(i)}</div>`
 }).join('')||'<p class="empty">No se encontraron preguntas. Prueba con otro filtro.</p>'}</section>${total>1?`<div class="pager">${btn(ic('chevron-left'),'paginate(-1)','round prev','Anterior')}${f.page+1} de ${total}${btn(ic('chevron-right'),'paginate(1)','round next','Siguiente')}</div>`:''}`
 if(total>1){$('.prev').disabled=!f.page;$('.next').disabled=f.page===total-1}
}
function paginate(j){filter.page+=j;paintBank();move()}
function practiceFound(){let ids=shuffle(subset).slice(0,20);checkActive(()=>start(ids,'Práctica del banco'))}
let backY=0,rev=false
function readQuestion(j,r=false){
 backY=window.scrollY;idx=j;rev=r;detail=subset.slice();showDetail()
}
function showDetail(top=true){
 let i=detail[idx],q=bank[i],a=rev?run.a[i]:null
 let html=`<div class="narrow">${btn(ic('arrow-left',17)+(rev?'Resultados':'Banco de preguntas'),'returnDetail()','textlink')}
 <article class="card question"><div class="spread"><span class="tag">${q.id}</span>${saveButton(i)}</div><div class="sub">D${D(i)} · ${dom[D(i)]}</div>${stem(q)}${options(i,a,true,[],!rev)}${response(i,a,!rev)}
 <div class="spread controls">${btn(ic('arrow-left',16)+'Anterior','detailStep(-1)','plain aback')} <small>${idx+1} de ${detail.length}</small>${btn('Siguiente'+ic('arrow-right',16),'detailStep(1)','primary anext')}</div></article></div>`
 if(top)page('detail',html,rev?2:1);else main.innerHTML=html
 $('.aback').disabled=!idx;$('.anext').disabled=idx===detail.length-1
}
function detailStep(step){if(idx+step>=0&&idx+step<detail.length){idx+=step;showDetail()}}
function returnDetail(){
 if(rev){let n=data.runs.indexOf(run),old=chosen;summary(n);$('#rf').value=old;showReview()}
 else{filter.page=Math.floor(idx/12);library('',true)}
 window.scrollTo(0,backY)
}
document.addEventListener('keydown',e=>{
 if(dlg.open||e.ctrlKey||e.metaKey||e.altKey||!['quiz','detail'].includes(view))return
 let k=e.key.toUpperCase(),j='ABCD1234'.indexOf(k),dev=k==='ARROWRIGHT'?1:k==='ARROWLEFT'?-1:0
 if(dev){e.preventDefault();view==='quiz'?go(dev):detailStep(dev)}
 else if(k==='M')toggleMark(view==='quiz'?current():detail[idx])
 else if(j>=0&&k.length===1&&view==='quiz')pick(j%4)
})
try{setCourse(localStorage.getItem('aula-area'))}catch{setCourse(89)}
bootSync();tick();setInterval(tick,500)
