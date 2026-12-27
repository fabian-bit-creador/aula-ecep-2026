'use strict'
// Taller de cálculo: ejercicios con datos al azar y solución paso a paso.
// Las cifras (UF, UTM, topes, tasas) son datos del ejercicio, cercanos a los de 2026.
const TALLER=(()=>{
 const R=(a,b,step=1)=>Math.round((a+Math.random()*(b-a))/step)*step
 const pickOne=a=>a[Math.floor(Math.random()*a.length)]
 const r0=Math.round
 const $f=n=>'$'+r0(n).toLocaleString('es-CL')
 const nf=(n,d=2)=>n.toLocaleString('es-CL',{minimumFractionDigits:d,maximumFractionDigits:d})
 const pc=n=>n.toLocaleString('es-CL',{maximumFractionDigits:3})+' %'
 const ff=f=>f.toLocaleString('es-CL',{minimumFractionDigits:2,maximumFractionDigits:3})
 const months=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
 const fecha=d=>d.getDate()+' de '+months[d.getMonth()]+' de '+d.getFullYear()
 const UF=()=>R(39400,40600,0.01), UTM=()=>R(68400,70200,1), IMM=539000
 const TOPE_AFP=89.9, TOPE_CES=135.1
 const AFPS=[['Capital',1.44],['Cuprum',1.44],['Habitat',1.27],['Modelo',0.58],['PlanVital',1.16],['Provida',1.45],['Uno',0.46]]
 const TABLA=[[0,13.5,0,0],[13.5,30,0.04,0.54],[30,50,0.08,1.74],[50,70,0.135,4.49],[70,90,0.23,11.14],[90,120,0.304,17.8],[120,310,0.35,23.32],[310,Infinity,0.4,38.82]]
 const tramo=(base,utm)=>TABLA.find(([a,b])=>base>a*utm&&base<=b*utm)||TABLA[0]
 const tablaHTML=utm=>'<div class="tallerTabla"><span>Desde</span><span>Hasta</span><span>Factor</span><span>Rebaja</span>'+TABLA.map(([a,b,f,re])=>`<span>${$f(a*utm)}</span><span>${b===Infinity?'y más':$f(b*utm)}</span><span>${f?ff(f):'Exento'}</span><span>${$f(re*utm)}</span>`).join('')+'</div>'
 const gratif=(base)=>{const g=base*0.25,tope=4.75*IMM/12;return {g:r0(Math.min(g,tope)),bruta:r0(g),tope:r0(tope),topada:g>tope}}

 // Cada generador devuelve: datos, pregunta, respuesta, pasos.
 const gens={
  imponible:{t:'Imponible y no imponible',d:4,icon:'wallet',make(){
   const base=R(IMM,1350000,5000),he=pickOne([0,R(18000,95000,100)]),bono=pickOne([0,R(30000,150000,1000)]),com=pickOne([0,0,R(40000,220000,1000)])
   const gr=gratif(base+he+bono+com).g
   const col=R(30000,90000,1000),mov=R(25000,70000,1000),caja=pickOne([0,R(8000,30000,500)]),fam=pickOne([0,0,R(4000,22000,1)])
   const imp=[['Sueldo base',base],['Horas extra',he],['Bono de producción',bono],['Comisiones',com],['Gratificación (art. 50)',gr]].filter(x=>x[1])
   const no=[['Asignación de colación',col],['Asignación de movilización',mov],['Asignación de pérdida de caja',caja],['Asignación familiar',fam]].filter(x=>x[1])
   const ti=imp.reduce((s,x)=>s+x[1],0),tn=no.reduce((s,x)=>s+x[1],0),askNo=Math.random()<0.35
   return {intro:'Una trabajadora tiene los siguientes haberes en su liquidación del mes:',data:pickOne([0,1])?[...imp,...no]:[...no,...imp],
    ask:askNo?'¿Cuál es el total de haberes no imponibles?':'¿Cuál es el total imponible?',ans:askNo?tn:ti,
    steps:[`Imponibles (remuneración del art. 41): ${imp.map(x=>x[0].toLowerCase()+' '+$f(x[1])).join(' + ')} = <b>${$f(ti)}</b>.`,
     `No imponibles (no son remuneración): ${no.map(x=>x[0].toLowerCase()+' '+$f(x[1])).join(' + ')} = <b>${$f(tn)}</b>.`,
     'Regla: colación, movilización, pérdida de caja, viático y asignación familiar no son imponibles. Todo lo que paga el trabajo sí lo es.']}}},
  gratificacion:{t:'Gratificación art. 50',d:4,icon:'scroll-text',make(){
   const base=R(IMM,1600000,5000),he=pickOne([0,R(15000,80000,100)]),com=pickOne([0,R(30000,200000,1000)])
   const tot=base+he+com,g=gratif(tot)
   return {intro:'La empresa paga la gratificación mensual del artículo 50 del Código del Trabajo (25 % con tope de 4,75 ingresos mínimos al año).',
    data:[['Sueldo base',base],['Horas extra',he],['Comisiones',com],['Ingreso mínimo mensual',IMM]].filter(x=>x[1]),
    ask:'¿Cuánto corresponde pagar por gratificación este mes?',ans:g.g,
    steps:[`Base: ${$f(tot)} (sueldo base${he?', horas extra':''}${com?', comisiones':''}).`,`25 % de la base: ${$f(tot)} × 0,25 = ${$f(g.bruta)}.`,
     `Tope mensual: 4,75 × ${$f(IMM)} ÷ 12 = ${$f(g.tope)}.`,`Se paga el menor: <b>${$f(g.g)}</b>${g.topada?' (manda el tope)':''}.`]}}},
  horasExtra:{t:'Horas extra',d:4,icon:'timer',make(){
   const base=R(IMM,1400000,1000),n=R(3,16),jor=42
   const vh=base/30*28/jor,ve=vh*1.5,tot=r0(ve*n)
   return {intro:`Un trabajador con jornada de ${jor} horas semanales hizo ${n} horas extraordinarias en el mes, pactadas por escrito.`,data:[['Sueldo base mensual',base],['Horas extra trabajadas',n+' h'],['Recargo legal','50 %']],
    ask:'¿Cuánto debe recibir por horas extra?',ans:tot,tol:Math.max(3,n),
    steps:[`Valor de la hora ordinaria: ${$f(base)} ÷ 30 × 28 ÷ ${jor} = $${nf(vh)}.`,`Valor de la hora extra (con 50 % de recargo): $${nf(vh)} × 1,5 = $${nf(ve)}.`,`Total: $${nf(ve)} × ${n} = <b>${$f(tot)}</b>.`,
     'El 28 representa las 4 semanas del mes: el sueldo diario por 28 días entrega el sueldo de 4 semanas, que se divide por la jornada semanal.']}}},
  descuentos:{t:'Descuentos previsionales',d:4,icon:'shield-check',make(){
   const uf=UF(),imp=R(650000,4400000,1000),[afp,com]=pickOne(AFPS),tasa=10+com,indef=Math.random()<0.7,isapre=Math.random()<0.4,plan=R(2.8,6.5,0.01)
   const topeA=r0(TOPE_AFP*uf),topeC=r0(TOPE_CES*uf),bA=Math.min(imp,topeA),bC=Math.min(imp,topeC)
   const vAfp=r0(bA*tasa/100),siete=r0(bA*0.07),vPlan=r0(plan*uf),vSal=isapre?Math.max(siete,vPlan):siete,vCes=indef?r0(bC*0.006):0,tot=vAfp+vSal+vCes
   return {intro:`Trabajador con contrato ${indef?'indefinido':'a plazo fijo'}, afiliado a AFP ${afp} y a ${isapre?'una Isapre con plan de '+nf(plan)+' UF':'Fonasa'}.`,
    data:[['Total imponible',imp],['Tasa AFP (10 % + comisión)',pc(tasa)],...(isapre?[['Plan de salud',nf(plan)+' UF']]:[]),['Valor UF','$'+nf(uf)],['Tope imponible AFP y salud',nf(TOPE_AFP,1)+' UF'],['Tope imponible seguro de cesantía',nf(TOPE_CES,1)+' UF']],
    ask:'¿Cuál es el total de descuentos previsionales del trabajador?',ans:tot,tol:4,
    steps:[`Topes en pesos: AFP y salud ${nf(TOPE_AFP,1)} × $${nf(uf)} = ${$f(topeA)}; cesantía ${$f(topeC)}.${imp>topeA?' El imponible supera el tope de AFP: se usa el tope.':''}`,
     `AFP: ${$f(bA)} × ${pc(tasa)} = ${$f(vAfp)}.`,
     isapre?`Salud: el 7 % es ${$f(siete)} y el plan cuesta ${nf(plan)} × $${nf(uf)} = ${$f(vPlan)}. Se descuenta el mayor: ${$f(vSal)}.`:`Salud Fonasa: ${$f(bA)} × 7 % = ${$f(vSal)}.`,
     indef?`Seguro de cesantía (indefinido, 0,6 % el trabajador): ${$f(bC)} × 0,6 % = ${$f(vCes)}.`:'Seguro de cesantía: en plazo fijo el trabajador no aporta (el empleador paga 3 %).',
     `Total: <b>${$f(tot)}</b>.`]}}},
  impuesto:{t:'Impuesto único',d:4,icon:'calculator',make(){
   const utm=UTM(),uf=UF(),imp=R(1100000,4300000,1000),[afp,com]=pickOne(AFPS),tasa=10+com
   const bA=Math.min(imp,r0(TOPE_AFP*uf)),bC=Math.min(imp,r0(TOPE_CES*uf)),vAfp=r0(bA*tasa/100),vSal=r0(bA*0.07),vCes=r0(bC*0.006)
   const base=imp-vAfp-vSal-vCes,[,,f,re]=tramo(base,utm),imp2=Math.max(0,r0(base*f-re*utm))
   return {intro:`Trabajador con contrato indefinido, afiliado a AFP ${afp} y a Fonasa. Usa la tabla mensual del impuesto único de segunda categoría.`,
    data:[['Total imponible',imp],['Tasa AFP',pc(tasa)],['Salud','7 %'],['Seguro de cesantía trabajador','0,6 %'],['Valor UF','$'+nf(uf)],['Valor UTM',utm],['Tope AFP y salud',nf(TOPE_AFP,1)+' UF'],['Tope cesantía',nf(TOPE_CES,1)+' UF']],
    table:tablaHTML(utm),ask:'¿Cuánto es el impuesto único del mes?',ans:imp2,tol:5,
    steps:[`Cotizaciones del trabajador: AFP ${$f(vAfp)} + salud ${$f(vSal)} + cesantía ${$f(vCes)}.`,
     `Base tributable: ${$f(imp)} − ${$f(vAfp+vSal+vCes)} = ${$f(base)}.`,
     f?`La base cae en el tramo con factor ${ff(f)} y rebaja ${$f(re*utm)}.`:'La base es menor que 13,5 UTM: está exenta.',
     f?`Impuesto: ${$f(base)} × ${ff(f)} − ${$f(re*utm)} = <b>${$f(imp2)}</b>.`:'Impuesto: <b>$0</b>.',
     'Error típico: aplicar la tabla al imponible sin rebajar antes las cotizaciones.']}}},
  liquido:{t:'Sueldo líquido',d:4,icon:'list-checks',make(){
   const utm=UTM(),uf=UF(),base=R(600000,1800000,5000),bono=pickOne([0,R(30000,160000,1000)]),gr=gratif(base+bono).g,col=R(30000,80000,1000),mov=R(25000,60000,1000)
   const [afp,com]=pickOne(AFPS),tasa=10+com,imp=base+bono+gr,bA=Math.min(imp,r0(TOPE_AFP*uf)),vAfp=r0(bA*tasa/100),vSal=r0(bA*0.07),vCes=r0(Math.min(imp,r0(TOPE_CES*uf))*0.006)
   const bt=imp-vAfp-vSal-vCes,[,,f,re]=tramo(bt,utm),iu=Math.max(0,r0(bt*f-re*utm)),liq=imp+col+mov-vAfp-vSal-vCes-iu
   return {intro:`Trabajadora con contrato indefinido, AFP ${afp} y Fonasa. La gratificación ya está calculada.`,
    data:[['Sueldo base',base],['Bono de producción',bono],['Gratificación',gr],['Colación',col],['Movilización',mov],['Tasa AFP',pc(tasa)],['Valor UTM',utm]].filter(x=>x[1]),
    table:tablaHTML(utm),ask:'¿Cuál es el sueldo líquido a pagar?',ans:liq,tol:8,
    steps:[`Imponible: ${$f(base)}${bono?' + '+$f(bono):''} + ${$f(gr)} = ${$f(imp)}. No imponible: ${$f(col+mov)}.`,
     `Cotizaciones: AFP ${$f(vAfp)} + Fonasa ${$f(vSal)} + cesantía ${$f(vCes)} = ${$f(vAfp+vSal+vCes)}.`,
     `Base tributable ${$f(bt)} → impuesto único ${$f(iu)}.`,
     `Líquido: ${$f(imp)} + ${$f(col+mov)} − ${$f(vAfp+vSal+vCes)} − ${$f(iu)} = <b>${$f(liq)}</b>.`]}}},
  feriado:{t:'Feriado proporcional',d:4,icon:'calendar-days',make(){
   const m=R(1,11),em=R(1,10),ini=new Date(2026,em-m,1),end=new Date(2026,em,R(3,27))
   const dias=end.getDate(),rem=R(600000,1800000,5000),hab=m*1.25+dias*1.25/30,ent=Math.floor(hab+1e-9),frac=hab-ent
   let d=new Date(end),walked=0,count=0,inh=0
   while(count<ent){d.setDate(d.getDate()+1);walked++;const w=d.getDay();if(w===0||w===6)inh++;else count++}
   const corr=walked+frac,dia=rem/30,tot=r0(corr*dia)
   return {intro:`Un trabajador renuncia y su contrato termina el ${fecha(end)}. Su último periodo de feriado empezó a contar el ${fecha(ini)} y ya usó todo el feriado de años anteriores. Supón que no hay festivos después del término.`,
    data:[['Remuneración mensual',rem],['Inicio del periodo',fecha(ini)],['Término del contrato',fecha(end)]],
    ask:'¿Cuánto se le paga por feriado proporcional?',ans:tot,tol:6,
    steps:[`Tiempo trabajado en el periodo: ${m} ${m>1?'meses':'mes'} y ${dias} días.`,
     `Días hábiles: ${m} × 1,25 + ${dias} × 1,25 ÷ 30 = ${nf(hab,3)}.`,
     `Se cuentan desde el día siguiente al término. Los ${ent} días hábiles enteros ocupan ${walked} días corridos, de los cuales ${inh} son sábados o domingos. Días corridos: ${walked} + ${nf(frac,3)} = ${nf(corr,3)}.`,
     `Valor día: ${$f(rem)} ÷ 30 = $${nf(dia)}. Pago: ${nf(corr,3)} × $${nf(dia)} = <b>${$f(tot)}</b>.`,
     'El sábado siempre es inhábil para el feriado.']}}},
  finiquito:{t:'Finiquito art. 161',d:4,icon:'briefcase-business',make(){
   const uf=UF(),yrs=R(1,14),extra=pickOne([1,2,3,4,5,7,8,9,10,11]),ini=new Date(2025-yrs,R(0,11),1)
   const end=new Date(ini.getFullYear()+yrs,ini.getMonth()+extra,0),rem=R(700000,4600000,5000),aviso=Math.random()<0.55
   const anos=Math.min(11,yrs+(extra>6?1:0)),tope=r0(90*uf),b=Math.min(rem,tope),sust=aviso?0:b,ias=b*anos,cic=r0(rem*0.016*R(10,12*Math.min(yrs,11),1)*0.9),tot=sust+ias-Math.min(cic,ias)
   return {intro:`La empresa despide a una trabajadora por necesidades de la empresa (art. 161) ${aviso?'con 30 días de aviso':'sin aviso previo'}. Calcula solo las indemnizaciones, sin feriado ni días trabajados.`,
    data:[['Fecha de ingreso',fecha(ini)],['Fecha de término',fecha(end)],['Remuneración mensual (art. 172)',rem],['Valor UF','$'+nf(uf)],['Aporte del empleador a su cuenta de cesantía',cic]],
    ask:'¿Cuál es el total de indemnizaciones a pagar?',ans:tot,tol:4,
    steps:[`Antigüedad: ${yrs} años y ${extra} meses. ${extra>6?'La fracción supera 6 meses y cuenta como un año':'La fracción no supera 6 meses y no se cuenta'}${yrs+(extra>6?1:0)>11?'; el tope es 11 años':''}: ${anos} años.`,
     `Tope de remuneración: 90 UF = ${$f(tope)}. Base: ${$f(b)}${rem>tope?' (manda el tope)':''}.`,
     aviso?'Hubo 30 días de aviso: no corresponde indemnización sustitutiva.':`Sin aviso: indemnización sustitutiva de una remuneración, ${$f(sust)}.`,
     `Años de servicio: ${$f(b)} × ${anos} = ${$f(ias)}. Se descuenta el aporte del empleador al seguro de cesantía: ${$f(ias)} − ${$f(Math.min(cic,ias))} = ${$f(ias-Math.min(cic,ias))}.`,
     `Total: <b>${$f(tot)}</b>.`]}}},
  cesantia:{t:'Seguro de cesantía',d:4,icon:'users-round',make(){
   const uf=UF(),imp=R(560000,6200000,1000),tipo=pickOne(['indefinido','plazo fijo','obra o faena']),quien=tipo==='indefinido'?pickOne(['trabajador','empleador']):'empleador'
   const tope=r0(TOPE_CES*uf),b=Math.min(imp,tope),tasa=tipo==='indefinido'?(quien==='trabajador'?0.6:2.4):3,v=r0(b*tasa/100)
   return {intro:`Trabajador con contrato ${tipo}.`,data:[['Total imponible',imp],['Valor UF','$'+nf(uf)],['Tope imponible seguro de cesantía',nf(TOPE_CES,1)+' UF']],
    ask:`¿Cuánto aporta el ${quien} al seguro de cesantía este mes?`,ans:v,tol:2,
    steps:[`Tasas: indefinido 0,6 % el trabajador y 2,4 % el empleador; plazo fijo u obra, solo el empleador 3 %.`,
     `Base: ${imp>tope?'el imponible supera el tope, se usa '+$f(tope):$f(b)}.`,`Aporte: ${$f(b)} × ${pc(tasa)} = <b>${$f(v)}</b>.`,
     tipo==='indefinido'&&quien==='empleador'?'Del 2,4 %, 1,6 % va a la cuenta individual y 0,8 % al fondo solidario.':'Del 3 %, 2,8 % va a la cuenta individual y 0,2 % al fondo solidario.']}}},
  honorarios:{t:'Boleta de honorarios',d:4,icon:'pen-line',make(){
   const ret=15.25,inv=Math.random()<0.45,bruto=R(150000,1500000,1000),r=r0(bruto*ret/100),liq=bruto-r
   return inv?{intro:'Una profesional emite una boleta de honorarios en 2026 y quiere recibir un monto líquido exacto.',data:[['Líquido que quiere recibir',liq],['Retención 2026',pc(ret)]],
     ask:'¿Por qué monto bruto debe emitir la boleta?',ans:bruto,tol:3,
     steps:[`El líquido es el 100 % − ${pc(ret)} = ${pc(100-ret)} del bruto.`,`Bruto: ${$f(liq)} ÷ ${nf((100-ret)/100,4)} = <b>${$f(bruto)}</b>.`,`Comprobación: retención ${$f(r)}; ${$f(bruto)} − ${$f(r)} = ${$f(liq)}.`]}
    :(()=>{const ret2=Math.random()<0.5;return {intro:'Una empresa recibe una boleta de honorarios en 2026 y debe retener el impuesto.',data:[['Monto bruto de la boleta',bruto],['Retención 2026',pc(ret)]],
     ask:ret2?'¿Cuánto debe retener la empresa?':'¿Cuánto recibe líquido la profesional?',ans:ret2?r:liq,tol:2,
     steps:[`Retención: ${$f(bruto)} × ${pc(ret)} = ${$f(r)}.`,`Líquido: ${$f(bruto)} − ${$f(r)} = ${$f(liq)}.`,'La empresa paga la retención en su F29 del mes siguiente.']}})()}},
  importacion:{t:'Tributos de importación',d:1,icon:'network',make(){
   const fob=R(2000,60000,10),fl=r0(fob*R(4,12)/100),seg=r0(fob*R(0.5,2,0.1)/100),tc=R(880,990,1),tlc=Math.random()<0.3
   const cif=fob+fl+seg,av=tlc?0:cif*0.06,iva=(cif+av)*0.19,tot=r0((av+iva)*tc)
   return {intro:`Una pyme importa mercadería ${tlc?'desde un país con tratado de libre comercio y presenta el certificado de origen, por lo que el arancel es 0 %':'sin tratado vigente: paga el arancel general de 6 %'}. No hay impuestos adicionales.`,
    data:[['Valor FOB','US$ '+fob.toLocaleString('es-CL')],['Flete','US$ '+fl.toLocaleString('es-CL')],['Seguro','US$ '+seg.toLocaleString('es-CL')],['Tipo de cambio','$'+tc]],
    ask:'¿Cuánto paga en total por tributos de importación, en pesos?',ans:tot,tol:Math.max(3,r0(tot*0.0005)),
    steps:[`CIF = FOB + flete + seguro = US$ ${cif.toLocaleString('es-CL')}.`,
     tlc?'Ad valorem: 0 % por el tratado.':`Ad valorem: 6 % del CIF = US$ ${nf(av)}.`,
     `IVA: 19 % de (CIF + ad valorem) = US$ ${nf(iva)}.`,
     `Total: US$ ${nf(av+iva)} × $${tc} = <b>${$f(tot)}</b>.`]}}},
  iva:{t:'IVA y F29',d:1,icon:'files',make(){
   const ventas=R(4000000,40000000,10000),compras=r0(ventas*R(0.35,1.15,0.01)),rem=pickOne([0,0,R(50000,900000,1000)])
   const deb=r0(ventas*0.19),cred=r0(compras*0.19),res=deb-cred-rem
   return {intro:'Datos del mes de una empresa afecta a IVA, para su declaración en el F29. Los montos de ventas y compras son netos.',
    data:[['Ventas netas del mes',ventas],['Compras netas con factura',compras],['Remanente de crédito fiscal del mes anterior',rem]].filter(x=>x[0].startsWith('Rem')?x[1]:1),
    ask:res>=0?'¿Cuánto IVA debe pagar este mes?':'¿Cuánto remanente de crédito fiscal queda para el mes siguiente?',ans:Math.abs(res),tol:2,
    steps:[`Débito fiscal: ${$f(ventas)} × 19 % = ${$f(deb)}.`,`Crédito fiscal: ${$f(compras)} × 19 % = ${$f(cred)}${rem?' + remanente '+$f(rem):''}.`,
     res>=0?`IVA a pagar: ${$f(deb)} − ${$f(cred+rem)} = <b>${$f(res)}</b>.`:`El crédito supera al débito: queda un remanente de <b>${$f(-res)}</b> para el mes siguiente.`]}}}
 }
 return {gens,parse:s=>{
  const t=String(s).replace(/\$|\s|%|°/g,'').replace('−','-'),f=t.match(/^(-?\d+)\/(\d+)$/)
  if(f)return +f[2]?f[1]/f[2]:null
  // El punto separa miles. En un número como 0.5 se lee como coma decimal.
  const v=/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)?t.replace(/\./g,''):t
  return v&&!isNaN(+v.replace(',','.'))?+v.replace(',','.'):null
 },money:$f}
})()
if(typeof module!=='undefined')module.exports=TALLER
// Tipos de ejercicio por área. Cada asignatura agrega los suyos en su propio archivo.
const TALLERES={89:TALLER.gens}

