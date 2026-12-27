'use strict'
// Portada para quien llega por primera vez y tarjetas con los resultados nacionales.
const categorias={A:'Sobresaliente',B:'Sólido',C:'Básico',D:'Inicial'}
let hojaYear=2025, hojaGroup='', pickQ='', chosenCourse=null

// Reparte 100 burbujas por el método del mayor resto, para que siempre sumen 100.
function hundred(counts){
 const total=counts.reduce((a,b)=>a+b,0),exact=counts.map(n=>100*n/total),out=exact.map(Math.floor)
 const order=exact.map((x,i)=>[x-out[i],i]).sort((a,b)=>b[0]-a[0])
 for(let k=0,left=100-out.reduce((a,b)=>a+b,0);k<left;k++)out[order[k][1]]++
 return out
}
const hojaCounts=(year=hojaYear)=>(hojaGroup?informe.grupos[hojaGroup]:informe.nacional)[year]
function hojaLetters(){return hundred(hojaCounts()).flatMap((n,i)=>Array(n).fill('ABCD'[i]))}
function hojaText(){
 const now=hundred(hojaCounts()),low=now[2]+now[3],years=[2022,2023,2024,2025],prev=years.includes(hojaYear-1)&&hundred(hojaCounts(hojaYear-1)),before=prev&&prev[2]+prev[3]
 return `<b>${low} de cada 100 docentes quedaron en C o D${hojaGroup?' en '+informe.grupos[hojaGroup].nombre:''}.</b> ${prev?before===low?'Un año antes fue la misma proporción.':'Un año antes fueron '+before+'.':'Es el primer año del informe.'}`
}
function hojaKey(){
 const h=hundred(hojaCounts()),n=hojaCounts()
 return ['A','B','C','D'].map((l,i)=>`<li><i class="bub ${l}">${l}</i><span>${categorias[l]}<small>${n[i].toLocaleString('es-CL')} docentes</small></span><b>${h[i]}</b></li>`).join('')
}
function hoja(){
 return `<figure class="hoja"><figcaption><h2>Si 100 docentes rindieran la ECEP</h2><div class="hojaTools"><div class="years" role="group" aria-label="Año">${[2022,2023,2024,2025].map(y=>`<button aria-pressed="${y===hojaYear}" onclick="hojaSet(${y},hojaGroup)">${y}</button>`).join('')}</div>
 <select aria-label="Nivel" onchange="hojaSet(hojaYear,this.value)">${choice('Todo el país','')}${Object.entries(informe.grupos).map(([k,g])=>choice(g.nombre,k)).join('')}</select></div></figcaption>
 <div class="grilla" aria-hidden="true">${hojaLetters().map((l,i)=>`<i class="bub ${l}" style="--i:${i}">${l}</i>`).join('')}</div>
 <p id="hojaText" aria-live="polite">${hojaText()}</p><ul class="hojaKey">${hojaKey()}</ul>
 <small>${fuente('6, 7 y 11 a 19')}</small></figure>`
}
function hojaSet(year,group){
 hojaYear=year;hojaGroup=group
 const letters=hojaLetters()
 document.querySelectorAll('.grilla .bub').forEach((b,i)=>{b.className='bub quieta '+letters[i];b.textContent=letters[i]})
 document.querySelectorAll('.years button').forEach(b=>b.setAttribute('aria-pressed',+b.textContent===year))
 $('#hojaText').innerHTML=hojaText();$('.hojaKey').innerHTML=hojaKey()
}
const fuente=pages=>`Fuente: <a href="${informe.url}" target="_blank" rel="noopener noreferrer">Informe Nacional de Resultados ECEP 2025</a>, Docentemás, ${/ |,/.test(pages)?'páginas':'página'} ${pages}.`

// Lo que más costó en 2025 dentro de una asignatura.
function nationalCard(id){
 const x=informe.subdominios[id],p=informe.pedagogico[id]
 if(x){
  const rows=[...x.filas].sort((a,b)=>a[1]-b[1]),cells=mapas[id]?indicators(id):[]
  return `<section class="card nacional"><h2>Lo que más costó en 2025</h2><p>Porcentaje promedio de logro del país en cada subdominio de ${esc(completo(id))}, desde el más difícil.</p>
  <ul>${rows.map(([name,v,n])=>{const mine=n?cells.filter(c=>c.n===n):[]
   return `<li><span>${esc(name)}${mine.length&&mine.some(c=>c.level)?`<small>${subCount(mine)}</small>`:''}</span><div class="barra" aria-hidden="true"><i style="width:${v}%"></i></div><b>${decimal(v)} %</b></li>`}).join('')}</ul>
  <small>${fuente(String(x.pag))} Un porcentaje bajo indica contenidos que conviene estudiar antes.${x.nota?' '+x.nota:''}</small></section>`
 }
 if(p){
  const same=Object.entries(informe.pedagogico).filter(([k,v])=>curso(k)[2]===curso(id)[2]).map(([,v])=>v[1])
  const what=curso(id)[2]==='Especial'?'Respuestas educativas a las necesidades de tus estudiantes':'Enseñanza y aprendizaje de la '+(curso(id)[2]==='Técnico-profesional'?'especialidad':'asignatura')
  return `<section class="card nacional"><h2>Cómo le fue al país en tu prueba</h2><p>Para ${esc(nombre(id))} el informe publica solo el dominio pedagógico. En pruebas del mismo nivel va de ${decimal(Math.min(...same))} % a ${decimal(Math.max(...same))} %.</p>
  <ul><li><span>${what}</span><div class="barra" aria-hidden="true"><i style="width:${p[1]}%"></i></div><b>${decimal(p[1])} %</b></li></ul><small>${fuente(String(p[0]))}</small></section>`
 }
 return `<section class="card nacional"><h2>Resultados nacionales</h2><p>El informe de 2025 no publica porcentajes de logro para ${esc(nombre(id))}. Tu plan se ordena solo con las marcas de tu mapa.</p></section>`
}

