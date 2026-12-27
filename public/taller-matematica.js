'use strict'
// Taller de Matemática de Educación Básica. Cada tipo corresponde a un subdominio del temario 2026.
// `u` es la unidad del resultado y `tol` el margen aceptado. Los textos usan la escritura de dibujo.js.
{
 const R=(a,b,paso=1)=>a+paso*Math.floor(Math.random()*(Math.floor((b-a)/paso)+1))
 const uno=a=>a[Math.floor(Math.random()*a.length)]
 const n=v=>v.toLocaleString('es-CL',{maximumFractionDigits:4}).replace('-','−')
 const pesos=v=>'$'+n(v)
 const mcd=(a,b)=>b?mcd(b,a%b):a
 const primos=v=>{const f=[];for(let p=2;v>1;p++)while(v%p===0){f.push(p);v/=p}
  return [...new Set(f)].map(p=>{const k=f.filter(x=>x===p).length;return k>1?p+'^{'+k+'}':p}).join(' · ')}
 const mas=v=>v<0?'− '+n(-v):'+ '+n(v)
 const con=v=>v<0?'('+n(v)+')':n(v)
 const barajar=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1])

 TALLERES[66]={
  mb_mcd:{t:'Reparto con máximo común divisor',s:'1.1',d:1,make(){
   const g=uno([6,8,12,14,15,18,20,24]);let p,q
   do{p=R(2,7);q=R(3,9)}while(p===q||mcd(p,q)>1)
   const a=g*p,b=g*q,total=Math.random()<.4
   return {intro:'Se arman cajas de colación iguales entre sí, sin que sobren alimentos. Se quiere la mayor cantidad posible de cajas.',data:[['Frutas',n(a)],['Jugos',n(b)]],
    ask:total?'¿Cuántos productos, entre frutas y jugos, tiene cada caja?':'¿Cuántas cajas se arman?',ans:total?p+q:g,u:total?' productos':' cajas',tol:.01,
    steps:[`${n(a)} = ${primos(a)} y ${n(b)} = ${primos(b)}.`,`El máximo común divisor es ${g}, por lo que se arman ${g} cajas.`,...(total?[`Cada caja lleva ${a} : ${g} = ${p} frutas y ${b} : ${g} = ${q} jugos. En total, ${p+q} productos.`]:[])]}}},
  mb_fraccion:{t:'Fracción de una fracción',s:'1.1',d:1,make(){
   const [a,b]=uno([[1,4],[1,3],[2,5],[3,8],[1,6]]),[c,d]=uno([[1,2],[2,3],[1,5],[3,4],[2,7]]),total=b*d*R(4,15)*uno([1,5]),r1=total-total*a/b,r2=r1-r1*c/d
   const inversa=Math.random()<.5
   return {intro:`De un estanque lleno se ocupan {${a}|${b}} del agua en la mañana. En la tarde se ocupan {${c}|${d}} del agua que quedaba.`,data:[inversa?['Agua al final del día',n(r2)+' L']:['Capacidad del estanque',n(total)+' L']],
    ask:inversa?'¿Cuál es la capacidad del estanque?':'¿Cuántos litros quedan al final del día?',ans:inversa?total:r2,u:' L',tol:.01,
    steps:[`Después de la mañana quedan {${b-a}|${b}} de la capacidad.`,`Después de la tarde quedan {${d-c}|${d}} de esa parte: {${d-c}|${d}} · {${b-a}|${b}} = {${(d-c)*(b-a)}|${d*b}}.`,
     inversa?`Si {${(d-c)*(b-a)}|${d*b}} son ${n(r2)} litros, la capacidad es ${n(r2)} : {${(d-c)*(b-a)}|${d*b}} = ${n(total)} L.`:`{${(d-c)*(b-a)}|${d*b}} · ${n(total)} = ${n(r2)} L.`]}}},
  mb_proporcion:{t:'Proporcionalidad directa e inversa',s:'1.2',d:1,make(){
   if(Math.random()<.5){
    const x=R(3,9),k=R(2,9)*50,y=R(10,24)
    return {intro:'En un taller, la cantidad de género que se usa es proporcional a la cantidad de delantales.',data:[[x+' delantales',n(x*k)+' cm'],[y+' delantales','?']],ask:`¿Cuántos centímetros se necesitan para ${y} delantales?`,ans:y*k,u:' cm',tol:.01,
     steps:['Más delantales requieren más género en la misma razón: es proporcionalidad directa. El cociente es constante.',`${n(x*k)} : ${x} = ${n(k)} cm por delantal.`,`${n(k)} · ${y} = ${n(y*k)} cm.`]}
   }
   const [a,b,k]=uno([[4,6,72],[3,9,54],[8,6,96],[5,4,60],[6,10,90],[12,8,120],[6,4,48],[4,10,80]])
   return {intro:'Todas las personas trabajan al mismo ritmo.',data:[[a+' personas',k/a+' días'],[b+' personas','?']],ask:`¿Cuántos días tardan ${b} personas en hacer el mismo trabajo?`,ans:k/b,u:' días',tol:.01,
    steps:['Con más personas se tarda menos: es proporcionalidad inversa. El producto es constante.',`${a} · ${k/a} = ${k} jornadas de una persona.`,`${k} : ${b} = ${n(k/b)} días.`]}}},
  mb_porcentaje:{t:'Porcentajes sucesivos y variación',s:'1.2',d:1,make(){
   if(Math.random()<.5){
    const p=R(10,60)*1000,a=uno([10,20,25,30,40,50]),b=uno([10,20,30,40,50]),f=p*(100+a)*(100-b)/10000
    return {intro:`Un precio subió ${a} % y después se rebajó ${b} %.`,data:[['Precio final',pesos(f)]],ask:'¿Cuál era el precio antes del alza?',ans:p,u:'$',tol:1,
     steps:[`Subir ${a} % equivale a multiplicar por ${n(1+a/100)}. Bajar ${b} % equivale a multiplicar por ${n(1-b/100)}.`,`Precio final = precio inicial · ${n((100+a)*(100-b)/10000)}.`,`Precio inicial = ${n(f)} : ${n((100+a)*(100-b)/10000)} = ${pesos(p)}.`]}
   }
   const v=uno([40,80,120,160,200,250,400]),c=uno([-40,-25,-20,-10,10,15,20,25,30,50]),w=v*(100+c)/100
   return {intro:'Un liceo registra cuántos estudiantes participan en sus talleres.',data:[['Año pasado',n(v)],['Este año',n(w)]],ask:`¿En qué porcentaje ${c>0?'aumentó':'disminuyó'} la participación?`,ans:Math.abs(c),u:' %',tol:.01,
    steps:[`La diferencia es ${n(Math.abs(w-v))} estudiantes.`,`Se compara con el valor inicial, ${n(v)}: ${n(Math.abs(w-v))} : ${n(v)} = ${n(Math.abs(c)/100)}.`,`${n(Math.abs(c)/100)} · 100 = ${n(Math.abs(c))} %.`]}}},
  mb_potencia:{t:'Potencias y notación científica',s:'1.3',d:1,make(){
   if(Math.random()<.5){
    const h=uno([2,3,4,6]),k=R(3,6),b=uno([2,3]),baja=b===2&&Math.random()<.5,q0=baja?2**k*R(3,15):R(2,9)*50,ans=baja?q0/2**k:q0*b**k
    return {intro:baja?`La cantidad de un medicamento en la sangre se reduce a la mitad cada ${h} horas.`:`Un cultivo de bacterias se ${b===2?'duplica':'triplica'} cada ${h} horas.`,data:[['Cantidad inicial',n(q0)+(baja?' mg':'')],['Tiempo transcurrido',h*k+' horas']],
     ask:'¿Qué cantidad hay al terminar ese tiempo?',ans,u:baja?' mg':'',tol:.01,steps:[`En ${h*k} horas hay ${h*k} : ${h} = ${k} períodos.`,`La cantidad se multiplica ${k} veces por ${baja?'{1|2}':b}: ${n(q0)} · ${baja?'({1|2})':b}^{${k}}.`,`${b}^{${k}} = ${b**k}, entonces la cantidad es ${n(q0)} ${baja?':':'·'} ${b**k} = ${n(ans)}${baja?' mg':''}.`]}
   }
   const a=uno([2,2.5,3,4,5,6,8]),c=uno([1.5,2,4,5,7,9]),x=R(-9,9),y=R(-6,8),m=a*c,extra=m>=10?1:0
   return {intro:`Se calcula el producto (${n(a)} · 10^{${n(x)}}) · (${n(c)} · 10^{${n(y)}}) y se escribe en notación científica.`,data:[['Forma pedida','a · 10^{n}, con a entre 1 y 10']],ask:'¿Cuál es el valor del exponente n?',ans:x+y+extra,u:'',tol:.01,
    steps:[`Se multiplican los números: ${n(a)} · ${n(c)} = ${n(m)}.`,`Con igual base, los exponentes se suman: ${con(x)} + ${con(y)} = ${n(x+y)}.`,extra?`${n(m)} = ${n(m/10)} · 10^{1}, así que se suma 1 al exponente: ${n(m/10)} · 10^{${n(x+y+1)}}. El exponente es ${n(x+y+1)}.`:`${n(m)} ya está entre 1 y 10: ${n(m)} · 10^{${n(x+y)}}. El exponente es ${n(x+y)}.`]}}},
  mb_secuencia:{t:'Término general de una secuencia',s:'2.1',d:2,make(){
   const d=uno([-5,-4,-3,3,4,5,6,7,8,9]),a=d<0?R(60,120):R(1,20),k=R(20,60),c=a-d,v=d*k+c,pos=Math.random()<.45,t=i=>n(a+d*i)
   return {intro:`Considera la secuencia ${t(0)}, ${t(1)}, ${t(2)}, ${t(3)}, …`,data:[['Primer término',t(0)],['Diferencia entre términos',n(d)]],
    ask:pos?`¿En qué posición aparece el número ${n(v)}?`:`¿Cuál es el término número ${k}?`,ans:pos?k:v,u:'',tol:.01,
    steps:[`Los términos cambian de ${n(d)} en ${n(d)}, así que la forma es ${n(d)}n + c.`,`Con n = 1 debe dar ${n(a)}: c = ${n(a)} − ${con(d)} = ${n(c)}. El término general es ${n(d)}n ${mas(c)}.`,
     pos?`${n(d)}n ${mas(c)} = ${n(v)}, entonces n = (${n(v)} − ${con(c)}) : ${con(d)} = ${k}.`:`${n(d)} · ${k} ${mas(c)} = ${n(v)}.`]}}},
  mb_ecuacion:{t:'Ecuaciones con fracciones',s:'2.2',d:2,make(){
   const [p,q]=uno([[2,3],[3,4],[2,5],[3,5],[4,6]]),x=R(-6,12),L=p*q/mcd(p,q);let a,b,c,r
   do{a=R(2,5);b=R(-9,9)||1;c=R(-9,9)||2;r=(a*x+b)/p-(x+c)/q}while((L/p)*a===L/q||!Number.isInteger(r*L))
   const N=r*L,g=mcd(Math.abs(N),L)||1,de=L/g,nu=N/g,der=nu===0?'0':de===1?n(nu):(nu<0?'−':'')+`{${Math.abs(nu)}|${de}}`,A=L/p*a-L/q,B=L/p*b-L/q*c
   return {intro:'Resuelve la ecuación.',data:[['Ecuación',`{${a}x ${mas(b)}|${p}} − {x ${mas(c)}|${q}} = ${der}`]],ask:'¿Cuál es el valor de x?',ans:x,u:'',tol:.01,
    steps:[`El mínimo común múltiplo de los denominadores es ${L}. Se multiplica cada término por ${L}: ${L/p}(${a}x ${mas(b)}) − ${L/q}(x ${mas(c)}) = ${n(N)}.`,`Al distribuir, el signo afecta a todo el paréntesis: ${L/p*a}x ${mas(L/p*b)} − ${L/q===1?'':L/q}x ${mas(-L/q*c)} = ${n(N)}.`,`Se reducen términos: ${A===1?'':n(A)}x ${mas(B)} = ${n(N)}, entonces ${A===1?'':n(A)}x = ${n(N-B)}.`,`x = ${n(x)}.`]}}},
  mb_inecuacion:{t:'Comparar dos planes',s:'2.2',d:2,make(){
   const m=R(8,40)*5,d=uno([10,20,30,40,50]),va=R(4,12)*10,fb=R(8,30)*100,fa=fb+m*d,vb=va+d
   return {intro:'Dos planes de telefonía tienen un cargo fijo mensual y un valor por minuto. Se cobran minutos enteros.',data:[['Plan A',pesos(fa)+' más '+pesos(va)+' por minuto'],['Plan B',pesos(fb)+' más '+pesos(vb)+' por minuto']],
    ask:'¿Desde cuántos minutos al mes el plan A resulta más barato?',ans:m+1,u:' minutos',tol:.01,
    steps:[`Se busca ${n(fa)} + ${va}m < ${n(fb)} + ${vb}m.`,`${n(fa)} − ${n(fb)} < (${vb} − ${va})m, es decir, ${n(fa-fb)} < ${d}m.`,`m > ${n(fa-fb)} : ${d} = ${m}. Con ${m} minutos cuestan lo mismo.`,`El primer entero mayor es ${m+1}. El plan A conviene desde ${m+1} minutos.`]}}},
  mb_funcion:{t:'Función afín desde dos datos',s:'2.3',d:2,make(){
   const m=R(3,18)*50,f=R(6,40)*100,x=R(2,6),y=x+R(2,6),z=y+R(3,12),fijo=Math.random()<.35,v=t=>m*t+f
   return {intro:'Un transporte cobra un cargo fijo más un valor por kilómetro.',data:[[x+' km',pesos(v(x))],[y+' km',pesos(v(y))]],ask:fijo?'¿Cuál es el cargo fijo?':`¿Cuánto cuesta un recorrido de ${z} km?`,ans:fijo?f:v(z),u:'$',tol:.5,
    steps:[`Entre ${x} y ${y} km hay ${y-x} km más y el costo sube ${pesos(v(y)-v(x))}.`,`El valor por kilómetro es ${n(v(y)-v(x))} : ${y-x} = ${pesos(m)}.`,`El cargo fijo es ${n(v(x))} − ${m} · ${x} = ${pesos(f)}.`,...(fijo?[]:[`f(${z}) = ${m} · ${z} + ${n(f)} = ${pesos(v(z))}.`])]}}},
  mb_angulo:{t:'Ángulos en polígonos y circunferencia',s:'3.1',d:3,make(){
   const tipo=R(0,2)
   if(tipo===0){
    const k=uno([5,6,8,9,10,12,15,18,20,24]),i=180-360/k
    return {intro:'Un polígono es regular.',data:[['Cada ángulo interior mide',n(i)+'°']],ask:'¿Cuántos lados tiene?',ans:k,u:' lados',tol:.01,steps:[`Ángulo exterior: 180° − ${n(i)}° = ${n(180-i)}°.`,'Los ángulos exteriores de un polígono convexo suman 360°.',`360° : ${n(180-i)}° = ${k} lados.`]}
   }
   if(tipo===1){
    const c=R(25,70),x=90-c
    return {intro:'En una circunferencia de centro O, el ángulo inscrito ACB abarca el arco AB. El centro O está dentro del ángulo ACB.',data:[['Ángulo ACB',c+'°']],ask:'¿Cuánto mide el ángulo OAB?',ans:x,u:'°',tol:.01,steps:[`El ángulo del centro AOB mide el doble: 2 · ${c}° = ${2*c}°.`,'OA y OB son radios, por lo que el triángulo OAB es isósceles.',`(180° − ${2*c}°) : 2 = ${x}°.`]}
   }
   const a=R(35,80),b=R(30,75)
   return {intro:'En un triángulo ABC se prolonga el lado AB más allá de B.',data:[['Ángulo interior en A',a+'°'],['Ángulo interior en C',b+'°']],ask:'¿Cuánto mide el ángulo exterior en B?',ans:a+b,u:'°',tol:.01,steps:[`El ángulo interior en B mide 180° − ${a}° − ${b}° = ${180-a-b}°.`,`El exterior es su suplemento: 180° − ${180-a-b}° = ${a+b}°.`,`Coincide con la suma de los dos interiores no contiguos: ${a}° + ${b}° = ${a+b}°.`]}}},
  mb_rombo:{t:'Rombo y teorema de Pitágoras',s:'3.2',d:3,make(){
   const [a,b,c]=uno([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[7,24,25],[12,16,20]]),area=Math.random()<.4
   return {intro:'Las diagonales de un rombo se cortan en su punto medio y forman ángulos rectos.',data:[['Diagonal mayor',2*b+' cm'],['Diagonal menor',2*a+' cm']],ask:area?'¿Cuál es su área?':'¿Cuál es su perímetro?',ans:area?2*a*b:4*c,u:area?' cm²':' cm',tol:.01,
    steps:area?[`Las diagonales forman cuatro triángulos rectángulos con catetos de ${a} cm y ${b} cm.`,`Cada uno tiene área {${a} · ${b}|2} = ${n(a*b/2)} cm².`,`4 · ${n(a*b/2)} = ${n(2*a*b)} cm². También: {${2*a} · ${2*b}|2} = ${n(2*a*b)} cm².`]:[`Las mitades de las diagonales miden ${a} cm y ${b} cm. Son los catetos de un triángulo rectángulo.`,`El lado es la hipotenusa: ${a}^{2} + ${b}^{2} = ${a*a+b*b} y su raíz es ${c} cm.`,`Perímetro: 4 · ${c} = ${4*c} cm.`]}}},
  mb_area:{t:'Área de una figura compuesta',s:'3.2',d:3,make(){
   const a=R(10,18),b=R(8,14),c=R(3,a-4),d=R(3,b-3),k=Math.min(300/a,190/b),X=v=>58+v*k,Y=v=>30+(b-v)*k,D=Dibujo,per=Math.random()<.35,ans=per?2*(a+b):a*b-c*d
   const fig=D.lienzo(390,250,`Rectángulo de ${a} cm por ${b} cm al que le falta, en la esquina superior derecha, un rectángulo de ${c} cm por ${d} cm.`,
    D.poligono([[X(0),Y(0)],[X(a),Y(0)],[X(a),Y(b-d)],[X(a-c),Y(b-d)],[X(a-c),Y(b)],[X(0),Y(b)]],{relleno:'#3157e726',color:D.azul})+D.texto(X(a/2),Y(0)+20,a+' cm',{size:14})+D.texto(X(0)-7,Y(b/2)+4,b+' cm',{size:14,anchor:'end'})+D.texto(X(a-c/2),Y(b-d)+18,c+' cm',{size:14})+D.texto(X(a-c)+7,Y(b-d/2)+4,d+' cm',{size:14,anchor:'start'}))
   return {intro:'Todos los ángulos de la figura son rectos.',data:[],fig,ask:per?'¿Cuál es su perímetro?':'¿Cuál es su área?',ans,u:per?' cm':' cm²',tol:.01,
    steps:per?[`Los lados horizontales superiores suman lo mismo que la base: ${a} cm.`,`Los lados verticales de la derecha suman lo mismo que el de la izquierda: ${b} cm.`,`Perímetro: 2 · (${a} + ${b}) = ${ans} cm.`]:[`Rectángulo completo: ${a} · ${b} = ${a*b} cm².`,`Rectángulo que falta: ${c} · ${d} = ${c*d} cm².`,`${a*b} − ${c*d} = ${ans} cm².`]}}},
  mb_volumen:{t:'Volumen y superficie',s:'3.2',d:3,make(){
   if(Math.random()<.5){
    const r=R(2,10),h=R(5,20),lateral=Math.random()<.4,ans=lateral?6*r*h:3*r*r*h
    return {intro:'Usa 3 como aproximación de π.',data:[['Radio del cilindro',r+' cm'],['Altura',h+' cm']],ask:lateral?'¿Cuál es su área lateral?':'¿Cuál es su volumen?',ans,u:lateral?' cm²':' cm³',tol:.01,
     steps:lateral?[`Al desenrollar la superficie lateral se obtiene un rectángulo. Su base es el perímetro del círculo: 2 · 3 · ${r} = ${6*r} cm.`,`Área lateral: ${6*r} · ${h} = ${n(ans)} cm².`]:[`Área de la base: 3 · ${r}^{2} = ${n(3*r*r)} cm².`,`Volumen: ${n(3*r*r)} · ${h} = ${n(ans)} cm³.`]}
   }
   const a=R(10,40,5),b=R(10,30,5),h=R(5,20),ans=a*b+2*h*(a+b)
   return {intro:'Se fabrica una caja de cartón sin tapa, con forma de prisma recto.',data:[['Largo',a+' cm'],['Ancho',b+' cm'],['Altura',h+' cm']],ask:'¿Cuánto cartón se necesita, sin considerar pliegues?',ans,u:' cm²',tol:.01,
    steps:[`Base: ${a} · ${b} = ${n(a*b)} cm².`,`Caras laterales: 2 · ${a} · ${h} + 2 · ${b} · ${h} = ${n(2*h*(a+b))} cm².`,`Como no lleva tapa, son cinco caras: ${n(a*b)} + ${n(2*h*(a+b))} = ${n(ans)} cm².`]}}},
  mb_isometria:{t:'Transformaciones en el plano',s:'3.3',d:3,make(){
   const x=R(-7,7)||3,y=R(-7,7)||-2,u=R(-6,6)||2,v=R(-6,6)||-4,[nombre,regla,X,Y]=uno([['se refleja respecto del eje x','(x, y) → (x, −y)',x,-y],['se refleja respecto del eje y','(x, y) → (−x, y)',-x,y],['se rota 180° en torno al origen','(x, y) → (−x, −y)',-x,-y],['se rota 90° en sentido antihorario en torno al origen','(x, y) → (−y, x)',-y,x]]),eje=uno(['primera','segunda']),ans=eje==='primera'?X+u:Y+v
   return {intro:`El punto P ${nombre}. Después, su imagen se traslada según el vector indicado.`,data:[['Punto P',`(${n(x)}, ${n(y)})`],['Vector de traslación',`(${n(u)}, ${n(v)})`]],ask:`¿Cuál es la ${eje} coordenada de la imagen final?`,ans:ans+0,u:'',tol:.01,
    steps:[`La regla es ${regla}. El punto pasa a (${n(X+0)}, ${n(Y+0)}).`,`Se suma el vector: (${con(X+0)} + ${con(u)}, ${con(Y+0)} + ${con(v)}) = (${n(X+u)}, ${n(Y+v)}).`,`La ${eje} coordenada es ${n(ans)}.`]}}},
  mb_media:{t:'Media, mediana y rango',s:'4.1',d:4,make(){
   const k=uno([5,6,7,8]),tipo=uno(['media','mediana','rango','falta']);let xs
   do{xs=Array.from({length:k},()=>R(8,40))}while(xs.reduce((s,v)=>s+v,0)%k||Math.max(...xs)===Math.min(...xs))
   const suma=xs.reduce((s,v)=>s+v,0),o=[...xs].sort((p,q)=>p-q),med=k%2?o[(k-1)/2]:(o[k/2-1]+o[k/2])/2,media=suma/k,resto=xs.slice(0,-1)
   const base={intro:'Se registran los minutos que demoran varios estudiantes en resolver un problema.',u:' minutos',tol:.01}
   if(tipo==='falta')return {...base,data:[['Datos conocidos',resto.join(' – ')],['Media de los '+k+' datos',n(media)+' minutos']],ask:'¿Cuál es el dato que falta?',ans:xs.at(-1),steps:[`La suma de los ${k} datos es ${n(media)} · ${k} = ${suma}.`,`Los datos conocidos suman ${suma-xs.at(-1)}.`,`${suma} − ${suma-xs.at(-1)} = ${xs.at(-1)} minutos.`]}
   return {...base,data:[['Datos',xs.join(' – ')]],ask:`¿Cuál es ${tipo==='rango'?'el rango':'la '+tipo}?`,ans:tipo==='media'?media:tipo==='mediana'?med:o.at(-1)-o[0],
    steps:tipo==='media'?[`Suma de los datos: ${suma}.`,`${suma} : ${k} = ${n(media)} minutos.`]:tipo==='mediana'?[`Se ordenan los datos: ${o.join(' – ')}.`,k%2?`Son ${k} datos. El del centro es el número ${(k+1)/2}: ${med} minutos.`:`Son ${k} datos. La mediana es el promedio de los dos centrales: (${o[k/2-1]} + ${o[k/2]}) : 2 = ${n(med)} minutos.`]:[`Mayor: ${o.at(-1)}. Menor: ${o[0]}.`,`${o.at(-1)} − ${o[0]} = ${o.at(-1)-o[0]} minutos.`]}}},
  mb_azar:{t:'Probabilidad con la regla de Laplace',s:'4.2',d:4,make(){
   const N=uno([20,25,40,50]),a=R(2,Math.floor(N/3)),b=R(2,Math.floor(N/3)),c=N-a-b,no=Math.random()<.4,fav=no?N-a:a+b
   return {intro:'En una bolsa hay fichas del mismo tamaño y se extrae una al azar.',data:[['Rojas',''+a],['Azules',''+b],['Verdes',''+c]],ask:`¿Cuál es la probabilidad, en porcentaje, de que ${no?'no sea roja':'sea roja o azul'}?`,ans:100*fav/N,u:' %',tol:.01,
    steps:[`Casos posibles: ${a} + ${b} + ${c} = ${N} fichas. Todas tienen la misma posibilidad de salir.`,`Casos favorables: ${no?N+' − '+a:a+' + '+b} = ${fav}.`,`{${fav}|${N}} = ${n(fav/N)}, es decir, ${n(100*fav/N)} %.`]}}},
  mb_conteo:{t:'Principio multiplicativo',s:'4.2',d:4,make(){
   const L=R(4,8),l=R(2,3),d=R(1,2),rep=Math.random()<.5,f=rep?Array(l).fill(L):Array.from({length:l},(_,i)=>L-i),p=f.reduce((x,y)=>x*y,1),ans=p*10**d
   return {intro:`Una clave tiene ${l} letras elegidas entre ${L} disponibles, ${rep?'que se pueden repetir':'todas distintas'}, seguidas de ${d===1?'un dígito':d+' dígitos'} del 0 al 9${d>1?' que se pueden repetir':''}.`,data:[],ask:'¿Cuántas claves diferentes se pueden formar?',ans,u:' claves',tol:.01,
    steps:[`Letras: ${f.join(' · ')} = ${n(p)} opciones.`,`Dígitos: ${d===1?'10 opciones':'10 · 10 = 100 opciones'}.`,`${n(p)} · ${10**d} = ${n(ans)} claves.`]}}}
 }
}
