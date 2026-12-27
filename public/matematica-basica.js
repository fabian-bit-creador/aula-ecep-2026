'use strict'
// Matemática de Educación Básica: 98 preguntas propias, dos por cada indicador del temario 2026.
// Son creaciones de Aula ECEP. No reproducen preguntas del CPEIP ni se atribuyen a una forma histórica.
// P(indicador, tema, enunciado, alternativas, clave, pista, pasos, error de cada distractor en orden)
// El enunciado mezcla párrafos, tablas (matrices) y figuras de Dibujo. Agrega preguntas nuevas al final.
{
 const T=Dibujo,vistos={}
 const letra=(x,y,t,o)=>T.texto(x,y,t,{w:700,...o})
 const P=(ind,topic,blocks,alts,key,hint,steps,errores)=>{
  vistos[ind]=(vistos[ind]||0)+1
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  const leer=b=>typeof b==='string'?b:Array.isArray(b)?b.map(r=>r.join(' ')).join('. '):b.alt
  const q={subject:66,ind,src:'propia',id:'Propia '+ind+'abcdefgh'[vistos[ind]-1],d:'D'+ind[0],topic,raw:blocks.map(leer),blocks,opts:alts.map(leer),key,hint,steps,exp:steps.join(' '),why}
  if(alts.some(a=>typeof a!=='string'))q.choices=alts
  bank.push(q)
 }

 // ---------- Dominio 1: Números ----------
 P('1.1-1','División con resto máximo',
  ['En una división entre números naturales, el divisor es 12 y el cociente es 15.','Si el resto es el mayor posible, ¿cuál es el dividendo?'],
  ['180','181','191','192'],'C',
  'El resto siempre es menor que el divisor. Usa dividendo = divisor · cociente + resto.',
  ['El resto debe ser menor que 12, así que el mayor posible es 11.','Dividendo = 12 · 15 + 11.','180 + 11 = 191. Comprobación: 191 : 12 da 15 y sobran 11.'],
  ['Corresponde a una división exacta, con resto 0.','Usa resto 1, que es el menor resto distinto de cero, no el mayor.','Usa resto 12. Si sobraran 12, alcanzaría para un grupo más y el cociente sería 16.'])
 P('1.1-1','Máximo común divisor en contexto',
  ['Para una campaña escolar hay 84 lápices y 126 gomas. Se arman bolsas iguales entre sí, sin que sobren útiles, y se quiere la mayor cantidad posible de bolsas.','¿Cuántos útiles, entre lápices y gomas, tendrá cada bolsa?'],
  ['5','10','35','42'],'A',
  'La cantidad de bolsas debe dividir a 84 y a 126. Fíjate en qué te preguntan: bolsas o útiles por bolsa.',
  ['84 = 2^{2} · 3 · 7 y 126 = 2 · 3^{2} · 7.','El máximo común divisor es 2 · 3 · 7 = 42, por lo que se arman 42 bolsas.','Cada bolsa lleva 84 : 42 = 2 lápices y 126 : 42 = 3 gomas.','En total, 2 + 3 = 5 útiles por bolsa.'],
  ['Arma 21 bolsas. 21 es divisor común, pero no es el mayor.','Arma solo 6 bolsas, con 14 lápices y 21 gomas cada una.','42 es la cantidad de bolsas, no la cantidad de útiles de cada una.'])
 P('1.1-2','Números negativos en la recta numérica',
  ['En la recta numérica, cada unidad está dividida en partes iguales.',T.recta({min:-2,max:1,paso:.25,puntos:[[-1.25,'P']],alt:'Recta numérica de −2 a 1 con cada unidad dividida en cuatro partes iguales. P está una marca a la izquierda de −1.'}),'¿Qué número representa el punto P?'],
  ['−1,75','−1,25','−0,75','−{1|4}'],'B',
  'Cuenta en cuántas partes se divide cada unidad. A la izquierda de −1 los números son menores que −1.',
  ['Entre −2 y −1 hay cuatro partes iguales, así que cada una mide {1|4} = 0,25.','P está una marca a la izquierda de −1.','P = −1 − 0,25 = −1,25.'],
  ['Está una marca a la derecha de −2, no una marca a la izquierda de −1.','Avanza hacia la derecha desde −1, es decir, calcula −1 + 0,25.','Lee solo la fracción de unidad y omite la parte entera.'])
 P('1.1-2','Orden de racionales negativos',
  ['Una estación registró cuatro variaciones de temperatura, en grados: −0,58; −{2|3}; −0,06 y −{3|5}.','¿En cuál opción están ordenadas de menor a mayor?'],
  ['−0,06 < −0,58 < −{3|5} < −{2|3}','−{3|5} < −{2|3} < −0,58 < −0,06','−{2|3} < −0,58 < −{3|5} < −0,06','−{2|3} < −{3|5} < −0,58 < −0,06'],'D',
  'Escribe todos como decimales. Entre negativos, es menor el que está más lejos del cero.',
  ['−{2|3} ≈ −0,667 y −{3|5} = −0,600.','Los valores son −0,667; −0,600; −0,580 y −0,060.','De menor a mayor: −{2|3} < −{3|5} < −0,58 < −0,06.'],
  ['Ordena los valores absolutos y olvida el signo.','Supone que {3|5} es mayor que {2|3} porque tiene numerador y denominador mayores.','Ubica −0,58 antes que −{3|5}, aunque {3|5} = 0,60 y está más lejos del cero.'])
 P('1.1-3','Fracción de una fracción',
  ['Un estanque tiene {3|4} de su capacidad con agua. Se ocupa {1|3} del agua que contiene y después se agregan 60 litros. Al final queda con {2|3} de su capacidad.','¿Cuál es la capacidad del estanque?'],
  ['90 L','120 L','240 L','360 L'],'D',
  '«Un tercio del agua que contiene» no es un tercio de la capacidad. Sigue la fracción de la capacidad en cada momento.',
  ['Se ocupa {1|3} de {3|4}, por lo que quedan {2|3} · {3|4} = {1|2} de la capacidad.','Los 60 litros hacen subir el nivel de {1|2} a {2|3}: {2|3} − {1|2} = {1|6}.','Si {1|6} de la capacidad son 60 litros, la capacidad es 60 · 6 = 360 litros.'],
  ['Toma los 60 litros como los {2|3} finales y olvida el agua que ya había.','Calcula bien que queda {1|2}, pero toma los 60 litros como esa mitad.','Resta {1|3} de la capacidad en vez de {1|3} del agua: {3|4} − {1|3} = {5|12} y {2|3} − {5|12} = {1|4}.'])
 P('1.1-3','División de fracciones y significado del resto',
  ['Para un taller se corta una cinta de 5 metros en trozos de {3|4} de metro.','¿Cuántos trozos completos se obtienen y cuánta cinta sobra?'],
  ['6 trozos y sobran {2|3} de metro','6 trozos y sobra {1|2} metro','3 trozos y sobran {3|4} de metro','7 trozos y no sobra cinta'],'B',
  'Divide 5 por {3|4}. La parte fraccionaria del cociente se mide en trozos, no en metros.',
  ['5 : {3|4} = 5 · {4|3} = {20|3} = 6 {2|3}.','Hay 6 trozos completos. Los {2|3} que faltan son de un trozo.','{2|3} de {3|4} = {1|2} metro. También: 6 · {3|4} = 4,5 metros y 5 − 4,5 = 0,5 metros.'],
  ['Interpreta {2|3} como metros. Ese valor indica dos tercios de un trozo de {3|4} de metro.','Multiplica 5 · {3|4} = 3,75 en vez de dividir.','Redondea el cociente hacia arriba. Para 7 trozos se necesitan 5,25 metros.'])
 {
  const g=(alt,o)=>T.plano({x:[0,5],y:[0,5],u:24,rot:0,cuadros:false,ejes:['copias','costo'],alt,max:190,...o})
  P('1.2-1','Gráfico de la proporcionalidad directa',
   ['Una imprenta cobra $150 por cada fotocopia, sin cargo fijo ni descuentos por cantidad.','¿Qué gráfico representa el costo según la cantidad de copias?'],
   [g('Recta creciente que parte sobre el origen.',{rectas:[[.7,1.3]]}),g('Curva decreciente que no toca los ejes.',{curvas:[x=>3/x]}),g('Recta creciente que parte en el origen.',{rectas:[[.85,0]]}),g('Curva creciente que parte en el origen y se empina.',{curvas:[x=>.19*x*x]})],'C',
   'En la proporcionalidad directa, si una variable vale 0, la otra también. Además, el cociente entre ambas es constante.',
   ['El costo es 150 · n, donde n es la cantidad de copias.','Con 0 copias se pagan $0, así que el gráfico pasa por el origen.','Cada copia agrega siempre $150. Por eso es una recta.'],
   ['Parte sobre el origen, como si se cobrara un cargo fijo antes de la primera copia.','Es una hipérbola: el costo bajaría al sacar más copias, como en la proporcionalidad inversa.','Pasa por el origen, pero cada copia costaría más que la anterior.'])
 }
 P('1.2-1','Tabla de proporcionalidad inversa',
  ['La tabla registra cuánto demora en vaciarse una piscina según la cantidad de bombas iguales que trabajan a la vez.',[['Bombas','Horas'],['2','18'],['3','12'],['4','9'],['6','?']],'¿Qué valor falta en la tabla y por qué?'],
  ['3 horas, porque cada bomba más resta 3 horas.','4,5 horas, porque al agregar 2 bombas el tiempo baja a la mitad.','6 horas, porque el producto entre bombas y horas es siempre 36.','13,5 horas, porque el cociente entre horas y bombas es siempre 2,25.'],'C',
  'Busca qué operación entre las dos columnas da el mismo resultado en todas las filas.',
  ['2 · 18 = 36, 3 · 12 = 36 y 4 · 9 = 36. El producto es constante, por lo que la proporcionalidad es inversa.','Con 6 bombas: 6 · ? = 36.','El valor que falta es 36 : 6 = 6 horas.'],
  ['De 3 a 4 bombas baja 3 horas, pero de 2 a 3 baja 6. La diferencia no es constante.','De 2 a 4 bombas el tiempo baja a la mitad porque las bombas se duplican, no porque se sumen 2.','El cociente cambia en cada fila: 18 : 2 = 9, 12 : 3 = 4 y 9 : 4 = 2,25.'])
 P('1.2-2','Variables que no son proporcionales',
  ['¿En cuál de estas situaciones las variables no son directa ni inversamente proporcionales?'],
  ['Los litros de bencina cargados y el total a pagar, con un precio fijo por litro.','La edad de una madre y la edad de su hija a medida que pasan los años.','La rapidez constante de un bus y el tiempo que demora en recorrer 120 km.','La medida del lado de un cuadrado y su perímetro.'],'B',
  'Prueba con dos pares de valores: ¿se mantiene el cociente?, ¿se mantiene el producto?',
  ['Si la madre tiene 30 años y la hija 6, el cociente es 5. Diez años después tienen 40 y 16, y el cociente es 2,5.','El producto también cambia: 180 y 640.','Lo que se mantiene es la diferencia, 24 años. Eso no es proporcionalidad.'],
  ['Total : litros es siempre el precio por litro. Es proporcionalidad directa.','Rapidez · tiempo es siempre 120 km. Es proporcionalidad inversa.','Perímetro : lado es siempre 4. Es proporcionalidad directa.'])
 P('1.2-2','Reconocer la proporcionalidad inversa en tablas',
  ['¿Cuál de las siguientes tablas corresponde a variables inversamente proporcionales?'],
  [[['x','y'],['2','18'],['4','9'],['6','6']],[['x','y'],['2','18'],['4','16'],['6','14']],[['x','y'],['2','18'],['4','36'],['6','54']],[['x','y'],['2','18'],['4','9'],['6','4,5']]],'A',
  'Que una variable baje cuando la otra sube no basta. El producto x · y debe ser constante.',
  ['Multiplica cada fila de la primera tabla: 2 · 18 = 36, 4 · 9 = 36 y 6 · 6 = 36.','El producto es constante, por lo que y = {36|x}.','En las otras tablas el producto cambia de una fila a otra.'],
  ['Lo constante es la suma, 20. Los productos son 36, 64 y 84.','El cociente y : x es siempre 9. Es proporcionalidad directa.','Los valores de y se reducen a la mitad en cada fila, pero los productos son 36, 36 y 27.'])
 P('1.2-3','Trabajo y cantidad de personas',
  ['Seis personas pintan un colegio en 15 días. Al terminar el tercer día se suman tres personas que trabajan al mismo ritmo.','¿Cuántos días dura en total el trabajo?'],
  ['8 días','10 días','11 días','21 días'],'C',
  'Calcula cuántas jornadas de una persona requiere todo el trabajo y descuenta las que ya se hicieron.',
  ['El trabajo completo requiere 6 · 15 = 90 jornadas de una persona.','En tres días se hacen 6 · 3 = 18 jornadas y faltan 72.','Con nueve personas faltan 72 : 9 = 8 días.','En total son 3 + 8 = 11 días.'],
  ['Son los días que faltan después del tercero. No incluye los tres primeros.','Supone que las nueve personas trabajan desde el primer día: 90 : 9 = 10.','Usa proporcionalidad directa: si 6 personas tardan 12 días más, 9 tardarían 18. Más personas deberían tardar menos.'])
 P('1.2-3','Escala y tiempo de recorrido',
  ['En un mapa a escala 1 : 50.000, la distancia entre un colegio y un parque es de 7 cm. Un curso recorre ese camino a 5 km por hora.','¿Cuánto demora en llegar?'],
  ['42 minutos','1 hora y 10 minutos','1 hora y 26 minutos','7 horas'],'A',
  'Primero lleva los centímetros del mapa a kilómetros reales. Después divide la distancia por la rapidez.',
  ['7 · 50.000 = 350.000 cm reales, que son 3.500 m o 3,5 km.','Tiempo = distancia : rapidez = 3,5 : 5 = 0,7 horas.','0,7 · 60 = 42 minutos.'],
  ['Lee 0,7 horas como 70 minutos. Una hora tiene 60 minutos, no 100.','Divide al revés: 5 : 3,5 ≈ 1,43 horas.','Convierte mal las unidades y obtiene 35 km en vez de 3,5 km.'])
 P('1.2-4','Porcentajes sucesivos',
  ['El precio de una mochila subió 20 % en febrero. En abril se rebajó 20 % y quedó en $28.800.','¿Cuál era el precio antes del alza?'],
  ['$27.648','$28.800','$30.000','$34.560'],'C',
  'Cada porcentaje se calcula sobre un precio distinto. Transforma cada cambio en un factor.',
  ['Subir 20 % equivale a multiplicar por 1,2. Bajar 20 % equivale a multiplicar por 0,8.','Precio final = precio inicial · 1,2 · 0,8 = precio inicial · 0,96.','Precio inicial = 28.800 : 0,96 = 30.000 pesos.'],
  ['Multiplica por 0,96 en vez de dividir. Eso sería aplicar los cambios otra vez.','Supone que subir 20 % y bajar 20 % se anulan. La rebaja se calculó sobre un precio mayor.','Deshace solo la rebaja, y lo hace sumando 20 % al precio final.'])
 P('1.2-4','Puntos porcentuales y variación porcentual',
  ['En un liceo con la misma matrícula en ambos años, el porcentaje de estudiantes que participa en talleres pasó de 40 % a 50 %.','¿Cuál afirmación interpreta correctamente este cambio?'],
  ['La cantidad de participantes aumentó 10 %.','Subió 10 puntos porcentuales, lo que equivale a un aumento de 25 % en la cantidad de participantes.','La cantidad de participantes aumentó 20 %.','No se puede comparar porque falta conocer la matrícula.'],'B',
  'Inventa una matrícula fácil, por ejemplo 100 estudiantes, y compara el aumento con la cantidad inicial.',
  ['Con 100 estudiantes, los participantes pasan de 40 a 50.','La diferencia entre los porcentajes es 50 − 40 = 10 puntos porcentuales.','La variación se compara con el valor inicial: {10|40} = 0,25, es decir, 25 %.'],
  ['Confunde puntos porcentuales con variación porcentual. 10 % de 40 es 4, no 10.','Compara el aumento con el valor final: {10|50} = 20 %. La base es el valor inicial.','La matrícula es la misma en ambos años, así que la comparación vale para cualquier cantidad.'])
 P('1.3-1','Notación científica',
  ['Cada grano de un cereal pesa, en promedio, 2,5 · 10^{−5} kg. Un silo contiene 4 · 10^{6} granos.','¿Cuál es la masa total de los granos?'],
  ['10^{−29} kg','10 kg','100 kg','10^{12} kg'],'C',
  'Multiplica por separado los números y las potencias de 10. Con igual base, los exponentes se suman.',
  ['2,5 · 4 = 10.','10^{−5} · 10^{6} = 10^{−5 + 6} = 10^{1}.','10 · 10^{1} = 10^{2} = 100 kg.'],
  ['Multiplica los exponentes, −5 · 6 = −30, en vez de sumarlos.','Pierde un factor 10: el producto 2,5 · 4 también es 10.','Resta los exponentes, 6 − (−5) = 11, como si fuera una división.'])
 P('1.3-1','Decrecimiento con potencias',
  ['La cantidad de un medicamento en la sangre se reduce a la mitad cada 4 horas. Una persona recibe una dosis de 320 mg.','¿Qué cantidad queda después de 20 horas?'],
  ['10 mg','16 mg','32 mg','64 mg'],'A',
  'Calcula cuántas veces se reduce a la mitad en 20 horas.',
  ['En 20 horas hay 20 : 4 = 5 reducciones a la mitad.','Queda 320 · ({1|2})^{5} = {320|32}.','320 : 32 = 10 mg. Comprobación: 320, 160, 80, 40, 20, 10.'],
  ['Divide la dosis por las 20 horas.','Divide por 2 · 5 = 10 en vez de dividir por 2^{5} = 32.','Divide por 5. Las cinco reducciones no son cinco partes iguales.'])
 P('1.3-2','Potencias de base fraccionaria',
  ['¿Cuál es el resultado de ({2|3})^{5} : ({3|2})^{−3}?'],
  ['({2|3})^{8}','{4|9}','{9|4}','1'],'B',
  'Un exponente negativo invierte la base. Lleva las dos potencias a la misma base antes de dividir.',
  ['({3|2})^{−3} = ({2|3})^{3}.','({2|3})^{5} : ({2|3})^{3} = ({2|3})^{5 − 3} = ({2|3})^{2}.','({2|3})^{2} = {4|9}.'],
  ['Suma los exponentes, 5 + 3. En una división de igual base se restan.','Invierte la fracción al final. {9|4} es ({3|2})^{2}.','Cancela {2|3} con {3|2} como si los exponentes no importaran.'])
 P('1.3-2','Potencias de base decimal',
  ['¿Cuál es el valor de (0,2)^{3} · 5^{2}?'],
  ['15','1','0,2','0,02'],'C',
  'Escribe 0,2 como {1|5} y usa las propiedades, o calcula (0,2)^{3} contando los decimales.',
  ['0,2 = {1|5}, así que (0,2)^{3} = {1|5^{3}}.','{1|5^{3}} · 5^{2} = {1|5}.','{1|5} = 0,2. Comprobación: 0,008 · 25 = 0,2.'],
  ['Multiplica base por exponente, 0,2 · 3 = 0,6, y luego 0,6 · 25.','Multiplica las bases, 0,2 · 5 = 1, sin que los exponentes sean iguales.','Ubica mal la coma: usa (0,2)^{3} = 0,0008 en vez de 0,008.'])

 // ---------- Dominio 2: Álgebra ----------
 {
  const fila=(x,n)=>{const s=[];for(let i=0;i<n;i++)s.push(T.linea([x+i*36+4,40],[x+i*36+32,40],{color:T.azul,ancho:4}),T.linea([x+i*36+4,76],[x+i*36+32,76],{color:T.azul,ancho:4}));for(let i=0;i<=n;i++)s.push(T.linea([x+i*36,44],[x+i*36,72],{color:T.naranja,ancho:4}));return s.join('')+T.texto(x+n*18,104,'Figura '+n,{size:13,fill:T.gris})}
  P('2.1-1','Término general de una secuencia de figuras',
   ['Con palitos de fósforo se forma una secuencia de cuadrados en fila.',T.lienzo(440,116,'Figura 1: un cuadrado con 4 palitos. Figura 2: dos cuadrados unidos con 7 palitos. Figura 3: tres cuadrados unidos con 10 palitos.',fila(20,1)+fila(120,2)+fila(260,3)),'¿Cuántos palitos tiene la figura 25?'],
   ['75','76','79','100'],'B',
   'Cuenta cuántos palitos se agregan de una figura a la siguiente y compara con la figura 1.',
   ['Las figuras tienen 4, 7 y 10 palitos. Cada cuadrado nuevo agrega 3.','El término general es 3n + 1: la figura 1 tiene 3 · 1 + 1 = 4.','Figura 25: 3 · 25 + 1 = 76 palitos.'],
   ['Usa 3n y olvida el palito que cierra el primer cuadrado.','Usa 3n + 4. La figura 1 ya tiene los 4 palitos iniciales, así que solo se agregan 3 en las 24 siguientes.','Cuenta 4 palitos por cuadrado sin descontar los lados compartidos.'])
 }
 P('2.1-1','Operar con términos de una secuencia',
  ['Considera la secuencia 7, 11, 15, 19, …','¿Cuánto suman el décimo y el duodécimo término?'],
  ['154','102','94','88'],'C',
  'Escribe el término general con la forma 4n + c. Ajusta c con el primer término.',
  ['La diferencia es 4 y el primer término es 7, así que a_n = 4n + 3.','Décimo término: 4 · 10 + 3 = 43. Duodécimo término: 4 · 12 + 3 = 51.','43 + 51 = 94.'],
  ['Usa 7n: 70 + 84. El 7 es el primer término, no la diferencia.','Usa 4n + 7: 47 + 55. Con n = 1 daría 11, que es el segundo término.','Usa 4n: 40 + 48. Falta sumar 3 en cada término.'])
 P('2.1-2','Del lenguaje natural al algebraico',
  ['Se representa un número con x.','¿Qué expresión corresponde a «el cuadrado de la diferencia entre el triple de un número y 5, disminuido en la mitad del número»?'],
  ['(3x)^{2} − 5^{2} − {x|2}','3(x − 5)^{2} − {x|2}','(3x − 5)^{2} − 2x','(3x − 5)^{2} − {x|2}'],'D',
  'Pregúntate a qué se le aplica el cuadrado. ¿A cada término o a toda la diferencia?',
  ['El triple de un número es 3x. La diferencia entre ese triple y 5 es 3x − 5.','El cuadrado de la diferencia es (3x − 5)^{2}. El paréntesis abarca toda la resta.','Se le resta la mitad del número: (3x − 5)^{2} − {x|2}.'],
  ['Es la diferencia de los cuadrados, no el cuadrado de la diferencia.','Aplica el triple al cuadrado de x − 5. El enunciado dice el triple del número.','Resta el doble del número en vez de la mitad.'])
 P('2.1-2','Del lenguaje algebraico al natural',
  ['Considera la expresión 2(n + 1) − {n|3}, donde n es un número natural.','¿Qué frase la describe?'],
  ['El doble del sucesor de un número, disminuido en la tercera parte del número.','El sucesor del doble de un número, disminuido en la tercera parte del número.','El doble del sucesor de un número, disminuido en el triple del número.','La tercera parte de la diferencia entre el doble del sucesor de un número y el número.'],'A',
  'Lee primero el paréntesis: n + 1 es el sucesor. Después mira qué lo multiplica.',
  ['n + 1 es el sucesor del número n.','2(n + 1) es el doble de ese sucesor.','Restar {n|3} es disminuir en la tercera parte del número.'],
  ['El sucesor del doble es 2n + 1. Aquí el 2 multiplica a todo el paréntesis.','El triple del número es 3n. La expresión tiene {n|3}.','Divide toda la diferencia por 3. En la expresión solo n está dividido por 3.'])
 P('2.1-3','Descuento e IVA como factores',
  ['Un artículo tiene un precio neto p. Se le hace un descuento de 15 % y sobre el nuevo valor se agrega 19 % de IVA.','¿Qué expresión representa el precio final?'],
  ['1,04 · p','0,19 · 0,85 · p','1,19 · 0,85 · p','1,19 · p − 0,15'],'C',
  'Escribe cada cambio como un factor: lo que queda después del descuento y lo que resulta con el IVA.',
  ['Después de un descuento de 15 % queda 85 %, es decir, 0,85 · p.','Agregar 19 % equivale a multiplicar por 1,19.','Precio final = 1,19 · 0,85 · p ≈ 1,01 · p.'],
  ['Suma y resta los porcentajes, 19 − 15 = 4, aunque se calculan sobre valores distintos.','Calcula solo el IVA y no el precio con IVA incluido.','Resta 0,15 pesos. El descuento es 15 % del precio, no una cantidad fija.'])
 P('2.1-3','Variación en la proporcionalidad inversa',
  ['Las variables x e y son inversamente proporcionales: y = {k|x}, con k constante.','Si x aumenta 25 %, ¿qué ocurre con y?'],
  ['Disminuye 20 %.','Disminuye 25 %.','Disminuye 80 %.','Aumenta 25 %.'],'A',
  'Reemplaza x por 1,25x en la fórmula y compara el nuevo valor con el anterior.',
  ['El nuevo valor es {k|1,25x} = {1|1,25} · {k|x}.','{1|1,25} = 0,8, así que el nuevo valor es 0,8y.','Queda 80 % del valor anterior, es decir, disminuye 20 %.'],
  ['Supone que ambas variables cambian en el mismo porcentaje. Con x · 1,25 e y · 0,75 el producto ya no sería k.','Confunde lo que queda, 80 %, con lo que disminuye.','Corresponde a la proporcionalidad directa.'])
 P('2.2-1','Ecuación que modela un problema',
  ['En un estacionamiento hay 38 vehículos entre autos y motos. En total suman 122 ruedas. Cada auto tiene 4 ruedas y cada moto, 2.','Si a es la cantidad de autos, ¿qué ecuación permite calcularla?'],
  ['4a + 2a = 122','4(38 − a) + 2a = 122','4a + 2(a − 38) = 122','4a + 2(38 − a) = 122'],'D',
  'Si hay a autos, ¿cómo se escribe la cantidad de motos usando el total de vehículos?',
  ['Hay a autos, por lo que las motos son 38 − a.','Las ruedas de los autos son 4a y las de las motos, 2(38 − a).','La suma es 122: 4a + 2(38 − a) = 122. Al resolver, a = 23 autos y 15 motos.'],
  ['Supone que hay la misma cantidad de autos que de motos.','Asigna 4 ruedas a las motos y 2 a los autos.','Escribe la cantidad de motos como a − 38, que sería negativa.'])
 P('2.2-1','Problema que corresponde a una ecuación',
  ['Considera la ecuación 3x + 4.500 = 5x − 1.500.','¿Cuál problema se modela con ella, si x es el precio de un cuaderno?'],
  ['Con su dinero, Ana puede comprar 3 cuadernos y le sobran $4.500. Para comprar 5 le faltan $1.500.','Con su dinero, Ana puede comprar 5 cuadernos y le sobran $1.500. Para comprar 3 le faltan $4.500.','Tres cuadernos y un estuche de $4.500 cuestan lo mismo que cinco cuadernos y un estuche de $1.500.','Tres cuadernos con un descuento total de $4.500 cuestan lo mismo que cinco cuadernos con un recargo de $1.500.'],'A',
  'Los dos lados representan la misma cantidad de dinero. Interpreta qué significa sumar 4.500 y restar 1.500.',
  ['El dinero de Ana alcanza para 3 cuadernos y sobran $4.500: tiene 3x + 4.500.','Si para 5 cuadernos le faltan $1.500, tiene 5x − 1.500.','Al igualar se obtiene la ecuación. Su solución es x = 3.000 y Ana tiene $13.500.'],
  ['Sobrar se escribe con suma y faltar con resta. Sería 5x + 1.500 = 3x − 4.500.','El segundo estuche se suma: sería 3x + 4.500 = 5x + 1.500.','Un descuento se resta y un recargo se suma: sería 3x − 4.500 = 5x + 1.500.'])
 P('2.2-2','Inecuación para comparar planes',
  ['El plan A cobra $9.900 al mes más $120 por minuto. El plan B cobra $5.400 al mes más $170 por minuto. Se cobran minutos enteros.','¿Desde cuántos minutos al mes el plan A resulta más barato?'],
  ['16','38','90','91'],'D',
  'Plantea cuándo el costo de A es menor que el de B. Revisa qué ocurre en el valor límite.',
  ['Se busca 9.900 + 120m < 5.400 + 170m.','4.500 < 50m, por lo que m > 90.','Con 90 minutos ambos cuestan $20.700. El primer entero que cumple la condición es 91.'],
  ['Suma los valores por minuto en vez de restarlos: 4.500 : 290 ≈ 15,5.','Divide 4.500 solo por 120, sin considerar lo que cobra el plan B por minuto.','Con 90 minutos los planes cuestan lo mismo. A todavía no es más barato.'])
 P('2.2-2','Ecuación con múltiplos consecutivos',
  ['La suma de tres múltiplos consecutivos de 5 es 120.','¿Cuál es el menor de ellos?'],
  ['35','39','40','45'],'A',
  'Los múltiplos consecutivos de 5 aumentan de 5 en 5. Llama m al menor.',
  ['Los tres números son m, m + 5 y m + 10.','m + m + 5 + m + 10 = 120, entonces 3m + 15 = 120.','3m = 105 y m = 35. Comprobación: 35 + 40 + 45 = 120.'],
  ['Usa enteros consecutivos, 39 + 40 + 41, que no son múltiplos de 5.','Es el número del medio, que coincide con el promedio 120 : 3.','Es el mayor de los tres.'])
 P('2.2-3','Ecuación con coeficientes fraccionarios',
  ['¿Cuál es la solución de la ecuación {2x − 1|3} − {x + 2|4} = {5|6}?'],
  ['{8|5}','{13|6}','{13|5}','4'],'D',
  'Multiplica todos los términos por el mínimo común múltiplo de 3, 4 y 6. Cuida el signo antes de la segunda fracción.',
  ['El mínimo común múltiplo de 3, 4 y 6 es 12. Se multiplica cada término por 12.','4(2x − 1) − 3(x + 2) = 10.','8x − 4 − 3x − 6 = 10, entonces 5x − 10 = 10.','5x = 20 y x = 4. Comprobación: {7|3} − {6|4} = {14|6} − {9|6} = {5|6}.'],
  ['Cambia solo el primer signo del paréntesis: escribe − 3x + 6 en vez de − 3x − 6.','Multiplica por 12 el lado izquierdo, pero deja {5|6} sin multiplicar.','No distribuye: multiplica por 4 y por 3 solo el término con x.'])
 {
  const r=(alt,tramo)=>T.recta({min:-5,max:5,w:300,h:64,alt,tramo,rotulo:v=>[-3,0,3].includes(v)?T.coma(v):''})
  P('2.2-3','Conjunto solución de una inecuación',
   ['¿Qué recta numérica muestra el conjunto solución de 5 − 2x ≤ 11?'],
   [r('Todos los números menores o iguales que −3.',{hasta:-3}),r('Todos los números mayores o iguales que −3.',{desde:-3}),r('Todos los números mayores que −3, sin incluirlo.',{desde:-3,abierto:true}),r('Todos los números mayores o iguales que 3.',{desde:3})],'B',
   'Al multiplicar o dividir una desigualdad por un número negativo, su sentido se invierte.',
   ['5 − 2x ≤ 11, entonces −2x ≤ 6.','Se divide por −2 y se invierte el sentido: x ≥ −3.','El punto es lleno porque −3 cumple: 5 − 2 · (−3) = 11.','Prueba con x = 0: 5 ≤ 11 es verdadero, y 0 está en la zona marcada.'],
   ['Divide por −2 sin invertir el sentido. Con x = −4 se obtiene 13 ≤ 11, que es falso.','El punto vacío excluye a −3, pero la desigualdad admite la igualdad.','Pierde el signo al dividir 6 por −2.'])
 }
 P('2.3-1','Dominio y recorrido en un gráfico',
  ['El gráfico muestra una función completa. Sus extremos están incluidos.',T.plano({x:[-4,5],y:[-2,4],u:32,tramos:[[[-3,-1],[0,3],[4,1]]],alt:'Función formada por dos segmentos: de (−3, −1) sube hasta (0, 3) y luego baja hasta (4, 1).'}),'¿Cuáles son su dominio y su recorrido?'],
  ['Dominio [−3, 4] y recorrido [−1, 1]','Dominio [−1, 3] y recorrido [−3, 4]','Dominio [−3, 4] y recorrido [−1, 3]','Dominio [0, 4] y recorrido [1, 3]'],'C',
  'El dominio se lee en el eje horizontal. El recorrido, en el vertical, desde el punto más bajo hasta el más alto.',
  ['De izquierda a derecha, el gráfico va de x = −3 a x = 4. El dominio es [−3, 4].','El punto más bajo está en y = −1 y el más alto en y = 3.','El recorrido es [−1, 3].'],
  ['Toma las alturas de los extremos del gráfico. La altura máxima se alcanza en el centro.','Intercambia los ejes: el dominio se lee en x.','Considera solo la parte del gráfico que está a la derecha del eje y.'])
 P('2.3-1','Recorrido en una tabla',
  ['La tabla muestra el cobro de un estacionamiento según las horas completas de uso. El local permite estacionar entre 1 y 5 horas.',[['Horas','Cobro'],['1','$1.000'],['2','$1.800'],['3','$2.600'],['4','$2.600'],['5','$2.600']],'¿Cuál es el recorrido de la función que asigna a cada cantidad de horas su cobro?'],
  ['{1, 2, 3, 4, 5}','{1.000, 1.800, 2.600}','Todos los números entre 1.000 y 2.600','No es una función, porque $2.600 se repite'],'B',
  'El recorrido reúne los valores que toma la variable dependiente, sin repetirlos.',
  ['La variable independiente es la cantidad de horas. Sus valores forman el dominio: {1, 2, 3, 4, 5}.','Los cobros que aparecen son 1.000, 1.800 y 2.600.','El recorrido es {1.000, 1.800, 2.600}. Un valor repetido se anota una sola vez.'],
  ['Es el dominio: contiene los valores de las horas.','La función solo toma tres valores. Nunca se cobran, por ejemplo, $1.500.','En una función, cada hora tiene un único cobro. Dos horas distintas sí pueden tener el mismo.'])
 P('2.3-2','Variables en un experimento',
  ['En una clase se cuelgan distintas masas de un resorte y se mide cuánto se estira en cada caso. El resorte es siempre el mismo.','¿Cuál opción identifica correctamente las variables?'],
  ['Independiente: el estiramiento. Dependiente: la masa.','Independiente: el resorte. Dependiente: la masa.','Independiente: la masa. Dependiente: el largo inicial del resorte.','Independiente: la masa. Dependiente: el estiramiento.'],'D',
  'La variable independiente es la que se elige o cambia. La dependiente es la que se mide como respuesta.',
  ['El curso decide qué masa colgar en cada prueba. Esa es la variable independiente.','El estiramiento cambia según la masa. Esa es la variable dependiente.','El resorte y su largo inicial no cambian: son condiciones constantes.'],
  ['Invierte la relación: el estiramiento es consecuencia de la masa.','El resorte se mantiene igual, por lo que no es una variable del experimento.','El largo inicial es constante. Lo que responde a la masa es el estiramiento.'])
 P('2.3-2','Variable independiente en una fórmula',
  ['La cuenta mensual de agua de un colegio, en pesos, se calcula con f(x) = 650x + 1.200. El cobro por metro cúbico y el cargo fijo no cambian durante el año.','¿Qué representa x?'],
  ['El monto total de la cuenta','El cargo fijo mensual','Los metros cúbicos consumidos en el mes','El precio de cada metro cúbico'],'C',
  'Pregúntate cuál de las cantidades puede variar libremente de un mes a otro.',
  ['f(x) es el resultado: el monto de la cuenta. Es la variable dependiente.','650 es el precio por metro cúbico y 1.200 es el cargo fijo. Ambos son constantes.','Lo que cambia mes a mes es el consumo. Por eso x son los metros cúbicos.'],
  ['El monto es f(x), la variable dependiente.','El cargo fijo es la constante 1.200.','El precio de cada metro cúbico es la constante 650, que multiplica a x.'])
 P('2.3-3','Pendiente y coeficiente de posición',
  ['La recta del gráfico tiene la forma y = mx + n.',T.plano({x:[-2,6],y:[-2,5],u:32,rectas:[[-.75,3]],puntos:[[0,3,'(0, 3)',28,-6],[4,0,'(4, 0)',24,-10]],alt:'Recta decreciente que pasa por los puntos (0, 3) y (4, 0).'}),'¿Cuáles son los valores de m y n?'],
  ['m = −{3|4} y n = 3','m = {3|4} y n = 3','m = −{4|3} y n = 3','m = 3 y n = −{3|4}'],'A',
  'n es la altura en que la recta corta al eje y. m es cuánto sube o baja por cada unidad que avanza en x.',
  ['La recta corta al eje y en (0, 3), por lo que n = 3.','Entre (0, 3) y (4, 0) avanza 4 y baja 3.','m = {0 − 3|4 − 0} = −{3|4}.'],
  ['Olvida el signo. La recta baja de izquierda a derecha, así que m es negativa.','Invierte el cociente: divide el cambio en x por el cambio en y.','Intercambia los papeles de m y n.'])
 P('2.3-3','Efecto de cambiar un parámetro',
  ['En la función f(x) = −2x + 5 se reemplaza el 5 por 1.','¿Qué ocurre con su gráfico?'],
  ['Se vuelve más inclinado.','Se traslada 4 unidades hacia abajo y conserva su inclinación.','Pasa a ser creciente.','Pasa por el origen, porque ahora hay proporcionalidad directa.'],'B',
  'Distingue qué hace cada parámetro: uno controla la inclinación y el otro, el corte con el eje y.',
  ['La pendiente sigue siendo −2, así que la inclinación no cambia.','El corte con el eje y pasa de (0, 5) a (0, 1).','Todos los puntos bajan 5 − 1 = 4 unidades.'],
  ['La inclinación depende de la pendiente, que sigue siendo −2.','El crecimiento depende del signo de la pendiente, que sigue siendo negativo.','Para pasar por el origen, el coeficiente de posición debe ser 0, no 1.'])
 P('2.3-4','Modelo lineal decreciente',
  ['Una vela mide 24 cm. Al encenderla, se consume 1,5 cm cada hora a ritmo constante.','¿Qué función modela su altura h, en centímetros, después de t horas?'],
  ['h(t) = 24 + 1,5t','h(t) = 1,5t','h(t) = 24 − 1,5t','h(t) = 24t − 1,5'],'C',
  'Prueba con t = 0 y t = 1. ¿Qué altura debería dar cada fórmula?',
  ['Al inicio, t = 0 y la altura es 24 cm. Ese es el valor inicial.','Cada hora baja 1,5 cm, así que la pendiente es −1,5.','h(t) = 24 − 1,5t. Con t = 1 da 22,5 cm, como se espera.'],
  ['La vela crecería. El consumo se resta.','Representa los centímetros consumidos, no la altura que queda.','Intercambia el valor inicial con la rapidez de cambio. Con t = 0 daría −1,5 cm.'])
 P('2.3-4','Función afín a partir de dos datos',
  ['Un transporte escolar cobra un cargo fijo más un valor por kilómetro. Un recorrido de 3 km cuesta $3.100 y uno de 8 km cuesta $5.600.','¿Qué función modela el costo de x kilómetros?'],
  ['f(x) = 700x','f(x) = 500x + 3.100','f(x) = 1.600x + 500','f(x) = 500x + 1.600'],'D',
  'Calcula cuánto aumenta el costo por cada kilómetro extra. Después busca el cargo fijo.',
  ['Entre 3 y 8 km hay 5 km más y el costo sube 5.600 − 3.100 = 2.500 pesos.','El valor por kilómetro es 2.500 : 5 = 500 pesos.','El cargo fijo es 3.100 − 500 · 3 = 1.600 pesos.','f(x) = 500x + 1.600. Comprobación: 500 · 8 + 1.600 = 5.600.'],
  ['Divide 5.600 : 8 como si no hubiera cargo fijo. Con 3 km daría $2.100.','Toma el costo de 3 km como cargo fijo.','Intercambia el cargo fijo con el valor por kilómetro.'])

 // ---------- Dominio 3: Geometría ----------
 P('3.1-1','Desigualdad triangular',
  ['Se quiere construir un triángulo con dos varillas de 7 cm y 12 cm. La tercera debe medir una cantidad entera de centímetros.','¿Cuántas medidas distintas puede tener la tercera varilla?'],
  ['13','14','15','18'],'A',
  'Cada lado debe ser menor que la suma de los otros dos y mayor que su diferencia.',
  ['El tercer lado x cumple 12 − 7 < x < 12 + 7.','5 < x < 19, así que x va de 6 a 18.','De 6 a 18 hay 18 − 6 + 1 = 13 valores.'],
  ['Resta los límites, 19 − 5, e incluye uno de los extremos.','Incluye 5 y 19. Con esas medidas las varillas quedan alineadas y no se forma un triángulo.','Considera solo que x sea menor que 19 y olvida el límite inferior.'])
 P('3.1-1','Datos que determinan un triángulo',
  ['¿Con cuáles de estos datos se puede construir un triángulo y todas las construcciones resultan congruentes entre sí?'],
  ['Tres ángulos de 50°, 60° y 70°','Lados de 4 cm, 5 cm y 10 cm','Dos lados de 6 cm y 8 cm, y el ángulo entre ellos de 40°','Dos ángulos de 90° y 95°, y un lado de 5 cm'],'C',
  'Revisa primero si el triángulo existe. Después pregúntate si podrías dibujar dos distintos con los mismos datos.',
  ['Dos lados y el ángulo comprendido corresponden al criterio lado, ángulo, lado.','Al fijar el ángulo de 40° y las medidas de 6 cm y 8 cm, el tercer lado queda determinado.','Por eso todos los triángulos construidos son congruentes.'],
  ['Los ángulos suman 180°, pero hay infinitos triángulos semejantes de distinto tamaño.','4 + 5 < 10. No cumplen la desigualdad triangular.','90° + 95° supera los 180°, por lo que el triángulo no existe.'])
 P('3.1-2','Cuadriláteros según sus diagonales',
  ['En un cuadrilátero, las diagonales se cortan en su punto medio, son perpendiculares y tienen distinta longitud.','¿Qué cuadrilátero es?'],
  ['Un rectángulo','Un rombo','Un cuadrado','Un trapecio isósceles'],'B',
  'Usa cada condición como un filtro: punto medio, perpendicularidad y longitud.',
  ['Si las diagonales se cortan en su punto medio, es un paralelogramo.','Si además son perpendiculares, sus cuatro lados son iguales: es un rombo o un cuadrado.','Como las diagonales tienen distinta longitud, se descarta el cuadrado. Es un rombo.'],
  ['Sus diagonales miden lo mismo. Solo son perpendiculares si es un cuadrado.','Sus diagonales son perpendiculares, pero de igual longitud.','Sus diagonales miden lo mismo y no se cortan en su punto medio.'])
 P('3.1-2','Poliedros según sus elementos',
  ['Un poliedro convexo tiene 6 vértices y 9 aristas.','¿Cuál de estos cuerpos puede ser?'],
  ['Pirámide de base pentagonal','Octaedro regular','Pirámide de base cuadrada','Prisma de base triangular'],'D',
  'Cuenta vértices y aristas de cada cuerpo. Puedes comprobar con caras + vértices = aristas + 2.',
  ['Según la relación de Euler, caras = 9 + 2 − 6 = 5.','El prisma triangular tiene 2 bases y 3 caras laterales: 5 caras.','Tiene 3 + 3 = 6 vértices y 3 + 3 + 3 = 9 aristas.'],
  ['Tiene 6 vértices, pero 10 aristas.','Tiene 6 vértices, pero 12 aristas y 8 caras.','Tiene 5 caras, pero 5 vértices y 8 aristas.'])
 P('3.1-3','Centro y ejes de simetría',
  ['¿Cuál de estos polígonos tiene centro de simetría, pero no tiene ejes de simetría?'],
  ['Un rectángulo que no es cuadrado','Un rombo que no es cuadrado','Un romboide','Un trapecio isósceles'],'C',
  'Imagina dos pruebas: doblar la figura por una recta y girarla 180° en torno a su centro.',
  ['El romboide tiene lados contiguos distintos y ángulos no rectos.','Al girarlo 180° en torno al punto donde se cortan sus diagonales, coincide consigo mismo. Tiene centro de simetría.','Al doblarlo por una diagonal o por una paralela media, sus partes no coinciden. No tiene ejes.'],
  ['Tiene centro, pero también dos ejes: pasan por los puntos medios de lados opuestos.','Tiene centro, pero también dos ejes: sus diagonales.','Tiene un eje y no tiene centro de simetría.'])
 P('3.1-3','Ejes de un polígono regular',
  ['Un polígono regular tiene exactamente 9 ejes de simetría.','¿Cuál afirmación sobre él es verdadera?'],
  ['Cada eje pasa por un vértice y por el punto medio del lado opuesto.','Tiene 18 lados.','Tiene centro de simetría, es decir, coincide consigo mismo al girarlo 180°.','Algunos ejes unen dos vértices opuestos.'],'A',
  'Un polígono regular tiene tantos ejes como lados. Piensa qué cambia cuando esa cantidad es impar.',
  ['Un polígono regular de n lados tiene n ejes, por lo que este tiene 9 lados.','Con una cantidad impar de lados, frente a cada vértice hay un lado.','Entonces cada eje une un vértice con el punto medio del lado opuesto.'],
  ['Cuenta dos lados por eje. La cantidad de lados y de ejes es la misma.','Solo ocurre con una cantidad par de lados. 180° no es múltiplo de 360° : 9 = 40°.','Con 9 lados no hay vértices opuestos entre sí.'])
 P('3.1-4','Ángulos de un polígono regular',
  ['Cada ángulo interior de un polígono regular mide 156°.','¿Cuántos lados tiene?'],
  ['12','13','15','24'],'C',
  'Trabaja con el ángulo exterior: todos suman 360°, sin importar la cantidad de lados.',
  ['Ángulo exterior = 180° − 156° = 24°.','Los ángulos exteriores suman 360°, así que n = 360 : 24.','n = 15 lados. Comprobación: {(15 − 2) · 180°|15} = 156°.'],
  ['El polígono regular de 12 lados tiene ángulos interiores de 150°.','13 es n − 2, la cantidad de triángulos en que se divide el polígono.','24° es la medida del ángulo exterior, no la cantidad de lados.'])
 {
  const A=[36,196],B=[226,196],D=[158.1,50.5],C=[348.1,50.5]
  P('3.1-4','Ángulos y diagonales del rombo',
   ['En la figura, ABCD es un rombo y AC es una de sus diagonales.',T.lienzo(390,226,'Rombo ABCD con base AB. El ángulo ABC mide 130 grados. La diagonal AC forma con el lado AB un ángulo x en el vértice A.',T.poligono([A,B,C,D],{relleno:'#3157e714'})+T.linea(A,C,{color:T.azul})+T.arco(A,50,0,25)+T.arco(B,26,50,180)+letra(102,187,'x',{fill:T.naranja,size:17})+letra(B[0]-24,B[1]-34,'130°',{fill:T.naranja,size:14})+letra(20,204,'A')+letra(236,216,'B')+letra(364,50,'C')+letra(148,42,'D')),'Si el ángulo ABC mide 130°, ¿cuánto mide el ángulo x?'],
   ['25°','50°','65°','130°'],'A',
   'En un rombo, los ángulos contiguos suman 180° y cada diagonal divide en dos partes iguales los ángulos que une.',
   ['El ángulo DAB es contiguo al ABC: 180° − 130° = 50°.','La diagonal AC es bisectriz del ángulo DAB.','x = 50° : 2 = 25°. También: el triángulo ABC es isósceles y (180° − 130°) : 2 = 25°.'],
   ['Es la medida del ángulo DAB completo. La diagonal lo divide en dos.','Es la mitad de 130°, que corresponde a los ángulos que forma la otra diagonal, BD.','El ángulo opuesto a ABC es ADC, no x.'])
 }
 {
  const O=[160,140],r=108,p=t=>[O[0]+r*Math.cos(t*Math.PI/180),O[1]-r*Math.sin(t*Math.PI/180)],A=p(222),B=p(318),C=p(100)
  const dir=(a,b)=>(Math.atan2(a[1]-b[1],b[0]-a[0])*180/Math.PI+360)%360
  P('3.1-5','Ángulo inscrito y ángulo del centro',
   ['En la circunferencia de centro O, el ángulo inscrito ACB mide 48°.',T.lienzo(330,280,'Circunferencia de centro O. Desde el punto C, arriba, salen dos cuerdas hacia A y B que forman un ángulo de 48 grados. El triángulo OAB tiene un ángulo x en A.',T.circulo(O,r)+T.linea(C,A)+T.linea(C,B)+T.poligono([O,A,B],{color:T.azul,relleno:'#3157e714'})+T.arco(C,34,dir(C,A),dir(C,B))+T.arco(A,34,0,dir(A,O))+T.punto(O,{r:4,color:T.tinta})+letra(O[0]+2,O[1]-12,'O')+letra(C[0]+2,C[1]+58,'48°',{fill:T.naranja,size:14})+letra(A[0]+48,A[1]-12,'x',{fill:T.naranja,size:17})+letra(A[0]-12,A[1]+18,'A')+letra(B[0]+12,B[1]+18,'B')+letra(C[0],C[1]-12,'C')),'¿Cuánto mide el ángulo OAB, marcado con x?'],
   ['24°','42°','48°','66°'],'B',
   'El ángulo del centro mide el doble que el inscrito que abarca el mismo arco. Además, OA y OB son radios.',
   ['El ángulo AOB abarca el mismo arco que ACB, así que mide 2 · 48° = 96°.','OA = OB porque son radios. El triángulo OAB es isósceles.','x = (180° − 96°) : 2 = 42°.'],
   ['Divide el ángulo inscrito por 2. El del centro es el doble.','Supone que x mide lo mismo que el ángulo inscrito.','Usa 48° como ángulo del centro: (180° − 48°) : 2.'])
 }
 P('3.1-5','Distancia del centro a una cuerda',
  ['Una cuerda de 24 cm está a 5 cm del centro de una circunferencia.','¿Cuánto mide el radio?'],
  ['12 cm','13 cm','17 cm','24,5 cm, aproximadamente'],'B',
  'La perpendicular desde el centro divide la cuerda en dos partes iguales. Dibuja el triángulo rectángulo que se forma con el radio.',
  ['La mitad de la cuerda mide 24 : 2 = 12 cm.','El radio es la hipotenusa de un triángulo rectángulo de catetos 12 cm y 5 cm.','r^{2} = 12^{2} + 5^{2} = 144 + 25 = 169, así que r = 13 cm.'],
  ['Es la mitad de la cuerda, un cateto del triángulo.','Suma los catetos, 12 + 5, en vez de aplicar el teorema de Pitágoras.','Usa la cuerda completa: 24^{2} + 5^{2} = 601.'])
 P('3.2-1','Área a partir del perímetro',
  ['Un rectángulo tiene un perímetro de 46 cm. Su largo mide 7 cm más que su ancho.','¿Cuál es su área?'],
  ['120 cm²','132,25 cm²','161 cm²','516,75 cm²'],'A',
  'La suma de un largo y un ancho es la mitad del perímetro.',
  ['Largo + ancho = 46 : 2 = 23 cm.','Si el ancho es a, entonces a + a + 7 = 23 y a = 8 cm.','El largo es 15 cm y el área, 8 · 15 = 120 cm².'],
  ['Calcula el área de un cuadrado de perímetro 46 cm. Los lados no son iguales.','Multiplica el semiperímetro por la diferencia: 23 · 7.','Iguala largo + ancho a 46 en vez de 23, y obtiene lados de 19,5 cm y 26,5 cm.'])
 P('3.2-1','Longitud de la circunferencia',
  ['La rueda de una bicicleta tiene un radio de 35 cm. Usa {22|7} como aproximación de π.','¿Cuántas vueltas completas da en un recorrido de 1,1 km?'],
  ['250','500','1.000','5.000'],'B',
  'En cada vuelta, la rueda avanza lo que mide su circunferencia. Trabaja todo en la misma unidad.',
  ['Circunferencia = 2 · {22|7} · 35 = 220 cm = 2,2 m.','1,1 km = 1.100 m.','1.100 : 2,2 = 500 vueltas.'],
  ['Usa el diámetro como si fuera el radio, así que cada vuelta mediría 4,4 m.','Calcula π · r = 1,1 m por vuelta y olvida multiplicar por 2.','Convierte mal la distancia y usa 11.000 m en vez de 1.100 m.'])
 P('3.2-2','Volumen y área lateral de un cilindro',
  ['Una fábrica rediseña un envase cilíndrico: duplica el radio de la base y reduce la altura a la mitad.','¿Qué ocurre con su volumen y con su área lateral?'],
  ['Ambos se mantienen.','Ambos se duplican.','El volumen se mantiene y el área lateral se duplica.','El volumen se duplica y el área lateral se mantiene.'],'D',
  'En el volumen el radio está al cuadrado. En el área lateral, no.',
  ['Volumen nuevo: π · (2r)^{2} · {h|2} = π · 4r^{2} · {h|2} = 2 · πr^{2}h. Se duplica.','Área lateral nueva: 2π · 2r · {h|2} = 2πrh. Se mantiene.'],
  ['Supone que duplicar y reducir a la mitad se compensan siempre. El radio influye al cuadrado en el volumen.','El área lateral depende del producto r · h, que no cambia.','Intercambia los dos resultados.'])
 P('3.2-2','Superficie de una caja sin tapa',
  ['Se fabrica una caja de cartón sin tapa, con forma de prisma recto. La base mide 30 cm por 20 cm y la altura, 12 cm.','¿Cuánto cartón se necesita, sin considerar los pliegues?'],
  ['7.200 cm²','2.400 cm²','1.800 cm²','1.200 cm²'],'C',
  'Dibuja la red de la caja. ¿Cuántas caras tiene si no lleva tapa?',
  ['Base: 30 · 20 = 600 cm².','Caras laterales: 2 · 30 · 12 + 2 · 20 · 12 = 720 + 480 = 1.200 cm².','Total: 600 + 1.200 = 1.800 cm².'],
  ['Es el volumen, 30 · 20 · 12, y se mide en cm³.','Incluye la tapa. La caja tiene cinco caras, no seis.','Suma solo las caras laterales y omite la base.'])
 P('3.2-3','Familia definida por sus ejes',
  ['Una docente pide agrupar cuadriláteros que tengan exactamente dos ejes de simetría y en los que esos ejes sean sus diagonales.','¿Qué familia de figuras cumple la condición?'],
  ['Los rectángulos que no son cuadrados','Los deltoides que no son rombos','Los cuadrados','Los rombos que no son cuadrados'],'D',
  'No basta con contar los ejes. Mira por dónde pasan.',
  ['En un rombo, cada diagonal divide la figura en dos triángulos que coinciden al doblar. Ambas son ejes.','Si no es cuadrado, las rectas por los puntos medios de los lados no son ejes.','Por eso tiene exactamente dos ejes, y son sus diagonales.'],
  ['Tienen dos ejes, pero pasan por los puntos medios de lados opuestos.','Tienen un solo eje: la diagonal que une los vértices entre lados iguales.','Tienen cuatro ejes: las dos diagonales y las dos rectas por los puntos medios.'])
 P('3.2-3','Familias con centro de simetría',
  ['¿En cuál de estas familias todas las figuras tienen centro de simetría?'],
  ['Los polígonos regulares','Los trapecios isósceles','Los paralelogramos','Los triángulos equiláteros'],'C',
  'Una figura tiene centro de simetría si coincide consigo misma al girarla 180°. Busca un contraejemplo en cada familia.',
  ['En todo paralelogramo, las diagonales se cortan en su punto medio.','Al girarlo 180° en torno a ese punto, cada vértice cae sobre el opuesto.','La familia incluye romboides, rombos, rectángulos y cuadrados. Todos tienen centro de simetría.'],
  ['Los que tienen una cantidad impar de lados, como el pentágono regular, no lo tienen.','Tienen un eje de simetría, pero no coinciden al girarlos 180°.','Coinciden al girar 120°, no 180°.'])
 {
  const s=25,x0=54,y0=234,f=(a,b)=>[x0+a*s,y0-b*s],A=f(0,0),B=f(12,0),C=f(12,8),D=f(0,8),E=f(6,0),F=f(12,4)
  P('3.2-4','Área de un triángulo dentro de un rectángulo',
   ['ABCD es un rectángulo. E es el punto medio de AB y F es el punto medio de BC.',T.lienzo(390,264,'Rectángulo ABCD de 12 cm de largo y 8 cm de alto. El triángulo DEF, sombreado, une el vértice D con los puntos medios de AB y de BC.',T.poligono([D,E,F],{relleno:'#3157e733',color:T.azul})+T.poligono([A,B,C,D])+[E,F].map(p=>T.punto(p,{r:4,color:T.tinta})).join('')+letra(A[0]-12,A[1]+16,'A')+letra(B[0]+12,B[1]+16,'B')+letra(C[0]+12,C[1]-6,'C')+letra(D[0]-12,D[1]-6,'D')+letra(E[0],E[1]+20,'E')+letra(F[0]+14,F[1]+5,'F')+T.texto(204,24,'12 cm',{size:14,fill:T.gris})+T.texto(A[0]-9,139,'8 cm',{size:14,fill:T.gris,anchor:'end'})),'¿Cuál es el área del triángulo DEF?'],
   ['24 cm²','36 cm²','48 cm²','60 cm²'],'B',
   'No hay base ni altura directas. Calcula el área del rectángulo y resta los tres triángulos blancos.',
   ['Rectángulo: 12 · 8 = 96 cm².','Triángulo ADE: {6 · 8|2} = 24 cm². Triángulo EBF: {6 · 4|2} = 12 cm². Triángulo DCF: {12 · 4|2} = 24 cm².','96 − (24 + 12 + 24) = 36 cm².'],
   ['Es el área de uno de los triángulos blancos, ADE o DCF.','Supone que el triángulo ocupa la mitad del rectángulo. Eso ocurre si comparten la base y la altura.','Es la suma de los triángulos blancos. Falta restarla del rectángulo.'])
 }
 {
  const s=17,x0=42,y0=28,f=(a,b)=>[x0+a*s,y0+b*s]
  P('3.2-4','Figura obtenida al recortar esquinas',
   ['A un cuadrado de 12 cm de lado se le recortan las cuatro esquinas, como muestra la figura. Cada recorte es un triángulo rectángulo con catetos de 3 cm.',T.lienzo(300,262,'Cuadrado de 12 cm de lado con sus cuatro esquinas recortadas. Queda un octágono. Cada esquina es un triángulo rectángulo con catetos de 3 cm.',T.poligono([f(0,0),f(12,0),f(12,12),f(0,12)],{trazo:'5 5',color:T.gris,ancho:1.5})+T.poligono([f(3,0),f(9,0),f(12,3),f(12,9),f(9,12),f(3,12),f(0,9),f(0,3)],{relleno:'#3157e726',color:T.azul})+T.texto(x0+1.5*s,y0-9,'3 cm',{size:13,fill:T.gris})+T.texto(x0+12*s+8,y0+1.5*s+5,'3 cm',{size:13,fill:T.gris,anchor:'start'})+T.texto(x0+6*s,y0+12*s+24,'12 cm',{size:14,fill:T.gris})),'¿Cuál es el área del octágono que queda?'],
   ['108 cm²','126 cm²','132 cm²','135 cm²'],'B',
   'Los cuatro recortes juntos forman cuadrados. Calcula cuánto se quita en total.',
   ['Cuadrado: 12 · 12 = 144 cm².','Cada recorte: {3 · 3|2} = 4,5 cm². Los cuatro suman 18 cm².','144 − 18 = 126 cm².'],
   ['Resta cuatro cuadrados de 3 cm por lado. Cada recorte es la mitad de ese cuadrado.','Resta 4 · 3 = 12, es decir, una longitud en vez de un área.','Resta solo dos recortes, 9 cm².'])
 }
 P('3.3-1','Qué conserva una isometría',
  ['A un triángulo T se le aplica una rotación y luego una traslación. Se obtiene el triángulo T’.','¿Cuál afirmación es siempre verdadera?'],
  ['Los lados de T’ son paralelos a los de T.','T’ tiene los mismos ángulos que T, pero sus lados pueden medir otra cosa.','T’ y T son congruentes: conservan las medidas de sus lados y de sus ángulos.','T’ y T tienen sus vértices en las mismas posiciones.'],'C',
  'Una isometría cambia la posición de la figura. ¿Qué no cambia nunca?',
  ['La rotación y la traslación son isometrías: conservan las distancias.','Al conservar las distancias, también conservan los ángulos.','La composición de dos isometrías es una isometría, así que T’ y T son congruentes.'],
  ['La traslación conserva la dirección de los lados, pero la rotación no.','Describe figuras semejantes. En una isometría las longitudes no cambian.','La posición es justamente lo que cambia.'])
 P('3.3-1','Reconocer figuras congruentes',
  ['¿Cuáles de estas figuras son necesariamente congruentes?'],
  ['Dos triángulos equiláteros con el mismo perímetro','Dos rectángulos con la misma área','Dos rombos con la misma medida de lado','Dos triángulos con los tres ángulos iguales'],'A',
  'Intenta dibujar dos figuras distintas que cumplan la condición. Si puedes, no son necesariamente congruentes.',
  ['Si dos triángulos equiláteros tienen el mismo perímetro, sus lados miden lo mismo.','Todos los triángulos equiláteros tienen ángulos de 60°.','Con lados y ángulos iguales, coinciden por medio de una isometría. Son congruentes.'],
  ['Uno de 2 cm por 6 cm y otro de 3 cm por 4 cm tienen la misma área, pero lados distintos.','Pueden tener distintos ángulos: uno puede ser un cuadrado y el otro no.','Son semejantes. Uno puede ser una ampliación del otro.'])
 P('3.3-2','Reflexión seguida de traslación',
  ['El punto P(−3, 2) se refleja respecto del eje y. Después, su imagen se traslada según el vector (1, −5).','¿Cuáles son las coordenadas finales?'],
  ['(−2, −7)','(−2, −3)','(2, −3)','(4, −3)'],'D',
  'En la reflexión respecto del eje y cambia el signo de la primera coordenada. Respeta el orden de las transformaciones.',
  ['Al reflejar respecto del eje y, (−3, 2) pasa a (3, 2).','Al trasladar, se suma cada componente: (3 + 1, 2 − 5).','La posición final es (4, −3).'],
  ['Refleja respecto del eje x: obtiene (−3, −2) y luego traslada.','Traslada sin reflejar antes.','Traslada primero y refleja después. El orden cambia el resultado.'])
 P('3.3-2','Rotación en el plano cartesiano',
  ['En el plano, el triángulo A’B’C’ es la imagen de ABC.',T.plano({x:[-5,5],y:[-1,5],u:32,poligonos:[{p:[[1,1],[4,1],[1,3]],v:[[.7,.55,'A'],[4.35,.6,'B'],[1.15,3.4,'C']]},{p:[[-1,1],[-1,4],[-3,1]],color:T.naranja,relleno:'#c2570c22',v:[[-.7,.55,'A’'],[-.65,4.3,'B’'],[-3.4,.6,'C’']]}],alt:'Triángulo ABC con vértices (1, 1), (4, 1) y (1, 3). Su imagen A’B’C’ tiene vértices (−1, 1), (−1, 4) y (−3, 1).'}),'¿Qué transformación isométrica se aplicó?'],
  ['Reflexión respecto del eje y','Rotación de 90° en sentido horario, con centro en el origen','Rotación de 90° en sentido antihorario, con centro en el origen','Simetría central respecto del origen'],'C',
  'Sigue un vértice que no quede ambiguo, como B, y revisa si el orden A, B, C gira en el mismo sentido.',
  ['B(4, 1) pasa a B’(−1, 4). La regla es (x, y) → (−y, x).','Se cumple también en A(1, 1) → (−1, 1) y en C(1, 3) → (−3, 1).','Esa regla corresponde a una rotación de 90° en sentido antihorario con centro en el origen.'],
  ['A coincide con esa reflexión, pero B(4, 1) habría pasado a (−4, 1).','B(4, 1) habría pasado a (1, −4), bajo el eje x.','B(4, 1) habría pasado a (−4, −1).'])
 {
  const c=[130,124],pt=(r,t)=>[c[0]+r*Math.sin(t*Math.PI/180),c[1]-r*Math.cos(t*Math.PI/180)],p=[];for(let i=0;i<5;i++){p.push(pt(104,i*72),pt(40,i*72+36))}
  P('3.3-3','Simetría rotacional en la naturaleza',
   ['El dibujo representa una estrella de mar con cinco brazos iguales.',T.lienzo(260,238,'Estrella de mar de cinco brazos iguales distribuidos en torno a un centro.',T.poligono(p,{relleno:'#c2570c2e',color:T.naranja,ancho:3})+T.punto(c,{r:4,color:T.tinta})),'¿Cuál es el menor ángulo de giro en torno a su centro con el que coincide consigo misma?'],
   ['36°','60°','72°','108°'],'C',
   'Una vuelta completa mide 360°. ¿En cuántas partes iguales la dividen los brazos?',
   ['Los cinco brazos dividen la vuelta en cinco giros iguales.','360° : 5 = 72°.','Con un giro de 72°, cada brazo ocupa el lugar del siguiente.'],
   ['Con 36° cada brazo queda sobre el espacio entre dos brazos.','Corresponde a una figura con seis partes iguales, como un copo de nieve.','Es el ángulo interior de un pentágono regular, no un ángulo de giro que haga coincidir la figura.'])
 }
 {
  const m=[[0,0],[46,0],[46,16],[18,16],[18,70],[0,70]],a=x=>m.map(([u,v])=>[x+u,24+v]),b=x=>m.map(([u,v])=>[x-u,24+v]),o={relleno:'#3157e733',color:T.azul}
  P('3.3-3','Transformaciones en un friso',
   ['Un mosaico repite un motivo a lo largo de una franja.',T.lienzo(460,136,'Dos motivos en forma de L invertida. En los dos, la parte corta está arriba. En el motivo 1 apunta a la derecha y en el motivo 2, a la izquierda.',T.linea([10,12],[450,12],{color:T.gris,ancho:1.5})+T.linea([10,106],[450,106],{color:T.gris,ancho:1.5})+T.poligono(a(70),o)+T.poligono(b(190),o)+T.poligono(a(260),{...o,relleno:'#63718a22',color:T.gris})+T.poligono(b(380),{...o,relleno:'#63718a22',color:T.gris})+T.texto(92,128,'1',{size:14})+T.texto(168,128,'2',{size:14})),'¿Qué transformación isométrica lleva el motivo 1 al motivo 2?'],
   ['Traslación','Reflexión respecto de una recta vertical','Rotación de 180°','Rotación de 90°'],'B',
   'Observa hacia qué lado apunta la parte corta del motivo y si sigue estando arriba.',
   ['En el motivo 1, la parte corta apunta a la derecha. En el motivo 2, apunta a la izquierda.','En ambos la parte corta está arriba, así que no hubo giro.','La figura cambió de sentido como en un espejo: es una reflexión respecto de una recta vertical.'],
   ['Con una traslación, la parte corta seguiría apuntando a la derecha.','Con un giro de 180°, la parte corta quedaría abajo.','Con un giro de 90°, la parte larga quedaría horizontal.'])
 }

 // ---------- Dominio 4: Datos y azar ----------
 P('4.1-1','Gráfico de barras dobles',
  ['El gráfico muestra los libros que pidieron en la biblioteca dos cursos.',T.barras({cat:['Marzo','Abril','Mayo','Junio'],series:[['7° A',[20,35,40,25]],['7° B',[30,25,50,35]]],hasta:60,paso:20,alt:'Libros pedidos. Marzo: 7° A 20 y 7° B 30. Abril: 35 y 25. Mayo: 40 y 50. Junio: 25 y 35.'}),'¿Cuál afirmación es correcta?'],
  ['7° A superó a 7° B en dos de los cuatro meses.','En mayo, 7° B pidió 25 % más libros que 7° A.','En mayo, 7° B pidió 10 % más libros que 7° A.','Entre marzo y abril, los pedidos de 7° A aumentaron 15 %.'],'B',
  'Una diferencia de libros no es un porcentaje. Para obtenerlo, divide por la cantidad con la que comparas.',
  ['En mayo, 7° A pidió 40 libros y 7° B, 50.','La diferencia es 10 libros.','{10|40} = 0,25, es decir, 25 % más que 7° A.'],
  ['7° A solo superó a 7° B en abril.','10 es la diferencia en libros. Como porcentaje de 40 es 25 %.','De 20 a 35 hay 15 libros más, que equivalen a {15|20} = 75 %.'])
 P('4.1-1','Lectura crítica de la escala',
  ['Un boletín publica este gráfico con el título «La matrícula se disparó».',T.barras({cat:['2025','2026'],series:[['Matrícula',[500,520]]],desde:490,hasta:530,paso:10,w:380,h:260,unidad:'Estudiantes',alt:'Matrícula: 500 estudiantes en 2025 y 520 en 2026. El eje vertical parte en 490, por lo que la segunda barra mide el triple que la primera.'}),'¿Qué conclusión es válida a partir de los datos?'],
  ['La matrícula se triplicó.','La matrícula aumentó 20 %.','No es posible calcular el aumento, porque el eje no parte en cero.','La matrícula aumentó 4 %.'],'D',
  'Mira desde qué valor parte el eje vertical. Usa los números, no la altura de las barras.',
  ['El eje parte en 490. Por eso una barra se ve tres veces más alta que la otra.','El aumento real es 520 − 500 = 20 estudiantes.','{20|500} = 0,04, es decir, 4 %.'],
  ['Compara las alturas dibujadas, 10 y 30 sobre la base del eje, en vez de los valores.','20 es la cantidad de estudiantes, no el porcentaje.','El eje recortado exagera la diferencia visual, pero los valores están indicados y permiten calcular.'])
 P('4.1-2','Qué informa cada medida',
  ['Nueve estudiantes registraron cuántos minutos demoran en llegar al colegio: 10, 12, 12, 15, 18, 20, 22, 25 y 64.','¿Cuál interpretación es correcta?'],
  ['La mayoría demora 22 minutos, porque ese es el promedio.','La mitad del grupo demora 12 minutos, porque esa es la moda.','Al menos la mitad demora 18 minutos o menos, porque esa es la mediana.','El tiempo más frecuente es 18 minutos, porque está en el centro.'],'C',
  'Calcula las tres medidas y recuerda qué significa cada una: reparto parejo, centro ordenado o valor más repetido.',
  ['Los datos ya están ordenados. El quinto de nueve es 18, la mediana.','Hay cinco datos menores o iguales que 18: 10, 12, 12, 15 y 18. Son más de la mitad.','El promedio es 198 : 9 = 22, y lo eleva el valor 64. La moda es 12.'],
  ['El promedio no indica lo que hace la mayoría. Solo una persona demora 22 minutos.','La moda es el valor más repetido, pero solo dos de nueve demoran 12 minutos.','El valor central es la mediana. El más frecuente es 12.'])
 P('4.1-2','Media menor que la mediana',
  ['En una prueba, el promedio de un curso fue 5,0 y la mediana, 5,6.','¿Cuál es la interpretación más adecuada?'],
  ['Al menos la mitad del curso obtuvo 5,6 o más, y algunas notas bajas hacen disminuir el promedio.','La mitad del curso obtuvo un 5,0.','La nota más repetida fue 5,6.','Hay un error, porque la media y la mediana deben coincidir.'],'A',
  'La mediana divide los datos ordenados. La media se mueve hacia los valores extremos.',
  ['La mediana 5,6 indica que al menos la mitad obtuvo 5,6 o más.','La media es menor que la mediana, así que algunos valores bajos la arrastran.','Conviene revisar qué ocurrió con esas notas antes de concluir sobre todo el curso.'],
  ['El promedio no separa al curso en mitades. Eso lo hace la mediana.','La nota más repetida es la moda, y no se informa.','Solo coinciden en algunos casos, por ejemplo, cuando los datos son simétricos.'])
 P('4.1-3','Indicador de dispersión',
  ['La tabla registra los minutos de espera de dos líneas de buses en cinco días.',[['Día','Línea 1','Línea 2'],['Lunes','8','2'],['Martes','10','18'],['Miércoles','12','5'],['Jueves','10','20'],['Viernes','10','5']],'¿Qué indicador permite decidir cuál línea tiene tiempos de espera más regulares?'],
  ['La media','La mediana','La moda','El rango'],'D',
  'La regularidad depende de cuánto varían los datos, no de su centro.',
  ['Las dos líneas tienen la misma media: 50 : 5 = 10 minutos.','Rango de la línea 1: 12 − 8 = 4 minutos. Rango de la línea 2: 20 − 2 = 18 minutos.','La línea 1 es más regular. El rango mide esa dispersión.'],
  ['Es 10 minutos en ambas líneas, por lo que no permite distinguirlas.','Informa el valor central, no cuánto varían los tiempos.','Informa el tiempo más repetido, no cuánto varían los tiempos.'])
 P('4.1-3','Valores extremos y medida representativa',
  ['En una pyme trabajan nueve personas. Ocho reciben sueldos entre $560.000 y $650.000. La gerencia recibe $4.200.000.','¿Qué medida describe mejor el sueldo de un trabajador típico?'],
  ['La media, porque considera todos los datos.','La mediana, porque un valor extremo casi no la modifica.','El rango, porque muestra todos los sueldos.','La moda, porque siempre está en el centro de los datos.'],'B',
  'Piensa qué le ocurre a cada medida cuando un dato es mucho mayor que los demás.',
  ['Ocho sueldos están entre $560.000 y $650.000, y uno es muy superior.','La media sube a cerca de un millón de pesos, un valor que nadie recibe.','La mediana es el quinto sueldo ordenado, que está entre los ocho parecidos. Representa mejor al grupo.'],
  ['Al considerar todos los datos, el sueldo de la gerencia la eleva por sobre lo que recibe la mayoría.','Es la diferencia entre el mayor y el menor. Mide dispersión, no un sueldo típico.','Es el valor más repetido. Puede no existir o estar lejos del centro.'])
 P('4.1-4','Población y muestra de un estudio',
  ['Se quiere conocer cuántas horas duermen los estudiantes de 7° y 8° básico de una región. Se encuesta a 1.200 de ellos, elegidos al azar en 40 colegios.','¿Cuáles son la población y la muestra?'],
  ['Población: los 40 colegios. Muestra: los 1.200 estudiantes.','Población: los 1.200 estudiantes. Muestra: quienes duermen menos de 8 horas.','Población: todos los estudiantes de la región. Muestra: los estudiantes de 7° y 8° básico.','Población: los estudiantes de 7° y 8° básico de la región. Muestra: los 1.200 encuestados.'],'D',
  'La población es todo el grupo sobre el que se quiere concluir. La muestra es la parte que entrega los datos.',
  ['Se quiere concluir sobre los estudiantes de 7° y 8° básico de la región. Esa es la población.','Los datos se obtienen de 1.200 de ellos. Esa es la muestra.','La muestra debe ser un subconjunto de la población, y aquí lo es.'],
  ['El estudio trata sobre estudiantes. Los colegios son el lugar donde se seleccionó la muestra.','Los 1.200 encuestados son la muestra. Quienes duermen menos de 8 horas son un resultado.','El estudio solo considera 7° y 8° básico, y no se encuestó a todos ellos.'])
 P('4.1-4','Representatividad de la muestra',
  ['Una municipalidad quiere estimar qué porcentaje de los hogares recicla. Para eso encuesta a 300 personas que salen de un punto limpio.','¿Cuál es el principal problema de esta muestra?'],
  ['Quienes van al punto limpio reciclan con más frecuencia que el resto, así que la muestra es sesgada.','La muestra incluye a personas que no reciclan.','Una encuesta con 300 personas nunca permite estimar un porcentaje.','La población del estudio son las personas que visitan el punto limpio.'],'A',
  'Pregúntate si todos los hogares tuvieron la posibilidad de ser elegidos.',
  ['La población son todos los hogares de la comuna.','Solo se encuesta a personas que fueron a reciclar. Quienes no reciclan casi no pueden aparecer.','La estimación será mayor que la real. El problema es la forma de elegir, no la cantidad.'],
  ['Eso sería deseable. El problema es que casi no las incluye.','300 encuestas elegidas al azar pueden entregar una buena estimación. Aumentar la cantidad no corrige el sesgo.','Se quiere concluir sobre los hogares de la comuna. Quienes visitan el punto limpio son solo una parte.'])
 P('4.2-1','Evento como subconjunto del espacio muestral',
  ['Se lanzan una moneda y un dado de seis caras. C representa cara y S, sello.','¿Qué conjunto corresponde al evento «obtener sello y un número primo»?'],
  ['{(S, 1), (S, 2), (S, 3), (S, 5)}','{(S, 3), (S, 5)}','{(S, 2), (S, 3), (S, 5)}','{2, 3, 5}'],'C',
  'Cada resultado del experimento tiene dos partes. Revisa cuáles números del 1 al 6 son primos.',
  ['Cada resultado es un par: moneda y dado.','Los primos entre 1 y 6 son 2, 3 y 5. El 1 no es primo porque tiene un solo divisor.','El evento es {(S, 2), (S, 3), (S, 5)}.'],
  ['Incluye el 1, que no es primo.','Omite el 2, que es el único primo par.','Anota solo el dado. Falta el resultado de la moneda.'])
 P('4.2-1','Espacio muestral sin reposición',
  ['Una bolsa tiene una ficha roja (R), una verde (V) y una azul (A). Se extraen dos fichas, una después de la otra, sin devolver la primera, y se anota el orden en que salen.','¿Cuál es el espacio muestral?'],
  ['{RV, RA, VA}','{RV, VR, RA, AR, VA, AV}','{RR, RV, RA, VR, VV, VA, AR, AV, AA}','{R, V, A}'],'B',
  'Dos condiciones importan: si se devuelve la ficha y si interesa el orden.',
  ['La primera ficha puede ser cualquiera de las tres.','Como no se devuelve, para la segunda quedan dos opciones.','Hay 3 · 2 = 6 resultados: RV, VR, RA, AR, VA y AV.'],
  ['No distingue el orden: cuenta RV y VR como un solo resultado.','Repite colores, como si la primera ficha se devolviera.','Describe el resultado de una sola extracción.'])
 P('4.2-2','Probabilidad a partir de frecuencias',
  ['Un curso lanza un chinche y registra cuántas veces cae con la punta hacia arriba.',[['Lanzamientos','Punta arriba','Frecuencia relativa'],['50','34','0,68'],['200','122','0,61'],['1.000','590','0,59']],'¿Cuál es la mejor estimación de la probabilidad de que caiga con la punta hacia arriba?'],
  ['0,50','0,59','0,63','0,68'],'B',
  'La frecuencia relativa se estabiliza al aumentar la cantidad de repeticiones.',
  ['El chinche no es simétrico, por lo que no se puede suponer que sus dos posiciones son equiprobables.','La probabilidad se estima con la frecuencia relativa.','La estimación más confiable es la de 1.000 lanzamientos: 0,59.'],
  ['Supone que dos resultados posibles siempre tienen la misma probabilidad.','Promedia las tres frecuencias sin considerar que tienen cantidades distintas de lanzamientos.','Usa la serie más corta, que es la más afectada por el azar.'])
 P('4.2-2','Proyección con frecuencia relativa',
  ['En un control de calidad, 12 de 400 ampolletas resultaron defectuosas.','Si el proceso no cambia, ¿cuántas defectuosas se esperan en un lote de 5.000?'],
  ['15','150','417','1.500'],'B',
  'Calcula la frecuencia relativa y aplícala al nuevo total.',
  ['Frecuencia relativa: 12 : 400 = 0,03, es decir, 3 %.','0,03 · 5.000 = 150 ampolletas.','Es un valor esperado. La cantidad real puede variar un poco.'],
  ['Usa 0,003 en vez de 0,03.','Divide 5.000 por 12, como si hubiera una defectuosa cada 12.','Usa 0,3 en vez de 0,03.'])
 P('4.2-3','Principio multiplicativo con restricciones',
  ['Una clave se forma con 3 letras distintas elegidas entre A, B, C, D y E, seguidas de 2 dígitos del 0 al 9 que se pueden repetir.','¿Cuántas claves diferentes se pueden formar?'],
  ['32','5.400','6.000','12.500'],'C',
  'Escribe cuántas opciones hay para cada posición. Revisa en cuáles se permite repetir.',
  ['Letras distintas: 5 · 4 · 3 = 60 opciones.','Dígitos que se pueden repetir: 10 · 10 = 100 opciones.','60 · 100 = 6.000 claves.'],
  ['Suma las opciones, 5 + 4 + 3 + 10 + 10, en vez de multiplicarlas.','Usa dígitos distintos, 10 · 9. El enunciado permite repetirlos.','Permite repetir las letras: 5 · 5 · 5 = 125.'])
 P('4.2-3','Conteo con una condición',
  ['Con los dígitos 1, 2, 3, 4 y 5 se forman números de tres cifras distintas.','¿Cuántos de ellos son pares?'],
  ['12','24','50','60'],'B',
  'Empieza por la posición que tiene la condición: la cifra de las unidades.',
  ['Para que sea par, la última cifra debe ser 2 o 4: 2 opciones.','Quedan 4 dígitos para la primera cifra y 3 para la segunda.','2 · 4 · 3 = 24 números.'],
  ['Cuenta solo los que terminan en una de las dos cifras pares: 4 · 3.','Permite repetir cifras: 2 · 5 · 5.','Cuenta todos los números de tres cifras distintas, pares e impares: 5 · 4 · 3.'])
 P('4.2-4','Suma de dos dados',
  ['Se lanzan dos dados equilibrados de seis caras.','¿Cuál es la probabilidad de que la suma sea 9?'],
  ['{1|18}','{1|11}','{2|21}','{1|9}'],'D',
  'Los resultados equiprobables son los 36 pares ordenados, no las sumas.',
  ['Hay 6 · 6 = 36 resultados equiprobables.','Suman 9: (3, 6), (6, 3), (4, 5) y (5, 4). Son 4 casos.','P = {4|36} = {1|9}.'],
  ['Cuenta 3 + 6 y 4 + 5 una sola vez cada uno y obtiene {2|36}.','Supone que las 11 sumas posibles, de 2 a 12, son igual de probables.','Cuenta 21 pares sin orden, que no son equiprobables.'])
 P('4.2-4','Laplace con una tabla de doble entrada',
  ['La tabla muestra en qué taller participa cada estudiante de un grupo de 40.',[['Curso','Deporte','Música'],['7°','14','8'],['8°','6','12']],'Si se elige un estudiante al azar, ¿cuál es la probabilidad de que sea de 8° y participe en Música?'],
  ['{3|10}','{3|5}','{13|20}','{2|3}'],'A',
  'Ubica la celda que cumple las dos condiciones. ¿Entre cuántos estudiantes se elige?',
  ['Son de 8° y participan en Música 12 estudiantes.','Se elige entre los 40 del grupo.','P = {12|40} = {3|10}.'],
  ['Divide por los 20 de Música. Eso responde: si es de Música, ¿es de 8°?','Suma los de 8° y los de Música, {26|40}. Eso responde a «8° o Música».','Divide por los 18 de 8°. Eso responde: si es de 8°, ¿está en Música?'])

 // ---------- Dominio 5: Enseñanza-aprendizaje ----------
 P('5.1-1','Actividad para descubrir una propiedad',
  ['Una docente de 6° básico quiere que sus estudiantes conjeturen cuánto suman los ángulos interiores de un triángulo, antes de formalizar la propiedad.','¿Qué actividad es más coherente con ese propósito?'],
  ['Entregar la propiedad y pedir que calculen el tercer ángulo en diez triángulos.','Que cada estudiante dibuje un triángulo distinto, recorte sus ángulos, los junte y compare su resultado con el del curso.','Mostrar una demostración con rectas paralelas y pedir que la copien.','Que midan los ángulos de un triángulo equilátero dibujado en la pizarra.'],'B',
  'Conjeturar exige observar varios casos y buscar una regularidad. Descarta lo que entrega la propiedad hecha.',
  ['El propósito es conjeturar, por lo que la propiedad no debe entregarse antes.','Trabajar con triángulos distintos permite ver que el resultado se repite.','Comparar entre todos lleva a formular la conjetura, que luego se puede demostrar.'],
  ['Aplica una propiedad ya dada. No hay conjetura.','Expone una demostración terminada. El curso no explora ni propone.','Un solo caso particular no permite reconocer una regularidad para todos los triángulos.'])
 P('5.1-1','Actividad para la habilidad de modelar',
  ['¿Cuál de estas actividades desarrolla principalmente la habilidad de modelar?'],
  ['Resolver la ecuación 3x + 5 = 20 y comprobar la solución.','Explicar a un compañero por qué {1|2} y 0,5 representan el mismo número.','Pasar los datos de una tabla a un gráfico de líneas.','Con el registro de consumo de agua del colegio, elegir una expresión que lo describa, usarla para predecir y discutir sus límites.'],'D',
  'Modelar es ir desde una situación real a una expresión matemática, usarla y revisar si funciona.',
  ['La actividad parte de datos reales.','El curso elige una expresión matemática que describe la situación y la usa para predecir.','Luego discute hasta dónde sirve. Ese ciclo caracteriza la habilidad de modelar.'],
  ['Aplica un procedimiento a una ecuación ya dada.','Desarrolla principalmente la habilidad de argumentar y comunicar.','Desarrolla principalmente la habilidad de representar, porque traduce entre registros.'])
 P('5.1-2','Representación para «multiplicar siempre agranda»',
  ['Un estudiante de 7° básico afirma: «Al multiplicar, el resultado siempre es mayor que los números que multiplico».','¿Qué intervención le permite comprender por qué su afirmación no es siempre verdadera?'],
  ['Pedirle que memorice que con fracciones propias el producto es menor.','Mostrarle que 1,5 · 8 = 12 y pedir otros ejemplos similares.','Proponerle que represente {1|2} · 8 como «la mitad de 8» con fichas y que compare el resultado con 8.','Recordarle que 8 · 1 = 8 y que 8 · 0 = 0.'],'C',
  'Busca un contraejemplo que además tenga sentido para el estudiante.',
  ['La idea viene de los números naturales mayores que 1, donde el producto sí aumenta.','{1|2} · 8 es un contraejemplo. Al leerlo como «la mitad de 8», el estudiante ve por qué el resultado es 4.','La representación con fichas le da significado a la operación y le permite corregir la idea.'],
  ['Reemplaza una regla por otra sin explicar por qué ocurre.','El ejemplo confirma la idea errónea, porque 12 es mayor que 8 y que 1,5.','Son contraejemplos, pero parecen casos especiales y no explican qué ocurre con las fracciones.'])
 P('5.1-2','Representación para restar un número negativo',
  ['En 7° básico, varios estudiantes no comprenden por qué 5 − (−3) = 8.','¿Qué representación ayuda a dar sentido a esta operación?'],
  ['Usar fichas positivas y negativas: partir con 5 positivas, agregar 3 pares de una positiva y una negativa, y quitar las 3 negativas.','Recordar la regla «menos por menos es más» y aplicarla en ejercicios.','Verificar el resultado con la calculadora en varios casos.','Plantear que se tienen $5 y se deben $3, por lo que quedan $2.'],'A',
  'La representación debe corresponder a la operación pedida: quitar tres unidades negativas.',
  ['Hay 5 fichas positivas y ninguna negativa que quitar.','Agregar 3 pares de una positiva y una negativa no cambia el valor, porque cada par vale 0.','Al quitar las 3 negativas quedan 5 + 3 = 8 positivas. Así se ve por qué restar −3 equivale a sumar 3.'],
  ['Es una regla de signos sin significado, y además nombra una multiplicación.','Confirma el resultado, pero no explica por qué ocurre.','Representa 5 + (−3) = 2, que es otra operación.'])
 P('5.1-3','Justificación de una decisión de enseñanza',
  ['Antes de presentar la fórmula del área del trapecio, una profesora pide a cada grupo que calcule el área de uno dividiéndolo en figuras conocidas. Después comparan los procedimientos.','¿Qué argumento justifica mejor su decisión?'],
  ['Las fórmulas no forman parte del currículum de Educación Básica.','Así todos los grupos llegan al resultado por el mismo camino.','Descomponer figuras evita que los estudiantes tengan que calcular.','Al relacionar el trapecio con áreas que ya conocen, los estudiantes pueden dar sentido a la fórmula.'],'D',
  'Busca la razón que se refiere a cómo aprenden los estudiantes, no a ahorrar tiempo o evitar contenidos.',
  ['Descomponer el trapecio en triángulos o rectángulos activa conocimientos previos.','Comparar procedimientos muestra que distintos caminos llevan a la misma área.','La fórmula aparece después como una síntesis de lo que hicieron, y no como un dato aislado.'],
  ['El currículum incluye desarrollar y aplicar fórmulas de área en este nivel.','Ocurre lo contrario: la actividad permite varios caminos y los compara.','Los estudiantes igualmente calculan áreas parciales y las suman.'])
 P('5.1-3','Uso del error en una puesta en común',
  ['En una puesta en común aparecen dos resultados para el mismo problema: 24 y 36. La profesora anota ambos, no dice cuál es correcto y pide argumentos a favor de cada uno.','¿Qué justifica esta intervención?'],
  ['Permite que los estudiantes argumenten, contrasten ideas y usen el error para aprender.','Evita que la profesora tenga que corregir el problema.','Muestra que en Matemática todas las respuestas son válidas.','Sirve para calificar a quienes se equivocaron.'],'A',
  'Piensa qué hacen los estudiantes mientras la profesora retiene la respuesta.',
  ['Al no validar de inmediato, la responsabilidad de decidir pasa al curso.','Los estudiantes deben explicar su razonamiento y revisar el de otros.','El error se vuelve una oportunidad para aprender, y el cierre establece cuál es la respuesta correcta.'],
  ['La profesora guía la discusión y cierra con la respuesta correcta.','Solo una respuesta es correcta. Lo que se valora es el razonamiento para decidir.','El propósito es formativo. Calificar el error desalentaría la participación.'])
 P('5.1-4','Recurso para la suma con canje',
  ['Un docente de 3° básico comenzará a enseñar la adición con reserva, por ejemplo, 27 + 15. Quiere que comprendan por qué diez unidades se cambian por una decena.','¿Qué recurso es más apropiado?'],
  ['Un geoplano','Bloques multibase o de base diez','Una balanza de platos','Una calculadora'],'B',
  'Elige el material que permita juntar unidades y cambiarlas por una decena.',
  ['En 27 + 15 se juntan 7 + 5 = 12 unidades.','Con los bloques, 10 cubos se canjean por una barra. El canje se ve y se toca.','Quedan 4 barras y 2 cubos: 42. El procedimiento escrito registra lo que se hizo.'],
  ['Sirve para construir figuras y estudiar perímetros y áreas.','Sirve para trabajar igualdades y ecuaciones. No muestra decenas ni unidades.','Entrega el resultado sin mostrar el canje.'])
 P('5.1-4','Recurso para explorar parámetros',
  ['En 8° básico se quiere que los estudiantes descubran cómo cambia el gráfico de y = mx + n cuando varían m y n.','¿Qué recurso facilita mejor esa exploración?'],
  ['Una balanza con pesos iguales','Una lámina con el gráfico de y = 2x + 1','Una tabla para completar a mano los valores de una función dada','Un programa de geometría dinámica con deslizadores para m y n'],'D',
  'El recurso debe permitir modificar cada parámetro y observar el efecto de inmediato.',
  ['El objetivo es relacionar cada parámetro con su efecto en el gráfico.','Con deslizadores se cambia un parámetro y se mantiene fijo el otro.','Los estudiantes comparan muchos casos en poco tiempo y formulan sus conclusiones.'],
  ['Sirve para representar ecuaciones, no el gráfico de una función.','Muestra un solo caso. No permite observar qué cambia.','Trabaja una función a la vez, sin variar sus parámetros.'])
 P('5.1-5','Secuencia concreto, pictórico y simbólico',
  ['Un docente de 4° básico planifica una clase para sumar fracciones de igual denominador. Quiere seguir el tránsito de lo concreto a lo pictórico y a lo simbólico.','¿Cuál secuencia responde a ese enfoque?'],
  ['Resolver {2|8} + {3|8} con la regla. Dibujar el resultado. Usar tiras de papel para comprobar.','Dibujar {2|8} y {3|8} en un rectángulo. Resolver con la regla. Usar tiras de papel.','Juntar tiras de papel de {1|8}. Dibujar y colorear las partes en un rectángulo. Escribir {2|8} + {3|8} = {5|8}.','Juntar tiras de papel de {1|8}. Escribir la operación. Memorizar que se suman los numeradores.'],'C',
  'Identifica en cada paso si se manipula, se dibuja o se escribe con símbolos.',
  ['Juntar tiras de papel corresponde a lo concreto.','Dibujar y colorear corresponde a lo pictórico.','Escribir {2|8} + {3|8} = {5|8} corresponde a lo simbólico. Es el orden buscado.'],
  ['Va en orden inverso: comienza por lo simbólico.','Comienza por lo pictórico y deja lo concreto para el final.','Omite la etapa pictórica y termina en la memorización de una regla.'])
 P('5.1-5','Actividad centrada en resolver problemas',
  ['Las Bases Curriculares ponen la resolución de problemas en el centro del aprendizaje de la Matemática.','¿Qué actividad sobre área y perímetro responde mejor a ese énfasis?'],
  ['Con 24 m de malla, encontrar el rectángulo de lados enteros con mayor área para un huerto, comparar estrategias y justificar la elección.','Calcular el área y el perímetro de veinte rectángulos con sus medidas dadas.','Copiar las fórmulas de área y perímetro con un ejemplo resuelto de cada una.','Medir los lados del cuaderno y reemplazarlos en la fórmula del área.'],'A',
  'Un problema no indica de antemano el procedimiento. Un ejercicio, sí.',
  ['En la actividad del huerto, los estudiantes deciden cómo buscar la respuesta.','Pueden probar casos, usar una tabla o razonar con la forma: 1 · 11 = 11, 2 · 10 = 20, … , 6 · 6 = 36.','Además comparan estrategias y justifican por qué el cuadrado de 6 m de lado da la mayor área.'],
  ['Son ejercicios rutinarios: el procedimiento ya se conoce y se repite.','Reproduce información sin enfrentar una situación nueva.','Usa un contexto cercano, pero solo pide reemplazar en una fórmula.'])
 P('5.1-6','Dificultad al comparar fracciones',
  ['Una estudiante de 4° básico afirma que {1|8} es mayor que {1|5}, porque 8 es mayor que 5.','¿Qué estrategia la ayuda a superar esa dificultad?'],
  ['Enseñarle a multiplicar cruzado para comparar cualquier par de fracciones.','Pedirle que divida dos tiras iguales, una en 5 partes y otra en 8, y que compare una parte de cada una.','Entregarle más ejercicios de comparación con las respuestas al final.','Decirle que a mayor denominador, menor es la fracción.'],'B',
  'La dificultad está en el significado del denominador. Elige lo que permita verlo.',
  ['La estudiante compara los denominadores como si fueran números naturales.','Con dos tiras de igual tamaño, ve que al dividir en más partes cada una es más pequeña.','Entonces puede explicar por qué {1|8} < {1|5} y corregir su idea.'],
  ['Le entrega un procedimiento que da la respuesta sin aclarar qué significa el denominador.','Repite la tarea en la que se equivoca, sin abordar la causa.','La frase solo sirve con numeradores iguales y puede causar otro error: {5|8} es mayor que {1|5}.'])
 P('5.1-6','Dificultad al resolver ecuaciones',
  ['Al resolver 3x + 4 = 19, varios estudiantes escriben 3x = 19 + 4.','¿Qué intervención aborda mejor la causa del error?'],
  ['Repetir que lo que está sumando pasa restando.','Resolver la ecuación en la pizarra y pedir que la copien.','Representar la ecuación en una balanza, quitar 4 de ambos lados y comprobar la solución en la ecuación original.','Cambiar a ecuaciones sin términos sumados, como 3x = 15.'],'C',
  'El error muestra que no se comprende la igualdad como un equilibrio que hay que conservar.',
  ['La ecuación indica que ambos lados valen lo mismo, como una balanza en equilibrio.','Quitar 4 de ambos lados conserva la igualdad: 3x = 15 y x = 5.','Al comprobar, 3 · 5 + 4 = 19. Con 3x = 23 la comprobación no funciona, y el estudiante lo descubre.'],
  ['Refuerza una frase mecánica, que es justamente la que aplicaron mal.','Muestra el procedimiento, pero no aborda por qué se resta.','Evita la dificultad en vez de enfrentarla.'])
 P('5.2-1','Conocimientos previos para el área del círculo',
  ['Una profesora de 7° básico presentará el área del círculo así: dividirá uno en muchos sectores iguales y los ordenará de modo que formen una figura parecida a un paralelogramo.','¿Qué conocimientos previos necesitan los estudiantes para seguir este razonamiento?'],
  ['El volumen del cilindro y el del prisma','El teorema de Pitágoras y las raíces cuadradas','El perímetro de la circunferencia y el área del paralelogramo','Los ángulos inscritos y las rectas tangentes'],'C',
  'Imagina la figura que se forma. ¿Cuánto miden su base y su altura?',
  ['La base de la figura es la mitad del perímetro de la circunferencia, πr. La altura es el radio.','Su área se calcula como la de un paralelogramo: base · altura = πr · r = πr^{2}.','Por eso se necesitan esos dos conocimientos.'],
  ['Es un contenido posterior, que usa el área del círculo.','No intervienen en esta construcción.','Tratan sobre otras propiedades de la circunferencia y no permiten calcular el área.'])
 P('5.2-1','Conocimientos previos para las inecuaciones',
  ['Un docente comenzará a trabajar la resolución de inecuaciones lineales sencillas, como 2x + 3 < 11, y su representación en la recta numérica.','¿Qué conocimientos previos son indispensables?'],
  ['Función cuadrática y sus intersecciones con los ejes','Orden de los números en la recta y resolución de ecuaciones lineales','Sistemas de ecuaciones y su representación gráfica','Potencias de exponente entero y notación científica'],'B',
  'Descarta lo que se aprende después o no se usa al resolver 2x + 3 < 11.',
  ['Resolver 2x + 3 < 11 usa pasos parecidos a los de 2x + 3 = 11.','Para interpretar x < 4 hay que comprender el orden y ubicar números en la recta.','Con esos dos conocimientos se puede iniciar el tema.'],
  ['Se estudia en Educación Media.','Se estudia en Educación Media y no es necesario para una inecuación con una incógnita.','No intervienen al resolver inecuaciones lineales de este tipo.'])
 P('5.2-2','Error al sumar decimales',
  ['Una estudiante de 5° básico resuelve así: 0,35 + 0,4 = 0,39.','¿Cuál es la causa más probable de su error?'],
  ['Suma las cifras decimales como si fueran números enteros, sin considerar su valor posicional.','No sabe sumar con reserva.','Confunde la adición con la multiplicación de decimales.','Cree que la suma de dos decimales no puede ser mayor que 1.'],'A',
  'Trata de reproducir el 39 con los números que aparecen: 35 y 4.',
  ['35 + 4 = 39. La estudiante sumó lo que está después de la coma como si fueran enteros.','0,4 equivale a 0,40: cuatro décimas, no cuatro centésimas.','El resultado correcto es 0,35 + 0,40 = 0,75.'],
  ['En esta suma no se necesita reserva.','El producto 0,35 · 0,4 es 0,14, que no coincide con su respuesta.','El resultado correcto, 0,75, tampoco supera a 1. Esa creencia no explica el 0,39.'])
 P('5.2-2','Error en el cuadrado de una suma',
  ['Un estudiante de 8° básico desarrolla: (a + 3)^{2} = a^{2} + 9.','¿Qué idea errónea explica su respuesta?'],
  ['Confunde elevar al cuadrado con multiplicar por 2.','Suma términos que no son semejantes.','Aplica el exponente solo al último término.','Distribuye el exponente sobre la suma, como si fuera una multiplicación.'],'D',
  'Prueba cada idea: ¿qué resultado daría si el estudiante razonara de esa forma?',
  ['En una multiplicación sí se cumple (a · 3)^{2} = a^{2} · 9.','El estudiante traslada esa propiedad a la suma y eleva cada término por separado.','El desarrollo correcto es (a + 3)(a + 3) = a^{2} + 6a + 9. Con a = 1: 16 y no 10.'],
  ['Habría obtenido 2a + 6.','Habría reunido a^{2} y 9 en un solo término, por ejemplo, 9a^{2}.','Habría obtenido a + 9.'])
 P('5.3-1','Indicador para fracciones equivalentes',
  ['Una docente de 5° básico trabaja el objetivo «Comprender que una misma cantidad se puede representar con fracciones equivalentes».','¿Qué desempeño da cuenta de su logro?'],
  ['Memorizan la definición de fracción equivalente.','Muestran con dibujos que {2|3} y {4|6} representan la misma parte y explican cómo se obtiene una a partir de la otra.','Suman fracciones de igual denominador.','Escuchan con atención la explicación sobre amplificación y simplificación.'],'B',
  'El objetivo dice comprender. Busca una acción observable que muestre comprensión.',
  ['El indicador debe ser observable y corresponder al objetivo.','Representar y explicar la equivalencia muestra que comprenden por qué dos fracciones valen lo mismo.','Además relaciona el dibujo con la amplificación: {2 · 2|3 · 2} = {4|6}.'],
  ['Repetir una definición no asegura que la comprendan.','Es otro objetivo: sumar fracciones no exige reconocer equivalencias.','Describe una actitud en clase, no un aprendizaje sobre el contenido.'])
 P('5.3-1','Indicador para la regla de Laplace',
  ['El objetivo de una clase es calcular probabilidades de eventos con la regla de Laplace y comprender cuándo se puede aplicar.','¿Qué desempeño muestra mejor su logro?'],
  ['Registran en una tabla los resultados de 50 lanzamientos de un dado.','Construyen un gráfico de barras con las frecuencias obtenidas.','Justifican si los resultados son equiprobables y calculan casos favorables sobre casos posibles.','Nombran juegos en los que interviene el azar.'],'C',
  'El objetivo tiene dos partes: calcular y comprender cuándo se aplica la regla. Busca el desempeño que cubra ambas.',
  ['La regla de Laplace solo vale si todos los resultados son equiprobables.','Justificar esa condición muestra que comprenden cuándo se puede aplicar.','Calcular casos favorables sobre casos posibles muestra que saben usarla.'],
  ['Corresponde a estimar la probabilidad con la frecuencia relativa.','Corresponde a representar datos, no a calcular probabilidades.','Reconoce situaciones de azar, pero no exige calcular.'])
 P('5.3-2','Instrumento para evaluar la argumentación',
  ['Un docente quiere evaluar cómo argumentan sus estudiantes al resolver un problema abierto. Necesita describir distintos niveles de desempeño por criterio y retroalimentar a cada uno.','¿Qué instrumento es más adecuado?'],
  ['Una rúbrica analítica','Una lista de cotejo','Una prueba de selección múltiple','Un control de lectura de definiciones'],'A',
  'Las palabras clave son «niveles de desempeño» y «por criterio».',
  ['Se necesita observar varios criterios, como claridad, uso de propiedades y validez.','La rúbrica analítica describe niveles de logro para cada criterio.','Así cada estudiante sabe qué logró y qué le falta para avanzar.'],
  ['Solo registra si un aspecto está presente o ausente. No describe niveles.','Muestra la respuesta elegida, pero no el razonamiento.','Evalúa memoria de definiciones, no argumentación.'])
 P('5.3-2','Evaluación formativa sobre área y perímetro',
  ['Al cierre de una clase, una docente quiere comprobar si sus estudiantes distinguen el área del perímetro.','¿Qué tarea breve entrega la mejor evidencia?'],
  ['Preguntar quién tiene dudas y pedir que levanten la mano.','Escribir de memoria las fórmulas del área y del perímetro del rectángulo.','Calcular el área de cinco rectángulos.','Dibujar dos rectángulos con la misma área y distinto perímetro, y explicar por qué es posible.'],'D',
  'La tarea debe obligar a usar los dos conceptos y a diferenciarlos.',
  ['Para mantener el área y cambiar el perímetro hay que comprender ambos conceptos.','Por ejemplo, 2 cm por 6 cm y 3 cm por 4 cm tienen 12 cm² de área, pero perímetros de 16 cm y 14 cm.','La explicación permite ver el razonamiento y decidir cómo continuar la próxima clase.'],
  ['Depende de que cada estudiante reconozca sus dudas y se anime a decirlas.','Muestra memoria, no comprensión de la diferencia.','Solo involucra el área. No permite saber si la distinguen del perímetro.'])
}