if(typeof window!=='undefined'){
 const tkey='aula-ecep-taller-v1'
 let tlog={},cur=null
 try{tlog=JSON.parse(localStorage.getItem(tkey))||{}}catch{}
 const tsave=()=>{try{localStorage.setItem(tkey,JSON.stringify(tlog))}catch{}}
 // Sin unidad propia, el resultado es dinero.
 const show=(v,u)=>u===undefined||u==='$'?TALLER.money(v):v.toLocaleString('es-CL',{maximumFractionDigits:4}).replace('-','−')+u
 const gen=k=>Object.values(TALLERES).map(t=>t[k]).find(Boolean)
 const pasos=e=>e.steps.map(s=>'<li>'+(e.u===undefined?s:mate(s))+'</li>').join('')
 window.taller=function(){
  const gens=TALLERES[area],dinero=area===89
  const tiles=Object.entries(gens).map(([k,g])=>{const s=tlog[k]||{ok:0,n:0}
   return `<button class="domain" onclick="tallerGo('${k}')">${domBadge(g.d)}<div class="domainText"><b>${g.t}</b><small>${g.s?g.s+' ':''}${s.n?s.ok+' de '+s.n+' correctos':'Sin intentos'}</small></div>${ic('chevron-right',18)}</button>`}).join('')
  page('taller',`<div class="spread intro"><div><div class="title"><h1>Taller de cálculo</h1><span class="tag">Datos al azar</span></div><p>Cada ejercicio trae datos nuevos. Escribe el resultado, compruébalo y revisa la solución paso a paso.</p></div>${btn(ic('sparkles',18)+'Ejercicio al azar',"tallerGo('')",'primary')}</div>
  <section class="card domains tallerList"><div class="secthead"><h2>Elige un tipo de cálculo</h2><small>${Object.keys(gens).length} tipos</small></div>${tiles}</section>
  <p class="tallerNote">${ic('info',16)} ${dinero?'Las cifras de UF, UTM, topes y comisiones son datos del ejercicio, cercanos a los de 2026. En la prueba usa siempre los que entrega el enunciado.':'Resuelve sin calculadora, como en la prueba. Puedes escribir decimales con coma y fracciones como 3/4.'} Tus intentos del taller se guardan solo en este navegador.</p>`,3)
 }
 window.tallerGo=function(k){
  const keys=Object.keys(TALLERES[area]);k=k||keys[Math.floor(Math.random()*keys.length)]
  const g=gen(k),e=g.make();cur={k,e,done:false,mix:!arguments[0]}
  const rows=e.data.map(([a,b])=>`<span>${mate(a)}</span><span>${typeof b==='number'?show(b):mate(b)}</span>`).join('')
  page('taller',`<div class="tallerTop">${btn(ic('arrow-left',17)+'Volver al taller','taller()','textlink')}</div>
  <article class="card question tallerQ"><div class="row"><span class="tag">${esc(g.t)}</span><span class="tag tallerDom">Dominio ${g.d}</span></div>
  <div class="stem"><p>${mate(e.intro)}</p>${rows?`<div class="gridtable">${rows}</div>`:''}${e.table||''}${e.fig?figure(e.fig):''}<p>${mate(e.ask)}</p></div>
  <form class="tallerForm" onsubmit="event.preventDefault();tallerCheck()"><label for="tallerIn">Tu resultado${e.u?.trim()?', en '+(e.u==='$'?'pesos':e.u==='°'?'grados':e.u.trim()):''}</label><div class="row"><input id="tallerIn" ${e.u===undefined?'inputmode="decimal"':''} autocomplete="off" placeholder="${e.u===undefined?'Ej.: 123.456':'Ej.: 12,5'}"><button class="primary" type="submit">${ic('check',17)}Comprobar</button></div></form>
  <div class="actions tallerActs">${btn(ic('eye',17)+'Ver solución','tallerShow()','outline')}${btn(ic('refresh-ccw',17)+'Otro ejercicio',`tallerGo('${cur.mix?'':k}')`,'outline')}</div>
  <div class="feedback" id="tallerFb" tabindex="-1" hidden></div></article>`,3)
  $('#tallerIn').focus()
 }
 window.tallerState=()=>cur
 window.tallerCheck=function(){
  if(!cur)return
  const v=TALLER.parse($('#tallerIn').value),e=cur.e
  if(v===null)return tallerShow('Escribe un número para comprobar.')
  const ok=Math.abs(v-e.ans)<=(e.tol??2)
  if(!cur.done){cur.done=true;const s=tlog[cur.k]||(tlog[cur.k]={ok:0,n:0});s.n++;if(ok)s.ok++;tsave()}
  tallerShow(ok?`<h3 class="green">${ic('circle-check',19)} Correcto: ${show(e.ans,e.u)}</h3>`:`<h3 class="red">${ic('circle-x',19)} No coincide. Escribiste ${show(v,e.u)} y el resultado es ${show(e.ans,e.u)}</h3>`)
 }
 window.tallerShow=function(msg=''){
  if(!cur)return
  const fb=$('#tallerFb'),e=cur.e
  if(!msg&&!cur.done){cur.done=true;const s=tlog[cur.k]||(tlog[cur.k]={ok:0,n:0});s.n++;tsave()}
  fb.hidden=false
  fb.innerHTML=(msg.startsWith('<h3')||!msg?msg||`<h3>Resultado: ${show(e.ans,e.u)}</h3>`:`<p>${msg}</p>`)+(msg.startsWith('Escribe')?'':`<div class="explain"><h3>Paso a paso</h3><ol class="tallerSteps">${pasos(e)}</ol></div>`)
  fb.focus({preventScroll:false})
 }
}
