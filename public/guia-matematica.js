'use strict'
// Guía visual de Matemática de Educación Básica: un apartado por subdominio del temario 2026.
// Los conteos son una clasificación propia de siete formas liberadas. Las de 2022 y 2023 traen el mismo cuadernillo y se cuentan una vez.
if(typeof window!=='undefined'){
 const {card,key,tallerBtn}=window.guiaPartes,T=Dibujo,ID='educacion_basica_matematica'
 const anios=[2017,2018,2019,2020,2021,2023,2024]
 const temas=[
  ['1.1','Sistemas numéricos',6,3,3,3,3,2,3],['1.2','Proporciones y porcentajes',3,4,4,4,4,3,4],['1.3','Potencias y raíces',3,3,3,3,3,3,3],
  ['2.1','Lenguaje algebraico',3,5,2,2,2,2,3],['2.2','Ecuaciones e inecuaciones',3,5,4,4,2,2,3],['2.3','Funciones',3,1,3,3,3,4,4],
  ['3.1','Figuras y cuerpos',5,4,4,4,4,4,4],['3.2','Perímetros, áreas y volúmenes',6,5,5,5,5,4,6],['3.3','Transformaciones isométricas',1,2,3,3,3,3,3],
  ['4.1','Estadística',5,3,5,5,5,5,5],['4.2','Probabilidad',4,7,4,4,3,4,4],
  ['5.1','Estrategias de enseñanza',8,6,8,11,8,7,11],['5.2','Aprendizaje',5,6,6,5,2,2,3],['5.3','Evaluación',3,4,4,4,3,3,4]]
 const letra=(x,y,t,o)=>T.texto(x,y,t,{w:700,...o}),fig=f=>figure(f)
 const tabla=(cab,filas)=>`<div class="gScroll"><div class="gTable gT${cab.length}${cab.length>2?' gPila':''}">${cab.map(c=>`<b>${mate(c)}</b>`).join('')}${filas.map(r=>r.map((c,i)=>`<span class="${i?'':'gStrong'}"${i&&cab.length>2?` data-c="${esc(cab[i])}"`:''}>${mate(c)}</span>`).join('')).join('')}</div></div>`
 const puntos=ls=>key(ls.map(([a,b])=>`<b>${mate(a)}</b> ${mate(b)}`))
 const sub=t=>`<h3 class="gSub">${t}</h3>`
 const p=t=>`<p>${mate(t)}</p>`
 function tema(n,titulo,cuerpo){
  const nat=nacional(ID)[n],gens=Object.entries(TALLERES[66]).filter(([,g])=>g.s===n)
  return card(n,titulo,+n[0],`<p class="gDato">${nat?`Logro promedio del país en 2025: ${decimal(nat)} %. `:''}Preguntas en la forma 2024: ${temas.find(t=>t[0]===n).at(-1)}.</p>${cuerpo}`,
   `<p>Hay ${topicIds(66,n).length} preguntas de este tema, entre oficiales y propias.${gens.length?' En el taller cada ejercicio trae datos nuevos.':''}</p><div class="gActs">${btn(ic('zap',16)+'Practicar '+Math.min(12,topicIds(66,n).length)+' preguntas',`practiceTopic(66,'${n}')`,'primary')}${gens.map(([k,g])=>btn(ic('calculator',16)+g.t,`tallerGo('${k}')`,'outline')).join('')}</div>`)
 }

 function peso(){
  const nat=nacional(ID),filas=temas.map(t=>[t[0],t[1],t.at(-1),nat[t[0]]]).sort((a,b)=>a[3]-b[3])
  return card('peso','Los tres subdominios que más costaron sumaron 20 de las 60 preguntas de 2024',0,
   `<p>Ordenados desde el que tuvo menor logro promedio en el país en 2025. Si tienes pocas semanas, parte por arriba.</p>
   <div class="gPeso" role="table" aria-label="Preguntas en 2024 y logro nacional de 2025 por subdominio"><div role="row"><b role="columnheader">Subdominio</b><b role="columnheader">Preguntas en 2024</b><b role="columnheader">Logro del país en 2025</b></div>
   ${filas.map(([n,t,q,v])=>`<div role="row"><span role="cell">${n} ${esc(t)}</span><span role="cell"><i style="--v:${q/11}"></i>${q}</span><span role="cell"><i class="b" style="--v:${v/100}"></i>${decimal(v)} %</span></div>`).join('')}</div>`+
   puntos([['Enseñanza-aprendizaje pesa cerca de un tercio.','Fueron 18 de las 60 preguntas de 2024. No basta con dominar el contenido.'],['Estadística tuvo el menor logro.','Suele tener cinco preguntas por forma y pide interpretar, más que calcular.'],['Son datos distintos.','El logro nacional viene del informe de 2025. Los conteos son de la forma liberada de 2024, porque la de 2025 no está publicada.']]))
 }
 function repetidos(){
  return card('repetidos','Qué se repite entre 2017 y 2024',0,
   `<p>Cantidad de preguntas por subdominio en cada forma liberada. Más oscuro, más preguntas. Las formas de 2021 y 2023 se publicaron con 50 y 48 preguntas.</p>
   <div class="gHeat gAnios" style="--n:${anios.length}"><b></b>${anios.map(y=>`<b>${y}</b>`).join('')}<b>Total</b>${temas.map(([n,t,...v])=>`<span class="gT">${n} ${esc(t)}</span>${v.map((q,i)=>`<span class="gC${q>=9?' gDark':''}" style="--a:${q/11}" title="${esc(t)}, ${anios[i]}: ${q}">${q}</span>`).join('')}<span class="gTot">${v.reduce((a,b)=>a+b,0)}</span>`).join('')}</div>`+
   puntos([['Números:','fracciones de una cantidad, orden de negativos, notación científica y variación porcentual.'],['Álgebra:','término general, frases que se traducen a expresiones, dominio y recorrido, variable dependiente.'],['Geometría:','ángulo exterior, ejes de simetría, Pitágoras, figuras compuestas y traslación por un vector.'],['Datos y azar:','media frente a mediana, población y muestra, frecuencia relativa y principio multiplicativo.'],['Enseñanza:','la actividad más adecuada, el origen de un error, los conocimientos previos y el indicador que evalúa el objetivo.'],['Cómo se contó.','Es una clasificación propia y orientativa. Una pregunta puede tocar más de un subdominio.']]))
 }

 const secciones={
 '1.1':()=>tema('1.1','Múltiplos, divisores y números racionales',
  sub('Qué operación corresponde')+tabla(['El problema pide','Se usa','Ejemplo'],[
   ['Repartir en la mayor cantidad de grupos iguales','Máximo común divisor','84 lápices y 126 gomas: 42 bolsas'],
   ['Saber cuándo vuelven a coincidir','Mínimo común múltiplo','Cada 12 y cada 18 días: a los 36 días'],
   ['Encontrar el dividendo o el resto','Dividendo = divisor · cociente + resto','12 · 15 + 11 = 191, con resto menor que 12']])+
  sub('Ordenar racionales')+fig(T.recta({min:-1,max:1,paso:.25,rotulo:v=>[-1,0,1].includes(v)?T.coma(v):'',puntos:[[-.75,'−0,75'],[-.4,'−0,4'],[.5,'0,5']],alt:'Recta numérica de −1 a 1 con los puntos −0,75; −0,4 y 0,5.'}))+
  puntos([['Pasa todo a decimal','y compara la misma cantidad de cifras: {3|5} = 0,60 y 0,58.'],['Entre negativos,','es menor el que está más a la izquierda: −0,75 < −0,4.'],['«Un tercio de lo que queda»','multiplica fracciones: {1|3} · {3|4} = {1|4}. «Un tercio del total» se resta.'],['Al dividir por una fracción,','el resto queda expresado en partes del divisor. 5 : {3|4} = 6 {2|3} significa 6 trozos y dos tercios de otro trozo, que son 0,5 metros.']])),
 '1.2':()=>{
  const g=(o,alt)=>T.plano({x:[0,5],y:[0,5],u:24,rot:0,cuadros:false,max:180,alt,...o}).svg
  return tema('1.2','Proporcionalidad y porcentajes',
   sub('Reconocer la relación')+`<div class="gGrid3"><div class="gMini"><b>Directa</b>${g({rectas:[[.8,0]]},'Recta que pasa por el origen')}<small>El cociente ${mate('{y|x}')} es constante. Recta que pasa por el origen.</small></div><div class="gMini"><b>Inversa</b>${g({curvas:[x=>4/x]},'Curva decreciente que no toca los ejes')}<small>El producto x · y es constante. Curva que no toca los ejes.</small></div><div class="gMini"><b>Ninguna de las dos</b>${g({rectas:[[.6,1.6]]},'Recta que corta el eje vertical sobre el origen')}<small>Tiene un valor inicial, como un cargo fijo. No pasa por el origen.</small></div></div>`+
   sub('Porcentajes como factores')+tabla(['Cambio','Se multiplica por','Con $30.000'],[['Sube 20 %','1,2','$36.000'],['Baja 20 %','0,8','$24.000'],['Sube 20 % y luego baja 20 %','1,2 · 0,8 = 0,96','$28.800']])+
   puntos([['Subir y bajar lo mismo no se anula.','El segundo porcentaje se calcula sobre otro valor.'],['Para volver al inicio se divide.','28.800 : 0,96 = 30.000.'],['De 40 % a 50 %','hay 10 puntos porcentuales y un aumento de 25 %, porque {10|40} = 0,25.'],['En problemas de trabajo,','calcula primero el total de jornadas: 6 personas · 15 días = 90.'],['Escala 1 : 50.000','significa que 1 cm del mapa son 50.000 cm, es decir, 500 m.']]))
 },
 '1.3':()=>tema('1.3','Potencias, notación científica y crecimiento',
  tabla(['Propiedad','Forma','Ejemplo'],[['Producto de igual base','a^{m} · a^{n} = a^{m + n}','10^{−5} · 10^{6} = 10^{1}'],['División de igual base','a^{m} : a^{n} = a^{m − n}','({2|3})^{5} : ({2|3})^{3} = {4|9}'],['Exponente negativo','a^{−n} = {1|a^{n}}','({3|2})^{−3} = ({2|3})^{3}'],['Igual exponente','a^{n} · b^{n} = (a · b)^{n}','0,2^{2} · 5^{2} = 1^{2} = 1'],['Exponente cero','a^{0} = 1, con a distinto de 0','7^{0} = 1']])+
  sub('Reducirse a la mitad no es restar siempre lo mismo')+fig(T.barras({cat:['0 h','4 h','8 h','12 h','16 h','20 h'],series:[['Cantidad',[320,160,80,40,20,10]]],hasta:320,paso:80,unidad:'mg',alt:'Cantidad de un medicamento cada 4 horas: 320, 160, 80, 40, 20 y 10 miligramos.'}))+
  puntos([['Cuenta los períodos.','En 20 horas, con una reducción cada 4, hay 5 períodos: 320 · ({1|2})^{5} = 10.'],['Notación científica:','un número entre 1 y 10 por una potencia de 10. 12 · 10^{3} se escribe 1,2 · 10^{4}.'],['Una potencia no es base por exponente.','2^{5} es 32 y no 10.'],['Lleva todo a la misma base','antes de aplicar una propiedad: 0,2 = {1|5}.']])),
 '2.1':()=>{
  const s=[7,11,15,19].map((v,i)=>`<rect x="${10+i*92}" y="44" width="56" height="42" rx="9" fill="#edf2ff"/>`+T.texto(38+i*92,71,v,{size:18,w:700,fill:T.azul})+T.texto(38+i*92,106,'n = '+(i+1),{size:13,fill:T.gris})+(i<3?`<path d="M${44+i*92} 38Q${84+i*92} 8 ${124+i*92} 38" fill="none" stroke="${T.naranja}" stroke-width="2"/>`+T.texto(84+i*92,16,'+4',{size:14,fill:T.naranja,w:700}):'')).join('')
  return tema('2.1','Del dibujo o la frase a la expresión',
   sub('Término general')+fig(T.lienzo(366,116,'Secuencia 7, 11, 15, 19. De un término al siguiente se suma 4.',s))+p('La diferencia es 4, así que la forma es 4n + c. Con n = 1 debe dar 7, entonces c = 3. El término general es 4n + 3.')+
   sub('Traducir frases')+tabla(['Frase','Expresión','Se confunde con'],[['El cuadrado de la diferencia entre un número y 5','(x − 5)^{2}','x^{2} − 25, la diferencia de los cuadrados'],['El doble del sucesor de un número','2(n + 1)','2n + 1, el sucesor del doble'],['Un número disminuido en su mitad','x − {x|2}','x − 2'],['Un precio con 15 % de descuento','0,85p','p − 0,15'],['Un precio neto con IVA incluido','1,19p','0,19p, que es solo el IVA']])+
   puntos([['Prueba con un número.','Si la frase dice «el doble del sucesor» y n = 4, debe dar 10. Descarta las expresiones que no cumplen.'],['En las figuras,','busca qué se agrega en cada paso y qué parte existe desde el comienzo.']]))
 },
 '2.2':()=>{
  const x=(a,b)=>`<rect x="${a}" y="${b}" width="30" height="30" rx="6" fill="${T.azul}"/>`+T.texto(a+15,b+21,'x',{size:16,fill:'#fff',w:700}),u=(a,b)=>`<circle cx="${a}" cy="${b}" r="7" fill="${T.naranja}"/>`
  const izq=x(36,64)+x(70,64)+x(104,64)+[0,1].flatMap(i=>[0,1].map(j=>u(150+i*18,72+j*17))).join(''),der=Array.from({length:19},(_,i)=>u(242+(i%7)*18,89-Math.floor(i/7)*17)).join('')
  const bal=T.linea([26,100],[182,100],{ancho:4})+T.linea([226,100],[372,100],{ancho:4})+T.linea([104,100],[104,122])+T.linea([299,100],[299,122])+T.linea([104,122],[299,122],{ancho:4})+T.poligono([[201,122],[182,152],[220,152]],{relleno:T.tinta})
  return tema('2.2','Ecuaciones e inecuaciones',
   sub('La igualdad es un equilibrio')+fig(T.lienzo(400,158,'Balanza en equilibrio: tres x y cuatro unidades en un lado, diecinueve unidades en el otro.',izq+der+bal))+p('3x + 4 = 19. Se quitan 4 unidades de cada lado y queda 3x = 15. Se reparte en tres y x = 5.')+
   sub('Con fracciones')+tabla(['Paso','En la ecuación {2x − 1|3} − {x + 2|4} = {5|6}'],[['Multiplicar todo por el mínimo común múltiplo, 12','4(2x − 1) − 3(x + 2) = 10'],['Distribuir con cuidado en el signo','8x − 4 − 3x − 6 = 10'],['Reducir y despejar','5x = 20, entonces x = 4'],['Comprobar','{7|3} − {6|4} = {5|6}']])+
   sub('Inecuaciones')+fig(T.recta({min:-5,max:5,tramo:{desde:-3},rotulo:v=>[-3,0,3].includes(v)?T.coma(v):'',alt:'Recta numérica con todos los números mayores o iguales que −3 marcados.'}))+p('5 − 2x ≤ 11 equivale a −2x ≤ 6. Al dividir por −2 se invierte el sentido: x ≥ −3.')+
   puntos([['Punto lleno','si la desigualdad incluye el valor (≤ o ≥). Punto vacío si no lo incluye.'],['«Le faltan»','se escribe con resta y «le sobran», con suma, desde lo que se quiere comprar.'],['Con cantidades enteras,','revisa el límite. Si m > 90, el primer entero es 91.']]))
 },
 '2.3':()=>tema('2.3','Funciones: variables, gráfico y modelo',
  fig(T.plano({x:[-2,6],y:[-1,6],u:32,rectas:[[.5,2]],puntos:[[0,2,'(0, 2)',-30,-8],[4,4,'(4, 4)',-4,-12]],tramos:[],poligonos:[{p:[[0,2],[4,2],[4,4]],color:T.naranja,relleno:'#c2570c14',v:[[2,1.55,'avanza 4'],[4.95,2.9,'sube 2']]}],alt:'Recta que corta el eje y en 2 y sube 2 unidades cuando avanza 4. Su pendiente es un medio.'}))+
  p('En y = mx + n, la recta corta al eje y en n = 2. La pendiente es m = {2|4} = {1|2}: cuánto cambia y por cada unidad que avanza x.')+
  tabla(['Concepto','Cómo se reconoce','Ten presente'],[['Dominio','En el eje x, de izquierda a derecha','Son los valores de la variable independiente'],['Recorrido','En el eje y, del punto más bajo al más alto','No siempre está en los extremos del gráfico'],['Variable independiente','Lo que se elige o se cambia','Una condición que se mantiene fija no es variable'],['Variable dependiente','Lo que se mide como resultado','En f(x) = 650x + 1.200 es f(x), el total'],['Función lineal','y = mx, pasa por el origen','Es la proporcionalidad directa'],['Función afín','y = mx + n, con n distinto de 0','No es proporcional']])+
  puntos([['Cambiar n','traslada la recta hacia arriba o hacia abajo. Cambiar m modifica la inclinación.'],['Con dos datos,','calcula primero el valor por unidad y después el cargo fijo: (3, 3.100) y (8, 5.600) dan 500 por km y 1.600 fijos.'],['Comprueba con x = 0.','El modelo debe entregar el valor inicial del problema.']])),
 '3.1':()=>{
  const O=[110,112],r=84,q=t=>[O[0]+r*Math.cos(t*Math.PI/180),O[1]-r*Math.sin(t*Math.PI/180)],A=q(215),B=q(325),C=q(95),dir=(a,b)=>(Math.atan2(a[1]-b[1],b[0]-a[0])*180/Math.PI+360)%360
  const circ=T.circulo(O,r)+T.linea(C,A)+T.linea(C,B)+T.linea(O,A,{color:T.azul})+T.linea(O,B,{color:T.azul})+T.arco(C,26,dir(C,A),dir(C,B))+T.arco(O,20,215,325,{color:T.azul})+T.punto(O,{r:3.5,color:T.tinta})+letra(C[0]+1,C[1]+46,'α',{fill:T.naranja})+letra(O[0],O[1]+40,'2α',{fill:T.azul})
  const D=[250,190],E=[380,190],F=[292,70],G=[432,190]
  const tri=T.poligono([D,E,F],{relleno:'#3157e714'})+T.linea(E,G)+T.arco(D,24,0,dir(D,F))+T.arco(F,24,dir(F,D),dir(F,E))+T.arco(E,24,0,dir(E,F),{color:T.azul})+letra(286,176,'α',{fill:T.naranja})+letra(300,116,'β',{fill:T.naranja})+letra(420,162,'α + β',{fill:T.azul})
  return tema('3.1','Propiedades de figuras y cuerpos',
   sub('Dos relaciones de ángulos que se repiten')+fig(T.lienzo(446,212,'A la izquierda, un ángulo del centro mide el doble que el inscrito que abarca el mismo arco. A la derecha, el ángulo exterior de un triángulo mide la suma de los dos interiores no contiguos.',circ+tri))+
   sub('Cuadriláteros: lo que distingue a cada uno')+tabla(['Figura','Diagonales','Ejes de simetría','Centro de simetría'],[['Cuadrado','Iguales, perpendiculares, se cortan en su punto medio','4','Sí'],['Rectángulo','Iguales, se cortan en su punto medio','2, por los puntos medios','Sí'],['Rombo','Perpendiculares, se cortan en su punto medio','2, sus diagonales','Sí'],['Romboide','Se cortan en su punto medio','0','Sí'],['Trapecio isósceles','Iguales','1','No'],['Deltoide','Perpendiculares','1','No']])+
   puntos([['Triángulo posible:','cada lado es menor que la suma de los otros dos. Con 7 y 12, el tercero está entre 5 y 19.'],['Polígonos:','los ángulos interiores suman (n − 2) · 180° y los exteriores, 360°. En el regular, n = 360° : exterior.'],['Polígono regular de n lados:','tiene n ejes. Solo tiene centro de simetría si n es par.'],['Cuerda y radio:','la perpendicular desde el centro corta la cuerda por la mitad y permite usar Pitágoras.'],['Poliedros:','caras + vértices = aristas + 2.']]))
 },
 '3.2':()=>{
  const m=(alt,c)=>T.lienzo(150,92,alt,c,150).svg,o={relleno:'#3157e71f',color:T.azul},h=(a,b)=>T.linea(a,b,{color:T.naranja,trazo:'4 4'})
  const minis=[
   ['Triángulo','{base · altura|2}',m('Triángulo con su altura',T.poligono([[20,80],[130,80],[60,12]],o)+h([60,12],[60,80]))],
   ['Paralelogramo','base · altura',m('Paralelogramo con su altura',T.poligono([[14,80],[104,80],[136,16],[46,16]],o)+h([46,16],[46,80]))],
   ['Rombo','{D · d|2}',m('Rombo con sus diagonales',T.poligono([[10,46],[75,10],[140,46],[75,82]],o)+h([10,46],[140,46])+h([75,10],[75,82]))],
   ['Trapecio','{(B + b) · altura|2}',m('Trapecio con su altura',T.poligono([[14,80],[136,80],[104,16],[42,16]],o)+h([42,16],[42,80]))],
   ['Círculo','π · r^{2}',m('Círculo con su radio',T.circulo([75,46],36,o)+h([75,46],[111,46]))],
   ['Cilindro','π · r^{2} · h',m('Cilindro',`<path d="M45 22V70A30 10 0 0 0 105 70V22" fill="#3157e71f" stroke="${T.azul}" stroke-width="2"/><ellipse cx="75" cy="22" rx="30" ry="10" fill="#fff" stroke="${T.azul}" stroke-width="2"/>`)]]
  return tema('3.2','Perímetros, áreas y volúmenes',
   `<div class="gGrid3 gFormas">${minis.map(([t,f,s])=>`<div class="gMini"><b>${t}</b>${s}<span>${mate(f)}</span></div>`).join('')}</div>`+
   sub('Qué pasa si cambian las medidas')+tabla(['Cambio','Efecto','Por qué'],[['Todas las longitudes se duplican','Área por 4 y volumen por 8','2^{2} = 4 y 2^{3} = 8'],['Un lado sube 10 % y el otro baja 10 %','El área baja 1 %','1,1 · 0,9 = 0,99'],['Radio por 2 y altura a la mitad, en un cilindro','El volumen se duplica','2^{2} · {1|2} = 2'],['Igual perímetro','El área puede ser distinta','2 por 6 y 3 por 5 tienen perímetro 16 y áreas 12 y 15']])+
   puntos([['Figura compuesta:','calcula el total y resta lo que sobra, o divide en partes conocidas.'],['Largo + ancho','es la mitad del perímetro de un rectángulo, no el perímetro completo.'],['Caja sin tapa:','cinco caras. Dibuja la red antes de sumar.'],['Revisa la unidad:','cm para perímetro, cm² para área y cm³ para volumen.'],['En un triángulo rectángulo','de catetos 5 y 12, la hipotenusa es √(25 + 144) = 13. No es 5 + 12.']]))
 },
 '3.3':()=>{
  const t=[[1,1],[4,1],[1,3]],im=(f,color,relleno)=>({p:t.map(f),color,relleno})
  return tema('3.3','Transformaciones isométricas',
   fig(T.plano({x:[-5,5],y:[-4,4],u:32,poligonos:[{p:t,v:[[2.1,1.45,'T']]},{...im(([x,y])=>[-x,y],T.naranja,'#c2570c22'),v:[[-2.1,1.45,'1']]},{...im(([x,y])=>[-x,-y],T.verde,'#08765e22'),v:[[-2.1,-1.8,'2']]},{...im(([x,y])=>[x,-y],T.gris,'#63718a22'),v:[[2.1,-1.8,'3']]}],alt:'Triángulo T en el primer cuadrante y tres imágenes: 1 es su reflexión en el eje y, 2 es su rotación de 180 grados y 3 es su reflexión en el eje x.'}))+
   tabla(['Transformación','Regla','El punto (4, 1) pasa a'],[['Reflexión en el eje y (figura 1)','(−x, y)','(−4, 1)'],['Rotación de 180° o simetría central (figura 2)','(−x, −y)','(−4, −1)'],['Reflexión en el eje x (figura 3)','(x, −y)','(4, −1)'],['Rotación de 90° antihoraria','(−y, x)','(−1, 4)'],['Rotación de 90° horaria','(y, −x)','(1, −4)'],['Traslación por el vector (1, −5)','(x + 1, y − 5)','(5, −4)']])+
   puntos([['Todas conservan','longitudes, ángulos y área. La figura y su imagen son congruentes.'],['El orden importa.','Reflejar y después trasladar puede dar otro punto que trasladar y después reflejar.'],['Para reconocer la transformación,','sigue un vértice que no se confunda y mira si la figura quedó como en un espejo.'],['Simetría rotacional:','divide 360° por la cantidad de partes iguales. Una estrella de cinco brazos coincide cada 72°.']]))
 },
 '4.1':()=>{
  const X=v=>20+(v-5)/62*370,d=[10,12,12,15,18,20,22,25,64],alto={},pts=d.map(v=>{alto[v]=(alto[v]||0)+1;return T.punto([X(v),104-(alto[v]-1)*15],{r:5.5})}).join('')
  const marca=(v,y,t,c)=>T.linea([X(v),y+6],[X(v),112],{color:c,trazo:'3 4',ancho:1.5})+T.texto(X(v)+(v===12?-2:v===18?5:4),y,t,{size:13.5,fill:c,w:700,anchor:v===12?'middle':v===18?'end':'start'})
  return tema('4.1','Leer gráficos y elegir la medida correcta',
   sub('Un valor extremo mueve la media y casi no mueve la mediana')+fig(T.lienzo(410,140,'Tiempos de viaje: 10, 12, 12, 15, 18, 20, 22, 25 y 64 minutos. La moda es 12, la mediana 18 y la media 22.',T.linea([10,112],[400,112])+marca(12,66,'moda 12',T.verde)+marca(18,42,'mediana 18',T.naranja)+marca(22,18,'media 22',T.azul)+pts+T.texto(X(64),92,'64',{size:13.5})+[10,20,30,40,50,60].map(v=>T.texto(X(v),132,v,{size:13,fill:T.gris,w:450})).join('')))+
   tabla(['La pregunta pide','Medida','Qué significa'],[['Repartir en partes iguales','Media','Suma de los datos dividida por la cantidad'],['El centro, aunque haya valores extremos','Mediana','Al menos la mitad de los datos es menor o igual'],['Lo más frecuente','Moda','El valor que más se repite. Sirve para datos no numéricos'],['Qué tan parejos son los datos','Rango','Mayor menos menor']])+
   sub('Qué gráfico conviene')+tabla(['Gráfico','Muestra bien'],[['Barras','Comparar categorías'],['Líneas','Cambios en el tiempo'],['Circular','Partes de un total'],['Tallo y hoja','La distribución sin perder cada dato']])+
   puntos([['Mira el eje antes que las barras.','Si no parte en cero, la diferencia se ve mayor que la real.'],['Porcentaje de aumento:','divide la diferencia por el valor inicial.'],['Población','es todo el grupo sobre el que se concluye. Muestra es la parte que entrega los datos.'],['Una muestra sesgada','no se corrige con más encuestas. Se corrige eligiendo al azar.']]))
 },
 '4.2':()=>{
  const c=30,x0=40,y0=40,celdas=[];for(let i=1;i<=6;i++){celdas.push(T.texto(x0+(i-.5)*c,y0-10,i,{size:14,fill:T.gris}),T.texto(x0-14,y0+(i-.5)*c+5,i,{size:14,fill:T.gris}));for(let j=1;j<=6;j++){const s=i+j===9;celdas.push(`<rect x="${x0+(j-1)*c+1}" y="${y0+(i-1)*c+1}" width="${c-2}" height="${c-2}" rx="5" fill="${s?T.azul:'#edf2ff'}"/>`+T.texto(x0+(j-.5)*c,y0+(i-.5)*c+5,i+j,{size:13,fill:s?'#fff':T.gris,w:s?700:450}))}}
  return tema('4.2','Probabilidad y conteo',
   sub('Suma de dos dados: 36 resultados equiprobables')+fig(T.lienzo(240,228,'Tabla de sumas de dos dados. Cuatro de las 36 casillas suman 9.',celdas.join(''),280))+p('Suman 9 cuatro casillas, por lo que la probabilidad es {4|36} = {1|9}. Las sumas posibles no son igual de probables: el 7 aparece seis veces y el 2, una.')+
   tabla(['Situación','Qué se usa'],[['Todos los resultados son equiprobables','Regla de Laplace: casos favorables : casos posibles'],['Un objeto irregular, como un chinche, o datos de un registro','Frecuencia relativa, de preferencia con muchas repeticiones'],['Elegir varias cosas en orden','Principio multiplicativo: se multiplican las opciones de cada paso']])+
   puntos([['Escribe primero el espacio muestral.','Revisa si importa el orden y si hay reposición.'],['Con una condición,','parte por la posición restringida. Para un número par, elige primero la última cifra.'],['«8° y Música»','es una celda dividida por el total. «8° o Música» suma y descuenta la celda repetida.'],['El 1 no es primo.','El 2 sí, y es el único primo par.']]))
 },
 '5.1':()=>{
  const pasos=[['Subraya el verbo','Conjeturar, representar, argumentar, modelar o resolver'],['Ubica quién piensa','La actividad correcta deja la decisión en el estudiante'],['Descarta','Lo que entrega la regla, la copia o la repite sin sentido'],['Compara las dos finalistas','Gana la que responde al propósito escrito, no la más entretenida']]
  return tema('5.1','Elegir la estrategia o la actividad más adecuada',
   `<div class="gFlow">${pasos.map(([a,b],i)=>`<div><span>${i+1}</span><b>${a}</b><small>${b}</small></div>`).join('')}</div>`+
   sub('Qué hace el estudiante en cada habilidad')+tabla(['Habilidad','Se reconoce porque','Ejemplo'],[['Resolver problemas','No sabe de antemano el procedimiento','Con 24 m de malla, buscar el rectángulo de mayor área'],['Argumentar y comunicar','Justifica, explica o discute una afirmación','Defender cuál de dos resultados es correcto'],['Modelar','Pasa de una situación real a una expresión y evalúa si sirve','Predecir el consumo de agua del colegio'],['Representar','Cambia de un registro a otro','De tabla a gráfico, o de material a símbolo']])+
   sub('De lo concreto a lo simbólico')+`<div class="gPaso"><span>Concreto: juntar tiras de papel</span><span>Pictórico: dibujar y colorear</span><span>Simbólico: ${mate('{2|8} + {3|8} = {5|8}')}</span></div>`+
   sub('Recursos y para qué sirven')+tabla(['Recurso','Sirve para','No conviene para'],[['Bloques de base diez','Valor posicional, sumas con canje y restas con desagrupación','Ecuaciones'],['Balanza','Igualdad y ecuaciones','Valor posicional'],['Geoplano','Polígonos, perímetro y área','Operaciones con decimales'],['Tiras de fracciones','Equivalencia, comparación y suma de fracciones','Números negativos'],['Fichas de dos colores','Suma y resta de enteros','Área'],['Geometría dinámica','Variar una medida o un parámetro y observar qué cambia','Practicar cálculo escrito']])+
   puntos([['Ante una dificultad,','elige lo que muestra por qué el resultado no puede ser. Repetir la regla o dar más ejercicios iguales no aborda la causa.'],['Un contraejemplo útil','rompe la idea y además la explica: {1|2} · 8 es la mitad de 8.'],['Al justificar una decisión,','la buena razón habla de cómo aprenden los estudiantes.']]))
 },
 '5.2':()=>tema('5.2','Errores comunes y conocimientos previos',
  sub('Reconstruye el error')+tabla(['El estudiante escribe','Idea que hay detrás','Pregunta que ayuda'],[
   ['0,35 + 0,4 = 0,39','Suma los decimales como enteros','¿Cuántas décimas hay en 0,4?'],['{1|2} + {1|3} = {2|5}','Suma numeradores y denominadores','¿Puede el resultado ser menor que {1|2}?'],['{1|8} > {1|5}','Compara los denominadores como naturales','Si divides en más partes, ¿cómo es cada una?'],
   ['(a + 3)^{2} = a^{2} + 9','Distribuye el exponente sobre la suma','¿Qué obtienes en cada lado si a = 1?'],['3x + 4 = 19, luego 3x = 23','Mueve términos sin pensar en la igualdad','Si agregas 4 a un lado, ¿qué pasa con el otro?'],['5 − (−3) = 2','Lee la resta de un negativo como una resta','Si quitas una deuda de 3, ¿tienes más o menos?'],['Al duplicar los lados, el área se duplica','Extiende la proporcionalidad a toda medida','Dibuja ambos. ¿Cuántas veces cabe uno en el otro?']])+
  puntos([['Método para encontrar la causa.','Aplica cada idea de las alternativas a los números del enunciado. La correcta reproduce exactamente la respuesta del estudiante.'],['Conocimiento previo','es lo que se necesita antes para seguir la clase descrita. Descarta lo que se aprende después o no interviene.'],['Área del círculo con sectores:','requiere el perímetro de la circunferencia y el área del paralelogramo.'],['Inecuaciones:','requieren el orden en la recta y las ecuaciones lineales.']])),
 '5.3':()=>tema('5.3','Indicadores e instrumentos de evaluación',
  sub('Un indicador se puede observar')+tabla(['Objetivo','Sí lo evalúa','No lo evalúa'],[['Comprender fracciones equivalentes','Muestran con dibujos que {2|3} y {4|6} son la misma parte y lo explican','Memorizan la definición'],['Aplicar la regla de Laplace','Justifican si los resultados son equiprobables y calculan','Registran 50 lanzamientos'],['Distinguir área de perímetro','Dibujan dos rectángulos con igual área y distinto perímetro','Calculan el área de cinco rectángulos']])+
  sub('Qué instrumento conviene')+tabla(['Instrumento','Qué registra','Cuándo se usa'],[['Rúbrica','Niveles de desempeño descritos por criterio','Argumentación, proyectos y problemas abiertos'],['Lista de cotejo','Presencia o ausencia de cada aspecto','Revisar los pasos de una construcción'],['Escala de apreciación','Grado o frecuencia','Observar el trabajo durante varias clases'],['Ticket de salida','Una evidencia breve al cierre','Decidir cómo continuar la próxima clase'],['Prueba de selección múltiple','La respuesta elegida','Cubrir muchos contenidos en poco tiempo']])+
  puntos([['Compara verbos.','Si el objetivo dice comprender, la tarea debe pedir explicar o representar, no recordar.'],['Evaluación formativa:','sirve para ajustar la enseñanza mientras se aprende. Lleve o no nota, lo que importa es el uso que se le da.'],['Desconfía de «¿quién tiene dudas?».','No entrega evidencia de todo el curso.']]))
 }
 const iconos={'1.1':'calculator','1.2':'chart-pie','1.3':'layers','2.1':'variable','2.2':'settings-2','2.3':'chart-no-axes-column','3.1':'triangle','3.2':'grid-3x3','3.3':'refresh-ccw','4.1':'chart-no-axes-column','4.2':'network','5.1':'presentation','5.2':'brain','5.3':'clipboard-list'}
 const de={'1.1':'Múltiplos, enteros en la recta y problemas con fracciones','1.2':'Directa, inversa, descuentos, IVA y comparaciones','1.3':'Propiedades de las potencias y notación científica','2.1':'De una secuencia o una frase a una expresión','2.2':'Plantear y resolver, con fracciones y desigualdades','2.3':'Variables, dominio y lectura de rectas','3.1':'Ángulos, diagonales, ejes de simetría y circunferencia','3.2':'Fórmulas, figuras compuestas y cambios de tamaño','3.3':'Traslaciones, reflexiones, rotaciones y simetría central','4.1':'Gráficos, media, mediana, rango, población y muestra','4.2':'Regla de Laplace, frecuencia relativa y conteo','5.1':'Qué actividad, representación o recurso conviene','5.2':'Conocimientos previos y origen de los errores','5.3':'Indicadores, instrumentos y tareas que muestran el logro'}
 GUIAS[66]={temas,anios,
  sections:[['peso','Qué priorizar','target'],['repetidos','Qué se repite','grid-3x3'],...temas.map(([n,t])=>[n,n+' '+t,iconos[n]])],
  render:{peso,repetidos,...secciones},
  previos:{peso:'Los temas que más costaron en el país y cuánto pesan',repetidos:'Cuántas preguntas trajo cada tema por año'},
  // Todas las preguntas de la forma 2024, clasificadas por subdominio.
  tema:Object.fromEntries(temas.map(([n])=>[n,{d:+n[0],de:de[n],p:bank.map((q,i)=>i).filter(i=>bank[i].anio===2024&&bank[i].ind.startsWith(n+'-'))}])),
  note:'Material propio de Aula ECEP. No reemplaza el temario oficial ni las Bases Curriculares.'}
}