// Buscador de asignatura.
const alias=[[/parvularia/,'parvulos kinder educadora nt1 nt2 sala cuna'],[/^educacion_especial/,'diferencial pie nee'],[/lengua_y_literatura|lenguaje/,'lenguaje castellano'],[/generalista/,'general basica primer ciclo 1 a 6'],[/historia/,'ciencias sociales'],[/administracion_rrhh/,'rrhh administracion'],[/^emtp/,'liceo tecnico tp especialidad']]
const searchText=c=>norm([c[1],c[2],etapas[c[2]],...alias.filter(([re])=>re.test(c[0])).map(a=>a[1])].join(' '))
function picker(){
 return `<div class="picker"><label for="pickQ">¿Qué prueba rindes?</label><div class="search">${ic('search',18)}<input type="search" id="pickQ" autocomplete="off" placeholder="Matemática, Párvulos, Electricidad…" oninput="pickQ=this.value;drawPicker()"></div><div id="picks" aria-live="polite"></div></div>`
}
function drawPicker(){
 const words=norm(pickQ).trim().split(' ').filter(Boolean),box=$('#picks')
 if($('#pickQ').value!==pickQ)$('#pickQ').value=pickQ
 if(!words.length){box.innerHTML='';return}
 const found=cursos.filter(c=>{const t=searchText(c);return words.every(w=>t.includes(w))}).sort((a,b)=>Number(norm(b[1]).startsWith(words[0]))-Number(norm(a[1]).startsWith(words[0])))
 box.innerHTML=found.slice(0,7).map(c=>`<button onclick="choose('${c[0]}')"><span><b>${esc(c[1].replace(' · ',', '))}</b><small>${esc(etapas[c[2]])}</small></span><span class="n">${c[4]} indicadores</span></button>`).join('')+(found.length>7?`<small>Hay ${found.length-7} más. Escribe el nivel o la mención para acotar.</small>`:'')||'<small>No aparece ninguna prueba con ese nombre. Prueba con el nivel o la especialidad.</small>'
}
function choose(id){
 if(view!=='welcome')return createPlan(id)
 chosenCourse=id;pickQ=curso(id)[1].replace(' · ',' ')
 paintChoice();$('#picks').innerHTML='';$('#pickQ').value=pickQ
}

