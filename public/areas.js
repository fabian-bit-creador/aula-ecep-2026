'use strict'
// La numeración de las áreas coincide con la de las formas de 2020.
const subjects = {
  89: {name:'Administración', label:'Recursos Humanos', level:'Técnico-profesional', icon:'users-round',workshop:'Sueldos, finiquitos e impuestos',
   about:'Contratos, sueldos, término de contrato y seguridad de las personas en la empresa, y cómo enseñarlos.',
   temas:['Información contable, IVA, indicadores e importaciones','Atención de clientes, objetivos y planificación','Tipos de sociedad, estructuras y trámites','Contratos, liquidaciones, cesantía y finiquitos','Selección, capacitación y seguridad laboral','Reciclaje, energía, seguridad y uso de TIC','Currículum, estrategias y evaluación'],
   // Estimación propia a partir de las formas liberadas. El CPEIP no publica el reparto.
   peso:[8,6,4,21,4,5,12],estimado:true},
  88: {name:'Administración', label:'Logística', level:'Técnico-profesional', icon:'truck',
   about:'Recibir, almacenar y despachar productos, con la contabilidad que los acompaña, y cómo enseñarlo.',
   temas:['Información contable y gestión tributaria','Atención de clientes y planificación','Planificación e ingreso de productos al almacén','Reposición, inventario, orden del almacén y pedidos','Despacho del pedido','Gestión de bodega y sustancias peligrosas','Sustentabilidad, disposición al trabajo y TIC','Currículum, estrategias y evaluación'],
   domains:['Contabilidad','Planificación','Recepción','Almacenamiento','Despacho','Gestión transversal de bodega','Competencias genéricas','Enseñanza y currículum']},
  26: {name:'Contabilidad',level:'Técnico-profesional',icon:'wallet',
   about:'Registrar operaciones, preparar estados financieros y formalizar proyectos de empresa, y cómo enseñarlo.',
   temas:['Plan de cuentas, registros, tributación y estados financieros','Formalización de la empresa y flujos de caja','Clientes internos y externos','Sustentabilidad, disposición al trabajo y TIC','Currículum, estrategias y evaluación'],
   domains:['Proceso contable','Proyectos de empresa','Atención de clientes','Competencias genéricas','Enseñanza y currículum']},
  66: {name:'Matemática',short:'Matemática Básica',level:'Básica',icon:'triangle',
   about:'Resolver problemas de números, álgebra, geometría y datos, y decidir cómo enseñarlos en Básica.',
   temas:['Fracciones, enteros, proporciones, porcentajes y potencias','Patrones, expresiones, ecuaciones y funciones','Figuras, áreas, volúmenes y transformaciones','Gráficos, medidas de resumen y probabilidad','Actividades, errores de estudiantes y evaluación'],
   peso:[10,10,13,9,18],domains:['Números','Álgebra','Geometría','Datos y azar','Enseñanza-aprendizaje de la Matemática'],icons:['calculator','variable','triangle','chart-pie','graduation-cap'],
   // Preguntas del simulacro por subdominio, según el reparto de la forma 2024.
   exam:{'1.1':3,'1.2':4,'1.3':3,'2.1':3,'2.2':3,'2.3':4,'3.1':4,'3.2':6,'3.3':3,'4.1':5,'4.2':4,'5.1':11,'5.2':3,'5.3':4},datos:'Gráficos, tablas y figuras',workshop:'Fracciones, ecuaciones, áreas y azar'},
  63: {name:'Lenguaje y Comunicación',short:'Lenguaje Básica',level:'Básica',icon:'scroll-text',
   about:'Leer con atención textos literarios e informativos, escribir con coherencia y ortografía, y decidir cómo enseñarlo en Básica.',
   temas:['Géneros, narradores, poemas, cómics, prensa, gráficos y afiches','Cohesión, conectores, tildes, letras y expresión oral','Actividades, errores de estudiantes y evaluación'],
   peso:[31,11,18],domains:['Lectura','Escritura y comunicación oral','Enseñanza-aprendizaje de Lenguaje y Comunicación'],icons:['book-open','pen-line','graduation-cap'],
   exam:{'1.1':19,'1.2':12,'2.1':5,'2.2':6,'3.1':10,'3.2':3,'3.3':5},datos:'Cómics, gráficos y tablas',observa:'Practica cómo leer imágenes, gráficos y tablas',
   consejo:'Lee la pregunta antes que el texto. Así sabes qué buscar: un género, un propósito, una figura o un error.'},
  65: {name:'Ciencias Naturales',short:'Ciencias Básica',level:'Básica',icon:'leaf',
   about:'Explicar cómo funcionan los seres vivos, la materia, la energía y la Tierra, diseñar experimentos y decidir cómo enseñarlo en Básica.',
   temas:['Célula, sistemas del cuerpo, defensas, nutrición y sexualidad','Fotosíntesis, poblaciones y uso de especies','Átomo, gases y separación de mezclas','Peso, fuerzas, calor y circuitos','Suelos, océanos, placas y erosión','Variables, diseños experimentales y mejoras','Actividades, errores de estudiantes y evaluación'],
   peso:[15,3,5,10,4,5,18],domains:['Seres vivos','Organismo y ambiente','Materia','Fuerza y energía','Tierra','Razonamiento científico','Enseñanza de las Ciencias Naturales'],icons:['users-round','leaf','atom','zap','layers','search','graduation-cap'],
   exam:{'1.1':3,'1.2':6,'1.3':3,'1.4':3,'2.1':1,'2.2':2,'3.1':5,'4.1':3,'4.2':7,'5.1':4,'6.1':5,'7.1':9,'7.2':5,'7.3':4},datos:'Experimentos, gráficos y esquemas',observa:'Practica cómo leer experimentos, gráficos y esquemas',
   workshop:'Peso, energía, gases y circuitos',
   consejo:'Ante un experimento, anota qué se cambia, qué se mide y qué se mantiene igual. Con eso se responden muchas preguntas.'},
  12: {name:'Matemática',short:'Matemática Media',level:'Media',icon:'variable',
   about:'Funciones, ecuaciones, geometría, vectores y probabilidad, y cómo enseñarlos en Media.',
   temas:['Sistemas numéricos, potencias, raíces y logaritmos','Funciones, ecuaciones, inecuaciones y sistemas','Circunferencia, semejanza, cuerpos y vectores','Estadística y probabilidad','Estrategias, aprendizaje y evaluación'],
   domains:['Números','Álgebra','Geometría','Datos y azar','Enseñanza de la Matemática'],icons:['calculator','variable','triangle','chart-pie','graduation-cap']},
  20: {name:'Física',level:'Media',icon:'atom',
   about:'Universo, movimiento, electricidad, luz y núcleo atómico, y cómo enseñarlos en Media.',
   temas:['Origen y evolución del Universo y del sistema solar','Movimiento, fuerzas, cuerpos rígidos y fluidos','Cargas, corriente, luz y ondas','Estructura y procesos del núcleo','Habilidades de investigación científica','Estrategias, aprendizaje y evaluación'],
   domains:['Tierra y universo','Mecánica clásica','Electromagnetismo y óptica','Núcleo atómico','Razonamiento científico','Enseñanza de la Física']}
}
const priority=[89,88,26,66,63,65,12,20]
let area=89, all=[], dom=[]
const courseOf=i=>bank[i]?.subject||89
const shortName=code=>subjects[code].label||subjects[code].short||subjects[code].name
const areaList=()=>priority.slice(0,-1).map(shortName).join(', ')+' y '+shortName(priority.at(-1))
// Color del dominio con el ícono propio de la asignatura, si lo tiene.
const domBadge=d=>badge(d,subjects[area].icons?.[d-1])
const myMarks=()=>data.marks.filter(i=>courseOf(i)===area)
const myRuns=()=>data.runs.map((r,index)=>({r,index})).filter(({r})=>courseOf(r.ids[0])===area)
function setCourse(code){
 if(!priority.includes(+code))code=89
 area=+code
 all=bank.map((q,i)=>i).filter(i=>courseOf(i)===area)
 dom=area===89?originalDomains:['Todos los dominios',...subjects[area].domains]
 pintaArea()
 try{localStorage.setItem('aula-area',String(area))}catch{}
 document.title='Aula ECEP · '+shortName(area)
}
// Cada asignatura tiene un color. Los valores están en style.css, en [data-area].
function pintaArea(){document.documentElement?.setAttribute('data-area',isOwn()?'propia':area)}
function useCourse(code){own=false;setCourse(code);home()}
// Pauta comentada: la pregunta oficial se lee en el PDF y aquí solo están la clave y la explicación.
const conPdf=code=>bank.some(q=>q.subject===code&&q.consulta)
function originOptions(){
 return area===89?choice('CPEIP 2017–2023','oficial')+choice('Forma 2024','2024')+choice('Práctica adicional','nueva'):subjects[area].exam?choice(conPdf(area)?'Prueba oficial 2024, con el PDF':'Prueba oficial 2024','2024')+choice('Preguntas propias','propia'):choice('Adaptaciones 2020','adaptada')
}
function switcher(){
 const id=planId(),aparte=id&&!subjects[curso(id)[3]]
 return `<div class="courses" role="group" aria-label="Asignaturas con preguntas explicadas">${aparte?`<button data-area="propia" aria-pressed="${isOwn()}" onclick="own=null;home()"><i>${ic('book-open',19)}</i><span>${esc(nombre(id)+(curso(id)[2]==='Básica'?' Básica':''))}</span></button>`:''}${priority.map(code=>`<button data-area="${code}" aria-pressed="${area===code&&!isOwn()}" onclick="useCourse(${code})"><i>${ic(subjects[code].icon,19)}</i><span>${shortName(code)}</span></button>`).join('')}
 <button class="catalogLink" onclick="catalogScreen()"><i>${ic('library-big',19)}</i><span>Todas las áreas</span></button></div>`
}
// Portada de la asignatura: de qué trata y las cuatro formas de trabajarla, en orden.
function puertas(){
 const g=GUIAS[area],t=TALLERES[area],id=cursoDe(area)[0],n=all.filter(i=>!bank[i].consulta).length+' preguntas explicadas'
 return [
  g?['Estudia','Guía con '+Object.keys(g.tema).length+' temas','book-open','guia()']:['Revisa','Mapa del temario 2026','list-checks',`mapScreen('${id}')`],
  ['Practica',n,'zap','configure(0)'],
  t?['Calcula','Taller con '+Object.keys(t).length+' ejercicios','calculator','taller()']:[subjects[area].observa?'Observa':'Lee datos',dataTitle(),'chart-no-axes-column','calculatePractice()'],
  g?['Ponte a prueba',subjects[area].exam?'Prueba oficial 2024 o simulacro':'Simulacro de 60 preguntas','timer','exam()']:['Ponte a prueba','Cuadernillo de 2020','files',`openSheet('2020-${area}')`]]
}
function courseIntro(){
 const s=subjects[area],tp=[89,88,26].includes(area)
 return `${switcher()}<section class="portada"><div class="portadaTexto"><span class="portadaIcono">${ic(s.icon,30)}</span><div><h1>${s.label?s.name+', '+s.label:s.name}</h1><small>Educación ${tp?'Media Técnico Profesional':s.level}. Temario 2026</small></div><p>${s.about}</p></div>
 <ol class="puertas">${puertas().map(([x,y,i,f],j)=>`<li><button onclick="${f}"><span class="pasoN">${j+1}</span>${ic(i,24)}<b>${x}</b><small>${y}</small></button></li>`).join('')}</ol></section>`
}
function resourcesCard(){
 return `<section class="card review"><h2>Material oficial</h2><button class="shortcut" onclick="courseResources(${area})">${badge(2)}Temario 2026 y pruebas anteriores ${ic('chevron-right',17)}</button>
 <button class="shortcut" onclick="catalogScreen()">${badge(7)}Explorar las 91 áreas ${ic('chevron-right',17)}</button></section>`
}
function calculatePractice(){
 const ids=all.filter(i=>bank[i].blocks?.some(b=>Array.isArray(b)||b.svg)||bank[i].choices)
 checkActive(()=>start(shuffle(ids.filter(i=>!bank[i].caution)).slice(0,10),dataTitle()))
}
const dataTitle=()=>subjects[area].datos||'Tablas y operaciones'
// Preguntas de un indicador ('1.1-2') o de un subdominio completo ('1.1') que se resuelven sin abrir un PDF.
const topicIds=(code,k)=>bank.map((q,i)=>i).filter(i=>courseOf(i)===code&&!bank[i].consulta&&(bank[i].ind===k||bank[i].ind?.startsWith(k+'-')))
function practiceTopic(code,k){
 own=false;setCourse(code)
 checkActive(()=>start(shuffle(topicIds(code,k)).sort((i,j)=>Number(!!data.log[i])-Number(!!data.log[j])).slice(0,12),(k.includes('-')?'Indicador ':'Subdominio ')+k.replace('-','.')))
}
const figure=(f,tag='figure')=>`<${tag} class="figura">${f.svg}</${tag}>`
function matrix(rows,option=false){
 const wide=rows[0].length>=3,calendar=rows[0].length===7,breve=rows[0].length===3&&rows.slice(1).every(r=>r.every(v=>String(v).length<13))
 if(option){
  // A button may contain phrasing content only. Each value retains its heading on mobile.
  return `<span class="choiceTable" style="--cols:${rows[0].length}">${rows.slice(1).map(r=>`<span class="choiceLine">${r.map((v,j)=>`<span><small>${mate(rows[0][j])}</small>${mate(v||'—')}</span>`).join('')}</span>`).join('')}</span>`
 }
 return `<div class="tableWrap ${wide?'many':''} ${calendar?'calendar':''} ${breve?'breve':''}" tabindex="0" role="region" aria-label="Tabla de datos"><table><thead><tr>${rows[0].map(h=>'<th scope="col">'+mate(h)+'</th>').join('')}</tr></thead><tbody>${rows.slice(1).map(row=>'<tr>'+row.map(x=>'<td>'+mate(x)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`
}
// Pasaje para leer. [[ ]] destaca una parte y `verso` conserva la disposición del poema.
const pasaje=x=>`<blockquote class="cita ${x.verso?'verso':''}"><p>${esc(x.cita).replace(/\[\[(.+?)\]\]/g,'<mark>$1</mark>')}</p>${x.fuente?`<cite>${esc(x.fuente)}</cite>`:''}</blockquote>`
const enPdf=q=>`<div class="enPdf">${ic('file-text',20)}<div><b>Lee la pregunta ${q.ref} en la página ${q.pag} del PDF</b><p>Vuelve aquí para marcar tu respuesta y ver la explicación.</p>${officialLink(archive[paperFor(q)].paper,'Abrir el cuadernillo '+q.anio)}</div></div>`
function structuredStem(q){
 return '<div class="stem">'+(q.consulta?enPdf(q):'')+q.blocks.map(x=>Array.isArray(x)?matrix(x):x.cita?pasaje(x):x.svg?figure(x):'<p>'+mate(x)+'</p>').join('')+'</div>'
}
function optionBody(q,j){
 const c=q.choices?.[j]
 return c?.svg?figure(c,'span'):c?matrix(c,true):mate(q.opts[j])
}
function officialLink(id,label){
 return `<a class="textlink" href="https://drive.google.com/file/d/${id}/view" rel="noopener noreferrer" target="_blank">${esc(label)} ${ic('external-link',15)}</a>`
}
function paperFor(q){
 if(q.src==='propia')return ''
 if(q.subject)return (q.anio||2020)+'-'+q.subject
 const m=q.id.match(/^(?:Forma|ECEP) (20\d\d) · P(\d+)$/)
 return m?m[1]+'-'+(m[1]==='2017'?27:89):''
}
function sourceNote(q){
 const ref=paperFor(q),f=archive[ref]
 const repaso=q.ind&&GUIAS[q.subject]?btn(ic('book-open',16)+'Repasar en la guía',"guia('"+q.ind.split('-')[0]+"')",'textlink aGuia'):''
 if(q.src==='propia')return `<small>${src(q)}. Escrita a partir del indicador ${q.ind.replace('-','.')} del temario 2026.</small>${repaso?`<div class="docs">${repaso}</div>`:''}`
 return `<small>${esc(q.id)} · ${src(q)}</small>${f?`<div class="docs">${repaso}${officialLink(f.paper,'Cuadernillo '+ref.slice(0,4))}${officialLink(f.key,f.xlsx?'Pauta Excel':'Pauta de corrección')}</div>`:''}`
}
let catalogue,catSearch='',catLevel='',activeResource
async function loadCatalogue(){
 if(!catalogue){
  const res=await fetch('/temarios/index.json')
  if(!res.ok)throw Error()
  catalogue=await res.json()
 }
 return catalogue
}
function catalogError(){
 if(view==='catalog'||view==='resources')main.innerHTML=`<h2>El catálogo no se pudo abrir</h2><p>Comprueba tu conexión.</p>${btn('Reintentar','catalogScreen()','primary')}`
}
async function catalogScreen(){
 page('catalog','<p>Cargando temarios…</p>',3)
 try{await loadCatalogue()}catch{return catalogError()}
 if(view!=='catalog')return
 main.innerHTML=`<div class="spread intro"><div><h1>Asignaturas y especialidades</h1><p>Busca un temario de 2026 o practica con un cuadernillo de 2017 a 2024.</p></div>${btn('Volver al inicio','home()','outline')}</div>
 <div class="shelfTools"><div class="search">${ic('search',18)}<input type="search" id="catQ" placeholder="Buscar por nombre" aria-label="Buscar área" oninput="drawCatalog()"></div><select id="catL" aria-label="Nivel" onchange="drawCatalog()">${choice('Todos los niveles','')}${[...new Set(catalogue.map(x=>x.level))].map(x=>choice(x,x)).join('')}</select></div><div id="catResults"></div>`
 $('#catQ').value=catSearch;$('#catL').value=catLevel;drawCatalog()
}
function formRefs(c){
 return Object.keys(archive).filter(ref=>c.codes.includes(+ref.split('-')[1])).sort().reverse()
}
function drawCatalog(){
 catSearch=$('#catQ').value;catLevel=$('#catL').value
 const list=catalogue.map((c,i)=>({c,i})).filter(({c})=>(!catLevel||c.level===catLevel)&&norm(c.name+' '+c.level+' '+c.id.replaceAll('_',' ')).includes(norm(catSearch).trim()))
 list.sort((a,b)=>Number(!!subjects[b.c.codes[0]])-Number(!!subjects[a.c.codes[0]])||a.c.name.localeCompare(b.c.name,'es'))
 $('#catResults').innerHTML=`<p class="catalogCount">${list.length} de ${catalogue.length} áreas</p><div class="shelf">${list.map(({c,i})=>{
  const n=formRefs(c).length,code=c.codes[0],count=bank.filter(q=>(q.subject||89)===code).length
  return `<button class="card areaTile" ${count?`data-area="${code}"`:''} onclick="resourceScreen(${i})"><small>${count?ic(subjects[code].icon,18):''}${esc(c.level)}</small><b>${esc(c.name)}</b><span>${count?count+' preguntas explicadas · ':''}${n?n+' cuadernillos':'Temario 2026'}</span></button>`
 }).join('')||'<p>Prueba con otro nombre o nivel.</p>'}</div>
 <p class="catalogCount">${btn('Otras formas históricas y audios','legacyScreen()','textlink')}</p>`
}
function legacyScreen(){
 page('legacy',`<div class="narrow">${btn('Volver al catálogo','catalogScreen()','textlink')}<h1>Archivo histórico</h1><p>Educación especial · Discapacidad motora</p>${Object.keys(archive).filter(k=>k.endsWith('-83')).map(paperRow).join('')}<h2>Carpetas y audios</h2><p>En las formas que incluyen comprensión auditiva, usa el audio de tu cuadernillo y año.</p>${audioFolders()}</div>`,3)
}
function audioFolders(){
 const ids=["1L03bjHpBucUenzpjgsXkTf_fkpwRkxfU","1KRQtalGdrfjYFa-EWbVhoRT9QRWkTDOk","1curOaOZEhvCSWFeretaGl8NPE2LV4ga4","1pib8VVcXikEAZ0tF5z7ip4jsd7ym7UCi"]
 return `<div class="docs">${ids.map((id,i)=>`<a class="textlink" target="_blank" rel="noopener noreferrer" href="https://drive.google.com/drive/folders/${id}">Carpeta ${2017+i} ${ic('external-link',14)}</a>`).join('')}</div>`
}
async function courseResources(code){
 try{await loadCatalogue();resourceScreen(catalogue.findIndex(c=>c.codes[0]===code))}catch{modal('Catálogo','<p>No se pudo descargar el índice. Comprueba tu conexión.</p>')}
}
function paperRow(ref){
 const f=archive[ref],s=data.sheets?.[ref]
 return `<article class="card paperRow"><div><b>${ref.slice(0,4)} · ${esc(f.name.replace(/\.pdf$/i,''))}</b><div class="docs">${officialLink(f.paper,'Cuadernillo')}${f.key?officialLink(f.key,f.xlsx?'Pauta Excel':'Pauta'):''}</div>
 <small>${s?sheetStatus(ref):f.answers?f.answers.length+' preguntas':'Consulta manual. '+esc(f.review)}</small></div>
 ${f.answers?btn(s?.closed?'Resultados':s?'Continuar':'Responder',"openSheet('"+ref+"')",'outline'):''}</article>`
}
async function resourceScreen(i){
 const c=catalogue[i],code=c.codes[0],refs=formRefs(c)
 activeResource=i
 page('resources',`<div class="narrow resources">${btn(ic('arrow-left',16)+'Áreas','catalogScreen()','textlink')}
 <div class="intro"><small>${esc(c.level)}</small><h1>${esc(c.name)}</h1></div>
 <div class="acciones">${subjects[code]?btn('Ir a las preguntas explicadas','useCourse('+code+')','primary'):''}${planId()===c.id?btn('Abrir mi plan','planScreen()','outline'):btn('Crear mi plan',"createPlan('"+c.id+"')",subjects[code]?'outline':'primary')}${btn('Mapa de indicadores',"mapScreen('"+c.id+"')",'outline')}</div>
 <section class="card reading"><h2>Temario 2026</h2><div class="docs"><a href="${esc(c.url)}" class="textlink" rel="noopener noreferrer" target="_blank">PDF oficial ${ic('external-link',14)}</a><a class="textlink" download href="/temarios/${c.id}.txt">Descargar texto</a></div>
 <details><summary>Leer dominios e indicadores</summary><div id="programText">Cargando…</div></details></section>
 ${nationalCard(c.id)}
 <h2>Pruebas anteriores</h2><p>${refs.length?'Se conserva el formato del PDF original. Las menciones y los contenidos pueden variar entre años.':'Este temario no tiene cuadernillos asociados en la colección 2017–2024.'}</p>
 ${refs.map(paperRow).join('')}<details><summary>Carpetas y audios de 2017 a 2020</summary>${audioFolders()}</details></div>`,3)
 try{
  const r=await fetch('/temarios/'+c.id+'.txt')
  if(!r.ok)throw Error()
  const t=await r.text()
  if(view==='resources'&&i===activeResource)$('#programText').textContent=t
 }catch{if(view==='resources'&&i===activeResource)$('#programText').textContent='Consulta el PDF oficial.'}
}

function explanation(q){
 return `<div class="explain"><h3>${ic('book-open',19)}${esc(q.topic)}</h3>${q.steps?.length?'<ol class="worked">'+q.steps.map(step=>'<li>'+mate(step)+'</li>').join('')+'</ol>':'<p>'+mate(q.exp)+'</p>'}</div>`
}
