'use strict'
// Guía visual de estudio: gráficos y esquemas para repasar los 7 dominios del temario 2026.
// Conteos: clasificación de las formas liberadas 2017, 2018, 2019, 2020, 2022, 2023 y 2024 (la 2021 es igual a la 2020).
const GUIA=(()=>{
 const years=[2017,2018,2019,2020,2022,2023,2024]
 const released=[60,60,60,60,56,42,60]
 const domains=[
  {d:1,n:'Contabilidad y tributación',proj:8,c:[7,0,0,0,9,4,11]},
  {d:2,n:'Planificación y clientes',proj:6,c:[8,2,5,3,7,4,7]},
  {d:3,n:'Organización de la empresa',proj:4,c:[7,7,5,6,3,3,4]},
  {d:4,n:'Gestión de RRHH',proj:21,c:[12,27,29,30,16,15,18]},
  {d:5,n:'Desarrollo y seguridad',proj:4,c:[5,9,7,7,4,2,2]},
  {d:6,n:'Competencias genéricas',proj:5,c:[6,8,6,6,3,1,6]},
  {d:7,n:'Currículum y enseñanza',proj:12,c:[7,7,8,8,14,13,12]}]
 const topics=[["Tipos de contrato y cláusulas",3,7,4,8,3,3,6],["Liquidación: imponible y cotizaciones",2,8,5,6,4,3,4],["Planificación y clientes",4,2,3,3,7,6,5],["Estrategias de enseñanza y errores",1,1,1,0,8,7,9],["Currículum EMTP: bases y módulos",4,5,6,7,1,1,1],["Causales y aviso de despido",4,6,5,3,3,1,0],["Estados financieros e indicadores",6,0,0,0,6,3,6],["Formas jurídicas y constitución",3,4,3,1,3,1,2],["Residuos y reciclaje",1,3,1,2,3,1,2],["Seguro de cesantía",0,1,3,3,3,1,2],["Estructura organizacional",2,2,1,3,1,2,1],["TIC y fuentes de información",2,1,1,1,2,2,2],["Feriado y vacaciones",1,1,3,2,0,2,1],["Capacitación SENCE",1,2,2,2,1,1,1],["Instrumentos de evaluación",2,1,1,1,1,2,2],["Impuesto único",0,0,3,4,1,1,1],["Trámites SII",2,1,2,2,1,0,1],["Seguridad y señalética",2,3,2,2,0,0,0],["Ley 16.744",2,3,2,1,1,0,0],["Subcontratación",0,1,2,1,2,1,2],["Finiquito e indemnizaciones",1,1,2,2,0,1,1],["Reclutamiento y selección",1,2,2,3,0,0,0],["Asientos contables de RRHH",0,1,2,1,2,1,1],["Eficiencia energética",1,1,2,1,0,1,1],["Comercio exterior",0,0,0,0,2,1,4],["Comité paritario",1,1,1,1,1,0,1]]
 const sections=[
  ['peso','Qué pesa más','chart-no-axes-column'],['repetidos','Temas que se repiten','grid-3x3'],['liquidacion','Liquidación de sueldo','wallet'],
  ['cesantia','Seguro de cesantía','users-round'],['termino','Término del contrato','briefcase-business'],['plazos','Plazos legales','calendar-days'],
  ['contabilidad','Contabilidad','calculator'],['comex','Importaciones','network'],['planificacion','Planificación','target'],
  ['empresa','Sociedades y estructuras','building-2'],['seguridad','Seguridad y desarrollo','shield-check'],['genericas','Genéricas','leaf'],['didactica','Enseñanza y evaluación','graduation-cap']]
 return {years,released,domains,topics,sections}
})()
if(typeof module!=='undefined')module.exports=GUIA
// Guías por área. Cada una entrega sus secciones, las funciones que las dibujan y sus textos.
const GUIAS={89:GUIA}

