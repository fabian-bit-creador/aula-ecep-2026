'use strict'
// Lenguaje y Comunicación de Educación Básica: pauta comentada de la forma 2024 (código 63).
// Aquí NO se copian enunciados, lecturas ni alternativas: el cuadernillo incluye obras de terceros con derechos vigentes.
// Cada entrada indica dónde leer la pregunta en el PDF oficial, qué pide, y explica la clave con palabras propias.
// L(número, indicador, página del PDF, tema, qué pide, clave, pista, pasos, por qué falla cada alternativa en orden, con reservas)
{
 const L=(ref,ind,pag,topic,pide,key,hint,steps,errores,caution)=>{
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  bank.push({subject:63,anio:2024,ref,ind,pag,consulta:true,src:'2024',id:'Lenguaje 2024 · P'+ref,d:'D'+ind[0],topic,raw:[pide],blocks:[pide],opts:[...'ABCD'].map(l=>'Alternativa '+l),key,hint,steps,exp:steps.join(' '),why,...(caution?{caution:true}:{})})
 }

 // ---------- Enseñanza-aprendizaje ----------
 L(1,'3.1-1',4,'Explicar por qué actúa un personaje','Pide la actividad que permite explicar las actitudes de los personajes a partir de sus motivaciones y de lo que viven.','B',
  'Subraya la relación que pide el objetivo: conducta y motivo.',
  ['El objetivo une dos cosas: lo que el personaje hace y por qué lo hace.','La B parte de los rasgos psicológicos y exige que den cuenta del comportamiento. Esa es la relación pedida.'],
  ['Ordena los hechos. Muestra qué ocurre, pero no por qué el personaje reacciona así.','Mira el ambiente, que es solo una parte de la situación, y deja fuera las motivaciones.','Pide un juicio sobre costumbres e identificación del lector. Es otro objetivo.'])
 L(2,'3.1-1',4,'Un objetivo con dos partes','Pide la estrategia que cubre completo un objetivo: comparar textos de distintos autores y justificar una preferencia.','D',
  'Fíjate en la palabra «totalidad». El objetivo tiene dos acciones.',
  ['La primera acción es comparar y la segunda, justificar cuál se prefiere.','La D pide comentar los atributos que llevan a escoger una de las obras relacionadas: compara y justifica.'],
  ['Registra semejanzas. Falta la preferencia.','Registra diferencias. Falta la preferencia.','Se queda en los elementos formales y tampoco pide elegir.'])
 L(3,'3.1-1',5,'Características que mueven la historia','Pide la estrategia para explicar características físicas y psicológicas de los personajes que influyen en el relato.','C',
  'Busca la actividad que muestra cómo son los personajes a lo largo de la historia.',
  ['El objetivo pide vincular cómo es el personaje con el desarrollo de la historia.','La C registra sus cambios en el tiempo: une características y avance del relato.','Reserva: la D también trabaja actitudes a lo largo del relato y podría defenderse. La pauta oficial marca C.'],
  ['Se limita a los sentimientos del protagonista al comienzo del conflicto.','Es un instrumento para evaluar interacciones, no una estrategia para explicar características.','Resume acciones y actitudes. Es la más cercana, pero ordena lo que hacen más que cómo son.'],true)
 L(4,'3.1-3',5,'Planificar una carta','Pide la actividad que corresponde a la etapa de planificación en un proyecto de escritura de cartas.','C',
  'Planificar es decidir para quién, para qué y qué se dirá.',
  ['Una carta se define por su destinatario y su propósito.','La C los fija antes de redactar, junto con lo que se incluirá.'],
  ['Conversar el tema motiva, pero no organiza el texto.','Leer un borrador es parte de la revisión.','La encuesta reúne información de otros. El proyecto parte de los intereses de los estudiantes y falta decidir cómo será la carta.'])
 L(5,'3.1-4',6,'Preguntas para argumentar','Pide el par de preguntas que lleva a plantear y argumentar un punto de vista sobre un cantar de gesta.','A',
  'Argumentar exige dos cosas: tomar una postura y dar razones.',
  ['La primera pregunta de la A pide una valoración personal.','La segunda pide el porqué. Postura y razón forman un argumento.'],
  ['Pide inferir una actitud y probarla con el texto. Es comprensión.','Pide una causa que está en el texto y luego imaginar una conducta, sin fundamentarla.','Pide inferir una característica del héroe a partir de una acción.'])
 L(6,'3.1-5',7,'Decidir si una fuente sirve','Pide la actividad que modela la etapa en que se determina la utilidad de lo encontrado en una investigación.','C',
  'Ubica la etapa: ya tienen tema y ya encontraron fuentes. ¿Qué falta?',
  ['Los estudiantes ya reúnen antecedentes. Ahora deben decidir cuáles les sirven.','La C muestra cómo aplicar criterios para evaluar la información. Es la etapa descrita.'],
  ['Corresponde al final, cuando se comunican los resultados.','Corresponde al registro, después de seleccionar.','Corresponde a la búsqueda, que ya hicieron.'])
 L(7,'3.1-5',7,'Después de consultar varias fuentes','Pide la actividad pertinente cuando el curso ya indagó en varias fuentes sobre la época de una novela.','C',
  'Mira qué hicieron ya y qué tema investigaron.',
  ['La búsqueda está hecha. Corresponde organizar lo encontrado.','La C entrega un modelo de reporte que sistematiza información de varias fuentes.'],
  ['Trata de seleccionar información, y sobre el autor. El tema es la época.','La plantilla reúne datos de la obra, no de su época.','Las impresiones personales no ordenan información.'])
 L(8,'3.1-6',8,'Explicar qué es lo implícito','Pide la mejor respuesta para una estudiante que no sabe qué significa «información implícita».','C',
  'Una buena respuesta es correcta y además se entiende a esa edad.',
  ['La C usa una situación cotidiana: la acción se ve y la razón se deduce.','Distingue lo explícito de lo implícito y nombra la habilidad: inferir.'],
  ['Define un término como lo contrario del otro y agrega un error: lo explícito no siempre es lo principal.','Es una definición abstracta que no aclara la duda.','Confunde lo implícito con lo que falta en el texto.'])
 L(9,'3.1-7',8,'Leer por gusto','Pide el recurso que ayuda a elegir textos según las preferencias personales y a fomentar la lectura recreativa.','D',
  'El objetivo no es analizar: es elegir y querer leer más.',
  ['Las preferencias se conocen cuando se comparten.','La D permite recomendar y encontrar libros según el gusto de cada uno.'],
  ['Elige por época y autor, no por preferencia.','Analiza el mundo narrado de un libro que ya leyeron.','Entrega contexto histórico. No ayuda a elegir qué leer.'])
 L(10,'3.1-8',9,'Nervios antes de exponer','Pide la medida adecuada para un estudiante que se pone nervioso al exponer ante su curso.','D',
  'El apoyo debe facilitar la exposición sin quitarla.',
  ['El objetivo sigue siendo exponer ante una audiencia.','Las preguntas de la D le dan una estructura por subtema. Lo orientan y mantienen la tarea.'],
  ['Quita la audiencia, que es parte del objetivo.','Cambia la exposición por un trabajo escrito.','Leer en voz alta no es exponer. Tampoco ayuda a superar la dificultad.'])
 L(11,'3.2-1',9,'Escribir sin copiar','Pide el conocimiento previo necesario para escribir un artículo que combine fuentes sin usar sus mismas palabras.','A',
  'El dato decisivo está al final del objetivo.',
  ['El objetivo exige presentar la información con otras palabras.','Eso es parafrasear, como indica la A.'],
  ['Resumir acorta, pero se puede hacer copiando frases.','Evaluar los datos permite elegirlos, no reformularlos.','Registrar es anotar lo que se encontró.'])
 L(12,'3.2-2',10,'«Le» no es sujeto','Pide el contenido que conviene reforzar con un estudiante que cree que el pronombre «le» cumple la función de sujeto.','B',
  'Pregunta por el verbo: ¿a quién le robaron?',
  ['El estudiante reconoce bien el pronombre y su referente.','Falla en la función: «le» señala a quien recibe la acción. Es complemento indirecto, como indica la B.'],
  ['Los verbos pronominales no intervienen en la oración analizada.','El núcleo del predicado es el verbo. No es lo que confundió.','Ya distingue que «le» es átono.'])
 L(13,'3.2-2',11,'Él, él y él','Pide reconocer la dificultad que muestra un borrador que repite muchas veces el mismo pronombre.','C',
  'Cuenta cuántas veces aparece «él» y si siempre se sabe quién es.',
  ['El pronombre se repite en casi todas las oraciones y al final también podría señalar al profesor.','Falla la forma de volver a nombrar al personaje: es la correferencia, alternativa C.'],
  ['El registro es adecuado para una noticia escolar.','Es verdadera, pero muy general. La correferencia es el mecanismo de cohesión que falla.','Los verbos concuerdan con sus sujetos.'])
 L(14,'3.3-1',11,'Releer mientras se escribe','Pide el indicador que muestra que los estudiantes releen lo que van escribiendo.','B',
  '¿Qué marca en la hoja prueba que volvieron a leer?',
  ['Quien relee detecta lo que falta.','La B deja esa huella: marcan ideas incompletas que deben desarrollar.'],
  ['Compara el texto con el plan. Es otra tarea y no exige releer durante la escritura.','Relee un compañero, no quien escribe.','Precisar el vocabulario se puede hacer sin releer todo.'])
 L(15,'3.3-1',12,'La progresión temática','Pide el desempeño que muestra una progresión temática en una disertación.','D',
  'Progresión: un tema central que avanza por partes relacionadas.',
  ['Hay progresión cuando el tema se divide y cada parte se conecta con la siguiente.','La D describe eso: subtemas relacionados entre sí a partir de un tema central.'],
  ['Une temas y ejemplos, pero no dice cómo avanza la exposición.','Se limita a una sola relación: causas y efectos.','El uso de conectores es cohesión. Puede haber conectores sin progresión.'])
 L(16,'3.3-2',13,'La visión de mundo en una epopeya','Pide la tarea que evalúa si los estudiantes reconocen la visión de mundo en un fragmento épico.','D',
  'La visión de mundo es lo que una cultura cree sobre la vida, la muerte o el honor.',
  ['El fragmento describe un rito funerario.','La D pide explicar qué concepción de la muerte muestra ese rito. Eso es visión de mundo.'],
  ['Pregunta por la decisión de un personaje.','Pide la opinión del estudiante.','Pregunta por los rasgos del héroe, otro contenido de la unidad.'])
 L(17,'3.3-3',14,'Retroalimentar con preguntas','Pide la interacción que mejor retroalimenta a una estudiante que confundió una figura literaria.','D',
  'Compara quién piensa en cada alternativa: ¿la docente o la estudiante?',
  ['La D parte por pedir la razón de la respuesta. Así se conoce el error.','Luego orienta con una pregunta y al final confirma el concepto.'],
  ['Trabaja la figura equivocada y no la lleva a la correcta.','Explica y pregunta si quedó claro. No obtiene evidencia de que lo comprendió.','Entrega definiciones y ejemplos sin considerar lo que ella pensó.'])
 L(18,'3.3-3',15,'Encontrar la tesis','Pide la interacción que ayuda a un estudiante que confundió la postura del autor con un hecho.','B',
  'Busca la secuencia: aclarar la idea, volver al texto y decirlo con palabras propias.',
  ['La B pregunta qué entiende por postura y la vincula con una opinión.','Después lo hace volver al texto, ubicarla y expresarla. Él corrige su error.'],
  ['Cambia de tarea: escribir su postura en vez de reconocer la del autor.','La docente entrega la respuesta y pasa a los argumentos.','Expone el error ante el curso y también entrega la respuesta.'])

 // ---------- Lectura: textos literarios ----------
 L(19,'1.1-1',16,'Zeus y Europa','Pide reconocer la forma narrativa de un relato sobre el rapto de Europa.','D',
  'Mira quiénes actúan y si hay un héroe o un lugar histórico.',
  ['Los personajes son dioses y seres sobrenaturales de la tradición griega.','Es un relato mítico: la clave es D.'],
  ['La leyenda parte de un lugar o un hecho reconocible y suele tener protagonistas humanos.','El cantar de gesta narra hazañas de un héroe medieval.','El relato épico se centra en las hazañas de un héroe. Aquí se narra la acción de un dios.'])
 L(20,'1.1-1',17,'La raya de diálogo','Pide el estilo narrativo de un diálogo entre un marinero y un joven.','A',
  '¿Lees las palabras exactas del personaje o lo que el narrador cuenta que dijo?',
  ['Las intervenciones llevan raya y un verbo del narrador, como gritar o contestar.','Se reproducen las palabras exactas: estilo directo.'],
  ['En el indirecto el narrador diría que el marinero le preguntó si tenía hambre.','El indirecto libre mezcla la voz del personaje con la del narrador, sin raya.','El directo libre reproduce las palabras sin raya ni verbo que las presente.'])
 L(21,'1.1-1',18,'Otra vez el estilo directo','Pide el estilo con que se narra un diálogo entre madre e hijo.','B',
  'Busca la raya y los dos puntos.',
  ['El narrador anuncia lo que ella dijo y después la cita.','Las palabras son textuales: estilo directo. Es la misma habilidad de la pregunta 20 con las alternativas en otro orden.'],
  ['No hay un «que» que incorpore lo dicho a la voz del narrador.','Hay marcas claras: dos puntos y raya.','La voz del personaje no se mezcla con la del narrador.'])
 L(22,'1.1-1',18,'Quien sabe lo que ella duda','Pide el tipo de narrador de un fragmento sobre una mujer que cumple cincuenta años.','B',
  '¿Podría una cámara registrar todo lo que se cuenta?',
  ['Una cámara vería a la mujer frente al espejo.','No registraría sus dudas sobre lo que dice su marido. Quien las conoce es un narrador omnisciente.'],
  ['El observador cuenta solo lo que se ve y se oye.','El testigo es un personaje que presencia los hechos.','El protagonista hablaría en primera persona.'])
 L(23,'1.1-1',19,'El efecto de un narrador','Pide el efecto que busca un narrador que conoce lo que siente un niño ante su amiga enferma.','A',
  'Primero define qué sabe el narrador. Después piensa qué te hace sentir.',
  ['El narrador muestra el temor y la pena del niño, incluso lo que no dice.','Al compartir esos sentimientos, el lector se conmueve.'],
  ['Ella casi no actúa. No hay sorpresa.','El diálogo habla de la muerte. No tranquiliza.','No se explican los hechos con lógica: se muestran emociones.'])
 L(24,'1.1-2',20,'Un orden poco habitual','Pide la figura literaria de un verso de Bécquer: «en tu balcón sus nidos a colgar».','A',
  'Escribe el verso como lo dirías al conversar y compara.',
  ['Al conversar se diría «volverán a colgar sus nidos en tu balcón».','El verso cambia el orden habitual de las palabras: es un hipérbaton. Esta figura no aparece nombrada en el temario 2026, que da una lista de ejemplos.'],
  ['No hay un nexo que una dos elementos.','Las golondrinas sí hacen nidos. No se les atribuye algo humano.','No hay exageración.'])
 L(25,'1.1-3',21,'Un caballero sediento','Pide el género poético de un diálogo en verso entre un caballero y una señora.','A',
  'Cuenta las sílabas y mira qué versos riman.',
  ['Los versos tienen ocho sílabas.','Los pares comparten la vocal acentuada é: bien, correr, tez, miel. Es rima asonante, la del romance.'],
  ['El soneto tiene catorce versos de once sílabas.','La égloga presenta pastores en un paisaje idealizado.','La elegía lamenta una pérdida.'])
 L(26,'1.1-3',22,'Diez versos','Pide el género poético de una estrofa que parte con preguntas sobre el viento.','D',
  'Cuenta los versos antes de mirar la rima.',
  ['Son diez versos de ocho sílabas.','La rima es consonante, con el esquema abbaaccddc. Es una décima.'],
  ['El romance no tiene un número fijo de versos y rima solo en los pares.','El soneto tiene catorce versos de once sílabas.','La égloga se define por su tema pastoril.'])
 L(27,'1.1-4',23,'Voces de árboles','Pide el sentido de una personificación en un poema sobre un hogar que se apaga.','B',
  'Une los versos subrayados con lo que ocurre alrededor.',
  ['Los fuegos se apagan y los senderos están abandonados: hay soledad.','En ese silencio se oyen voces, y son de los árboles. La naturaleza acompaña.'],
  ['La mañana aparece en otros versos. Los subrayados no hablan de renacer.','El fin de algo lo sugieren los fuegos, no la voz de los árboles.','Nada en el poema habla de un orden universal.'])
 L(28,'1.1-5',24,'Palabras que se lleva el mar','Pide el efecto de las metáforas del mar en un poema de amor.','D',
  'Sigue lo que les pasa a las palabras del hablante.',
  ['El mar arrastra las palabras, la voz vuelve como eco y la otra persona aparece y desaparece.','Las imágenes muestran que el mensaje no llega: la D habla de la imposibilidad de diálogo.'],
  ['La voz que se oye es la del hablante, no la del ser amado.','Intenta comunicarse, pero el poema muestra que no lo consigue.','Es demasiado general y no dice qué efecto produce.'])
 L(29,'1.1-1',25,'El médico a palos','Pide el subgénero de una escena de Molière.','C',
  'Piensa en la obra completa: su tono, su extensión y lo que critica.',
  ['La escena hace reír con una situación absurda y se burla de los falsos médicos.','La obra es una comedia en tres actos. El temario 2026 no menciona los géneros dramáticos en este subdominio, pero la forma de 2024 los incluyó.'],
  ['Es la más cercana, porque los golpes son un recurso de la farsa. La obra completa se clasifica como comedia.','El sainete es una pieza breve y popular de la tradición española.','El entremés es una pieza breve que se representaba entre los actos de otra obra.'])
 L(30,'1.1-1',26,'Por qué es un drama','Pide la razón para clasificar como drama una escena posterior a una sesión de espiritismo. Las alternativas están en la página 27.','D',
  'Recuerda qué distingue al drama de la tragedia y de la comedia.',
  ['La tragedia muestra a personajes elevados frente a un destino. La comedia busca hacer reír.','El drama presenta conflictos que podría vivir gente común. Es lo que dice la D.'],
  ['En la escena él no rompe creencias: comenta su tesis.','Nombrar a una persona real no define el subgénero.','Ella está cansada y quiere terminar la conversación. No se muestra ese problema sin salida.'])
 L(31,'1.1-1',28,'La risa del lunar','Pide la razón para clasificar como comedia un diálogo entre dos hermanas.','C',
  'Mira cómo termina el diálogo y qué provoca en el público.',
  ['La duda inicial crece con preguntas breves y se resuelve con una ocurrencia.','Ese remate busca la risa, y por eso es comedia.'],
  ['El habla popular caracteriza a los personajes. No las ridiculiza.','Que el tema sea sencillo no la convierte en comedia.','La ingenuidad de la situación no define el subgénero.'])
 L(32,'1.1-1',29,'Lo que va entre paréntesis','Pide el elemento dramático que corresponde a un segmento entre paréntesis.','D',
  '¿Lo dice un personaje o se lo indica el autor a los actores?',
  ['El segmento describe movimientos y pausas.','Son indicaciones para la representación: una acotación.'],
  ['El diálogo son las palabras que los personajes se dicen.','El mutis es la salida de un personaje del escenario.','El cuadro es una parte de la obra con una misma escenografía.'])
 L(33,'1.1-1',30,'Una pieza en Santiago','Pide el elemento dramático que corresponde a la descripción del lugar de la escena.','A',
  'Se describe un espacio con sus puertas y muebles. ¿Qué división de la obra depende de eso?',
  ['El fragmento fija la escenografía donde ocurre la acción.','El cuadro se define por el espacio y su decorado. El texto también es una acotación, pero esa opción no está.'],
  ['El acto es una división mayor, que suele marcarse con el telón.','El mutis es la salida de un personaje.','El aparte es lo que un personaje dice al público sin que lo oigan los demás.'])
 L(34,'1.1-1',31,'Una estrofa de Góngora','Pide el período al que pertenece una estrofa sobre el peligro del amor.','A',
  'Observa el orden de las palabras, las alusiones cultas y la advertencia.',
  ['La estrofa altera el orden de la frase y alude a la mitología sin nombrarla directamente.','Bajo la belleza hay veneno: contraste y desengaño. Son rasgos del Barroco.'],
  ['La forma del soneto y las alusiones clásicas no son medievales.','Comparte el soneto y la mitología, pero prefiere el equilibrio y una expresión más clara.','Es un nombre muy amplio, que no identifica este estilo.'])
 L(35,'1.1-1',32,'Un rasgo del modernismo','Pide el elemento de una novela inglesa que muestra una característica del modernismo.','C',
  'Aquí se trata del modernismo inglés del siglo XX, no del de Rubén Darío.',
  ['Ese movimiento cuestiona las tradiciones y la autoridad.','El desdén del personaje ante el Ejército, el Gobierno y la universidad lo muestra.'],
  ['Es un rasgo del personaje, no del movimiento.','La descripción detallada del entorno es más propia del realismo.','Es un contraste entre los personajes.'])
 L(36,'1.1-6',33,'Un llamado a la paz','Pide el tema de una tira de Mafalda.','A',
  'La gracia está en una palabra con dos sentidos.',
  ['«Llamado» puede ser una petición o una llamada por teléfono. Mafalda responde como si nadie contestara.','La broma señala que la petición no tiene respuesta. El tema es el desinterés de la sociedad.'],
  ['Nadie expresa miedo a una guerra.','La radio cumple con informar. La crítica apunta a quienes no escuchan.','Ella no pone en duda lo que dice la radio.'])
 L(37,'1.1-7',34,'Los elefantes y la araña','Pide el recurso que da sentido a un cómic donde una araña habla de elefantes.','D',
  'Recuerda qué canción infantil habla de una telaraña.',
  ['La canción cuenta elefantes que se balancean sobre la tela de una araña.','El cómic imagina el punto de vista de la araña, cansada de ellos. Imitar una obra con humor es parodiarla.'],
  ['No hay referencia a una noticia.','La frase de la araña lo sugiere, pero es un tema y no el recurso.','Ningún animal es maltratado.'])

 // ---------- Lectura: textos no literarios ----------
 L(38,'1.2-1',35,'Un musgo nuevo','Pide la característica que define el género de un texto de prensa sobre un hallazgo científico.','C',
  'Mira la fecha, las fuentes y si aparece la opinión de quien escribe.',
  ['Hay un hecho reciente, responsables, lugar y citas.','Expone hechos sobre un tema de interés: es una noticia, y la C la describe.'],
  ['Interpretar para formar opinión es propio de la columna o la editorial.','Aparece un investigador, pero el tema es el hallazgo.','No se narra desde la experiencia de quien escribe.'])
 L(39,'1.2-2',36,'Cómo se nota el punto de vista','Pide el recurso que usa el emisor para mostrar su punto de vista en un texto histórico.','A',
  'Quita los datos. ¿Qué palabras quedan valorando?',
  ['Hay adjetivos que evalúan: hermosas, trágico, conmovedor.','Son calificaciones valorativas y revelan la mirada de quien escribe.'],
  ['Las afirmaciones generales entregan contexto. No muestran su valoración.','Las fechas y cifras informan.','Las aclaraciones agregan datos.'])
 L(40,'1.2-4',37,'Preguntas que no esperan respuesta','Pide con qué elemento de la situación comunicativa se relacionan las preguntas retóricas de una columna.','D',
  'Piensa para qué las hace, más que a quién se las hace.',
  ['Las preguntas acumulan contradicciones sobre el acceso al libro.','Con ellas la autora muestra el problema para que se busque una solución. Se vinculan con el propósito.'],
  ['La columna no supone que el lector tenga las respuestas.','No describen un estado de la situación: lo cuestionan.','Es la más cercana, porque una pregunta retórica acerca al lector. La pauta destaca lo que la autora quiere conseguir.'])
 L(41,'1.2-6',40,'La postura de una columna','Pide la postura del autor de una columna sobre el uso de la bicicleta, que está en la página 39.','B',
  'La postura es lo que el autor quiere que pienses, no un dato que menciona.',
  ['El texto enumera beneficios de la bicicleta y termina invitando a usarla.','La B resume esa idea: conocer sus beneficios para impulsar su uso.'],
  ['Es un dato que usa como apoyo.','El costo del transporte público solo aparece como comparación.','Es el resultado de una encuesta que cita.'])
 L(42,'1.2-6',40,'Reconocer un argumento','Pide el fragmento de la columna que contiene un argumento.','C',
  'Un argumento es una razón que apoya la postura.',
  ['La postura es que conviene usar la bicicleta.','La C da una razón: es ejercicio y reduce problemas de salud.'],
  ['Cuenta un comercial antiguo. Es la anécdota de inicio.','Describe la cantidad de autos. Presenta el problema.','Interpreta el comercial. Es contexto.'])
 L(43,'1.2-6',41,'Qué tipo de argumento es','Pide clasificar el argumento sobre el medio ambiente de la misma columna.','C',
  '¿En qué se apoya: en una persona, en una mayoría o en hechos?',
  ['Dice que la bicicleta no contamina el aire, no hace ruido y ocupa poco espacio.','Son hechos que se pueden comprobar y que explican el beneficio: causas objetivas.'],
  ['No describe una situación particular.','No cita a ningún especialista.','Menciona a personas que la usan, pero como resultado de esas causas.'])
 L(44,'1.2-3',42,'El afiche del lavado de manos','Pide la finalidad de las imágenes numeradas de un afiche de salud.','C',
  'Las imágenes tienen números. ¿Para qué se numera?',
  ['Seis imágenes muestran acciones en orden.','Enseñan cómo lavarse las manos para cuidar la salud. Es un procedimiento.'],
  ['No se indica una cantidad de agua.','No se habla del cuidado de la piel.','No se refiere a manipular alimentos.'])
 L(45,'1.2-4',43,'Un diagrama de flujo','Pide el propósito de un diagrama sobre la elaboración de pan.','D',
  'Fíjate en los rombos y en las flechas que salen de ellos.',
  ['Los rombos son preguntas con salidas distintas: son decisiones.','El diagrama muestra cómo se decide en cada etapa de la producción.'],
  ['No intenta convencer ni vender.','Aparecen los departamentos, pero para mostrar el recorrido y no quién depende de quién.','No hay datos sobre la demanda.'])
 L(46,'1.2-5',44,'Una opinión con forma de hecho','Pide la oración de una entrevista que presenta una opinión como si fuera un hecho.','C',
  'Busca la que suena a verdad general y no a experiencia personal.',
  ['La C afirma algo sobre los periódicos en general, en presente y con el verbo ser.','Parece un hecho, pero «mucha» es una valoración de quien habla.'],
  ['Cuenta lo que sintió. No se presenta como verdad general.','Cuenta lo que hizo.','También valora, pero lo muestra abiertamente como experiencia propia.'])
 L(47,'1.2-2',45,'Satélites y astronomía','Pide el propósito que predomina en un fragmento sobre los satélites que se lanzarán al espacio.','C',
  'Separa lo que ocupa más espacio en el fragmento de lo que propone al final.',
  ['La mayor parte entrega cifras y describe cómo afectará a la observación astronómica.','Por esa proporción la pauta marca C: informar las consecuencias.','Reserva: es una columna de opinión y también pide regulaciones, por lo que la A y la D son discutibles.'],
  ['Pide mejores regulaciones, no una cantidad menor.','El texto rechaza frenar la tecnología.','Llama a discutir el tema, pero después de dedicar la mayor parte a los efectos.'],true)
 L(48,'1.2-6',46,'Una entrevista que argumenta','Pide lo que hace argumentativa una entrevista a un filósofo.','B',
  '¿Qué debe tener un texto para ser argumentativo?',
  ['La pregunta afirma algo sobre la prosperidad y el entrevistado no está de acuerdo.','Plantea su punto de vista y lo sostiene con razones.'],
  ['Cualquier entrevista incluye comentarios.','Reformular aclara, pero no es argumentar.','Repetir términos da cohesión.'])
 L(49,'1.2-6',47,'Una carta sobre deserción escolar','Pide el propósito de una carta al director.','D',
  'Los datos abren la carta. ¿Qué pide al cerrar?',
  ['Presenta el problema con cifras y muestra medidas que funcionaron.','Termina pidiendo que continúen. Busca convencer.'],
  ['La información sobre matrícula es el punto de partida.','No enseña por qué importa permanecer en la escuela.','Habla de políticas públicas, no del compromiso de las comunidades.'])

 // ---------- Escritura y comunicación oral ----------
 L(50,'2.1-1',48,'El chupacabras otra vez','Pide el problema de cohesión de un relato de sexto básico.','C',
  'Subraya las palabras que se repiten.',
  ['«Chupacabras» y «camino» aparecen una y otra vez.','Faltan sinónimos o expresiones equivalentes: es un uso deficiente de la sustitución léxica.'],
  ['También repite la conjunción «y». Es la más cercana, pero el problema principal es la repetición de nombres.','Los pronombres se entienden.','«Pero» está bien usado.'])
 L(51,'2.1-1',49,'Falta un «pero»','Pide el error de cohesión que se produce antes de la palabra «ahora».','B',
  'Compara lo que pasará años después con lo que pasa ahora.',
  ['En el futuro se reirá. Ahora no puede dejar de pensar en el asunto.','Son ideas opuestas y nada las une. Falta un nexo adversativo, como «pero».'],
  ['La relación no es de causa.','El orden en el tiempo ya está marcado con «años después» y «ahora».','La relación no es de consecuencia y el referente se entiende.'])
 L(52,'2.1-1',49,'¿Quiénes se hacen los lesos?','Pide el problema de coherencia de una opinión sobre la contaminación.','A',
  'Coherencia es que el sentido se entienda. No la confundas con el registro.',
  ['El texto critica a alguien, pero nunca dice a quién.','Sin ese referente la idea queda incompleta. Es un problema de sentido.'],
  ['El término es coloquial. Es un problema de adecuación, no de coherencia.','También es un problema de registro.','La causa está cerca y se entiende.'])
 L(53,'2.1-1',50,'Una condición con «si no»','Pide el propósito de una oración subordinada en un texto sobre la reflexión.','D',
  'Observa la palabra «niños» y lo que ocurriría en caso contrario.',
  ['La capacidad se vuelve inútil si no se aprende a usar desde la infancia.','La pauta la lee como la razón para aprenderla temprano y marca D.','Reserva: la oración es condicional, así que la C, que habla de un requisito, también es defendible. Compárala con la pregunta 54, donde la clave sí es la condición.'],
  ['La idea de que es propia de los seres humanos está en la oración anterior.','Las familias y los colegios aparecen en la oración siguiente.','Describe la forma gramatical de la oración. La pauta prefirió su función en el texto.'],true)
 L(54,'2.1-1',51,'Si no tuvieran defensa','Pide el propósito de una oración con «si» en una disertación sobre ranas.','B',
  'Une la oración con lo que viene inmediatamente después.',
  ['Dice qué pasaría si las ranas no tuvieran defensas: les costaría sobrevivir.','La subordinada es la condición de esa idea final.'],
  ['Una consecuencia sería el efecto. Aquí aparece en la parte siguiente.','No señala un caso que se aparte de la regla.','La causa se anunciaría con «porque».'])
 L(55,'2.2-1',52,'El modo verbal de un refrán','Pide el propósito del verbo destacado en un refrán que recomienda adaptarse a las costumbres.','B',
  'El verbo destacado es «haz». ¿En qué modo está?',
  ['«Haz» está en imperativo: indica a otra persona qué hacer.','De las alternativas, advertir es la más cercana a ese uso.','Reserva: el refrán es un consejo más que una advertencia. Ninguna alternativa lo dice así.'],
  ['Presentar una realidad es propio del indicativo.','Una aspiración se expresaría con subjuntivo, como «ojalá haga».','Una posibilidad también usaría subjuntivo o condicional.'],true)
 L(56,'2.2-1',52,'Donde y dónde','Pide la oración que usa correctamente la tilde diacrítica en «donde».','B',
  'Lleva tilde cuando pregunta, aunque no haya signos: «no sé dónde está».',
  ['En la B, el primer «donde» no pregunta y va sin tilde. El segundo es una interrogación indirecta: buscar en qué lugar descansar.','Reserva: la Academia escribe «dondequiera» en una sola palabra. La tilde está bien usada, que es lo que se pregunta.'],
  ['«Pensé dónde acudiría» es una pregunta indirecta y necesita tilde.','El segundo caso también es una pregunta indirecta y quedó sin tilde.','El primer caso no pregunta nada, así que no lleva tilde.'],true)
 L(57,'2.2-1',52,'Palabras que suenan igual','Pide la oración que usa correctamente palabras que solo se diferencian por la s o la c.','A',
  'Busca el significado de cada una. Encerar el piso no tiene relación con los enseres de la casa.',
  ['«Enceres» viene de encerar y «enseres» son los muebles y utensilios.','En la A cada una está en su lugar.'],
  ['Están cambiadas: la leña se sierra (serrar) y las bodegas se cierran (cerrar).','Corresponde «seda», la tela, y «cedan», de ceder.','Están cambiadas: el concejo es el grupo de concejales y el consejo, la recomendación.'])
 L(58,'2.2-1',53,'¿-sión o -ción?','Pide el sustantivo terminado en -sión que está bien escrito.','A',
  'Relaciona cada palabra con su familia.',
  ['«Sucesión» se relaciona con «sucesivo» y «sucesor», con s.','Las otras tres terminan en -ción.'],
  ['Se escribe punción.','Se escribe discreción.','Se escribe conmoción.'])
 L(59,'2.2-2',53,'Buscar un acuerdo','Pide el aspecto del diálogo que se asocia con buscar acuerdos sobre un personaje.','B',
  '¿Cuál de las acciones acerca las posturas?',
  ['Para acordar hay que ceder o encontrar un punto en común.','Reconocer que la otra postura tiene un acierto permite avanzar hacia ese punto.'],
  ['Escuchar es necesario en todo diálogo, pero no produce el acuerdo.','Reformular sirve para comprender lo que dijo el otro.','Mantener la opinión propia aleja el acuerdo.'])
 L(60,'2.2-3',54,'Una fuente confiable','Pide el fragmento de una disertación que muestra que la información es fidedigna.','A',
  'Busca un nombre, un cargo o una institución.',
  ['La información es confiable cuando se puede saber de dónde viene.','La A nombra al investigador, su cargo y su instituto.'],
  ['Explica un proceso sin decir de dónde sale el dato.','Justifica por qué eligieron el tema.','Afirma algo sobre el pasado sin citar una fuente.'])
}
