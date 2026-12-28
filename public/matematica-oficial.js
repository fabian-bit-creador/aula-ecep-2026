'use strict'
// Forma EB-M(24) de Matemática de Educación Básica: las 60 preguntas liberadas en 2024, en su orden y con la clave oficial.
// Los enunciados se transcriben del cuadernillo. Las figuras están redibujadas y las explicaciones son propias.
// `ind` es una clasificación propia según el temario 2026. Añadir otras formas al final, sin reordenar.
{
 const T=Dibujo,{tinta,gris,azul}=T
 // Clase del cuadernillo con la figura redibujada o descrita. La letra va en su clave y los errores en el orden de las alternativas.
 const O=(ref,ind,topic,blocks,alts,key,hint,steps,errores,caution)=>{
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  const leer=b=>typeof b==='string'?b:Array.isArray(b)?b.map(r=>r.join(' ')).join('. '):b.alt
  bank.push({subject:66,anio:2024,ref,ind,src:'2024',id:'Oficial 2024 · P'+ref,d:'D'+ind[0],topic,raw:blocks.map(leer),blocks,opts:alts,key,hint,steps,exp:steps.join(' '),why,...(caution?{caution:true}:{})})
 }
 const letra=(x,y,t,o)=>T.texto(x,y,t,{w:700,...o})

 // ---------- Enseñanza, aprendizaje y evaluación ----------
 O(1,'5.1-5','Qué aprendizaje promueve una actividad con bolitas',
  ['Un docente plantea a sus estudiantes la siguiente actividad:','Tres niños tienen, cada uno, una caja con bolitas de colores. Marta tiene 12 bolitas, de las cuales 3 son rojas. José tiene 8 bolitas, de las cuales 2 son rojas. Carmen tiene 16 bolitas, de las cuales 4 son rojas. Utilizando tres cuadrados de igual tamaño, dividiéndolos verticalmente, representen estas tres situaciones y compárenlas entre sí.','Considerando el nivel que cursan las y los estudiantes, ¿qué aprendizaje se promueve, principalmente, con la actividad anterior?'],
  ['Reconocer fracciones equivalentes.','Identificar fracciones en situaciones cotidianas.','Conocer múltiplos comunes entre algunos números.','Identificar numerador y denominador como componentes de una fracción.'],'A',
  'Escribe las tres fracciones y simplifícalas. ¿Qué verán al comparar los cuadrados?',
  ['Las fracciones de bolitas rojas son {3|12}, {2|8} y {4|16}.','Las tres equivalen a {1|4}. En cuadrados iguales, la parte pintada ocupa lo mismo.','Al comparar, los estudiantes descubren que fracciones escritas de distinta forma representan la misma parte. Eso es equivalencia.'],
  ['El contexto es cotidiano, pero la instrucción final es comparar las tres representaciones.','12, 8 y 16 tienen múltiplos comunes, pero la actividad no los pide.','Se necesita para representar cada caja, pero es un paso previo y no el propósito.'])
 O(2,'5.1-1','Primera clase de inecuaciones con coeficientes racionales',
  ['Una docente está planificando sus clases en las que abordará el Objetivo de Aprendizaje: Resolver inecuaciones lineales con coeficientes racionales en el contexto de la resolución de problemas, por medio de representaciones gráficas, simbólicas, de manera manual y/o con software educativo.','¿Qué actividad es adecuada para abordar este objetivo, si es la primera clase planificada?'],
  ['Utilizar la metáfora de la balanza para explicar de mejor manera cómo funcionan las inecuaciones con coeficientes racionales.','Utilizar GeoGebra® para determinar el conjunto solución de las inecuaciones resueltas.','Utilizar desigualdades para determinar expresiones algebraicas que modelen una situación contextualizada y encontrar el conjunto solución.','Utilizar la recta numérica para deducir propiedades de las desigualdades para resolver inecuaciones con coeficientes racionales.'],'C',
  'Subraya en el objetivo «en el contexto de la resolución de problemas». ¿Qué alternativa parte de una situación?',
  ['El objetivo pide resolver inecuaciones dentro de problemas, con distintas representaciones.','La alternativa C parte de una situación, la modela con una desigualdad y busca el conjunto solución.','Es la única que incluye el contexto del problema, que está escrito en el objetivo.'],
  ['La balanza ayuda con la igualdad, pero aquí se explica un procedimiento sin una situación que resolver.','El software se usa sobre inecuaciones ya resueltas. Sirve para comprobar, no para comenzar.','Deducir propiedades es útil, pero deja fuera el contexto que exige el objetivo.'])
 O(3,'5.1-5','Objetivo de una actividad con envases de aceite',
  ['Un docente plantea a sus estudiantes la siguiente actividad:','Se tiene un bidón que contiene 6 litros de aceite. Se requiere depositar todo el contenido del bidón en diferentes envases de igual tamaño. Complete el siguiente esquema, determinando la cantidad de envases a utilizar según la capacidad del envase que se utilice.',
   [['Capacidad del envase','Cantidad de envases'],['1/2 L','__'],['1/3 L','__'],['1/4 L','__'],['1/5 L','__'],['1/6 L','__']],
   '¿Cómo determinaron la cantidad de envases en cada caso? ¿En cada caso la cantidad de aceite alcanza de forma exacta o sobra algo? ¿Cómo se puede comprobar que la cantidad de envases sea la precisa?','Si se tiene un bidón con k litros de aceite y se quiere distribuir equitativamente en envases de 1/n litros de capacidad, ¿cuántos envases se necesitan? ¿Qué operaciones están involucradas?','Si ahora los k litros se quieren distribuir en envases de m/n litros de capacidad, ¿cuántos envases se utilizarán? Verifique su respuesta considerando el mismo bidón de aceite de 6 litros, pero distribuyendo el contenido en envases de 3/4 litros de capacidad.','¿Cuál es el principal objetivo de esta actividad?'],
  ['Representar números racionales de forma simbólica y pictórica.','Resolver problemas que involucran cálculo de volúmenes de cilindros.','Representar generalizaciones entre números racionales, utilizando expresiones algebraicas.','Utilizar la multiplicación y división de números racionales en el contexto de la resolución de problemas.'],'D',
  '¿Qué operación contesta «cuántos envases de {1|2} litro caben en 6 litros»?',
  ['Cada fila es una división: 6 : {1|2} = 12 envases, 6 : {1|3} = 18 envases.','Se comprueba con la multiplicación: 12 · {1|2} = 6 litros.','Las preguntas con k, n y m extienden la misma idea. Con envases de {3|4} de litro se usan 6 : {3|4} = 8.','Todo ocurre dentro de un problema, por lo que el objetivo es dividir y multiplicar racionales para resolverlo.'],
  ['Las fracciones aparecen escritas en el esquema, pero no es lo que se les pide pensar.','Los envases tienen forma de cilindro, pero su capacidad ya está dada. No se calcula ningún volumen.','La generalización aparece al final y apoya la comprensión de la división. No es el propósito principal.'])
 O(4,'5.1-5','Objetivo de una actividad con áreas de cuadrados',
  ['Una docente presenta la siguiente actividad a sus estudiantes:','A partir de áreas dadas, determinan si es posible que la figura tenga la forma de un cuadrado con lado de medida un número natural y completen la tabla.',
   [['Área dada (m²)','¿Es un cuadrado?','Lado del cuadrado','Ejemplo concreto'],['6.500','__','__','__'],['4.900','__','__','__'],['800','__','__','__'],['144','__','__','__'],['64','__','__','__'],['264','__','__','__']],
   '¿Cuál es el principal Objetivo de Aprendizaje de la actividad?'],
  ['Mostrar que comprenden las raíces cuadradas de números naturales, aplicándolas en situaciones geométricas o en la vida cotidiana.','Utilizar las operaciones de multiplicación y división con los números racionales en el contexto de la resolución de problemas.','Explicar la multiplicación de potencias de base natural y exponente natural, de manera concreta, pictórica y simbólica.','Explicar, de manera concreta, pictórica y simbólica, la validez del teorema de Pitágoras y aplicar a la resolución de problemas geométricos y de la vida cotidiana, de manera manual y/o con software educativo.'],'A',
  'Si conoces el área de un cuadrado, ¿qué operación te entrega su lado?',
  ['El lado de un cuadrado es la raíz cuadrada de su área.','4.900, 144 y 64 tienen raíz natural: 70, 12 y 8. Las otras áreas no la tienen.','La actividad relaciona la raíz cuadrada con una situación geométrica y pide un ejemplo concreto.'],
  ['Se trabaja con números naturales y la operación central no es multiplicar ni dividir racionales.','Elevar al cuadrado sirve para comprobar, pero no se multiplican potencias.','No hay triángulos rectángulos ni relación entre catetos e hipotenusa.'])
 O(5,'5.1-1','Secuencia para el área de cubos y paralelepípedos',
  ['Un docente de sexto básico desea trabajar el siguiente Objetivo de Aprendizaje en la asignatura de Matemática: Demostrar que comprenden el concepto de área de una superficie en cubos y paralelepípedos, calculando el área de sus redes (plantillas) asociadas.','¿Cuál de las siguientes secuencias de actividades es coherente con el Objetivo de Aprendizaje?'],
  ['Calcular el área de figuras planas – construir redes de cubos y paralelepípedos – calcular superficies de cubos y paralelepípedos utilizando redes.','Construir redes de cubos y paralelepípedos – calcular superficies de cubos y paralelepípedos utilizando redes – resolver problemas vinculados a la cantidad de material que se necesita para envolver cubos y paralelepípedos.','Construir redes de cubos y paralelepípedos – calcular superficies de cubos y paralelepípedos utilizando redes – deducir la forma en que se pueden calcular las superficies de otros prismas rectos.','Identificar la cantidad de vértices, caras y aristas de cubos y paralelepípedos - calcular el área de figuras planas – construir redes de cubos y paralelepípedos.'],'B',
  'Busca la secuencia que use la red, calcule la superficie y le dé sentido, sin salirse de cubos y paralelepípedos.',
  ['El objetivo tiene dos partes: comprender el área de la superficie y calcularla con redes.','La alternativa B construye la red, calcula con ella y termina con un problema: cuánto material se necesita para envolver.','Envolver muestra que comprenden qué es la superficie, no solo que saben calcular.'],
  ['Parte con un contenido previo y termina en el cálculo. Falta una tarea que muestre comprensión.','La última actividad pasa a otros prismas, que no están en el objetivo.','Se dedica a conocimientos previos y nunca calcula la superficie.'])
 O(6,'5.1-2','Explicar la fórmula del número mixto',
  ['Un estudiante le señala a la docente de Matemática que no comprende por qué se realiza el siguiente procedimiento, al momento de transformar un número mixto a fracción:','A {c|b} = {A · b + c|b}','¿Cuál de las siguientes estrategias es adecuada para resolver la duda del estudiante?'],
  ['Representar la fórmula de manera pictórica, descomponiendo el número mixto y construir figuras que representen los enteros y la fracción.','Deducir la fórmula, descomponiendo el número mixto en suma de enteros y una fracción.','Resolver ejercicios sobre la transformación de número mixto a fracción, para que de esa manera el estudiante comprenda la fórmula.','Explicar la fórmula haciendo uso de material concreto para representar los enteros y la fracción.'],'A',
  'La duda es «por qué». Busca una representación en que el estudiante vea de dónde sale A · b.',
  ['Con 2 {3|4} se dibujan dos enteros partidos en cuatro y tres cuartos más.','Se ven 2 · 4 = 8 cuartos de los enteros, más 3 cuartos: {11|4}.','El dibujo muestra que A · b cuenta las partes de los enteros y que c agrega las que faltan.'],
  ['Es correcta en lo matemático, pero responde con más símbolos a quien no comprende los símbolos.','Repetir el procedimiento no explica por qué funciona.','El material ayuda, pero aquí la docente explica la fórmula. En A se construye una representación que muestra la descomposición.'])
 O(7,'5.1-6','Dificultad para representar problemas de Pitágoras',
  ['Una docente está trabajando el siguiente objetivo: Aplicar el teorema de Pitágoras en la resolución de problemas geométricos. Al finalizar la clase, pide a las y los estudiantes que le entreguen la guía de trabajo formativo que realizaron. Luego de revisarla, observa que las y los estudiantes logran aplicar el teorema de Pitágoras en problemas geométricos dado el dibujo, sin embargo, tienen dificultades en aquellos en que deben representar la situación a partir de la información entregada.','¿Cuál de las siguientes intervenciones puede realizar el docente al inicio de la próxima clase para abordar la dificultad detectada?'],
  ['Analizar los problemas de la guía de trabajo de la clase anterior, pero esta vez con los dibujos dados en todos los problemas.','Reforzar los conceptos de cateto e hipotenusa, trabajando el desarrollo de conjeturas respecto a relaciones entre estos.','Construir las representaciones gráficas descritas en los problemas utilizando regla y compás de manera adecuada.','Resolver los procedimientos matemáticos y gráficos en hojas cuadriculadas que faciliten el desarrollo de los problemas.'],'B',
  'La dificultad está al pasar del texto al dibujo. ¿Qué concepto necesitan para decidir dónde va cada dato?',
  ['Los estudiantes calculan bien cuando el dibujo está hecho. Fallan al ubicar los datos por su cuenta.','Para representar deben reconocer qué medida es cateto y cuál es hipotenusa. La pauta oficial prioriza reforzar esos conceptos.','Reserva: la alternativa C también trabaja la representación. La diferencia es que se concentra en el uso de instrumentos y no en interpretar los datos. Conviene conversarla con un docente de la especialidad.'],
  ['Entregar los dibujos evita la dificultad en vez de abordarla.','Practica el trazado preciso. El problema está en decidir qué representa cada dato.','La cuadrícula ayuda a dibujar con orden, pero no a interpretar el enunciado.'],true)
 O(8,'5.1-1','Actividad que favorece plantear conjeturas',
  ['¿Cuál de las siguientes actividades favorece el planteamiento de conjeturas por parte de las y los estudiantes?'],
  ['Resuelve las siguientes ecuaciones y comprueba que las soluciones siempre son números racionales. 1) x + 3 = 7; 2) 2x + 3 = 7; 3) 3x + 3 = 7','Calcula las siguientes sumas y analiza los resultados. ¿Qué observas? 1) 1 + 3; 2) 1 + 2 + 3; 3) 1 + 3 + 5 + 7','Determina el perímetro de los siguientes rectángulos e indica qué observas. Uno de lados 3 cm y 4 cm. Uno de lados 4 cm y 6 cm. Uno de lados 6 cm y 9 cm.','Identifica la ecuación de la recta y usa esa ecuación para completar la tabla. (La alternativa trae una recta dibujada y una tabla con x = −1, 0, 1 y 2.)'],'B',
  'Una conjetura nace de observar casos y descubrir una regularidad que nadie anunció.',
  ['La alternativa B pide calcular casos, mirarlos y decir qué se observa. La regularidad la descubre el estudiante.','Con números impares se obtiene 1 + 3 = 4, 1 + 3 + 5 = 9 y 1 + 3 + 5 + 7 = 16, que son cuadrados perfectos.','Reserva: el cuadernillo escribe «1 + 2 + 3» en el segundo caso. Lo más probable es que quisiera decir 1 + 3 + 5, porque con 1 + 2 + 3 = 6 se pierde el patrón.'],
  ['La conclusión ya viene escrita: «siempre son números racionales». Solo queda comprobarla.','Los perímetros son 14, 20 y 30 cm. No muestran una regularidad clara para conjeturar.','Se aplica un procedimiento conocido para completar una tabla.'],true)
 O(9,'5.1-3','Por qué una actividad desarrolla resolver problemas',
  ['Una docente de un sexto básico está realizando una actividad grupal en la que las y los estudiantes deben construir un barco de papel y posteriormente desarmarlo, obteniendo un papel cuadrado con líneas horizontales, verticales y diagonales marcadas por los dobleces. Luego, deben identificar cuántas líneas hay de cada tipo, encontrar una expresión algebraica que determine su longitud total, dependiendo de las dimensiones de la hoja de papel utilizada, y calcularla. Finalmente, dado que la estrategia que utilizará cada grupo para resolver esta actividad podría ser diferente, y que no hay una respuesta única, las y los estudiantes discutirán sus procedimientos y resultados.','Según los énfasis curriculares vigentes, ¿por qué es posible afirmar que, entre las habilidades de pensamiento matemático que aborda esta actividad, se promueve el desarrollo de la habilidad de resolver problemas?'],
  ['Porque los estudiantes aplican procedimientos matemáticos en situaciones contextualizadas, lo cual representa un desafío mayor al de la resolución de un ejercicio rutinario.','Porque a partir de la secuencia de tareas que conforman la actividad, los estudiantes transitan progresivamente desde un ámbito más concreto y familiar hacia otro más abstracto.','Porque en la actividad, los estudiantes construyen una versión simplificada de un sistema más complejo, capturando sus elementos clave para expresarlos a través de lenguaje matemático.','Porque los estudiantes no reciben indicaciones sobre qué procedimiento deben seguir para realizar la actividad, diseñando y analizando sus propias estrategias, y evaluando su pertinencia.'],'D',
  'Hay un problema cuando la persona no sabe de antemano qué procedimiento usar.',
  ['Resolver problemas implica que el estudiante busque, pruebe y evalúe su propia estrategia.','El enunciado lo dice: cada grupo puede usar una estrategia distinta y luego discutirla.','La alternativa D describe justamente eso.'],
  ['Un contexto no basta. También se puede aplicar un procedimiento indicado dentro de un contexto.','Describe el paso de lo concreto a lo abstracto, propio de representar.','Describe la habilidad de modelar.'])
 O(10,'5.1-6','Relacionar el triángulo con el paralelogramo',
  ['Un docente está abordando en sexto básico el Objetivo de Aprendizaje: «Desarrollar y aplicar la fórmula del área de triángulos, paralelogramos y trapecios». El docente observa que sus estudiantes aplican de forma correcta la fórmula, pero no relacionan el área del triángulo con la de un paralelogramo con la misma base y altura.','¿Qué estrategia puede utilizar el docente para que las y los estudiantes logren entablar la relación descrita?'],
  ['Dibujar cuadriláteros a partir de una serie de triángulos dados.','Construir en una hoja un paralelogramo y luego descomponerlo en dos triángulos, verificando que una base y su respectiva altura corresponden a la base y altura del paralelogramo.','Pedir a los estudiantes que expliquen a sus compañeros la regla para calcular el área de paralelogramos.','Construir en una hoja un paralelogramo para que luego lo descompongan en dos triángulos, verificando que el área del triángulo es la mitad del área del paralelogramo.'],'D',
  'La relación que no ven es entre las áreas. ¿Qué alternativa la hace visible y la verifica?',
  ['Al cortar un paralelogramo por su diagonal se obtienen dos triángulos congruentes.','Cada triángulo tiene la misma base y altura que el paralelogramo, y la mitad de su área.','La alternativa D termina verificando la relación entre las áreas, que es lo que falta.'],
  ['Une triángulos, pero no compara áreas ni fija la misma base y altura.','Es casi igual a la correcta, pero verifica solo las medidas de base y altura. No llega a la relación entre las áreas.','Refuerza una fórmula que ya aplican bien.'])
 O(11,'5.2-1','Orden de contenidos en ecuaciones e inecuaciones',
  ['En el marco de los aprendizajes relacionados con ecuaciones e inecuaciones lineales, propuestos para sexto básico, se presenta el siguiente listado de contenidos:','1) Inecuaciones de primer grado.','2) Ecuaciones de primer grado sin soluciones.','3) Ecuaciones de primer grado con soluciones únicas.','4) Resolución de problemas con ecuaciones de primer grado.','5) Resolución de problemas aplicando inecuaciones de primer grado.','Si para favorecer la comprensión de este aprendizaje, una docente decide planificar sus clases de manera que cada contenido trabajado considere los conocimientos previos necesarios para abordar el siguiente, ¿qué opción ordena los contenidos según este criterio?'],
  ['4 – 2 – 3 – 5 – 1','2 – 3 – 1 – 4 – 5','3 – 2 – 4 – 1 – 5','2 – 3 – 4 – 1 – 5'],'C',
  'Empieza por el caso más simple y deja cada problema después de su herramienta.',
  ['Lo primero es la ecuación con solución única (3). Con esa base se entiende el caso sin solución (2).','Después se aplican las ecuaciones a problemas (4).','Con las ecuaciones dominadas se abordan las inecuaciones (1) y, al final, sus problemas (5): 3 – 2 – 4 – 1 – 5.'],
  ['Parte con problemas antes de enseñar a resolver ecuaciones, y deja las inecuaciones después de sus problemas.','Parte con ecuaciones sin solución y separa las ecuaciones de sus problemas.','Solo cambia el inicio: presenta el caso sin solución antes del caso habitual.'])
 O(12,'5.2-1','Conocimiento previo para sumar fracciones',
  ['Una docente trabajará con las y los estudiantes el siguiente Objetivo de Aprendizaje: Resolver adiciones y sustracciones de fracciones propias e impropias y números mixtos con numeradores y denominadores de hasta dos dígitos.','¿Qué conocimiento previo se necesita para abordar este objetivo?'],
  ['Amplificación y simplificación.','Número mixto.','Mínimo común múltiplo.','Máximo común divisor.'],'C',
  '¿Qué debes encontrar primero para sumar {5|12} + {7|18}?',
  ['Para sumar fracciones de distinto denominador se necesita un denominador común.','El más conveniente es el mínimo común múltiplo. Para 12 y 18 es 36.','{5|12} + {7|18} = {15|36} + {14|36} = {29|36}.'],
  ['Es el distractor más cercano. Permite escribir las fracciones con el nuevo denominador, pero ese denominador se busca con el mínimo común múltiplo.','Forma parte del objetivo, no es un requisito para todas las sumas.','Sirve para simplificar el resultado al final.'])
 O(13,'5.1-1','Problema para comenzar la resta de fracciones',
  ['¿Cuál de los siguientes problemas es pertinente presentar a estudiantes de cuarto básico para comenzar a trabajar el objetivo «Resolver sustracciones de fracciones con igual denominador»?'],
  ['Alicia recibió un pastel para su cumpleaños y lo partió en cuatro partes iguales para dárselas a sus cuatro mejores amigas. ¿Qué fracción representa la cantidad de pastel que recibió cada amiga?','Laura y José pintaron una pieza de su casa. Si Laura pintó {2|8} de la superficie y José {3|8}, ¿qué fracción de la superficie de la pared quedó sin pintar?','Un estanque tiene {4|10} de su capacidad de agua. Julio extrae {3|10} de lo que hay y luego Inés lo rellena con {2|10}. ¿Qué fracción de su capacidad quedó con agua?','Juan tiene una barra de chocolate dividida en 10 partes iguales y regalará 4 de ellas a sus compañeros. ¿Qué fracción representa la cantidad de trozos de chocolate que le quedan a Juan?'],'D',
  'Es para comenzar. Busca una sola resta, con objetos que se puedan ver y quitar.',
  ['La barra completa es {10|10} y se quitan {4|10}.','{10|10} − {4|10} = {6|10}. Es una sola resta, con igual denominador y fácil de dibujar.','El estudiante puede resolverla contando trozos y luego escribir la operación.'],
  ['Es un reparto. No hay sustracción.','Requiere sumar primero y restar después. Es adecuado más adelante.','Son varios pasos y «{3|10} de lo que hay» es una multiplicación de fracciones.'])
 O(14,'5.2-2','Error al calcular un cateto',
  ['Un docente de Matemática está trabajando con sus estudiantes la aplicación del teorema de Pitágoras, y para determinar medidas desconocidas en triángulos rectángulos, plantea en clases algunos ejercicios. A continuación, se presenta el desarrollo de uno de los estudiantes en tres de los ejercicios:','1) En un triángulo rectángulo dibujado, señala correctamente cuáles lados son los catetos y cuál es la hipotenusa.','2) Determine la longitud de la hipotenusa de un triángulo rectángulo cuyos catetos miden 7 cm y 24 cm. Respuesta: x = √(7^{2} + 24^{2}) = √625 = 25. La hipotenusa mide 25 cm.','3) Determine la longitud de uno de los catetos de un triángulo rectángulo cuya hipotenusa mide 13 cm y el otro cateto mide 5 cm. Respuesta: x = √(13^{2} + 5^{2}) = √194. El cateto mide √194 cm.','Considerando la información anterior, ¿qué dificultad pudo haber causado el error en el desarrollo del estudiante?'],
  ['Extiende un error algebraico al despejar la incógnita en una ecuación cuadrática.','Realiza una conversión errónea desde el registro pictórico al registro simbólico.','Asume que, en la resolución de la ecuación que describe el teorema de Pitágoras, la incógnita siempre es la hipotenusa.','Confunde los términos de la expresión simbólica del teorema de Pitágoras, denominando cateto a la hipotenusa, y viceversa.'],'C',
  'Compara los ejercicios 2 y 3. ¿Qué hizo igual en los dos?',
  ['En el ejercicio 2 la incógnita es la hipotenusa y sumar los cuadrados es correcto.','En el 3 la incógnita es un cateto, pero vuelve a sumar los cuadrados de los datos.','Lo correcto es x = √(13^{2} − 5^{2}) = √144 = 12. El estudiante trata toda incógnita como si fuera la hipotenusa.'],
  ['No planteó una ecuación con la incógnita en un cateto, así que no llegó a despejar mal.','El ejercicio 3 no trae un dibujo que convertir.','En el ejercicio 1 nombra bien los lados.'])
 O(15,'5.3-1','Objetivo que evalúan tres indicadores',
  ['Considere los siguientes indicadores de evaluación:','Descubren el efecto que tienen los factores 10, 100 y 1000 en la multiplicación y la división de números decimales.','Utilizan diferentes metáforas para describir la división entre fracciones.','Resuelven problemas que involucran la división de números decimales o la multiplicación de fracciones, de manera concreta, pictórica y simbólica.','¿Con qué Objetivo de Aprendizaje se relacionan los indicadores de evaluación anteriores?'],
  ['Explicar la multiplicación y la división de fracciones positivas en contextos conocidos para las y los estudiantes.','Utilizar potencias de base 10 con exponente natural para resolver problemas.','Resolver problemas que involucren la multiplicación y la división de fracciones y decimales positivos.','Demostrar que comprenden la multiplicación y la división de decimales por números naturales de un dígito, múltiplos de 10 y decimales hasta la milésima.'],'C',
  'El objetivo debe cubrir los tres indicadores, no solo uno.',
  ['El primer indicador habla de decimales, el segundo de fracciones y el tercero de ambos.','Las operaciones que se repiten son multiplicación y división.','Solo la alternativa C reúne fracciones y decimales con las dos operaciones.'],
  ['Deja fuera los decimales de los indicadores 1 y 3.','Toma solo los factores 10, 100 y 1000 del primer indicador.','Deja fuera las fracciones de los indicadores 2 y 3.'])
 O(16,'5.3-2','Evaluar la ubicación de puntos en el plano',
  ['Una docente de sexto básico está abordando el objetivo: Relacionar la ubicación de un punto en el plano cartesiano con el par ordenado correspondiente, y para recoger evidencia del proceso de aprendizaje de sus estudiantes ha decidido realizar una evaluación formativa.','¿Cuál de las siguientes secuencias de actividades le permite a la docente verificar de manera completa el nivel de logro del objetivo trabajado?'],
  ['1) Identificar las coordenadas de los vértices de figuras 2D ubicadas en el plano cartesiano. 2) Dibujar figuras 2D en el plano cartesiano, dadas las coordenadas de sus vértices.','1) Identificar las coordenadas de puntos ubicados en el plano cartesiano. 2) Identificar las coordenadas de los vértices de figuras 2D ubicadas en el plano cartesiano.','1) Ubicar puntos en el plano cartesiano, dadas sus coordenadas. 2) Identificar las coordenadas de puntos en el plano cartesiano, al trasladarlos según un vector dado.','1) Dibujar figuras 2D en el plano cartesiano, dadas las coordenadas de sus vértices. 2) Identificar el cuadrante en el que se ubican los vértices de figuras 2D en el plano cartesiano.'],'A',
  'La relación va en dos direcciones: del punto al par ordenado y del par ordenado al punto.',
  ['La primera actividad de A va del plano a las coordenadas.','La segunda va de las coordenadas al plano.','Juntas revisan la relación completa sin agregar otro contenido.'],
  ['Las dos actividades van en la misma dirección: leer coordenadas.','Agrega traslaciones, que son otro objetivo. Un error podría venir de ahí.','Reconocer el cuadrante no exige escribir el par ordenado.'])
 O(17,'5.3-1','Indicador para describir figuras 2D',
  ['¿Cuál de los siguientes indicadores de evaluación sería apropiado incluir en una evaluación formativa sobre la descripción de figuras 2D para estudiantes de segundo básico?'],
  ['Reconocen figuras 2D en el entorno.','Representan figuras 2D en cuadrículas.','Construyen figuras 2D con material concreto.','Identifican el número de lados de figuras 2D.'],'D',
  'Describir es decir cómo es una figura. ¿Qué indicador nombra una característica?',
  ['La palabra clave es «descripción».','Una figura 2D se describe por sus características, como la cantidad de lados.','Solo la alternativa D pide identificar una característica.'],
  ['Reconocer una figura en el entorno no obliga a decir cómo es.','Representar es dibujarla, no describirla.','Construir es otra acción sobre la figura.'])
 O(18,'5.3-2','Instrumento para una revisión objetiva',
  ['Un docente de enseñanza básica realizó una prueba de Matemática. Dos de las preguntas fueron las siguientes:','1. Resuelve la expresión 7(x – 1)(x – 3) aplicando propiedades de multiplicación y reducción de términos semejantes.','2. Don Pedro tiene una panadería y fabrica una cantidad fija de kilos de pan diariamente. Si vende la mitad de los kilos que fabrica a diario en $14.000, y cada kilo de pan vale $700, ¿cuántos kilos de pan fabrica Don Pedro en una semana (7 días)? (5 puntos)','¿Qué tipo de instrumento es conveniente utilizar para realizar una revisión objetiva?'],
  ['Pauta de corrección.','Lista de comprobación.','Rúbrica holística.','Pauta de evaluación.'],'A',
  'Las dos preguntas tienen un resultado único y asignan puntaje.',
  ['Son preguntas de desarrollo con una respuesta correcta: 7x^{2} − 28x + 21 y 280 kilos.','La pauta de corrección fija la respuesta esperada, los pasos y su puntaje.','Así, dos correctores asignan el mismo puntaje a la misma respuesta.'],
  ['Registra si algo está presente o ausente. No distribuye puntaje por pasos.','Entrega una apreciación global por niveles. Es útil en tareas abiertas.','Es un término más general. No fija la respuesta ni el puntaje de cada paso.'])

 // ---------- Números ----------
 O(19,'1.1-1','Expresión que siempre es múltiplo de 3',
  ['Sean a y b números naturales múltiplos de 3, c el cociente de a : b, y d el resto. ¿Cuál de las siguientes expresiones es siempre múltiplo de 3?'],
  ['a : c','b · c','b + c','c + d'],'B',
  'Prueba con un caso que tenga resto, como a = 15 y b = 6.',
  ['Un producto es múltiplo de 3 si uno de sus factores lo es. Como b es múltiplo de 3, b · c siempre lo es.','Con a = 15 y b = 6: c = 2 y d = 3.','b · c = 12 es múltiplo de 3. Las demás dan 7,5; 8 y 5.'],
  ['Con a = 15 y b = 6 resulta 15 : 2 = 7,5, que ni siquiera es entero.','El cociente c puede ser cualquier número. Con el ejemplo, 6 + 2 = 8.','El resto d es múltiplo de 3, pero c puede no serlo. Con el ejemplo, 2 + 3 = 5.'])
 O(20,'1.1-2','Distancia entre enteros negativos',
  ['En la recta numérica, ¿cuál es la distancia que existe entre el sucesor impar de –11 y el antecesor par de –2?'],
  ['7','5','9','6'],'B',
  'Sucesor es avanzar a la derecha. Antecesor es retroceder a la izquierda.',
  ['El impar que sigue a −11 es −9.','El par anterior a −2 es −4.','Distancia: |−4 − (−9)| = 5.'],
  ['Mide desde −9 hasta −2. Falta tomar el antecesor par de −2.','Mide la distancia entre −11 y −2, sin buscar el sucesor ni el antecesor.','Usa −10 como sucesor de −11. El enunciado pide el sucesor impar.'])
 O(21,'1.1-3','Ingredientes de un postre para 10 personas',
  ['Para hacer un postre para 4 personas, se requiere 1 kilogramo y medio de manzanas, medio kilogramo de naranjas y {3|4} kilogramo de plátanos. Si se quiere el mismo postre para 10 personas, ¿cuántos kilogramos de fruta se requiere, en total?'],
  ['2 {3|4}','4 {3|8}','5 {1|2}','6 {7|8}'],'D',
  'Suma la fruta para 4 personas y piensa por cuánto se multiplica para llegar a 10.',
  ['Fruta para 4 personas: 1 {1|2} + {1|2} + {3|4} = 2 {3|4} = {11|4} kg.','De 4 a 10 personas el factor es {10|4} = {5|2}.','{11|4} · {5|2} = {55|8} = 6 {7|8} kg.'],
  ['Es la fruta para 4 personas.','El factor debe ser {10|4} = 2,5. Este valor no llega ni al doble de 2 {3|4}.','Es el doble, que alcanza para 8 personas.'])
 O(22,'1.2-2','Variables inversamente proporcionales',
  ['¿En cuál de las siguientes situaciones las variables involucradas son inversamente proporcionales?'],
  ['La cantidad de kilogramos de pan y el valor que se debe cancelar al realizar la compra en la panadería.','La tabla de crecimiento de un infante con relación a estatura y peso de acuerdo con la edad del menor.','La remuneración mensual que recibe un trabajador en función a la cantidad de días trabajados.','La cantidad de máquinas iguales de una fábrica y el tiempo que demoran en elaborar la producción.'],'D',
  'Pregúntate: si duplico una cantidad, ¿la otra se reduce a la mitad?',
  ['Si se usa el doble de máquinas iguales, la misma producción demora la mitad.','Máquinas · tiempo se mantiene constante. Eso es proporcionalidad inversa.'],
  ['Más kilos cuestan más, en la misma razón. Es directa.','Ambas crecen, pero sin una razón constante. No es proporcional.','Más días trabajados significan más pago. Es directa.'])
 O(23,'1.2-1','Relación entre variables en tabla y gráfico',
  ['En la figura adjunta se muestra una tabla y un gráfico con variables x, y usadas en el contexto de un experimento realizado bajo condiciones ideales. A partir de las imágenes, ¿cuál es la relación entre las variables?',
   [['x','y'],['3','8'],['6','4'],['12','2'],['1','24']],
   T.plano({x:[0,10],y:[0,12],u:24,curvas:[v=>6/v],puntos:[[.5,12],[1.5,4],[3,2],[6,1]],rotX:v=>2*v,rotY:v=>2*v,alt:'Curva decreciente que pasa por los puntos (1, 24), (3, 8), (6, 4) y (12, 2), sin tocar los ejes.'})],
  ['Inversamente proporcional.','No proporcional.','Directamente proporcional.','Proporcionalidad compuesta.'],'A',
  'Multiplica cada x por su y.',
  ['3 · 8 = 24, 6 · 4 = 24, 12 · 2 = 24 y 1 · 24 = 24.','El producto es constante, por lo que las variables son inversamente proporcionales.','El gráfico lo confirma: es una curva decreciente que no toca los ejes.'],
  ['Sí hay una regla: el producto siempre es 24.','En la directa el cociente es constante y el gráfico es una recta que pasa por el origen.','Requiere más de dos variables relacionadas.'])
 O(24,'1.2-4','Ganancia sobre el precio sin IVA',
  ['Un libro se vende a $15.000 incluyendo el IVA (19 %). El 5 % del precio de venta, sin el IVA, es ganancia de la librería.','¿Con cuál de las siguientes operaciones se puede determinar la ganancia, en pesos, que la librería obtendría por cada libro?'],
  ['{75.000|119}','{75.000|19}','{75.000 · 19|10.000}','{75.000 · 119|10.000}'],'A',
  '$15.000 corresponde al 119 % del precio sin IVA.',
  ['Precio sin IVA: 15.000 : {119|100} = {15.000 · 100|119}.','El 5 % de ese valor: {15.000 · 100|119} · {5|100}.','Se simplifica el 100: {15.000 · 5|119} = {75.000|119}, cerca de $630.'],
  ['Divide por 19, como si el precio fuera solo el IVA.','Calcula el 5 % del 19 % de $15.000. Es una parte del IVA, no de la venta.','Vuelve a sumar el IVA a un precio que ya lo incluye.'])
 O(25,'1.2-4','Diferencia porcentual en la matrícula',
  ['La matrícula de un establecimiento de educación municipal de tipo mixto está conformada por 1.200 estudiantes. Si la matrícula de los hombres es de 540, ¿cuál es la diferencia porcentual entre la matrícula de los hombres y de las mujeres?'],
  ['10 %','45 %','55 %','100 %'],'A',
  'Calcula qué porcentaje del total es cada grupo y después resta.',
  ['Mujeres: 1.200 − 540 = 660.','Hombres: {540|1.200} = 45 %. Mujeres: {660|1.200} = 55 %.','Diferencia: 55 % − 45 % = 10 % de la matrícula total.'],
  ['Es el porcentaje de hombres.','Es el porcentaje de mujeres.','Es la suma de ambos grupos.'])
 O(26,'1.3-1','Notación científica con exponente negativo',
  ['¿Cómo sería el número si el exponente de la notación científica 5,68 · 10^{8} fuese negativo?'],
  ['Decimal entre 0 y –1.','Decimal entre 0 y 1.','Decimal mayor que 1.','Decimal menor que –1.'],'B',
  'El signo del exponente no cambia el signo del número.',
  ['5,68 · 10^{−8} = 5,68 : 100.000.000.','El resultado es 0,0000000568.','Es positivo y menor que 1.'],
  ['Confunde el signo del exponente con el signo del número.','Con exponente negativo se divide por una potencia de 10, y el valor queda bajo 1.','El número no es negativo, porque 5,68 y 10^{−8} son positivos.'])
 O(27,'1.3-1','Valor de –3 al cuadrado sin paréntesis',
  ['¿A qué tipo de número corresponde el valor de la potencia –3^{2}?'],
  ['Natural.','Entero negativo.','Decimal positivo.','Fraccionario negativo.'],'B',
  'Sin paréntesis, el exponente afecta solo al 3.',
  ['−3^{2} = −(3 · 3) = −9.','−9 es un número entero negativo.','En cambio, (−3)^{2} = 9, porque el paréntesis incluye el signo.'],
  ['Sería natural si estuviera escrito (−3)^{2} = 9.','El resultado no tiene parte decimal.','Una fracción aparece con exponente negativo, no con base negativa.'])
 O(28,'1.3-2','Multiplicación de potencias de distinta base',
  ['Observe la siguiente operación:','({1|3})^{3} · (3)^{−2}','¿Cuál es el resultado en la anterior multiplicación de potencias?'],
  ['{1|81}','{5|243}','{1|243}','{5|15}'],'C',
  'Escribe las dos potencias con la misma base.',
  ['3^{−2} = ({1|3})^{2}.','({1|3})^{3} · ({1|3})^{2} = ({1|3})^{5}.','({1|3})^{5} = {1|243}.'],
  ['Es ({1|3})^{4}. Al sumar los exponentes 3 y 2 se obtiene 5.','Pone el exponente 5 como numerador.','Multiplica base por exponente: 3 · 5 = 15.'])

 // ---------- Álgebra ----------
 O(29,'2.1-1','Término general de una secuencia',
  ['En la siguiente secuencia numérica 4, 11, 18, 25, 32, ¿cuál es el patrón de formación que permite encontrar el enésimo término?'],
  ['n + 7','5n – 7','7n + 4','7n – 3'],'D',
  'La diferencia entre términos va multiplicando a n. Comprueba con n = 1.',
  ['La diferencia es 7, así que la forma es 7n + c.','Con n = 1 debe dar 4: 7 + c = 4, entonces c = −3.','El término general es 7n − 3. Comprobación: 7 · 5 − 3 = 32.'],
  ['Describe cómo pasar de un término al siguiente, no cómo calcular el término n.','Con n = 1 da −2 y no 4.','Suma el primer término. Con n = 1 da 11 y no 4.'])
 O(30,'2.1-3','Un número aumentado en su 30 %',
  ['¿Cuál es la ecuación que representa la afirmación: un número aumentado en su 30 % da como resultado 169?'],
  ['x – 0,3x = 169','x + 0,3 = 169','x · 0,3 = 169','x + 0,3x = 169'],'D',
  '«Su 30 %» es el 30 % del número, es decir, 0,3x.',
  ['El número es x y su 30 % es 0,3x.','Aumentado significa que se suma: x + 0,3x = 169.','Comprobación: 1,3x = 169, entonces x = 130.'],
  ['Representa una disminución de 30 %.','Suma 0,3 unidades, no el 30 % del número.','Es el 30 % del número, sin sumarlo.'])
 O(31,'2.1-2','Ángulo exterior expresado con letras',
  ['La siguiente figura corresponde a un triángulo en el que se destacan algunos de sus ángulos:',
   T.lienzo(400,250,'Triángulo con ángulos interiores a arriba, b abajo a la izquierda y c abajo a la derecha. Afuera, m rodea el vértice de b y n es el ángulo entre un lado y la prolongación de la base junto a c.',
    `<g stroke-dasharray="4 5">${T.circulo([76,190],54,{color:gris,ancho:1.8})}${T.linea([302,198],[372,198],{color:gris})}<path d="M268 160A50 50 0 0 1 346 198" fill="none" stroke="${gris}" stroke-width="1.8"/></g>`+T.poligono([[162,40],[100,198],[302,198]])+letra(166,78,'a')+letra(121,190,'b')+letra(262,190,'c')+letra(80,195,'m')+letra(313,184,'n')),
   'Considerando que en todo triángulo la medida de cada ángulo exterior es igual a la suma de los ángulos interiores no adyacentes, ¿cuál de las siguientes opciones expresa algebraicamente esta propiedad en el ángulo anterior?'],
  ['a + b = n','a + b = m','c + b = n','c + a = m'],'D',
  'El ángulo exterior junto a un vértice es igual a la suma de los otros dos interiores.',
  ['La clave oficial de 2024 es D. Lee m como el ángulo exterior del vértice b: sus interiores no adyacentes son a y c, así que c + a = m.','Reserva: la alternativa A también cumple la propiedad. El ángulo n es exterior al vértice c, y sus interiores no adyacentes son a y b, así que a + b = n.','La misma pregunta apareció en la forma 2021 con clave A. Además, en el dibujo m rodea casi todo el vértice. Quédate con la propiedad y no con la letra.'],
  ['Difiere de la clave de 2024, pero tu razonamiento es correcto: n es el ángulo exterior del vértice c y vale a + b. En la forma 2021 esta era la clave.','b es adyacente a m, así que no se suma para obtener m.','c es adyacente a n, así que no se suma para obtener n.'],true)
 O(32,'2.2-1','Inecuación para patos y cerdos',
  ['En una granja, la cantidad de animales entre patos (p) y cerdos (c) es menor a 56 animales. Se sabe que en la granja hay 30 cerdos menos que patos. ¿Cuál de las siguientes inecuaciones permite encontrar el número máximo de cerdos posible en la granja?'],
  ['c – 30 + c < 56','c + c + 30 > 56','c + c + 30 < 56','c – 30 + c ≥ 56'],'C',
  'Escribe la cantidad de patos usando c. ¿Hay más patos o más cerdos?',
  ['Hay 30 cerdos menos que patos, así que los patos son c + 30.','Total: c + (c + 30) < 56.','Se resuelve 2c < 26, entonces c < 13. El máximo es 12 cerdos y 42 patos, que suman 54.'],
  ['Supone que hay 30 patos menos que cerdos.','El total es menor que 56, no mayor.','Invierte la relación entre patos y cerdos, y también la desigualdad.'])
 O(33,'2.2-2','Tres pares consecutivos entre dos límites',
  ['La suma de tres números pares consecutivos es mayor que 492 y menor o igual que 534. Si denotamos por c al mayor de estos tres números, ¿cuál de las siguientes desigualdades muestra la relación descrita anteriormente?'],
  ['490 < c ≤ 532','166 < c ≤ 180','81 < c ≤ 88','162 < c ≤ 178'],'B',
  'Si el mayor es c, los otros son c − 2 y c − 4.',
  ['Suma: (c − 4) + (c − 2) + c = 3c − 6.','492 < 3c − 6 ≤ 534. Al sumar 6: 498 < 3c ≤ 540.','Al dividir por 3: 166 < c ≤ 180.'],
  ['Resta 2 a los límites, sin considerar que se suman tres números.','Con c = 88 la suma sería 84 + 86 + 88 = 258, muy lejos de 492.','A la izquierda resta 6 en vez de sumarlo y a la derecha no lo suma.'])
 O(34,'2.2-3','Ecuación con dos fracciones',
  ['¿Cuál es la solución de la siguiente ecuación {x − 1|4} − {x − 3|2} = −1?'],
  ['x = –3','x = –2','x = 6','x = 9'],'D',
  'Multiplica todos los términos por 4 y cuida el signo del segundo paréntesis.',
  ['Se multiplica todo por 4: (x − 1) − 2(x − 3) = −4.','x − 1 − 2x + 6 = −4, es decir, −x + 5 = −4.','x = 9. Comprobación: {8|4} − {6|2} = 2 − 3 = −1.'],
  ['Escribe −6 en vez de +6 al multiplicar −2 por −3.','Al reemplazar queda {−3|4} + {5|2} = {7|4}, que no es −1.','Olvida multiplicar por 4 el lado derecho.'])
 O(35,'2.3-1','Dominio y recorrido en la venta de entradas',
  ['El valor de las entradas generales al cine en la sala 2D es de $5.800 y la capacidad máxima de la sala es para 200 personas.','¿Cuál es el dominio y cuál el recorrido de la función que modela la venta de entradas y la recaudación de dinero para la sala 2D?'],
  ['El dominio corresponde al número de entradas disponibles para el cine y el recorrido al dinero recaudado por la venta de entradas de la sala 2D.','El dominio corresponde al número de entradas disponibles para la sala 2D y el recorrido al dinero recaudado por la venta de entradas al cine.','El dominio corresponde a la cantidad de entradas vendidas para el cine y el recorrido al dinero recaudado por la venta de esas entradas.','El dominio corresponde a la cantidad de entradas vendidas para la sala 2D y el recorrido al dinero recaudado por la venta de esas entradas.'],'D',
  'Revisa dos palabras en cada alternativa: vendidas o disponibles, sala 2D o cine.',
  ['La recaudación depende de las entradas vendidas, no de las disponibles.','La función se refiere solo a la sala 2D: f(x) = 5.800x.','Dominio: enteros de 0 a 200. Recorrido: los múltiplos de 5.800 desde $0 hasta $1.160.000.'],
  ['Usa entradas disponibles y de todo el cine.','Las entradas disponibles no determinan lo recaudado.','Habla de todo el cine y la función es solo de la sala 2D.'])
 O(36,'2.3-2','Variables en el cobro de una electricista',
  ['Una electricista cobra un cargo fijo de $16.000 más $2.000 por hora. ¿Cuál de las siguientes afirmaciones es verdadera?'],
  ['La variable independiente de esta situación es el cargo fijo que cobra la electricista.','La variable dependiente es el pago total que recibe la electricista.','La variable independiente es el valor que cobra la electricista por hora.','La variable dependiente es el número de horas que trabaja la electricista.'],'B',
  '¿Qué cantidad cambia libremente y cuál se calcula a partir de ella?',
  ['El pago es f(x) = 2.000x + 16.000, con x horas.','Las horas son la variable independiente.','El pago total depende de las horas, así que es la variable dependiente.'],
  ['El cargo fijo es constante. No varía.','$2.000 es la pendiente, una constante.','Las horas se eligen. Son la variable independiente.'])
 O(37,'2.3-3','Signos de los parámetros de una función afín',
  ['La siguiente gráfica muestra una función f(x) = mx + n en el plano cartesiano.',T.plano({x:[-4,4],y:[-3,4],u:32,rot:0,rectas:[[-3,2]],alt:'Recta que baja de izquierda a derecha y corta el eje y sobre el origen.'}),'¿Cuáles son los signos de los parámetros m y n, de la función f?'],
  ['m y n son positivos.','m y n son negativos.','m es negativo y n es positivo.','m es positivo y n es negativo.'],'C',
  'm indica si la recta sube o baja. n es donde corta al eje y.',
  ['De izquierda a derecha la recta baja, por lo que m es negativo.','Corta el eje y sobre el origen, por lo que n es positivo.'],
  ['Con m positivo la recta subiría.','Con n negativo cortaría el eje y bajo el origen.','Los dos signos están cambiados.'])
 O(38,'2.3-3','Función afín que corresponde al gráfico',
  ['¿Con cuál de las siguientes funciones afines se ajusta mejor al gráfico?',T.plano({x:[-2,3],y:[-1,3],u:52,rectas:[[1,1]],puntos:[[-1,0],[0,1]],alt:'Recta que pasa por los puntos (−1, 0) y (0, 1).'})],
  ['f(x) = –x + 1','f(x) = x + 1','f(x) = x – 1','f(x) = –x – 1'],'B',
  'Lee el corte con el eje y, y cuánto sube la recta cuando x avanza 1.',
  ['Corta el eje y en 1, así que n = 1.','De (−1, 0) a (0, 1) avanza 1 y sube 1, así que m = 1.','f(x) = x + 1. Comprobación: f(−1) = 0.'],
  ['Tiene el mismo corte, pero la recta bajaría.','Cortaría el eje y en −1.','Bajaría y cortaría el eje y en −1.'])

 // ---------- Geometría ----------
 O(39,'3.1-1','Medidas que forman un triángulo',
  ['¿Con cuál de las siguientes opciones de medidas de segmentos es posible construir un triángulo?'],
  ['4 cm, 3 cm y 1 cm.','20 cm, 21 cm y 2 cm.','5 cm, 5 cm y 12 cm.','8 cm, 3 cm y 3 cm.'],'B',
  'Suma los dos lados menores y compáralos con el mayor.',
  ['Se puede construir si la suma de los dos lados menores es mayor que el lado mayor.','20 + 2 = 22, que es mayor que 21.','En las otras opciones la suma es igual o menor.'],
  ['3 + 1 = 4 es igual al lado mayor. Los segmentos quedan sobre una misma línea.','5 + 5 = 10 es menor que 12. No se alcanzan a juntar.','3 + 3 = 6 es menor que 8.'])
 O(40,'3.1-3','Ejes de simetría de figuras conocidas',
  ['En el contexto de las propiedades de los polígonos, ¿cuál de las siguientes afirmaciones es correcta?'],
  ['Los triángulos isósceles tienen 3 ejes de simetría.','Los rombos poseen 2 ejes de simetría.','Los rectángulos tienen 4 ejes de simetría.','Las circunferencias de radio 3 cm tienen 2 ejes de simetría.'],'B',
  'Imagina que doblas cada figura. ¿Cuántas líneas hacen coincidir las dos mitades?',
  ['En un rombo, cada diagonal es un eje de simetría.','Tiene 2 diagonales, por lo tanto, 2 ejes.'],
  ['Tres ejes tiene el equilátero. Un isósceles que no es equilátero tiene 1.','Un rectángulo tiene 2, que pasan por los puntos medios de sus lados. Sus diagonales no son ejes.','Todo diámetro está sobre un eje. Tiene infinitos.'])
 O(41,'3.2-2','Base de un paralelogramo a partir del área',
  ['En un paralelogramo cuya área es de 15 cm^{2}, se tiene que la base mide (x + 4) cm y la altura (x – 4) cm, ¿cuál es la medida de la base?'],
  ['√31 cm.','(√31 – 4) cm.','(√31 + 4) cm.','2(√31 + 4) cm.'],'C',
  'Área es base por altura. Reconoce la suma por su diferencia. Al final, vuelve a la pregunta.',
  ['(x + 4)(x − 4) = 15, es decir, x^{2} − 16 = 15.','x^{2} = 31 y x = √31, porque la medida debe ser positiva.','La base es x + 4 = √31 + 4 cm.'],
  ['Es el valor de x. La base es x + 4.','Es la altura.','Duplica la base sin motivo. No es un perímetro ni un triángulo.'])
 O(42,'3.1-4','Ángulo que falta en un pentágono',
  ['Se tiene un pentágono irregular de ángulos α, β, γ, δ y ε. Si se sabe que α = 135°, β = 108°, γ = 83° y que α = δ, ¿cuánto mide el ángulo ε?'],
  ['34°','79°','107°','259°'],'B',
  'Los ángulos interiores de un polígono de n lados suman (n − 2) · 180°.',
  ['En un pentágono suman 3 · 180° = 540°.','Los conocidos suman 135° + 108° + 83° + 135° = 461°.','ε = 540° − 461° = 79°.'],
  ['Con 34° la suma sería 495° y debe ser 540°.','Con 107° la suma sería 568° y debe ser 540°.','Resta de 720°, que es la suma en un hexágono.'])
 {
  const V=t=>[150+100*Math.cos(t*Math.PI/180),122-100*Math.sin(t*Math.PI/180)],[C,D,E,A,B]=[90,162,234,306,18].map(V)
  O(43,'3.1-4','Ángulo entre un lado y una diagonal del pentágono',
   ['Observe la siguiente figura que muestra un polígono regular de 5 lados, en el cual se han trazado dos de sus diagonales.',T.lienzo(300,240,'Pentágono regular ABCDE con las diagonales AD y AC trazadas desde el vértice A.',T.poligono([C,D,E,A,B])+T.linea(A,D)+T.linea(A,C)+letra(C[0],C[1]-8,'C')+letra(D[0]-14,D[1]+4,'D')+letra(E[0]-10,E[1]+18,'E')+letra(A[0]+10,A[1]+18,'A')+letra(B[0]+14,B[1]+4,'B')),'¿Cuánto mide el ángulo ADC?'],
   ['36°','54°','72°','80°'],'C',
   'Cada ángulo interior mide 108°. Mira el triángulo ADE, que es isósceles.',
   ['Ángulo interior del pentágono regular: 540° : 5 = 108°.','En el triángulo ADE, los lados AE y DE son iguales. Los otros dos ángulos miden (180° − 108°) : 2 = 36°.','Ángulo ADC = 108° − 36° = 72°.'],
   ['Es el ángulo ADE, o el DAC. Falta restarlo del ángulo interior.','Es la mitad de 108°. La diagonal AD no divide el ángulo D en partes iguales.','No corresponde a los ángulos de un pentágono regular, que aquí son 36°, 72° y 108°.'])
 }
 {
  const u=44,P=(a,b)=>[36+a*u*1.05,24+b*u*1.5],s=[[[1,0],[1,1],[0,1]],[[1,0],[2,0],[1,1]],[[4,0],[4,1],[3,1]],[[1,1],[3,2],[1,2]],[[3,1],[4,1],[3,2]],[[1,2],[3,2],[3,3]]]
  O(44,'3.2-4','Región sombreada en un rectángulo dividido',
   ['Observe la siguiente figura:',T.lienzo(256,246,'Rectángulo ABCD dividido en 4 columnas y 3 filas. Hay seis triángulos sombreados: cuatro ocupan medio rectángulo pequeño y dos ocupan medio rectángulo doble. P y Q están sobre la línea que separa la segunda y la tercera fila, y R está en la base.',
    s.map(t=>T.poligono(t.map(q=>P(...q)),{relleno:'#aebbdc',color:gris,ancho:1})).join('')+[0,1,2,3,4].map(i=>T.linea(P(i,0),P(i,3),{ancho:i%4?1:2})).join('')+[0,1,2,3].map(i=>T.linea(P(0,i),P(4,i),{ancho:i%3?1:2})).join('')+
    letra(24,20,'D')+letra(234,20,'C')+letra(22,P(0,2)[1]+5,'P')+letra(P(1,2)[0]-9,P(1,2)[1]-5,'Q')+letra(24,240,'A')+letra(P(3,3)[0],240,'R')+letra(234,240,'B'),300),
    'El rectángulo ABCD está dividido en 12 rectángulos congruentes entre sí. Si los segmentos trazados en el interior corresponden a diagonales de los distintos rectángulos que se forman, ¿cuál de las siguientes afirmaciones es verdadera respecto del área de la región sombreada?'],
   ['Es tres veces el área de ABCD.','Es igual al área de ARQP.','Es un medio del área no sombreada.','Es menor al área de ABQP.'],'C',
   'Usa un rectángulo pequeño como unidad. Cada diagonal deja sombreada la mitad.',
   ['Cuatro triángulos ocupan medio rectángulo cada uno: 4 · {1|2} = 2.','Dos triángulos ocupan la mitad de un rectángulo doble: 2 · 1 = 2.','Sombreado: 4 de 12. Sin sombrear: 8. Como 4 es la mitad de 8, la afirmación C es verdadera.'],
   ['La región está dentro de ABCD. No puede ser mayor.','ARQP es un trapecio de {3 + 1|2} = 2 rectángulos y lo sombreado son 4.','ABQP mide {4 + 1|2} = 2,5 rectángulos, menos que los 4 sombreados.'])
 }
 {
  const L=84,x=40,y=26,s=[[x,y],[x+L,y],[x,y+L],[x+L,y+L]],r=L/2,b='#aebbdc'
  const w=d=>`<path d="${d}" fill="#fff" stroke="${tinta}" stroke-width="1.6"/>`
  O(45,'3.2-4','Cuadrado con cuatro semicírculos sin sombrear',
   ['En la figura se observa un cuadrado ABCD de lado 10 cm, el cual está dividido en cuatro cuadrados congruentes entre sí. Además, dentro de cada uno de ellos se encuentra inscrita una semicircunferencia.',
    T.lienzo(248,226,'Cuadrado dividido en cuatro cuadrados iguales y sombreados. En cada uno hay un semicírculo blanco cuyo diámetro es un lado completo del cuadrado pequeño.',s.map(([a,c])=>`<rect x="${a}" y="${c}" width="${L}" height="${L}" fill="${b}" stroke="${tinta}" stroke-width="1.6"/>`).join('')+
     w(`M${x} ${y}A${r} ${r} 0 0 0 ${x+L} ${y}z`)+w(`M${x+L} ${y}A${r} ${r} 0 0 1 ${x+L} ${y+L}z`)+w(`M${x} ${y+2*L}A${r} ${r} 0 0 1 ${x+L} ${y+2*L}z`)+w(`M${x+L} ${y+L}A${r} ${r} 0 0 0 ${x+2*L} ${y+L}z`)+letra(28,24,'A')+letra(220,24,'D')+letra(28,206,'B')+letra(220,206,'C'),300),
    '¿Cuál es el área de la región ennegrecida?'],
   ['(100 – 12,5π) cm^{2}.','(100 – 5π) cm^{2}.','(100 – 10π) cm^{2}.','(100 – 50π) cm^{2}.'],'A',
   'Cuatro semicírculos iguales forman dos círculos. ¿Cuál es su radio?',
   ['El cuadrado mide 10 · 10 = 100 cm².','Cada cuadrado pequeño tiene lado 5 cm, así que el radio es 2,5 cm.','Cuatro semicírculos son dos círculos: 2 · π · 2,5^{2} = 12,5π.','Área sombreada: (100 − 12,5π) cm².'],
   ['Cuatro semicírculos de radio 2,5 cm suman 12,5π cm², no 5π.','10π es la suma de las longitudes de los cuatro arcos. Usa la fórmula del perímetro.','Usa 5 cm como radio. Esa es la medida del diámetro.'])
 }
 O(46,'3.2-2','Aumento de 10 % en las medidas de un corral',
  ['Un granjero tiene un corral de gallinas de forma rectangular. Si para aumentar la capacidad del corral, el granjero decide aumentar todas sus medidas en un 10 %, ¿qué sucede con el perímetro y el área delimitados por este corral?'],
  ['Tanto el perímetro como el área aumentan en un 21 %.','Tanto el perímetro como el área aumentan en un 40 %.','El perímetro aumenta en un 10 % y el área en un 21 %.','El perímetro aumenta en un 10 % y el área en un 40 %.'],'C',
  'Prueba con un corral de 10 m por 10 m.',
  ['Perímetro nuevo: 2(1,1a + 1,1b) = 1,1 · 2(a + b). Aumenta 10 %.','Área nueva: 1,1a · 1,1b = 1,21ab. Aumenta 21 %.','Con 10 por 10: el perímetro pasa de 40 a 44 y el área de 100 a 121.'],
  ['El perímetro es una longitud y solo se multiplica por 1,1.','Suma 10 % por cada uno de los cuatro lados.','El perímetro está bien, pero el área se multiplica por 1,1 dos veces.'])
 O(47,'3.2-3','Figura con más de dos ejes de simetría',
  ['¿Cuál de las siguientes figuras geométricas tiene más de dos ejes de simetría?'],
  ['Cuadrado.','Rombo.','Rectángulo.','Trapecio.'],'A',
  'Cuenta los ejes que pasan por vértices y los que pasan por puntos medios.',
  ['El cuadrado tiene 4 ejes: sus 2 diagonales y las 2 rectas que unen puntos medios de lados opuestos.','Por eso reúne los ejes del rombo y los del rectángulo.'],
  ['Tiene 2, sus diagonales.','Tiene 2, los que pasan por los puntos medios.','Tiene a lo más 1, si es isósceles.'])
 {
  const X=v=>30+v*1.2,y1=36,y2=148,E=[X(0),y2],A=[X(94),y2],F=[X(186+0),y2],B=[X(280),y2],D=[X(94),y1],C=[X(280),y1]
  O(48,'3.2-1','Rectángulo y paralelogramo de igual base y altura',
   ['En la figura adjunta, ABCD es un rectángulo y EFCD un paralelogramo, con E y F pertenecientes a la recta AB, además, los segmentos EA y FB son congruentes.',T.lienzo(396,180,'Rectángulo ABCD y paralelogramo EFCD, que comparten el lado superior DC. E está a la izquierda de A y F está entre A y B.',T.poligono([E,F,C,D],{relleno:'#aebbdc88'})+T.poligono([A,B,C,D])+T.linea(E,B)+[[E,'E',0,20],[A,'A',0,20],[F,'F',0,20],[B,'B',0,20],[D,'D',0,-9],[C,'C',0,-9]].map(([q,t,dx,dy])=>letra(q[0]+dx,q[1]+dy,t)).join('')),'¿Cuál de las siguientes afirmaciones es verdadera?'],
   ['Perímetro EFCD = Perímetro ABCD.','Área EFCD = Área ABCD.','Área EAD < Área FBC.','Área AFCD = 4 · Área FBC.'],'B',
   'Compara la base y la altura de las dos figuras.',
   ['Las dos figuras comparten la base DC.','También tienen la misma altura, AD.','El área de ambas es base · altura, así que son iguales. El triángulo FBC se puede trasladar hasta EAD.'],
   ['El lado ED es una hipotenusa y mide más que AD. El perímetro del paralelogramo es mayor.','Los triángulos EAD y FBC son congruentes. Sus áreas son iguales.','Depende de las medidas. Con los datos no se puede asegurar.'])
 }
 {
  const pt=(c,t,r=58)=>[c[0]+r*Math.cos(t*Math.PI/180),c[1]-r*Math.sin(t*Math.PI/180)],c1=[82,88],c2=[318,120],an={A:115,B:138,C:245,D:270,E:-27,F:27},im={A:'I',B:'J',C:'K',D:'L',E:'G',F:'H'}
  const g=(c,giro)=>{const q=Object.values(an).map(t=>pt(c,t+giro)),r=(a,b)=>T.linea(pt(c,an[a]+giro),pt(c,an[b]+giro));return T.poligono(q,{relleno:'#aebbdc66',color:'none'})+T.circulo(c,58)+r('A','F')+r('B','C')+r('D','E')+Object.entries(an).map(([k,t])=>{const z=pt(c,t+giro,73);return letra(z[0],z[1]+5,giro?im[k]:k,{size:14})}).join('')}
  O(49,'3.3-1','Elementos que conserva una rotación de 180°',
   ['En la siguiente figura se observa una rotación de 180° en sentido horario a la circunferencia y sus elementos que está al lado izquierdo, con respecto al punto O.',T.lienzo(400,204,'Dos circunferencias iguales con el punto O entre ellas. La izquierda tiene los puntos A, B, C, D, E y F con las cuerdas AF, BC y DE. La derecha es su imagen girada en 180 grados, con los puntos I, J, K, L, G y H.',g(c1,0)+g(c2,180)+T.punto([200,104],{r:3.5,color:tinta})+letra(200,126,'O')),'De acuerdo con lo anterior, ¿cuál de las siguientes afirmaciones es correcta?'],
   ['La medida del arco AD es mayor que la medida del arco IG.','La medida del arco AF es igual que la medida del arco IH.','El triángulo FDE es congruente con el triángulo GLH.','Las cuerdas BC y KJ no son paralelas.'],'B',
   'Escribe qué punto es la imagen de cada uno: A pasa a I, F pasa a H…',
   ['Con el giro de 180°: A → I, B → J, C → K, D → L, E → G y F → H.','El arco AF tiene como imagen el arco IH. La rotación conserva las medidas, así que son iguales.','Reserva: en C los triángulos tienen los mismos vértices imagen, pero mal ordenados. FDE corresponde a HLG. En A los arcos no son correspondientes y el giro no permite compararlos, aunque en el dibujo AD se ve algo mayor.'],
   ['La imagen del arco AD es el arco IL, no IG. El giro no entrega esa comparación.','Al nombrar triángulos congruentes importa el orden. FDE es congruente con HLG.','En una rotación de 180°, cada segmento queda paralelo a su imagen.'],true)
 }
 {
  const A=[[-69,-36],[-104,0],[-89,50],[-34,34],[-69,17]],P=f=>A.map(([a,b])=>[180+f*a*1.4,96+f*b*1.4])
  O(50,'3.3-2','Transformación que lleva una figura en otra',
   ['La figura B se obtiene al aplicar una transformación isométrica a la figura A.',T.lienzo(360,192,'Figura A de cinco lados a la izquierda del punto O. La figura B está a la derecha, a la misma distancia de O y dada vuelta por completo.',T.poligono(P(1))+T.poligono(P(-1))+letra(66,122,'A')+letra(294,78,'B')+T.punto([180,96],{r:3.5,color:tinta})+letra(180,118,'O')),'¿Cuál de las siguientes opciones contiene la transformación isométrica que hace posible dicha transformación?'],
   ['Una rotación de 180° en sentido horario.','Una simetría axial respecto de una recta que pase por el punto O.','Una rotación de 180° en sentido antihorario.','Una simetría central con respecto al punto O.'],'D',
   'Une un vértice de A con su imagen. ¿Por dónde pasa el segmento?',
   ['Al unir cada vértice con su imagen, todos los segmentos pasan por O y O queda en la mitad.','Esa es la definición de simetría central con respecto a O.','Equivale a una rotación de 180° con centro en O. Las alternativas A y C no indican el centro, así que la descripción queda incompleta.'],
   ['Falta el centro. Sin él, la rotación no queda determinada.','Una simetría axial dejaría la figura como en un espejo. Aquí conserva la orientación.','Falta el centro. Además, girar 180° en un sentido o en el otro da lo mismo, por lo que A y C no se distinguen.'])
 }
 O(51,'3.3-3','Traslación en una obra de arte',
  ['¿En cuál de las siguientes imágenes se presenta una traslación?','En el cuadernillo las alternativas son imágenes. Aquí se describen. Puedes verlas en el enlace al cuadernillo que aparece al responder.'],
  ['Escher, «Lucht en water» (1938). Aves arriba y peces abajo, repetidos en filas con la misma orientación.','Naipe de la baraja Bicycle (2012). Un rey de trébol cuya mitad inferior es la superior dada vuelta.','Escher, «Circle Limit I» (1958). Peces que se repiten alrededor del centro de un círculo y se achican hacia el borde.','Suárez, ilustración sin título. Triángulos que se repiten a la izquierda y a la derecha como en un espejo.'],'A',
  'En una traslación la figura se desliza. No gira, no se refleja y no cambia de tamaño.',
  ['En la obra de las aves y los peces, figuras semejantes se repiten desplazadas y con la misma orientación. Esa es la idea de una traslación.','En las otras se reconocen un giro de 180°, giros en torno a un centro y reflexiones.'],
  ['La mitad inferior es la superior girada en 180°. Es una simetría central.','Las figuras giran en torno al centro y cambian de tamaño.','Hay reflexiones respecto de un eje vertical y uno horizontal.'])

 // ---------- Datos y azar ----------
 {
  const d=[[10,10],[15,23],[20,41],[25,61],[30,78],[35,91],[40,100]],X=v=>46+v*7.8,Y=v=>232-v*1.75
  O(52,'4.1-1','Lectura de una ojiva porcentual',
   ['En la ojiva de la figura adjunta se muestra la distribución de los puntajes de 150 estudiantes en una prueba, donde los intervalos del gráfico son de la forma [a, b[, excepto el último que es de la forma [c, d].',
    T.lienzo(410,284,'Gráfico de frecuencia porcentual acumulada según puntaje. Puntos: 10 con 10, 15 con 23, 20 con 41, 25 con 61, 30 con 78, 35 con 91 y 40 con 100.',T.texto(4,16,'Frecuencia porcentual acumulada',{anchor:'start',size:13,fill:gris})+[0,20,40,60,80,100].map(v=>T.linea([46,Y(v)],[400,Y(v)],{color:v?'#dfe5f0':gris,ancho:v?1:1.5})+T.texto(38,Y(v)+4,v,{anchor:'end',size:12.5,fill:gris,w:450})).join('')+[0,10,20,30,40].map(v=>T.texto(X(v),252,v,{size:12.5,fill:gris,w:450})).join('')+T.texto(398,276,'Puntaje obtenido',{anchor:'end',size:13,fill:gris})+`<polyline points="${d.map(([a,b])=>X(a)+','+Y(b)).join(' ')}" fill="none" stroke="${azul}" stroke-width="3"/>`+d.map(([a,b])=>T.punto([X(a),Y(b)],{r:4})+T.texto(X(a)-9,Y(b)-7,b,{size:13,w:700,anchor:'end'})).join('')),
    '¿Cuál de las siguientes afirmaciones es siempre verdadera?'],
   ['El intervalo modal es [35, 40].','Existen 9 estudiantes que obtuvieron más de 35 puntos.','El 20 % de las personas encuestadas tiene entre 20 y 50 puntos.','Existen 100 estudiantes que obtuvieron 40 puntos.'],'C',
   'El gráfico acumula porcentajes. Para saber cuántos hay en un intervalo, resta dos valores seguidos.',
   ['Entre 20 y 25 puntos: 61 % − 41 % = 20 %.','Es también el intervalo con mayor frecuencia, es decir, el modal.','Reserva: la clave es C, pero el cuadernillo dice «entre 20 y 50 puntos». El dato calza con «entre 20 y 25». Desde 20 puntos en adelante hay 100 % − 41 % = 59 %. Todo indica un error de imprenta.'],
   ['Ese intervalo tiene 100 − 91 = 9 %. El mayor es de 20 a 25 puntos, con 20 %.','Es el 9 % de 150, cerca de 13 o 14 estudiantes. El eje está en porcentaje.','El 100 significa que el 100 % obtuvo 40 puntos o menos.'],true)
 }
 O(53,'4.1-2','Promedio de naranjas por cajón',
  ['En una bodega se guardan 60 cajones con naranjas. 40 de estos cajones tienen en promedio 19 naranjas cada uno y los 20 cajones restantes tienen 25 naranjas cada uno. ¿Cuántas naranjas tienen en promedio los cajones de la bodega?'],
  ['21 naranjas.','22 naranjas.','25 naranjas.','No se puede determinar con la información dada.'],'A',
  'Los dos grupos no tienen la misma cantidad de cajones. Busca el total de naranjas.',
  ['Total: 40 · 19 + 20 · 25 = 760 + 500 = 1.260 naranjas.','Promedio: 1.260 : 60 = 21 naranjas por cajón.'],
  ['Promedia 19 y 25 como si los grupos fueran iguales.','Es el promedio del grupo menor.','Con el promedio y la cantidad de cajones se obtiene el total de cada grupo.'])
 O(54,'4.1-3','Indicador para rediseñar juegos infantiles',
  ['Un recinto de eventos infantiles está planificando rediseñar la oferta de juegos disponibles para sus asistentes. ¿Cuál es el indicador estadístico más adecuado para considerar al momento de realizar el diseño de las remodelaciones y ajustes necesarios?'],
  ['Promedio de edad.','Rango de edad.','Moda de edad.','Mediana de edad.'],'B',
  'Los juegos deben servir para todos los asistentes, no solo para la edad típica.',
  ['El recinto necesita saber desde qué edad y hasta qué edad van los niños.','El rango describe esa amplitud, a partir de la menor y la mayor edad.','La moda parece razonable, pero dejaría fuera a quienes no tienen la edad más frecuente.'],
  ['Un promedio de 6 años puede venir de niños de 6 o de niños de 2 y de 10.','Muestra la edad más frecuente y no a los demás asistentes.','Indica el centro, pero no qué tan distintas son las edades.'])
 O(55,'4.1-4','Población de un estudio sobre textos escolares',
  ['En una comuna del sur de Chile, se necesita saber el uso de los textos escolares entre las y los estudiantes de Enseñanza Básica de sus establecimientos municipales. Para esto, se encuesta a estudiantes de Enseñanza Básica de 15 establecimientos municipales de la comuna.','¿Cuál de las siguientes opciones describe a la población de este estudio?'],
  ['Estudiantes de establecimientos presentes en la comuna.','Estudiantes encuestados de 15 establecimientos municipales de la comuna.','Estudiantes de Enseñanza Básica de establecimientos municipales de la comuna.','Estudiantes de Enseñanza Básica que usan textos escolares.'],'C',
  'La población es todo el grupo sobre el que se quiere saber. Búscalo en la primera oración.',
  ['Se quiere conocer el uso de textos entre estudiantes de Básica de los establecimientos municipales de la comuna.','Ese grupo completo es la población.','Los encuestados de los 15 establecimientos son la muestra.'],
  ['Es demasiado amplio. Incluye enseñanza media y establecimientos no municipales.','Es la muestra.','Usar textos es lo que se quiere averiguar, no lo que define al grupo.'])
 O(56,'4.1-4','Diferencia entre población y muestra',
  ['¿Cuál de las siguientes afirmaciones es verdadera respecto a una población y una muestra de esta?'],
  ['La característica medible de la muestra se llama parámetro.','El conjunto de todos los elementos sobre los cuales se desea inferir corresponde a la población.','La población se analiza mediante diferentes estadísticos.','El tamaño de la muestra puede ser mayor al tamaño de la población.'],'B',
  'Asocia: población con parámetro, muestra con estadístico.',
  ['La población es el conjunto completo sobre el que se quiere concluir.','La muestra es una parte de ella. Sus medidas, los estadísticos, sirven para estimar los parámetros de la población.'],
  ['El parámetro describe a la población. En la muestra se llama estadístico.','Los estadísticos se calculan con la muestra.','La muestra es una parte de la población. No puede ser mayor.'])
 O(57,'4.2-1','Casos favorables con un dado cargado',
  ['En un experimento se lanzará un dado cargado, de modo que la probabilidad de obtener 5 es el doble de la probabilidad de obtener cualquier otro número.','¿Cuántos casos favorables posee el evento «obtener un número 5 o 3»?'],
  ['3','15','2','7'],'A',
  'Imagina una bolsa con papeles igual de probables. El 5 debe estar en dos papeles.',
  ['Para que todos los casos sean igual de probables, el 5 se cuenta dos veces: 1, 2, 3, 4, 5, 5 y 6.','Son 7 casos en total.','Favorables: 5, 5 y 3. Son 3, y la probabilidad es {3|7}.'],
  ['Multiplica 5 por 3. El evento no es un producto.','Sería correcto si el dado no estuviera cargado.','Es la cantidad total de casos.'])
 O(58,'4.2-4','Probabilidad desde una frecuencia acumulada',
  ['En una prueba de Matemática, realizada a un octavo básico, se obtuvo la siguiente información con respecto a las notas de las y los estudiantes.',[['Nota','Frecuencia acumulada'],['2,0','3'],['3,0','9'],['4,0','19'],['5,0','23'],['6,0','30'],['7,0','32']],'Al elegir un o una estudiante al azar, ¿cuál es la probabilidad de que haya tenido una nota 5,0 en la prueba?'],
  ['{7|8}','{23|32}','{1|8}','{19|32}'],'C',
  'La tabla acumula. ¿Cuántos se agregaron al pasar de 4,0 a 5,0?',
  ['Con nota 5,0 hay 23 − 19 = 4 estudiantes.','El total es el último valor acumulado, 32.','Probabilidad: {4|32} = {1|8}.'],
  ['Es la probabilidad de no tener un 5,0.','Usa la frecuencia acumulada. Son todos los que tienen 5,0 o menos.','Son los que tienen 4,0 o menos.'])
 O(59,'4.2-4','Probabilidad a partir de votos',
  ['Una familia de 6 integrantes escoge su destino vacacional escribiendo en un papel el lugar al que cada uno quiere ir, con opciones delimitadas, y poniendo cada papel dentro de una bolsa negra para elegir uno al azar. El siguiente pictograma muestra cuántos integrantes de la familia escogieron cada uno de los destinos posibles:',[['Destino','Votos'],['Un mes en la casa de los abuelos en la playa','1'],['Un mes en la cabaña de los tíos en el norte','0'],['Tres semanas en el hostel de la prima en el lago','1'],['Dos semanas arrendando una casa en el Sur','2'],['Cuatro días y tres noches en Bariloche','0'],['Un fin de semana en Brasil','1'],['Dos semanas en la playa en una pensión con desayuno incluido','1']],'¿Cuál es la probabilidad de que el destino que elijan corresponda a un alojamiento de algún pariente de la familia?'],
  ['{1|2}','{1|3}','{2|5}','{3|7}'],'B',
  'Lo que se saca de la bolsa son papeles. Cuenta votos, no destinos.',
  ['Alojamientos de parientes: abuelos con 1 voto, tíos con 0 y prima con 1.','Son 2 papeles favorables de un total de 6.','Probabilidad: {2|6} = {1|3}.'],
  ['Serían 3 papeles de 6. Hay tres destinos de parientes, pero el de los tíos no tiene votos.','Divide por los 5 destinos que recibieron votos, no por los 6 papeles.','Cuenta 3 destinos de parientes entre los 7 posibles, sin mirar los votos.'])
 O(60,'4.2-3','Ordenar personas en un vehículo',
  ['En un vehículo que tiene 4 asientos disponibles viajan 4 personas. Si solo una de ellas sabe manejar, ¿de cuántas formas se pueden ordenar?'],
  ['24','6','4','120'],'B',
  'Parte por el asiento que tiene una condición: el del conductor.',
  ['El asiento del conductor tiene 1 posibilidad.','Los otros tres asientos se ocupan de 3 · 2 · 1 = 6 formas.','Total: 1 · 6 = 6.'],
  ['Es 4 · 3 · 2 · 1. Supone que cualquiera puede manejar.','Cuenta asientos o personas, no formas de ordenarlas.','Es 5 · 4 · 3 · 2 · 1. Solo hay 4 personas.'])
}
