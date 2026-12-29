'use strict'
// Taller de Ciencias Naturales de Educación Básica. Cada tipo corresponde a un subdominio del temario 2026.
// `u` es la unidad del resultado y `tol` el margen aceptado. Los datos se generan de nuevo en cada ejercicio.
{
 const R=(a,b,paso=1)=>a+paso*Math.floor(Math.random()*(Math.floor((b-a)/paso)+1))
 const uno=a=>a[Math.floor(Math.random()*a.length)]
 const n=v=>v.toLocaleString('es-CL',{maximumFractionDigits:2}).replace('-','−')
 const r2=v=>+v.toFixed(2)

 TALLERES[65]={
  cn_energia:{t:'Energía de una porción',s:'1.3',d:1,make(){
   const p=R(2,14),g=R(2,16),c=R(8,40),kp=4*p,kg=9*g,kc=4*c,total=kp+kg+kc
   return {intro:'La etiqueta de un alimento indica los nutrientes de una porción. Las proteínas y los carbohidratos aportan 4 kcal por gramo, y las grasas, 9 kcal por gramo.',data:[['Proteínas',p+' g'],['Grasas',g+' g'],['Carbohidratos',c+' g']],
    ask:'¿Cuánta energía aporta la porción?',ans:total,u:' kcal',tol:.5,
    steps:[`Proteínas: ${p} · 4 = ${kp} kcal. Carbohidratos: ${c} · 4 = ${kc} kcal.`,`Grasas: ${g} · 9 = ${kg} kcal.`,`Total: ${kp} + ${kc} + ${kg} = ${n(total)} kcal.`]}}},
  cn_ciclo:{t:'Día probable de la ovulación',s:'1.4',d:1,make(){
   const L=R(24,35)
   return {intro:'La ovulación ocurre, en promedio, 14 días antes de la menstruación siguiente. El cálculo es una estimación y no sirve por sí solo como método anticonceptivo.',data:[['Duración del ciclo',L+' días']],
    ask:'¿En qué día del ciclo se espera la ovulación?',ans:L-14,u:'',tol:.01,
    steps:['La fase que sigue a la ovulación dura cerca de 14 días y varía poco. La que cambia es la primera.',`${L} − 14 = ${L-14}.`,`La ovulación se espera cerca del día ${L-14}.`]}}},
  cn_poblacion:{t:'Variación de una población',s:'2.2',d:2,make(){
   const c=uno([-60,-50,-40,-30,-25,-20,20,25,40,50]),v=uno([80,120,160,200,240,400,600]),w=v*(100+c)/100
   return {intro:c<0?'Un censo registra una especie antes y después de varios años de captura intensa.':'Un censo registra una especie antes y después de proteger su zona de reproducción.',data:[['Censo inicial',n(v)+' individuos'],['Censo final',n(w)+' individuos']],
    ask:`¿En qué porcentaje ${c<0?'disminuyó':'aumentó'} la población?`,ans:Math.abs(c),u:' %',tol:.05,
    steps:[`La diferencia es ${n(Math.abs(w-v))} individuos.`,`Se compara con el censo inicial: ${n(Math.abs(w-v))} : ${n(v)} = ${n(Math.abs(c)/100)}.`,`${n(Math.abs(c)/100)} · 100 = ${Math.abs(c)} %.`]}}},
  cn_particulas:{t:'Partículas de un átomo o ion',s:'3.1',d:3,make(){
   const [nom,Z,A,q]=uno([['sodio',11,23,1],['magnesio',12,24,2],['aluminio',13,27,3],['flúor',9,19,-1],['oxígeno',8,16,-2],['cloro',17,35,-1],['calcio',20,40,2],['potasio',19,39,1],['azufre',16,32,-2],['litio',3,7,1]]),neu=Math.random()<.4,carga=(q>0?'+':'−')+Math.abs(q)
   return {intro:`Se estudia un ion de ${nom}.`,data:[['Protones',String(Z)],['Número másico',String(A)],['Carga',carga]],
    ask:neu?'¿Cuántos neutrones tiene?':'¿Cuántos electrones tiene?',ans:neu?A-Z:Z-q,u:neu?' neutrones':' electrones',tol:.01,
    steps:neu?['El número másico cuenta protones y neutrones.','La carga depende de los electrones, así que no influye en este cálculo.',`${A} − ${Z} = ${A-Z} neutrones.`]:
     ['En un átomo neutro hay tantos electrones como protones.',q>0?`La carga ${carga} indica que perdió ${q} ${q===1?'electrón':'electrones'}.`:`La carga ${carga} indica que ganó ${-q} ${q===-1?'electrón':'electrones'}.`,`${Z} ${q>0?'− '+q:'+ '+-q} = ${Z-q} electrones.`]}}},
  cn_gas:{t:'Presión y temperatura de un gas',s:'3.1',d:3,make(){
   const [a,b]=uno([[300,450],[300,600],[250,375],[200,300],[400,500],[320,400],[280,420],[300,360]]),P=uno([1,1.5,2,2.4,3,4]),cel=Math.random()<.4,f=P*b/a,dato=t=>cel?n(t-273)+' °C':t+' K'
   return {intro:'Un gas ideal está en un recipiente rígido y cerrado. Su volumen no cambia al calentarlo.',data:[['Presión inicial',n(P)+' atm'],['Temperatura inicial',dato(a)],['Temperatura final',dato(b)]],
    ask:'¿Cuál es la presión final?',ans:r2(f),u:' atm',tol:.02,
    steps:[cel?`Se trabaja en kelvin: ${n(a-273)} + 273 = ${a} K y ${n(b-273)} + 273 = ${b} K.`:'Las temperaturas ya están en kelvin.','A volumen constante, la presión es proporcional a la temperatura absoluta.',`${n(P)} · {${b}|${a}} = ${n(r2(f))} atm.`]}}},
  cn_peso:{t:'Masa y peso en otro lugar',s:'4.1',d:4,make(){
   const [lugar,g]=uno([['la Luna',1.6],['Marte',3.7],['Júpiter',24.8],['Venus',8.9],['Neptuno',11.2]]),m=uno([5,10,20,30,40,50,60,80]),W=r2(m*9.8),masa=Math.random()<.35
   return {intro:`Una caja con instrumentos se pesa en la Tierra antes de llevarla a ${lugar}.`,data:[['Peso en la Tierra',n(W)+' N'],['Gravedad en la Tierra','9,8 m/s²'],['Gravedad en '+lugar,n(g)+' m/s²']],
    ask:masa?`¿Cuál es la masa de la caja en ${lugar}?`:`¿Cuánto pesa la caja en ${lugar}?`,ans:masa?m:r2(m*g),u:masa?' kg':' N',tol:masa?.05:.5,
    steps:[`Masa: ${n(W)} : 9,8 = ${m} kg.`,...(masa?['La masa indica la cantidad de materia y no depende del lugar.',`En ${lugar} sigue siendo ${m} kg.`]:['La masa es la misma en todas partes. Lo que cambia es la gravedad.',`Peso: ${m} · ${n(g)} = ${n(r2(m*g))} N.`])]}}},
  cn_neta:{t:'Fuerza neta',s:'4.1',d:4,make(){
   const a=R(20,90,5),b=R(10,60,5),dos=Math.random()<.5,roce=R(5,15,5),der=dos?a+b:a,izq=dos?roce:Math.min(b,a-5),f=der-izq
   return {intro:dos?'Dos personas empujan una caja hacia la derecha y el roce se opone.':'Una persona empuja una caja hacia la derecha y el roce se opone.',data:[['Empujón de la primera persona',a+' N'],...(dos?[['Empujón de la segunda persona',b+' N']]:[]),['Roce',izq+' N']],
    ask:'¿Cuánto mide la fuerza neta?',ans:f,u:' N',tol:.01,
    steps:[dos?`Las fuerzas del mismo sentido se suman: ${a} + ${b} = ${der} N hacia la derecha.`:`Hacia la derecha actúan ${a} N.`,`El roce actúa hacia la izquierda con ${izq} N. Las fuerzas de sentido contrario se restan.`,`${der} − ${izq} = ${f} N hacia la derecha. La caja aumenta su rapidez.`]}}},
  cn_resistencia:{t:'Resistencia total del circuito',s:'4.2',d:4,make(){
   const serie=Math.random()<.5,[x,y,p]=uno([[6,3,2],[6,6,3],[12,4,3],[10,10,5],[12,6,4],[20,5,4],[8,8,4],[30,15,10],[20,20,10],[15,10,6]])
   return {intro:`Dos ampolletas se conectan en ${serie?'serie':'paralelo'}.`,data:[['Resistencia 1',x+' Ω'],['Resistencia 2',y+' Ω']],ask:'¿Cuál es la resistencia total?',ans:serie?x+y:p,u:' Ω',tol:.01,
    steps:serie?['En serie hay un solo camino, así que la corriente atraviesa ambas resistencias.','Las resistencias se suman.',`${x} + ${y} = ${x+y} Ω.`]:
     ['En paralelo hay dos caminos, así que la resistencia total es menor que cualquiera de las dos.',`Para dos resistencias, se divide su producto por su suma: {${x} · ${y}|${x} + ${y}}.`,`${x*y} : ${x+y} = ${p} Ω.`]}}},
  cn_corriente:{t:'Intensidad de la corriente',s:'4.2',d:4,make(){
   if(Math.random()<.5){
    const I=uno([.5,1.5,2,2.5,3,4]),t=uno([4,6,10,20,30]),Q=I*t
    return {intro:'Un amperímetro permite conocer cuánta carga pasa por un cable.',data:[['Carga',n(Q)+' C'],['Tiempo',t+' s']],ask:'¿Cuál es la intensidad de la corriente?',ans:I,u:' A',tol:.01,
     steps:['La intensidad es la carga que pasa en cada segundo.','Se divide la carga por el tiempo.',`${n(Q)} : ${t} = ${n(I)} A.`]}
   }
   const [V,r]=uno([[12,4],[9,3],[6,12],[12,8],[4.5,9],[24,6],[9,18],[220,55]])
   return {intro:'Un artefacto se conecta a una fuente de voltaje constante.',data:[['Voltaje',n(V)+' V'],['Resistencia',r+' Ω']],ask:'¿Cuál es la intensidad de la corriente?',ans:V/r,u:' A',tol:.01,
    steps:['La ley de Ohm relaciona las tres magnitudes: voltaje = intensidad · resistencia.','Para obtener la intensidad se divide el voltaje por la resistencia.',`${n(V)} : ${r} = ${n(V/r)} A.`]}}},
  cn_suelo:{t:'Agua que retiene un suelo',s:'5.1',d:5,make(){
   const v=uno([100,150,200,250]),k=uno([20,30,40,50,60,70,80]),esc=v*(100-k)/100
   return {intro:'Se vierte agua sobre una muestra de suelo seco y se mide lo que escurre al vaso.',data:[['Agua vertida',v+' mL'],['Agua que escurrió',n(esc)+' mL']],ask:'¿Qué porcentaje del agua retuvo el suelo?',ans:k,u:' %',tol:.05,
    steps:[`Agua retenida: ${v} − ${n(esc)} = ${n(v-esc)} mL.`,`Se compara con el agua vertida: ${n(v-esc)} : ${v} = ${n(k/100)}.`,`${n(k/100)} · 100 = ${k} %. Mientras más fino el grano, mayor suele ser este valor.`]}}},
  cn_promedio:{t:'Comparar grupos con promedios',s:'6.1',d:6,make(){
   const med=(m,k)=>{const a=R(1,k),b=R(1,k);return [m-a,m+a-b,m+b]},x=R(8,14),y=x+R(2,6),c=med(x,2),e=med(y,2),sum=v=>v.reduce((a,b)=>a+b,0)
   return {intro:'Un curso mide cuánto crecieron tres plantas con abono y tres sin abono, en centímetros.',data:[['Con abono',e.join(', ')],['Sin abono',c.join(', ')]],ask:'¿Cuántos centímetros más crecieron, en promedio, las plantas con abono?',ans:y-x,u:' cm',tol:.01,
    steps:[`Con abono: (${e.join(' + ')}) : 3 = ${sum(e)} : 3 = ${y} cm.`,`Sin abono: (${c.join(' + ')}) : 3 = ${sum(c)} : 3 = ${x} cm.`,`${y} − ${x} = ${y-x} cm. Con más plantas por grupo, la comparación sería más confiable.`]}}}
 }
}
