'use strict'
// Material original para el refuerzo visual. Es independiente del orden y los índices de bank.
const laminas=(()=>{
 const T=Dibujo
 const {texto,linea,lienzo,poligono,tinta}=T
 const cuadro=(x,y,w,h,fill='#edf2ff')=>poligono([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],{relleno:fill,ancho:1.6})
 const titulo=(s,y=19)=>texto(170,y,s,{size:16,w:700})
 const flecha=(x,y,z)=>linea([x,y],[z,y],{ancho:3})+poligono([[z,y],[z-8,y-5],[z-8,y+5]],{relleno:tinta})
 const columnas=(alt,unidad,cat,vals,hasta,paso)=>T.barras({cat,series:[['',vals]],hasta,paso,w:340,h:201,unidad,alt})
 const os=(libro,pagina)=>'https://openstax.org/books/'+libro+'/pages/'+pagina
 const bio=pagina=>os('biology-2e',pagina)
 function P(topic,ask,opts,key,hint,steps,errores){
  const why=[...errores]
  why.splice('ABCD'.indexOf(key),0,'')
  return {src:'propia',topic,ask,opts,key,hint,steps,why}
 }
 return [
 {code:89,ind:'1.1-7',tema:'Liquidez y capital de trabajo',
  intro:'Una pyme prepara un informe de cierre. Todas las cifras están en millones de pesos.',
  guia:'La razón corriente divide activo corriente por pasivo corriente. Mide cobertura en veces. El capital de trabajo resta ambos importes y se expresa en dinero. Un activo corriente puede tardar en convertirse en efectivo.',
  fuente:['OpenStax · Razones de liquidez',os('principles-finance','6-3-liquidity-ratios')],
  figura:columnas('En millones de pesos, el activo corriente es 36 y el pasivo corriente es 24.','Millones de pesos',['Activo corriente','Pasivo corriente'],[36,24],40,10),
  preguntas:[
   P('Cobertura de corto plazo','¿Cuánto activo corriente tiene la empresa por cada peso de pasivo corriente?',
    ['$0,67','$1,50','$12,00','$1,00'],'B','Piensa qué monto debe quedar en el denominador para interpretar el resultado por peso adeudado.',
    ['El pasivo corriente es la referencia de la comparación.','Divide 36 por 24. El resultado es 1,5.','Hay $1,50 de activo corriente por cada $1 de pasivo corriente.'],
    ['Al dividir 24 por 36 inviertes la comparación.','La resta entrega 12 millones de pesos de capital de trabajo.','La cobertura sería uno si ambos montos fueran iguales.']),
   P('Pago de una deuda','Se pagan $6 millones de deuda corriente con efectivo. Sin otros cambios, ¿cómo quedan la razón corriente y el capital de trabajo?',
    ['1,50 veces y $6 millones','1,25 veces y $6 millones','1,67 veces y $18 millones','1,67 veces y $12 millones'],'D','Registra la salida de caja y la disminución de la deuda antes de calcular.',
    ['El activo corriente baja a 30 millones y el pasivo corriente baja a 18 millones.','La nueva razón es 30 ÷ 18 ≈ 1,67.','La diferencia sigue en 30 − 18 = 12 millones.'],
    ['El pago cambia el cociente, aunque conserva la diferencia.','Falta descontar el pago de la deuda corriente.','La deuda baja en seis millones, pero también sale efectivo.'])]},
 {code:88,ind:'4.1-2',tema:'Plazo de reposición',
  intro:'La bodega despacha 15 cajas cada día. El pedido llega después de tres días completos de consumo. Se mantienen 12 cajas de reserva y no hay órdenes pendientes.',
  guia:'Con demanda constante, el punto de pedido cubre las salidas durante el plazo de reposición y suma la reserva. La reserva se cuenta una sola vez. Si aumenta el plazo, hay que emitir el pedido con más existencias.',
  fuente:['Mecalux Chile · Punto de pedido','https://www.mecalux.cl/blog/punto-de-pedido'],
  figura:lienzo(340,147,'Desde el pedido hasta la llegada pasan tres días. Cada día salen 15 cajas. La reserva es de 12 cajas.',
   titulo('De la orden a la entrega')+flecha(20,44,320)+[0,1,2].map(i=>cuadro(12+107*i,56,101,54)+texto(62+107*i,76,'Día '+(i+1))+texto(62+107*i,99,'15 cajas',{w:700})).join('')+texto(170,134,'Reserva adicional de 12 cajas')),
  preguntas:[
   P('Cuándo pedir','¿Con cuántas cajas disponibles corresponde emitir la orden?',
    ['57 cajas','45 cajas','33 cajas','81 cajas'],'A','Separa las salidas previstas de la cantidad que debe quedar al recibir el pedido.',
    ['En tres días salen 15 × 3 = 45 cajas.','Suma las 12 de reserva. Se debe pedir cuando quedan 57.','Al recibir el pedido quedarán 57 − 45 = 12 cajas.'],
    ['Con 45 se agotan las existencias justo antes de recibir el pedido.','La reserva se suma al consumo previsto.','Multiplicar la reserva por los tres días la cuenta tres veces.']),
   P('Retraso del proveedor','El proveedor ahora demora cinco días completos. ¿En cuánto debe aumentar el punto de pedido si se conserva la misma reserva?',
    ['En 12 cajas','En 15 cajas','En 30 cajas','En 75 cajas'],'C','Calcula primero cuántos días se agregan al plazo original.',
    ['El plazo aumenta de tres a cinco días, es decir, dos días.','Se requieren 2 × 15 = 30 cajas adicionales.','El nuevo punto de pedido es 87 cajas. La reserva sigue siendo 12.'],
    ['Las 12 cajas son la reserva que ya estaba incluida.','Se agregó más de un día de consumo.','Las 75 cajas cubren el plazo completo de cinco días.'])]},
 {code:26,ind:'1.1-1',tema:'Ecuación contable y partida doble',
  intro:'Un taller inicia la semana con los saldos indicados. Cada pregunta parte del mismo balance inicial. Los montos están en millones de pesos.',
  guia:'Activo = pasivo + patrimonio. En cada asiento, el total del debe coincide con el total del haber. Un aumento de activo se registra al debe y una disminución de activo, al haber.',
  fuente:['OpenStax · Activo, pasivo y patrimonio',os('principles-financial-accounting','2-2-define-explain-and-provide-examples-of-current-and-noncurrent-assets-current-and-noncurrent-liabilities-equity-revenues-and-expenses')],
  figura:lienzo(340,154,'El activo de 50 millones se financia con pasivo por 20 millones y patrimonio por 30 millones.',
   titulo('Balance inicial en millones de pesos')+cuadro(10,35,320,44)+texto(170,62,'Activo · 50',{w:700})+cuadro(10,91,128,44,'#ffe1a0')+cuadro(138,91,192,44,'#dfdaff')+texto(74,119,'Pasivo · 20')+texto(234,119,'Patrimonio · 30')),
  preguntas:[
   P('Crédito bancario','El banco deposita un préstamo de $8 millones en la cuenta del taller. ¿Cuál es el nuevo balance en millones de pesos?',
    ['Activo 58, pasivo 20, patrimonio 38','Activo 50, pasivo 28, patrimonio 22','Activo 58, pasivo 28, patrimonio 30','Activo 42, pasivo 12, patrimonio 30'],'C','Identifica qué recibe el taller y qué obligación asume.',
    ['Entran ocho millones a la cuenta bancaria. El activo aumenta a 58.','La deuda aumenta el pasivo a 28. El préstamo no genera utilidad.','Se conserva el patrimonio. Comprueba que 58 = 28 + 30.'],
    ['El préstamo crea una deuda, no un aporte de los dueños.','La entrada de efectivo aumenta el activo y deja intacto el patrimonio.','Esos saldos corresponderían al pago de una deuda.']),
   P('Pago a proveedores','Se pagan $4 millones por transferencia para saldar una deuda ya registrada. ¿Qué asiento corresponde por ese monto?',
    ['Debe Proveedores y haber Banco','Debe Banco y haber Proveedores','Debe Compras y haber Banco','Debe Proveedores y haber Caja'],'A','Piensa qué cuenta de pasivo se reduce y de dónde salen los fondos.',
    ['La deuda con proveedores disminuye. La cuenta de pasivo se carga al debe.','El banco entrega los fondos. El activo Banco disminuye al haber.','Quedan 46 de activo, 16 de pasivo y 30 de patrimonio.'],
    ['Ese asiento aumenta tanto la deuda como el saldo bancario.','La compra se reconoció antes. Ahora se extingue su deuda.','El comprobante identifica una transferencia bancaria, no un desembolso de caja.'])]},
 {code:66,ind:'1.2-4',tema:'Porcentajes y cambio de base',
  intro:'Cada recuadro representa un cupo de un taller escolar. La marca indica que ese cupo ya está ocupado.',
  guia:'El porcentaje compara una parte con una base de referencia. Identifica qué cantidad representa el 100 % en cada pregunta. Un cambio de 30 % a 40 % equivale a diez puntos porcentuales.',
  fuente:['OpenStax · Porcentajes',os('prealgebra-2e','6-1-understand-percent')],
  figura:lienzo(340,118,'Dos filas de diez cupos iguales. En la fila superior hay seis cupos con una marca y los demás están vacíos.',
   titulo('Cupos del taller')+Array.from({length:20},(_,i)=>{const x=11+32*(i%10),y=35+35*Math.floor(i/10)
   return cuadro(x,y,28,28,i<6?'#dfdaff':'white')+(i<6?linea([x+6,y+14],[x+12,y+20])+linea([x+12,y+20],[x+22,y+7]):'')}).join('')),
  preguntas:[
   P('La parte del total','¿Qué porcentaje del total de cupos está ocupado?',
    ['6 %','14 %','60 %','30 %'],'D','Cuenta los recuadros de ambas filas antes de calcular la fracción.',
    ['Hay 6 marcas en un total de 20 cupos.','Cada cupo representa 100 % ÷ 20 = 5 %.','Los seis ocupados representan 6 × 5 % = 30 %.'],
    ['Seis es la cantidad de ocupados. El total es distinto de cien.','Catorce es el número de cupos vacantes.','El 60 % corresponde a contar solo la primera fila.']),
   P('Cambio respecto del inicio','Se ocupan tres cupos más. ¿En qué porcentaje aumenta la cantidad de cupos ocupados respecto de la cantidad inicial de ocupados?',
    ['15 %','50 %','45 %','33,3 %'],'B','Distingue la capacidad del taller de la cantidad inicial de inscritos.',
    ['Al inicio había seis ocupados y ahora hay nueve.','El aumento es tres y se compara con los seis iniciales.','El aumento relativo es 3 ÷ 6 × 100 % = 50 %.'],
    ['Dividiste tres por la capacidad del taller.','Nueve de veinte es la ocupación final del taller.','Comparaste el aumento con el valor final.'])]},
 {code:63,ind:'1.2-3',tema:'Lectura crítica de un gráfico',
  intro:'El boletín escolar propone el titular «En junio se duplicó el número de lectores». El gráfico corresponde a todos los préstamos de abril, mayo y junio. Una persona puede pedir más de un libro.',
  guia:'Compara el sujeto del titular con la unidad del gráfico. Distingue el número de acciones del número de personas que las realizan. Antes de aceptar una comparación, identifica también el período de referencia.',
  fuente:['OpenStax · Datos y gráficos de barras',os('introductory-statistics-2e','1-2-data-sampling-and-variation-in-data-and-sampling')],
  figura:columnas('La biblioteca registró 20 préstamos de libros en abril, 30 en mayo y 40 en junio.','Préstamos de libros',['Abril','Mayo','Junio'],[20,30,40],40,10),
  preguntas:[
   P('Un titular preciso','¿Qué titular comunica un dato que se puede comprobar directamente en el gráfico?',
    ['Junio sumó diez lectores más que mayo','En mayo se duplicaron los préstamos de abril','En junio se prestó el doble de libros que en mayo','Junio duplicó los préstamos de abril'],'D','Identifica lo que cuenta cada barra y contrasta los meses mencionados.',
    ['Cada barra cuenta préstamos realizados en un mes.','Abril registra 20 y junio registra 40.','Como 40 es dos veces 20, la comparación de junio con abril está respaldada.'],
    ['La diferencia de diez corresponde a préstamos. No conocemos la cantidad de lectores.','En mayo hubo 30 préstamos. El doble de 20 sería 40.','Duplicar el valor de mayo exigiría 60 préstamos.']),
   P('Qué falta comprobar','Si se quisiera verificar si en junio hubo el doble de personas que pidieron libros que en abril, ¿qué dato se debería agregar?',
    ['Usuarios distintos de cada uno de esos meses','Cantidad de ejemplares disponibles cada mes','Número de préstamos diarios de ambos meses','Duración promedio de cada préstamo mensual'],'A','Una misma persona puede explicar varios registros de préstamo.',
    ['La afirmación se refiere a personas distintas que pidieron libros.','Cuenta a cada usuario una vez dentro de cada mes, aunque haya realizado varios préstamos.','Compara ambos totales y verifica si el de junio duplica al de abril.'],
    ['El tamaño de la colección no identifica a quienes la usaron.','Desagregar los préstamos por día aún permite contar al mismo usuario varias veces.','La duración informa sobre el tiempo de uso, no sobre el número de usuarios.'])]},
 {code:12,ind:'2.1-3',tema:'Función inversa y recorrido',
  intro:'Un sensor convierte una entrada x en la lectura y. El intervalo de entradas admitidas incluye ambos extremos.',
  guia:'Para recuperar la entrada, deshaz las operaciones en orden inverso. El recorrido de la función original es el dominio de la inversa. Comprueba el resultado sustituyendo un valor admisible.',
  fuente:['OpenStax · Funciones inversas',os('algebra-and-trigonometry-2e','3-7-inverse-functions')],
  figura:lienzo(340,125,'La entrada x varía entre 0 y 8. Se multiplica por 3 y luego se suma 4 para obtener la lectura y.',
   titulo('0 ≤ x ≤ 8')+texto(20,72,'x',{size:19})+flecha(35,66,69)+cuadro(75,42,72,48)+texto(111,72,'× 3',{size:19})+flecha(151,66,187)+cuadro(193,42,72,48,'#ffe1a0')+texto(229,72,'+ 4',{size:19})+flecha(270,66,306)+texto(321,72,'y',{size:19})+texto(170,114,'Lectura del sensor')),
  preguntas:[
   P('Recuperar la entrada','¿Qué expresión permite obtener x a partir de la lectura y?',
    ['x = y ÷ 3 − 4','x = (y + 4) ÷ 3','x = (y − 4) ÷ 3','x = 3 × (y − 4)'],'C','Localiza la última operación de la máquina y deshazla primero.',
    ['La relación de entrada a salida es y = 3x + 4.','Resta cuatro a ambos lados y divide el resultado por tres.','Si y = 19, obtienes x = 5. Comprueba que 3 × 5 + 4 = 19.'],
    ['La división debe hacerse después de retirar el desplazamiento de cuatro.','Para deshacer la suma de cuatro debes restarlo.','Para deshacer la multiplicación por tres debes dividir por tres.']),
   P('Límites de la lectura','¿Cuál es el dominio de la función inversa del sensor?',
    ['0 ≤ y ≤ 8','4 ≤ y ≤ 28','0 ≤ y ≤ 24','4 ≤ y ≤ 12'],'B','Calcula qué lecturas corresponden a los extremos de la entrada.',
    ['La función es creciente porque su pendiente es positiva.','Para x = 0 resulta y = 4. Para x = 8 resulta y = 28.','Cada lectura del intervalo cerrado entre 4 y 28 permite recuperar una entrada válida.'],
    ['Ese intervalo corresponde al dominio original.','Falta sumar cuatro en ambos extremos.','Se sumó cuatro, pero se omitió multiplicar la entrada por tres.'])]},
 {code:20,ind:'2.1-1',tema:'Movimiento y observador',
  intro:'Un tren avanza en línea recta a velocidad constante. Una pasajera camina por el pasillo hacia la parte delantera. Tomamos la derecha como sentido positivo.',
  guia:'Una velocidad se mide respecto de un observador. En este caso, la velocidad respecto del andén se obtiene sumando la velocidad respecto del tren y la del tren respecto del andén. Usa signo negativo si el movimiento es hacia la izquierda.',
  fuente:['OpenStax · Movimiento relativo',os('physics','2-1-relative-motion-distance-and-displacement')],
  figura:lienzo(340,168,'El tren se mueve a la derecha a 12 m/s respecto del andén. La pasajera camina a la derecha a 2 m/s respecto del tren.',
   titulo('Tren respecto del andén')+texto(107,42,'12 m/s')+flecha(150,37,290)+cuadro(25,55,286,69)+
   T.circulo([61,72],6,{relleno:'#ffe1a0',color:tinta})+linea([61,79],[61,96])+linea([61,84],[76,89])+linea([61,84],[50,93])+linea([61,96],[48,113])+linea([61,96],[74,113])+
   texto(189,79,'Pasajera respecto del tren')+texto(161,106,'2 m/s')+flecha(192,101,234)+
   [66,268].map(x=>T.circulo([x,135],11,{relleno:'#dfdaff'})).join('')+linea([8,147],[332,147])),
  preguntas:[
   P('Desde el andén','¿Qué velocidad tiene la pasajera respecto de una persona quieta en el andén?',
    ['2 m/s a la derecha','10 m/s a la derecha','12 m/s a la derecha','14 m/s a la derecha'],'D','En un segundo, ¿cuánto avanza el tren y cuánto avanza la pasajera dentro de él?',
    ['En un segundo, el tren recorre 12 m respecto del andén.','La pasajera avanza 2 m adicionales en el mismo sentido.','La velocidad respecto del andén es 12 + 2 = 14 m/s hacia la derecha.'],
    ['Los 2 m/s se miden desde el tren.','La resta correspondería a caminar hacia la parte trasera.','Esa sería la velocidad de una pasajera sentada.']),
   P('Cambio de sentido','La pasajera se da vuelta y camina a 2 m/s hacia la parte trasera del tren. ¿Qué observa la persona del andén?',
    ['Se mueve a 10 m/s hacia la derecha','Se mueve a 14 m/s hacia la derecha','Se mueve a 10 m/s hacia la izquierda','Se mueve a 2 m/s hacia la izquierda'],'A','Cambia el signo del movimiento dentro del tren y conserva el sentido del tren.',
    ['El tren sigue a +12 m/s. La pasajera camina a −2 m/s respecto del tren.','La suma es 12 + (−2) = 10 m/s.','El resultado positivo indica que aún se desplaza hacia la derecha respecto del andén.'],
    ['Al cambiar de sentido deja de sumarse la rapidez de la caminata.','La magnitud es correcta, pero el tren avanza más rápido de lo que ella retrocede.','Es la velocidad que mide un observador dentro del tren.'])]},
 {code:65,ind:'1.1-1',tema:'Transporte de membrana',
  intro:'Cada fila muestra una situación independiente. A la izquierda está el exterior de la célula. Compara volúmenes iguales. El rayo representa gasto de energía.',
  guia:'La difusión simple cruza la bicapa. La facilitada usa una proteína a favor del gradiente. En la ósmosis hay movimiento neto de agua. Una bomba puede consumir ATP para mover solutos contra el gradiente. En la endocitosis la membrana forma una vesícula.',
  fuente:['OpenStax · Transporte pasivo',bio('5-2-passive-transport')],
  otras:[['Transporte activo',bio('5-3-active-transport')],['Transporte por vesículas',bio('5-4-bulk-transport')]],
  figura:T.imagen('65/transporte-membrana-sin-rotulos.svg','En B hay seis hexágonos a la izquierda y dos a la derecha. En D ocurre lo inverso y hay un rayo. En C hay más cuadrados a la derecha. Las flechas apuntan a la derecha.',600,400),
  rotulos:T.imagen('65/transporte-membrana.svg','Cinco ejemplos de ingreso a la célula, con flechas desde el exterior hacia el interior y una leyenda de símbolos.',600,400),
  preguntas:[
   P('Consumo de ATP','Los hexágonos representan moléculas sin carga. Si deja de haber ATP disponible y las concentraciones se mantienen por unos instantes, ¿qué ocurre con los flujos netos de B y D?',
    ['Ambos flujos se mantienen.','Solo se mantiene el flujo de B.','Solo se mantiene el flujo de D.','Ambos flujos se detienen.'],'B','Compara el número de hexágonos y el sentido de cada flecha.',
    ['B muestra un flujo desde mayor hacia menor concentración a través de un canal.','D muestra el ingreso hacia donde ya hay más moléculas. La bomba necesita ATP.','La difusión facilitada de B puede continuar cuando la bomba de D se detiene.'],
    ['La bomba de D necesita energía para sostener el ingreso.','En D el ingreso se opone al gradiente de concentración.','El paso por un canal en B no requiere ATP.']),
   P('Movimiento de agua','En C, las gotas representan agua y los cuadrados, un soluto que no cruza la membrana. A igual presión, ¿qué explica el flujo neto indicado?',
    ['El soluto entra por el canal junto con el agua.','El agua sale hacia donde hay menos soluto.','El agua entra hacia donde hay más soluto.','La membrana atrapa el agua en una vesícula.'],'C','Ubica las gotas y compara la cantidad de cuadrados a ambos lados.',
    ['Hay más soluto por unidad de volumen en el interior.','La membrana permite el paso de agua y retiene ese soluto.','En estas condiciones el flujo neto de agua por ósmosis se dirige al interior.'],
    ['El soluto descrito queda retenido a cada lado.','Ese sentido es opuesto al flujo neto de agua con estas concentraciones.','El esquema C muestra un canal. En E se forma una vesícula.'])]},
 {code:65,ind:'1.2-1',tema:'El corazón y sus válvulas',
  intro:'Vista frontal. El lado derecho de la persona aparece a tu izquierda. Las flechas resumen el recorrido en distintas fases de un latido. La ubicación de los vasos está simplificada.',
  guia:'La sangre que vuelve del cuerpo pasa por la aurícula y el ventrículo derechos rumbo a los pulmones. Al regresar, recorre las cavidades izquierdas y sale por la aorta. Las válvulas se abren y cierran según la diferencia de presión para impedir el retroceso.',
  fuente:['OpenStax · Corazón y vasos sanguíneos',bio('40-3-mammalian-heart-and-blood-vessels')],
  figura:T.imagen('65/corazon-sin-rotulos.svg','Cuatro cavidades en vista frontal. A la izquierda del dibujo, el recorrido es A, B, C, D, E y F. A la derecha es G, H, I, J, K y L.',600,400),
  rotulos:T.imagen('65/corazon.svg','Vista frontal de las cuatro cavidades cardíacas, las válvulas y la dirección del flujo de la sangre durante el ciclo cardíaco.',600,400),
  preguntas:[
   P('Cierre de una válvula','Durante la contracción de los ventrículos, la válvula C no se cierra por completo. ¿Hacia qué cavidad podría retroceder sangre desde D?',
    ['Hacia la aurícula derecha','Hacia la aurícula izquierda','Hacia el ventrículo izquierdo','Hacia el ventrículo derecho'],'A','Sigue la conexión entre las dos cavidades separadas por C.',
    ['D es el ventrículo derecho y B es la aurícula derecha.','C es la válvula tricúspide. Al contraerse D aumenta su presión.','Si C no cierra bien, parte de la sangre retrocede de D a B.'],
    ['La aurícula izquierda comunica con el otro ventrículo.','El tabique separa ambos ventrículos.','El ventrículo derecho es el punto de partida indicado.']),
   P('Salida de la sangre','Una gota de sangre acaba de pasar por la válvula I hacia J. ¿Qué vaso recorrerá al salir de ese ventrículo?',
    ['La arteria pulmonar','Una vena pulmonar','Una vena cava','La arteria aorta'],'D','Sigue la flecha ascendente que sale de J y observa a qué lado del corazón pertenece.',
    ['La válvula I comunica la aurícula izquierda con el ventrículo izquierdo J.','Al contraerse el ventrículo, la sangre cruza la válvula aórtica K.','Entra en la aorta L para distribuirse por el cuerpo.'],
    ['La arteria pulmonar recibe sangre del ventrículo derecho.','Las venas pulmonares llegan a la aurícula izquierda.','Las venas cavas conducen sangre hacia la aurícula derecha.'])]},
 {code:65,ind:'1.2-1',tema:'Respiración e intercambio gaseoso',
  intro:'La ampliación muestra el contacto entre un espacio con aire y un vaso sanguíneo pulmonar. Las flechas representan el intercambio habitual de gases en una persona sana en reposo.',
  guia:'El diafragma participa en la ventilación. El aire llega a los alvéolos por las vías respiratorias. En la superficie de intercambio, cada gas difunde según su propia diferencia de presión parcial entre aire y sangre.',
  fuente:['OpenStax · Intercambio gaseoso',bio('39-2-gas-exchange-across-respiratory-surfaces')],
  otras:[['Sistema respiratorio',bio('39-1-systems-of-gas-exchange')]],
  figura:T.imagen('65/sistema-respiratorio-sin-rotulos.svg','D es una banda curva bajo los dos órganos. En la ampliación, F va de la zona superior a la inferior y G en sentido inverso. H señala el conducto inferior, que contiene células.',600,400),
  rotulos:T.imagen('65/sistema-respiratorio.svg','Vías respiratorias, pulmón, diafragma y detalle del paso de dos gases entre un alvéolo y un capilar sanguíneo.',600,400),
  preguntas:[
   P('Sentido del intercambio','¿Qué par identifica los gases que se desplazan en los sentidos F y G, respectivamente?',
    ['Nitrógeno y oxígeno','Dióxido de carbono y oxígeno','Oxígeno y dióxido de carbono','Oxígeno y nitrógeno'],'C','Identifica primero dónde se encuentran las células de la sangre y qué gas necesitan los tejidos.',
    ['F va del aire del alvéolo a la sangre del capilar H.','El oxígeno difunde hacia la sangre y el dióxido de carbono pasa al alvéolo.','G representa la salida de dióxido de carbono, que se elimina al espirar.'],
    ['El nitrógeno no corresponde al gas que la sangre capta para la respiración celular.','Los dos gases están intercambiados respecto del sentido de las flechas.','La sangre entrega al alvéolo el dióxido de carbono procedente de los tejidos.']),
   P('Entrada del aire','Cuando el músculo D se contrae durante una inspiración tranquila, ¿qué ocurre con el volumen del tórax y la presión del aire alveolar mientras entra aire?',
    ['El volumen baja y la presión supera la atmosférica.','El volumen sube y la presión baja de la atmosférica.','El volumen sube y la presión supera la atmosférica.','El volumen baja y la presión baja de la atmosférica.'],'B','Relaciona el descenso del diafragma con el espacio disponible y el sentido del flujo de aire.',
    ['El diafragma se contrae, se aplana y desciende.','El volumen del tórax aumenta y los pulmones se expanden.','El aire entra mientras la presión alveolar es menor que la atmosférica.'],
    ['Esa combinación favorece la salida del aire.','Si la presión alveolar supera la externa, el aire tiende a salir.','El descenso del diafragma aumenta el volumen torácico.'])]}
 ]
})()