if(typeof window!=='undefined'){
 const G=GUIA,E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const pal=['','#416aec','#049887','#8053dd','#e7832a','#248ec4','#d95984','#6a4fc9']
 const txt=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.size||13}" ${o.anchor?`text-anchor="${o.anchor}"`:''} font-weight="${o.w||450}" fill="${o.fill||'#162340'}">${E(s)}</text>`
 const box=(x,y,w,h,fill,stroke='none',r=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`
 const key=(items)=>`<ul class="gKey">${items.map(x=>`<li>${x}</li>`).join('')}</ul>`
 const practice=(d,label)=>`<div class="gActs">${btn(ic('zap',16)+(label||'Practicar este dominio'),`configure(${d})`,'outline')}</div>`
 const tallerBtn=k=>btn(ic('calculator',16)+'Ejercitar en el taller',`tallerGo('${k}')`,'outline')
 // Los botones de práctica de cada apartado se guardan aparte y se muestran al final del tema.
 let pie=''
 const card=(id,title,d,body,foot='')=>{pie=foot;return `<section class="card gCard" id="g-${id}"><div class="gHead">${d?domBadge(d):`<span class="square c1">${ic('chart-pie',22)}</span>`}<div><h2>${title}</h2>${d?`<small>${/^\d/.test(id)?'Subdominio '+id:'Dominio '+d}</small>`:''}</div></div>${body}</section>`}

 // 1. Peso de los dominios: barra = preguntas esperadas en 2026; línea gris = mínimo y máximo de las formas liberadas
 function peso(){
  const ds=[...G.domains].sort((a,b)=>b.proj-a.proj),tope=Math.max(...ds.map(r=>r.proj))
  const rows=ds.map(r=>`<div><span>${r.d}. ${r.n}</span><i><b style="width:${100*r.proj/tope}%"></b></i><strong>${r.proj}</strong><small>entre ${Math.min(...r.c)} y ${Math.max(...r.c)}</small></div>`).join('')
  const share=G.domains.filter(r=>[1,4,7].includes(r.d)),W=720,h2=210,x0=60,xs=(W-x0-30)/(G.years.length-1),ys=v=>h2-30-v*3.2
  const lines=share.map(r=>{const pts=r.c.map((v,i)=>[x0+i*xs,ys(100*v/G.released[i])])
   return `<polyline fill="none" stroke="${pal[r.d===4?1:r.d===7?7:2]}" stroke-width="3" points="${pts.map(p=>p.join(',')).join(' ')}"/>`+pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="${pal[r.d===4?1:r.d===7?7:2]}"><title>${r.n} ${G.years[i]}: ${Math.round(100*r.c[i]/G.released[i])} %</title></circle>`).join('')+
    txt(x0+(G.years.length-1)*xs+8,pts.at(-1)[1]+4,'D'+r.d,{w:700,size:12,fill:pal[r.d===4?1:r.d===7?7:2]})}).join('')
  const grid=[0,10,20,30,40,50].map(v=>`<line x1="${x0}" x2="${W-30}" y1="${ys(v)}" y2="${ys(v)}" stroke="#eef1f7"/>`+txt(x0-8,ys(v)+4,v+' %',{anchor:'end',size:11,fill:'#63718a'})).join('')+G.years.map((y,i)=>txt(x0+i*xs,h2-8,y,{anchor:'middle',size:11,fill:'#63718a'})).join('')
  return card('peso','Remuneraciones y contratos serían unas 21 de las 60 preguntas',0,
   `<p>Preguntas esperadas por dominio en 2026. Al lado, el mínimo y el máximo que tuvo cada uno en las formas liberadas de 2017 a 2024. Es una estimación: el CPEIP no publica el reparto.</p>
   <div class="gBarras">${rows}</div>
   <h3 class="gSub">Desde 2022 cambió el equilibrio</h3><p>Porcentaje de cada forma liberada. RRHH bajó de la mitad a un tercio; la parte pedagógica y la contabilidad subieron.</p>
   <svg class="gSvg" viewBox="0 0 ${W} ${h2}" role="img" aria-label="Evolución del peso de los dominios 1, 4 y 7">${grid}${lines}</svg>`+
   key([`<i style="background:${pal[1]}"></i>D4 Gestión de RRHH`,`<i style="background:${pal[7]}"></i>D7 Currículum y enseñanza`,`<i style="background:${pal[2]}"></i>D1 Contabilidad y tributación`]))
 }
 // 2. Mapa de calor de temas por año
 function repetidos(){
  const head=`<div class="gHeat" style="grid-template-columns:minmax(150px,1.6fr) repeat(${G.years.length},1fr) .8fr"><b></b>${G.years.map(y=>`<b>${y}</b>`).join('')}<b>Total</b>`
  const body=G.topics.map(([t,...v])=>`<span class="gT">${E(t)}</span>${v.map((n,i)=>`<span class="gC${n>=5?' gDark':''}" style="--a:${Math.min(1,n/8)}" title="${E(t)} · ${G.years[i]}: ${n}">${n||''}</span>`).join('')}<span class="gTot">${v.reduce((a,b)=>a+b,0)}</span>`).join('')
  return card('repetidos','Los temas que aparecen todos los años',0,
   `<p>Cada celda cuenta las preguntas de ese tema en la forma liberada. Más oscuro, más preguntas. 2022 y 2023 se publicaron incompletas (56 y 42 preguntas).</p>${head}${body}</div>
   ${key(['<b>Siempre salen:</b> contratos, liquidación, planificación, formas jurídicas, residuos y TIC.','<b>Subieron desde 2022:</b> estrategias de enseñanza, estados financieros y comercio exterior.','<b>Bajaron:</b> señalética, Ley 16.744 y reclutamiento, que no aparecieron en 2023 ni 2024.','<b>Repetidas exactas:</b> 2023 repitió 15 preguntas de 2022. La de contrato a plazo frente a faena salió en 2022, 2023 y 2024.'])}`)
 }
 // 3. Flujo de la liquidación de sueldo
 function liquidacion(){
  const col=(x,y,w,h,title,items,fill,stroke)=>box(x,y,w,h,fill,stroke,12)+txt(x+14,y+24,title,{w:700})+items.map((s,i)=>txt(x+14,y+48+i*21,'• '+s,{size:12.5,fill:'#374967'})).join('')
  const arrow=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a96ad" stroke-width="2" marker-end="url(#gArr)"/>`
  const svg=`<svg class="gSvg" viewBox="0 0 760 470" role="img" aria-label="Esquema de una liquidación de sueldo"><defs><marker id="gArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8a96ad"/></marker></defs>
   ${col(10,10,360,170,'Haberes imponibles',['Sueldo base','Gratificación (25 %, tope 4,75 IMM al año)','Horas extra (recargo 50 %)','Bonos, comisiones y semana corrida','Aguinaldos y participaciones'],'#eaf0ff','#c9d7ff')}
   ${col(390,10,360,170,'Haberes no imponibles',['Colación y movilización','Pérdida de caja y desgaste de herramientas','Viáticos y reembolsos de gastos','Asignación familiar','Indemnizaciones legales'],'#f3f6fb','#e3e8f2')}
   ${arrow(190,180,190,212)}
   ${box(10,214,360,108,'#fff1e2','#ffd9b0',12)}${txt(24,238,'Cotizaciones (sobre el imponible, con tope)',{w:700})}${txt(24,262,'• AFP: 10 % + comisión de la AFP',{size:12.5,fill:'#374967'})}${txt(24,283,'• Salud: 7 % o plan pactado en UF',{size:12.5,fill:'#374967'})}${txt(24,304,'• Seguro de cesantía: 0,6 % (solo indefinidos)',{size:12.5,fill:'#374967'})}
   ${arrow(190,322,190,352)}
   ${box(10,354,360,104,'#f1eaff','#dccdfb',12)}${txt(24,378,'Impuesto único (2ª categoría)',{w:700})}${txt(24,402,'• Tributable = imponible − cotizaciones − APV B',{size:12.5,fill:'#374967'})}${txt(24,423,'• Tabla mensual en UTM: exento hasta 13,5 UTM',{size:12.5,fill:'#374967'})}${txt(24,444,'• Impuesto = tributable × factor − rebaja',{size:12.5,fill:'#374967'})}
   ${arrow(370,406,520,406)}${arrow(570,180,570,370)}
   ${box(522,372,228,86,'#e0f8f2','#a8e8d8',12)}${txt(636,400,'Líquido a pagar',{anchor:'middle',w:700})}${txt(636,424,'total haberes − descuentos',{anchor:'middle',size:12,fill:'#374967'})}${txt(636,444,'legales − otros descuentos',{anchor:'middle',size:12,fill:'#374967'})}
   ${box(390,214,360,108,'#ffffff','#e3e8f2',12)}${txt(404,238,'Otros descuentos (no legales)',{w:700})}${txt(404,262,'• Anticipos y préstamos de la empresa',{size:12.5,fill:'#374967'})}${txt(404,283,'• Cuota sindical, seguros voluntarios',{size:12.5,fill:'#374967'})}${txt(404,304,'• No rebajan la base del impuesto',{size:12.5,fill:'#374967'})}</svg>`
  return card('liquidacion','Liquidación de sueldo de arriba abajo',4,`<p>El error más frecuente es imponer lo que no impone. Primero separa los haberes, luego cotiza sobre el imponible y recién después calcula el impuesto.</p>${svg}
   ${key(['<b>Trampa habitual:</b> colación, movilización, pérdida de caja y viáticos nunca suman al imponible.','<b>Salud en UF:</b> multiplica las UF del plan por el valor de la UF del mes; el adicional es lo que excede el 7 %.','<b>Tope:</b> si el imponible supera el tope en UF, AFP, salud y cesantía se calculan sobre el tope.','<b>Cargo del empleador:</b> SIS, mutual y las cotizaciones de la reforma de pensiones no se descuentan al trabajador.'])}`,
   `<div class="gActs">${tallerBtn('imponible')}${btn(ic('zap',16)+'Preguntas de remuneraciones','salary()','outline')}</div>`)
 }
 // 4. Seguro de cesantía: barras apiladas por tipo de contrato
 function cesantia(){
  const sc=150,bar=(y,label,parts)=>{let x=200;return txt(190,y+22,label,{anchor:'end',w:600})+parts.map(([v,c,t])=>{const w=v*sc,s=box(x,y,w-2,34,c,undefined,6)+(w>60?txt(x+w/2,y+22,t,{anchor:'middle',size:12,w:650,fill:'#fff'}):'');x+=w;return s}).join('')+txt(x+8,y+22,parts.reduce((a,p)=>a+p[0],0).toLocaleString('es-CL')+' %',{w:700})}
  const svg=`<svg class="gSvg" viewBox="0 0 760 170" role="img" aria-label="Cotización del seguro de cesantía por tipo de contrato">
   ${bar(14,'Indefinido',[[0.6,'#e7832a','Trab. 0,6'],[1.6,'#416aec','Empl. 1,6 cuenta'],[0.8,'#8053dd','Empl. 0,8 fondo']])}
   ${bar(66,'Plazo fijo u obra',[[2.8,'#416aec','Empleador 2,8 cuenta individual'],[0.2,'#8053dd','']])}
   ${bar(118,'Indefinido +11 años',[[0.8,'#8053dd','Empl. 0,8']])}</svg>`
  return card('cesantia','Quién paga el seguro de cesantía',4,`<p>Porcentajes sobre el imponible, con su propio tope en UF (más alto que el de AFP y salud).</p>${svg}
   ${key([`<i style="background:#e7832a"></i>Trabajador`,`<i style="background:#416aec"></i>Empleador a la cuenta individual`,`<i style="background:#8053dd"></i>Empleador al Fondo Solidario`,'<b>Al pasar de plazo fijo a indefinido</b> aparece el 0,6 % del trabajador y el empleador baja de 3 % a 2,4 %.','<b>En el finiquito del art. 161</b> se descuenta de la indemnización lo que el empleador aportó a la cuenta individual (1,6 %).'])}`,
   `<div class="gActs">${tallerBtn('cesantia')}</div>`)
 }
 // 5. Término del contrato: matriz de causales
 function termino(){
  const Y='<span class="gYes">Sí</span>',N='<span class="gNo">No</span>'
  const rows=[['Art. 159','Mutuo acuerdo, renuncia (30 días de aviso), muerte, vencimiento del plazo, conclusión de la obra, caso fortuito',N,N,Y],
   ['Art. 160','Conductas graves: falta de probidad, acoso, vías de hecho, injurias, abandono, incumplimiento grave',N,N,Y],
   ['Art. 161','Necesidades de la empresa o desahucio (gerentes, confianza, casa particular)','30 días de aviso o 1 mes de sueldo','30 días por año (fracción > 6 meses), tope 11 años y 90 UF',Y],
   ['Art. 171','Autodespido: el empleador incurrió en causal del 160 n.º 1, 5 o 7',Y,'Sí, con recargo',Y]]
  const t=`<div class="gScroll"><div class="gTable gT5"><b>Causal</b><b>Cuándo</b><b>Aviso o sustitutiva</b><b>Años de servicio</b><b>Feriado proporcional</b>${rows.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}">${c}</span>`).join('')).join('')}</div></div>`
  return card('termino','Qué se paga según la causal',4,`<p>Remuneraciones pendientes y feriado proporcional se pagan siempre. Las indemnizaciones dependen de la causal.</p>${t}
   ${key(['<b>Fuero:</b> embarazada, dirigente sindical o miembro titular del comité paritario. Para despedir se necesita desafuero judicial.','<b>Si el juez declara el despido injustificado</b>, la indemnización por años de servicio sube con recargos de 30 % a 100 %.','<b>Renuncia:</b> no da indemnizaciones; solo días trabajados y feriado pendiente o proporcional.'])}`,
   `<div class="gActs">${tallerBtn('finiquito')}</div>`)
 }
 // 6. Línea de tiempo de plazos
 function plazos(){
  const items=[['15 días','Escriturar el contrato (5 días si es por obra o dura menos de 30 días)','#416aec'],
   ['3 días hábiles','Enviar la carta de despido (159 y 160) con copia a la Inspección; 6 días si es caso fortuito','#e7832a'],
   ['30 días','Aviso previo del art. 161, o pagar la indemnización sustitutiva','#e7832a'],
   ['10 días hábiles','Pagar el finiquito desde la separación','#049887'],
   ['60 días hábiles','Demandar por despido injustificado (hasta 90 si reclamó en la Inspección)','#d95984'],
   ['1 año','Duración máxima del plazo fijo (2 años para profesionales y técnicos titulados)','#8053dd'],
   ['2ª renovación','El plazo fijo pasa a ser indefinido','#8053dd'],
   ['15 días hábiles','Feriado anual con más de 1 año; +1 día cada 3 años nuevos sobre 10 años','#248ec4'],
   ['2 meses','Inicio de actividades y aviso de término de giro ante el SII','#6a4fc9']]
  const svg=`<div class="gTime">${items.map(([p,s,c])=>`<div class="gStep"><span class="gDot" style="background:${c}"></span><b style="color:${c}">${p}</b><p>${s}</p></div>`).join('')}</div>`
  return card('plazos','Plazos que más se preguntan',4,svg+key(['<b>Jornada:</b> 42 horas semanales desde el 26 de abril de 2026; 40 horas desde abril de 2028.','<b>Maternidad:</b> prenatal 6 semanas, postnatal 12 semanas y postnatal parental 12 semanas. Fuero desde el embarazo hasta 1 año después del postnatal.','<b>Sala cuna:</b> desde 20 trabajadoras en la empresa, contando las de servicios transitorios.']),`<div class="gActs">${tallerBtn('feriado')}${btn(ic('zap',16)+'Practicar este dominio','configure(4)','outline')}</div>`)
 }
 // 7. Contabilidad
 function contabilidad(){
  const eq=`<svg class="gSvg" viewBox="0 0 760 150" role="img" aria-label="Ecuación contable">${box(10,20,300,110,'#eaf0ff','#c9d7ff',12)}${txt(160,56,'ACTIVO',{anchor:'middle',w:750,size:17})}${txt(160,82,'Lo que la empresa tiene',{anchor:'middle',size:12.5,fill:'#374967'})}${txt(160,104,'Corriente: caja, clientes, existencias',{anchor:'middle',size:12,fill:'#374967'})}
   ${txt(335,82,'=',{anchor:'middle',w:750,size:26})}${box(360,20,180,110,'#fff1e2','#ffd9b0',12)}${txt(450,56,'PASIVO',{anchor:'middle',w:750,size:17})}${txt(450,82,'Lo que debe',{anchor:'middle',size:12.5,fill:'#374967'})}${txt(450,104,'Corriente: menos de 1 año',{anchor:'middle',size:12,fill:'#374967'})}
   ${txt(565,82,'+',{anchor:'middle',w:750,size:26})}${box(590,20,160,110,'#e0f8f2','#a8e8d8',12)}${txt(670,56,'PATRIMONIO',{anchor:'middle',w:750,size:17})}${txt(670,82,'Aportes de los dueños',{anchor:'middle',size:12.5,fill:'#374967'})}${txt(670,104,'más resultados',{anchor:'middle',size:12,fill:'#374967'})}</svg>`
  const ef=[['Situación financiera','Una foto a una fecha: activos, pasivos y patrimonio'],['Resultados','Ingresos, costos y gastos de un periodo: utilidad o pérdida'],['Flujos de efectivo (NIC 7)','Capacidad de generar efectivo: operación, inversión, financiamiento'],['Cambios en el patrimonio','Movimientos del patrimonio: aportes, retiros, reservas, resultados']]
  const ind=[['Razón corriente','Activo corriente ÷ Pasivo corriente','Cuántas veces cubre sus deudas de corto plazo'],['Prueba ácida','(Activo corriente − Existencias) ÷ Pasivo corriente','Lo mismo, sin tener que vender inventario'],['Capital de trabajo','Activo corriente − Pasivo corriente','Holgura para operar'],['Endeudamiento','Pasivo total ÷ Patrimonio','Cuánto depende de terceros'],['Rentabilidad (ROE)','Utilidad neta ÷ Patrimonio','Ganancia sobre lo aportado'],['EBITDA','Utilidad antes de intereses, impuestos, depreciaciones y amortizaciones','Resultado de la operación pura']]
  const er=['Ventas netas (− devoluciones y rebajas)','− Costo de ventas = Margen bruto','− Gastos de administración y ventas = Resultado operacional','± No operacional (financieros, otros) = Antes de impuesto','− Impuesto = Utilidad neta']
  return card('contabilidad','Contabilidad en tres esquemas',1,`${eq}<h3 class="gSub">Qué responde cada estado financiero</h3><div class="gGrid4">${ef.map(([a,b])=>`<div class="gMini"><b>${a}</b><small>${b}</small></div>`).join('')}</div>
   <h3 class="gSub">Estado de resultados en escalera</h3><ol class="gStairs">${er.map((s,i)=>`<li style="--i:${i}">${s}</li>`).join('')}</ol>
   <h3 class="gSub">Indicadores</h3><div class="gScroll"><div class="gTable gT3"><b>Indicador</b><b>Fórmula</b><b>Qué dice</b>${ind.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}">${c}</span>`).join('')).join('')}</div></div>
   ${key(['<b>Libros:</b> el diario registra en orden cronológico; el mayor agrupa por cuenta; el balance de 8 columnas cierra el periodo.','<b>F29</b> es mensual (IVA, PPM, retenciones); <b>F22</b> es la renta anual.','<b>IVA:</b> débito fiscal 19 % de las ventas − crédito fiscal 19 % de las compras; si queda negativo, es remanente para el mes siguiente.'])}`,
   `<div class="gActs">${tallerBtn('iva')}${btn(ic('zap',16)+'Practicar este dominio','configure(1)','outline')}</div>`)
 }
 // 8. Comercio exterior
 function comex(){
  const step=(x,t,s,c)=>box(x,20,170,96,c,undefined,12)+txt(x+85,52,t,{anchor:'middle',w:720})+s.map((l,i)=>txt(x+85,76+i*18,l,{anchor:'middle',size:12,fill:'#374967'})).join('')
  const ar=x=>`<path d="M${x} 68 l14 0 m-6 -6 l6 6 l-6 6" stroke="#8a96ad" stroke-width="2" fill="none"/>`
  const svg=`<svg class="gSvg" viewBox="0 0 760 140" role="img" aria-label="Cálculo de tributos de importación">${step(4,'FOB',['valor en el puerto','de origen'],'#eaf0ff')}${ar(178)}${step(196,'CIF',['FOB + flete','+ seguro'],'#e7f7ff')}${ar(370)}${step(388,'Ad valorem 6 %',['sobre el CIF','0 % con TLC'],'#fff1e2')}${ar(562)}${step(580,'IVA 19 %',['sobre CIF','+ ad valorem'],'#f1eaff')}</svg>`
  const docs=[['Factura proforma','Condiciones provisionales antes de la venta'],['Factura comercial','Venta concretada'],['Packing list','Detalle del contenido de cada bulto'],['Conocimiento de embarque (BL)','Transporte marítimo (AWB si es aéreo)'],['Certificado de origen','Permite usar la rebaja del tratado'],['Declaración de ingreso (DIN)','Documento de aduana para importar']]
  return card('comex','Tributos de importación paso a paso',1,`<p>El cálculo siempre parte del CIF. El IVA se calcula sobre el CIF más el derecho ad valorem, no solo sobre el CIF.</p>${svg}
   <div class="gGrid3">${docs.map(([a,b])=>`<div class="gMini"><b>${a}</b><small>${b}</small></div>`).join('')}</div>
   ${key(['<b>Si la importación cuesta más de lo presupuestado</b> y la documentación está bien, revisa si faltó el certificado de origen.','<b>Incoterms</b> definen qué costos y riesgos asume cada parte; son el conocimiento previo para calcular tributos.','<b>Impuestos adicionales:</b> ILA para bebidas, con tasas distintas según el tipo de bebida.'])}`,
   `<div class="gActs">${tallerBtn('importacion')}</div>`)
 }
 // 9. Planificación
 function planificacion(){
  const lv=[['Misión','Para qué existe hoy, qué ofrece y a quién'],['Visión','Dónde quiere llegar en el futuro'],['Valores','Principios compartidos'],['Objetivos','Resultados medibles con plazo'],['Estrategias y planes','Cómo y con qué recursos'],['Indicadores','Cómo se mide el logro']]
  const svg=`<svg class="gSvg" viewBox="0 0 760 270" role="img" aria-label="Componentes de la planificación estratégica">${lv.map(([a,b],i)=>{const w=200+i*50,x=(470-w)/2+10,y=10+i*42
   return box(x,y,w,36,`rgba(65,106,236,${0.9-i*0.12})`,undefined,8)+txt(x+w/2,y+23,a,{anchor:'middle',w:700,fill:i<4?'#fff':'#162340'})+txt(500,y+23,b,{size:12.5,fill:'#374967'})}).join('')}</svg>`
  const tools=[['Carta Gantt','Calendario de actividades y su duración'],['PERT','Tareas dependientes con tiempos inciertos'],['CPM (ruta crítica)','Tareas críticas cuando el plazo no se mueve'],['Diagrama de hitos','Mostrar avances hacia una meta'],['Pareto 80/20','Priorizar las pocas causas que explican más'],['Ishikawa','Ordenar las causas de un problema'],['FODA','Diagnóstico interno y externo'],['Tablero Scrum','Organizar tareas del equipo por objetivos']]
  return card('planificacion','Planificación de arriba abajo',2,svg+`<h3 class="gSub">Qué herramienta usar</h3><div class="gGrid4">${tools.map(([a,b])=>`<div class="gMini"><b>${a}</b><small>${b}</small></div>`).join('')}</div>
   ${key(['<b>Clientes por frecuencia:</b> habitual, ocasional y esporádico. Por motivo de compra: leal, enfocado en el producto, que busca información.','<b>Calidad del servicio:</b> confiabilidad es cumplir lo prometido sin errores; respuesta es rapidez; tangibilidad es lo que se ve.','<b>Ley 19.496:</b> si informó antes de la venta que un producto usado era sin cambio, la tienda puede sostener esa condición.'])}`,practice(2))
 }
 // 10. Sociedades y estructuras
 function empresa(){
  const soc=[['SpA','1 o más accionistas','Hasta su aporte','Flexible; control según acciones'],['Responsabilidad limitada','2 a 50 socios','Hasta su aporte','Los socios o quien designen'],['EIRL','1 persona natural','Hasta su aporte','El titular'],['Colectiva','2 o más','Ilimitada y solidaria','Todos los socios'],['En comandita','Gestores y comanditarios','Gestores ilimitada; comanditarios hasta su aporte','Solo los gestores'],['Anónima','Accionistas','Hasta su aporte','Directorio']]
  const org=(x,t,s,draw)=>`<g transform="translate(${x},0)">${draw}${txt(85,142,t,{anchor:'middle',w:700})}${txt(85,160,s,{anchor:'middle',size:11.5,fill:'#63718a'})}</g>`
  const n=(x,y,c='#416aec')=>box(x,y,34,20,c,undefined,5),l=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a96ad" stroke-width="1.5"/>`
  const svg=`<svg class="gSvg" viewBox="0 0 760 172" role="img" aria-label="Tipos de estructura organizacional">
   ${org(0,'Lineal','autoridad directa',n(68,10)+l(85,30,85,50)+n(68,50,'#7f9cf3')+l(85,70,85,90)+n(68,90,'#c9d3e8'))}
   ${org(190,'Funcional','por especialidad',n(68,10)+l(85,30,85,40)+l(25,40,145,40)+[8,68,128].map(x=>l(x+17,40,x+17,55)+n(x,55,'#7f9cf3')).join(''))}
   ${org(380,'Matricial','proyectos × áreas',[30,80,130].map(x=>n(x-17,10,'#7f9cf3')).join('')+[50,85].map(y=>`<rect x="0" y="${y}" width="160" height="22" rx="5" fill="#e7832a" opacity=".25"/>`).join('')+[30,80,130].map(x=>l(x,30,x,110)).join(''))}
   ${org(570,'Divisional','por producto o zona',n(68,10)+l(85,30,85,40)+l(35,40,135,40)+[18,118].map(x=>l(x+17,40,x+17,55)+n(x,55,'#7f9cf3')+l(x+17,75,x+17,90)+n(x,90,'#c9d3e8')).join(''))}</svg>`
  return card('empresa','Sociedades y estructuras',3,`<div class="gScroll"><div class="gTable gT4"><b>Figura</b><b>Socios</b><b>Responsabilidad</b><b>Administra</b>${soc.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}">${c}</span>`).join('')).join('')}</div></div>
   <h3 class="gSub">Estructuras organizacionales</h3>${svg}
   ${key(['<b>Para sumar capital sin perder el control</b> y proteger el patrimonio familiar, la respuesta suele ser la SpA.','<b>Constitución tradicional:</b> extracto inscrito en el Registro de Comercio y publicado en el Diario Oficial dentro de 60 días. También existe el Registro de Empresas y Sociedades.','<b>Ante el SII:</b> inicio de actividades y término de giro dentro de 2 meses.'])}`,practice(3))
 }
 // 11. Seguridad y desarrollo de personas
 function seguridad(){
  const seg=[[15,40,'Indemnización global','#c9d3e8'],[40,70,'Pensión 35 %','#7f9cf3'],[70,100,'Pensión 70 %','#416aec']],sc=6.6,x0=30
  const svg=`<svg class="gSvg" viewBox="0 0 760 120" role="img" aria-label="Prestaciones de la Ley 16.744 según pérdida de capacidad">${seg.map(([a,b,t,c])=>box(x0+a*sc,20,(b-a)*sc-3,40,c,undefined,6)+txt(x0+(a+b)/2*sc,45,t,{anchor:'middle',size:12.5,w:650,fill:a>=40?'#fff':'#162340'})).join('')}${[15,40,70,100].map(v=>txt(x0+v*sc,80,v+' %',{anchor:'middle',size:12,fill:'#63718a'})).join('')}${txt(x0,108,'Pérdida de capacidad de ganancia. Gran invalidez (necesita ayuda de terceros): pensión 100 %.',{size:12,fill:'#63718a'})}</svg>`
  const sence=[['Hasta 25 UTM','100 %'],['Entre 25 y 50 UTM','50 %'],['Más de 50 UTM','15 %']]
  const umb=[['10 trabajadores','Reglamento interno de orden, higiene y seguridad'],['20 trabajadoras','Sala cuna'],['Más de 25','Comité paritario: 3 del empleador y 3 de los trabajadores'],['Más de 100','Departamento de prevención de riesgos']]
  return card('seguridad','Seguridad laboral y desarrollo de personas',5,`<h3 class="gSub">Ley 16.744: qué recibe según la invalidez</h3>${svg}
   <h3 class="gSub">Desde cuántos trabajadores</h3><div class="gGrid4">${umb.map(([a,b])=>`<div class="gMini"><b>${a}</b><small>${b}</small></div>`).join('')}</div>
   <h3 class="gSub">Franquicia SENCE según renta del participante</h3><div class="gBars">${sence.map(([a,b])=>`<div><span>${a}</span><i style="width:${parseInt(b)}%"></i><b>${b}</b></div>`).join('')}</div>
   ${key(['<b>Accidente de trayecto:</b> entre la casa y el trabajo, también lo cubre la Ley 16.744.','<b>Comité paritario:</b> investiga las causas de accidentes y enfermedades, vigila el uso de protección e instruye. Desde 2025 rige el DS 44, que reemplazó al DS 40 y al DS 54; las preguntas antiguas los citan por su número.','<b>Enfermedad profesional:</b> causada por exposición repetida a un agente de riesgo en el trabajo. Una lesión súbita es accidente.','<b>Franquicia SENCE:</b> tope anual de 1 % de la planilla de remuneraciones; el valor hora SENCE limita lo que se descuenta.'])}`,
   practice(5))
 }
 // 12. Competencias genéricas
 function genericas(){
  const col=[['#2f6fd8','Azul','Papel y cartón'],['#f2c230','Amarillo','Plásticos'],['#3a9b4a','Verde','Vidrio'],['#c3c7cc','Gris claro','Metales'],['#d9c3a0','Beige','Madera'],['#8a5a3b','Café','Orgánicos'],['#d93a3a','Rojo','Peligrosos'],['#7d1f3a','Burdeo','Aparatos eléctricos y electrónicos'],['#5b6068','Gris oscuro','Resto']]
  const sw=`<div class="gSwatch">${col.map(([c,n,u])=>`<div><i style="background:${c}"></i><b>${n}</b><small>${u}</small></div>`).join('')}</div>`
  const jer=['Rechazar','Reducir','Reutilizar','Reciclar','Valorizar','Eliminar']
  return card('genericas','Residuos, energía y TIC',6,`<h3 class="gSub">Colores de contenedores (NCh 3322)</h3>${sw}
   <h3 class="gSub">Jerarquía de residuos: de lo mejor a lo último</h3><div class="gChain">${jer.map((s,i)=>`<span style="--i:${i}">${s}</span>`).join('')}</div>
   ${key(['<b>Reutilizar está sobre reciclar:</b> una taza propia evita el residuo; reciclar lo procesa después.','<b>Eficiencia energética:</b> calefacción estable entre 20 y 25 °C, iluminación LED, equipos apagados al final del día. Las halógenas gastan más.','<b>Huella de carbono digital:</b> evitar correos y archivos innecesarios también reduce consumo de energía.','<b>TIC:</b> tiempo real = videollamada; edición compartida y tareas = Drive o similares; ideas y mapas = Stormboard; referencia absoluta = signo $ en la planilla.'])}`,practice(6))
 }
 // 13. Didáctica y evaluación
 function didactica(){
  const ins=[['Pauta de cotejo','Sí o no por criterio','Verificar rápido durante un proceso o un procedimiento'],['Escala de apreciación','Grados de frecuencia o calidad','Observar desempeños que admiten intensidad'],['Rúbrica','Niveles de logro descritos','Productos complejos y retroalimentación detallada'],['Portafolio','Evidencias en el tiempo','Mostrar progreso y reflexión'],['Registro anecdótico','Notas de hechos puntuales','Conductas no planificadas']]
  const flow=[['Lee el objetivo','Subraya el verbo: identificar, registrar, calcular, analizar'],['Busca la coherencia','La actividad o el instrumento debe pedir exactamente ese verbo'],['Si hay un error del estudiante','Elige la pregunta que lo lleve a ver su propio error, no la que da la respuesta'],['Si pide conocimiento previo','Elige lo que se necesita antes, no lo que viene después']]
  return card('didactica','Cómo leer una pregunta pedagógica',7,`<div class="gFlow">${flow.map(([a,b],i)=>`<div><span>${i+1}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>
   <h3 class="gSub">Instrumentos de evaluación</h3><div class="gScroll"><div class="gTable gT3"><b>Instrumento</b><b>Cómo registra</b><b>Cuándo usarlo</b>${ins.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}">${c}</span>`).join('')).join('')}</div></div>
   ${key(['<b>Estrategias:</b> simulación para manejar documentos como en una empresa; caso real para acercar al contexto laboral; trabajo en equipo cuando hay que debatir criterios.','<b>Módulos EMTP:</b> se pueden desarrollar en distintas combinaciones y secuencias según el liceo.','<b>Contexto de la especialidad</b> en el Programa de Estudio: describe el sector productivo y las funciones del egresado.'])}`,practice(7))
 }
 const render={peso,repetidos,liquidacion,cesantia,termino,plazos,contabilidad,comex,planificacion,empresa,seguridad,genericas,didactica}
 GUIA.render=render
 // Por tema: dominio, subdominios del temario, de qué trata y preguntas oficiales que se resuelven dentro de la guía (posiciones del banco).
 GUIA.tema={
  liquidacion:{d:4,n:['4.2'],de:'Qué haberes son imponibles y en qué orden se descuenta',p:[274,276,18,353,281]},
  cesantia:{d:4,n:['4.2'],de:'Quién paga y cuánto, según el tipo de contrato',p:[280,325,330,21]},
  termino:{d:4,n:['4.1'],de:'Causales, avisos e indemnizaciones',p:[279,322,199,357]},
  plazos:{d:4,n:['4.1'],de:'Días y meses que se repiten en las preguntas',p:[81,272,326,11]},
  contabilidad:{d:1,n:['1.1'],de:'Estados financieros, razones y resultados',p:[110,111,301,302]},
  comex:{d:1,n:['1.2'],de:'Aranceles, IVA y documentos de una importación',p:[114,306,308,115]},
  planificacion:{d:2,n:['2.1','2.2'],de:'Ruta crítica, carta Gantt y objetivos',p:[311,267,349,309]},
  empresa:{d:3,n:['3.1'],de:'Tipos de sociedad y formas de organizar',p:[120,316,317,269]},
  seguridad:{d:5,n:['5.1'],de:'Accidentes, comités y capacitación',p:[324,333,307,85]},
  genericas:{d:6,n:['6.1','6.2','6.3'],de:'Residuos, energía y herramientas digitales',p:[282,100,159,257]},
  didactica:{d:7,n:['7.1','7.2','7.3'],de:'Actividades, instrumentos y errores de estudiantes',p:[106,107,342,343]}}
 GUIA.note='Las cifras legales corresponden a diciembre de 2026 y son referencias de estudio. En la prueba manda siempre el dato del enunciado.'
 GUIA.previos={peso:'Cuántas preguntas suele traer cada dominio',repetidos:'Los contenidos que vuelven cada año'}
 // Piezas comunes para las guías de las demás asignaturas. `temas` tiene [subdominio, nombre, …, preguntas en la forma 2024].
 const partes=(code,temas)=>{
  const ID=cursoDe(code)[0],max=Math.max(...temas.map(t=>t.at(-1)))
  return {
   tabla:(cab,filas)=>`<div class="gScroll"><div class="gTable gT${cab.length}${cab.length>2?' gPila':''}">${cab.map(c=>`<b>${mate(c)}</b>`).join('')}${filas.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}"${i&&cab.length>2?` data-c="${esc(cab[i])}"`:''}>${mate(c)}</span>`).join('')).join('')}</div></div>`,
   puntos:ls=>key(ls.map(([a,b])=>`<b>${mate(a)}</b> ${mate(b)}`)),
   sub:t=>`<h3 class="gSub">${t}</h3>`,
   p:t=>`<p>${mate(t)}</p>`,
   tema(n,titulo,cuerpo){
    const nat=nacional(ID)[n],gens=Object.entries(TALLERES[code]||{}).filter(([,g])=>g.s===n),ids=topicIds(code,n)
    return card(n,titulo,+n[0],`<p class="gDato">${nat?`Logro promedio del país en 2025: ${decimal(nat)} %. `:''}Preguntas en la forma 2024: ${temas.find(t=>t[0]===n).at(-1)}.</p>${cuerpo}`,
     `<p>Hay ${ids.length} preguntas ${conPdf(code)?'propias de este tema':'de este tema, entre oficiales y propias'}.${gens.length?' En el taller cada ejercicio trae datos nuevos.':''}</p><div class="gActs">${btn(ic('zap',16)+'Practicar '+Math.min(12,ids.length)+' preguntas',`practiceTopic(${code},'${n}')`,'primary')}${gens.map(([k,g])=>btn(ic('calculator',16)+g.t,`tallerGo('${k}')`,'outline')).join('')}</div>`)
   },
   pesos(){
    const nat=nacional(ID),filas=temas.map(t=>[t[0],t[1],t.at(-1),nat[t[0]]]).sort((a,b)=>a[3]-b[3])
    return `<div class="gPeso" role="table" aria-label="Preguntas en 2024 y logro nacional de 2025 por subdominio"><div role="row"><b role="columnheader">Subdominio</b><b role="columnheader">Preguntas en 2024</b><b role="columnheader">Logro del país en 2025</b></div>
    ${filas.map(([n,t,q,v])=>`<div role="row"><span role="cell">${n} ${esc(t)}</span><span role="cell"><i style="--v:${q/max}"></i>${q}</span><span role="cell"><i class="b" style="--v:${v/100}"></i>${decimal(v)} %</span></div>`).join('')}</div>`
   }}
 }
 window.guiaPartes={card,key,tallerBtn,partes}
 // La guía abre en un índice y cada tema tiene su propia pantalla: leer, resolver preguntas oficiales y seguir practicando.
 let hoja=null
 window.guiaTema=''
 const titulo=k=>GUIAS[area].sections.find(s=>s[0]===k)[1].replace(/^\d\.\d /,'')
 const lista=k=>GUIAS[area].tema[k]?.p||[]
 const resueltas=ids=>ids.filter(i=>data.log[i]?.last).length
 const volver=()=>data.s?`<div class="guiaVuelve">${btn(ic('arrow-left',17)+'Volver a mi práctica','quiz()','outline')}</div>`:''
 function sugerido(){
  const g=GUIAS[area],faltan=Object.keys(g.tema).filter(k=>resueltas(lista(k))<lista(k).length)
  if(!faltan.length)return ''
  const nat=nacional(cursoDe(area)[0]),conDato=faltan.filter(k=>nat[k]).sort((a,b)=>nat[a]-nat[b])[0],k=conDato||faltan[0]
  return `<section class="card sugerido"><div><h2>${conDato?'Parte por '+k+' '+titulo(k):'Sigue con '+titulo(k)}</h2><p>${conDato?`De los temas que te faltan, es el que menos logro tuvo en el país en 2025: ${decimal(nat[k])} %.`:'Es el primer tema que tienes con preguntas oficiales por acertar.'}</p></div>${btn('Abrir este tema',`guia('${k}')`,'primary')}</section>`
 }
 function indice(){
  const g=GUIAS[area],peso=subjects[area].peso
  page('guia',`${volver()}<div class="intro"><h1>Guía de ${shortName(area)}</h1><p>Cada tema tiene tres pasos: lee lo esencial, ${pdf()?'responde las preguntas oficiales con el cuadernillo en PDF':'resuelve preguntas oficiales ahí mismo'} y sigue practicando.</p></div>
  ${sugerido()}
  <div class="previos">${Object.entries(g.previos).map(([k,t])=>`<button class="card" onclick="guia('${k}')">${ic(g.sections.find(s=>s[0]===k)[2],21)}<span><b>${titulo(k)}</b><small>${t}</small></span>${ic('chevron-right',17)}</button>`).join('')}</div>
  <div class="guiaIndice">${dom.slice(1).map((n,j)=>{const ks=Object.keys(g.tema).filter(k=>g.tema[k].d===j+1)
   return ks.length?`<section class="card domains"><div class="guiaDom">${domBadge(j+1)}<div><h2>${n}</h2><small>${peso?(subjects[area].estimado?'Unas ':'')+peso[j]+' de 60 preguntas':''}</small></div></div>${ks.map(k=>{const ids=lista(k),ok=resueltas(ids)
    return `<button class="temaFila" onclick="guia('${k}')"><span><b>${/^\d/.test(k)?k+' ':''}${titulo(k)}</b><small>${g.tema[k].de}</small></span><span class="temaMeta ${ok===ids.length?'listo':''}">${ok===ids.length?ic('circle-check',16):''}${ok} de ${ids.length}<small>oficiales bien</small></span>${ic('chevron-right',17)}</button>`}).join('')}</section>`:''}).join('')}</div>
  <p class="tallerNote">${ic('info',16)} ${g.note}</p>`,4)
 }
 const origen=q=>{const m=q.id.match(/(20\d\d) · P(\d+)/);return 'Pregunta '+m[2]+' de la forma '+m[1]}
 // Área donde la pregunta oficial se lee en el PDF.
 const pdf=()=>conPdf(area)
 function oficial(){
  const {ids,k,a,listo,pista}=hoja,i=ids[k],q=bank[i]
  return `<div class="oficialNav" role="group" aria-label="Preguntas oficiales del tema">${ids.map((x,j)=>`<button class="${data.log[x]?data.log[x].last?'pass':'fail':''}" ${j===k?'aria-current="true"':''} aria-label="Pregunta ${j+1} de ${ids.length}" onclick="oficialVer(${j})">${j+1}</button>`).join('')}${saveButton(i)}</div>
  <small class="origen">${origen(q)}${q.caution?'. Caso con reservas':''}</small>${stem(q)}
  ${listo?options(i,a,true)+response(i,a):`<div class="opts">${q.opts.map((x,j)=>`<div class="opt ${a===j?'picked':''}"><button class="option" aria-pressed="${a===j}" onclick="oficialElige(${j})"><span class="letter">${letters[j]}</span><span>${optionBody(q,j)}</span></button></div>`).join('')}</div>${pista?`<div class="hint">${mate(q.hint)}</div>`:''}`}
  <div class="oficialActs">${listo?(k+1<ids.length?btn('Siguiente pregunta oficial '+ic('arrow-right',17),`oficialVer(${k+1})`,'primary'):`<p>${ic('circle-check',18)} Terminaste las preguntas oficiales de este tema. Sigue con el paso 3.</p>`)+btn(ic('rotate-ccw',16)+'Intentar otra vez',`oficialVer(${k})`,'plain'):btn(ic('check',17)+'Comprobar','oficialRevisa()','primary validate')+btn(ic('lightbulb',17)+(pista?'Ocultar pista':'Ver pista'),'oficialPista()','plain')}</div>`
 }
 window.pintaOficial=function(){const c=$('#oficial');if(!c||!hoja)return;c.innerHTML=oficial();if(!hoja.listo&&hoja.a==null)$('#oficial .validate').disabled=true}
 window.oficialVer=function(k){hoja={ids:hoja.ids,k,a:null,listo:false,pista:false};pintaOficial();$('#paso2').scrollIntoView({behavior:'smooth',block:'start'})}
 window.oficialElige=function(j){hoja.a=j;pintaOficial()}
 window.oficialPista=function(){hoja.pista=!hoja.pista;pintaOficial()}
 window.oficialRevisa=function(){
  if(hoja.a==null||hoja.listo)return
  hoja.listo=true;anotar(hoja.ids[hoja.k],hoja.a);save();pintaOficial()
  const f=$('#feedback');if(f){f.focus({preventScroll:true});f.scrollIntoView({behavior:'smooth',block:'nearest'})}
 }
 // Los indicadores del temario se cargan aparte y se pueden marcar sin salir del tema.
 async function indicadores(k){
  const id=cursoDe(area)[0],code=area,ns=GUIAS[area].tema[k].n||[k]
  try{await loadMap(id)}catch{return}
  const caja=$('#pide')
  if(view!=='guia'||area!==code||guiaTema!==k||!caja)return
  const ls=indicators(id).filter(x=>ns.includes(x.n))
  if(ls.length)caja.innerHTML=`<details><summary>Qué pide el temario 2026 en ${ns.join(', ').replace(/, ([^,]*)$/,' y $1')}: ${plural(ls.length,'indicador','indicadores')}</summary><ul class="pideLista">${ls.map(x=>`<li><p>${esc(x.text)}</p>${levelButtons(id,x)}</li>`).join('')}</ul></details>`
 }
 window.guia=function(id=''){
  const G=GUIAS[area],ks=Object.keys(G.tema)
  guiaTema=G.render[id]?id:''
  if(!guiaTema)return indice()
  const t=G.tema[id],cuerpo=G.render[id](),acciones=pie,ids=lista(id),pos=ks.indexOf(id),ant=ks[pos-1],sig=ks[pos+1]
  if(t&&hoja?.ids!==ids)hoja={ids,k:Math.max(0,ids.findIndex(i=>!data.log[i]?.last)),a:null,listo:false,pista:false}
  page('guia',`<div class="narrow guiaTema ${t?'':'previo'}">${volver()}${btn(ic('arrow-left',16)+'Todos los temas','guia()','textlink')}
  <div class="intro"><h1>${/^\d/.test(id)?id+' ':''}${titulo(id)}</h1><p>${t?t.de+'.':G.previos[id]+'.'}</p></div>
  ${t?`<div class="tresPasos"><button onclick="guiaPaso(1)"><b>1</b>Lee lo esencial</button><button onclick="guiaPaso(2)"><b>2</b>Resuelve ${ids.length} oficiales</button><button onclick="guiaPaso(3)"><b>3</b>Practica más</button></div><div id="pide"></div><h2 class="pasoTitulo" id="paso1"><b>1</b>Lo esencial</h2>`:''}${cuerpo}
  ${t?`<h2 class="pasoTitulo" id="paso2"><b>2</b>Preguntas oficiales ${pdf()?'con el cuadernillo':'con explicación'}</h2><section class="card question" id="oficial">${oficial()}</section>
  <h2 class="pasoTitulo" id="paso3"><b>3</b>Practica más</h2><section class="card gCard">${acciones}</section>`:''}
  <nav class="guiaNav" aria-label="Otros temas">${ant?btn(ic('arrow-left',17)+`<span><small>Anterior</small>${titulo(ant)}</span>`,`guia('${ant}')`,'outline'):'<span></span>'}${sig?btn(`<span><small>Siguiente</small>${titulo(sig)}</span>`+ic('arrow-right',17),`guia('${sig}')`,'outline'):''}</nav>
  <p class="tallerNote">${ic('info',16)} ${G.note}</p></div>`,4)
  // En pantallas angostas los esquemas conservan un ancho legible y se desplazan horizontalmente.
  main.querySelectorAll('.gSvg').forEach(s=>{const w=document.createElement('div');w.className='gScroll gSvgWrap';s.before(w);w.append(s);if(w.scrollWidth>w.clientWidth+4)w.insertAdjacentHTML('afterend','<small class="desliza">Desliza el esquema hacia el lado para verlo completo.</small>')})
  if(t){pintaOficial();indicadores(id)}
 }
 window.guiaPaso=n=>$('#paso'+n)?.scrollIntoView({behavior:'smooth',block:'start'})
}