// Indicadores por semana según el mes en que se empieza.
function pace(id){
 const c=curso(id),exam=examDate(),year=+exam.slice(0,4),now=new Date(),first=now.getFullYear()<year?0:now.getMonth()
 const rows=[]
 for(let m=first;m<11;m++)rows.push([new Date(year,m,1).toLocaleDateString('es-CL',{month:'short'}).replace('.',''),c[4]/monthWeeks(m,exam)])
 const top=Math.max(...rows.map(r=>r[1]),1)
 return `<div class="ritmo" role="img" aria-label="${rows.map(([m,v])=>m+' '+decimal(v)).join(', ')} indicadores por semana">${rows.map(([m,v])=>`<div><b>${decimal(v)}</b><i style="height:${Math.max(3,100*v/top)}%"></i><span>${m}</span></div>`).join('')}</div>`
}
function paintChoice(){
 const id=chosenCourse||'educacion_media_matematica',c=curso(id),weeks=weeksLeft(examDate())
 const own=!!chosenCourse,ready=$('#ready')
 if(ready)ready.innerHTML=own?`<p><b>${esc(nombre(id))}, ${esc(etapa(id))}.</b> ${c[4]} indicadores en el temario 2026${weeks>1?', '+decimal(c[4]/weeks)+' por semana si empiezas hoy':''}.</p>${btn('Crear mi plan',"createPlan('"+id+"')",'primary')}`:''
 $('#pace').innerHTML=`<p>${own?'Tu temario tiene':'Ejemplo con Matemática de Educación Media:'} ${c[4]} indicadores para ver antes de la prueba.</p>${pace(id)}`
 $('#hard').innerHTML=nationalCard(id)
}
function bienvenida(id){
 if(curso(id)){chosenCourse=id;pickQ=curso(id)[1].replace(' · ',' ')}
 const exam=examDate(),year=exam.slice(0,4),weeks=weeksLeft(exam)
 const total=cursos.reduce((n,c)=>n+c[4],0).toLocaleString('es-CL')
 page('welcome',`<div class="alba"><div class="entrada"><h1>La ECEP ${year} se prepara desde ahora</h1>
 <p class="lead">Quedan ${weeks} semanas. Elige tu prueba, marca lo que ya dominas y recibe un plan semanal con los indicadores de tu temario.</p>
 ${picker()}<div id="ready"></div>
 <div class="links">${planId()||hasProgress(data)?btn('Volver a mi estudio','home()','textlink'):btn('Entrar sin elegir','home()','textlink')}${linkState?'':btn('Ya tengo mi código','account()','textlink')}</div></div>${hoja()}
 <section class="cuando"><h2>Cuántos indicadores por semana, según cuándo empiezas</h2><div id="pace"></div></section></div>
 <div id="hard" class="tramo"></div>
 <section class="tramo"><h2>Cómo se estudia aquí</h2><ol class="pasos">
 <li><b>Marca tu mapa</b><p>Los 91 temarios de 2026 están separados en ${total} indicadores. Dices cuáles dominas y cuáles no.</p></li>
 <li><b>Sigue la semana</b><p>El plan pone primero lo que te falta y lo que más costó en el país, y se ajusta cuando avanzas.</p></li>
 <li><b>Responde pruebas reales</b><p>Hay ${Object.values(archive).filter(f=>f.answers).length} cuadernillos liberados de 2017 a 2024 que se corrigen en la misma página.</p></li>
 <li><b>Repasa tus errores</b><p>Lo que falles vuelve al día siguiente. Lo que aciertes vuelve cada vez más tarde.</p></li></ol>
 <p class="nota">Las ${bank.length} preguntas con explicación paso a paso están hoy en Recursos Humanos, Logística, Contabilidad, Matemática y Física. Se irán sumando más asignaturas.</p></section>
 <section class="tramo"><h2>Lo que conviene saber antes de ${year}</h2><dl class="datos">
 <div><dt>La antigüedad sola no basta</dt><dd>Docentemás lo dice así: «No es posible progresar con el solo transcurso del tiempo». Para avanzar de tramo hay que rendir al menos un instrumento.</dd></div>
 <div><dt>Un buen resultado te sirve después</dt><dd>Si obtienes A o B en la ECEP, puedes conservar ese resultado y no volver a rendirla en los procesos siguientes.</dd></div>
 <div><dt>La inscripción se valida antes</dt><dd>En 2026 la validación fue del 28 de agosto al 30 de septiembre y la prueba, el 18 y 19 de diciembre. Las fechas de ${year} se publicarán en el sitio oficial.</dd></div>
 <div><dt>No se descuenta por error</dt><dd>Son 60 preguntas de selección múltiple en unas dos horas y media. Conviene responderlas todas.</dd></div></dl>
 <small>Fuente: <a href="https://www.docentemas.cl/sistema-unico-evaluacion/sistema-de-reconocimiento/" target="_blank" rel="noopener noreferrer">Sistema de Reconocimiento, Docentemás</a>. Revisa siempre tu situación en el sitio oficial.</small></section>
 <section class="cierre"><div><h2>Empieza por tu mapa</h2><p>Marca lo que ya dominas y el plan te dice qué sigue cada semana.</p></div><div class="acciones">${btn('Elegir mi prueba','toPicker()','white')}${btn('Compartir con colegas','share()','claro')}</div></section>
 <p class="aparte">Aula ECEP es un sitio independiente. No pertenece al Ministerio de Educación, al CPEIP ni a Docentemás.</p>`,0)
 document.title='Aula ECEP · Prepara la ECEP '+year
 paintChoice()
 if(chosenCourse)$('#pickQ').value=pickQ
}
function toPicker(){window.scrollTo({top:0,behavior:'smooth'});$('#pickQ').focus({preventScroll:true})}
async function share(){
 const id=chosenCourse||planId(),url=location.origin+'/'+(id?'#asignatura='+id:'')
 const text=`Quedan ${weeksLeft(examDate())} semanas para la ECEP ${examDate().slice(0,4)}. ${id?'El temario de '+nombre(id)+' tiene '+curso(id)[4]+' indicadores. Aquí puedes armar tu plan:':'Aquí puedes armar tu plan de estudio:'}`
 if(navigator.share)try{await navigator.share({title:'Aula ECEP',text,url});return}catch(e){if(e.name==='AbortError')return}
 modal('Compartir con colegas',`<p>Copia este mensaje:</p><textarea readonly rows="5" style="width:100%" aria-label="Mensaje para compartir">${esc(text+' '+url)}</textarea>`)
 dlg.querySelector('textarea').select()
}
// Primera visita: presentación. Después, siempre el estudio.
function arrive(wanted){
 let seen
 try{seen=localStorage.getItem('aula-entrada')}catch{}
 if(curso(wanted)||!seen&&!linkState&&!hasProgress(data))bienvenida(wanted)
 else home()
}
