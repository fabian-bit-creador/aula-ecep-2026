'use strict'
// Guía visual de Lenguaje y Comunicación de Educación Básica: un apartado por subdominio del temario 2026.
// Los ejemplos son propios o de autores de dominio público. La cantidad de preguntas de 2024 es una clasificación propia.
if(typeof window!=='undefined'){
 const {card,partes}=window.guiaPartes,T=Dibujo
 const temas=[['1.1','Textos literarios',19],['1.2','Textos no literarios',12],['2.1','Coherencia y cohesión',5],['2.2','Ortografía y comunicación oral',6],['3.1','Estrategias de enseñanza',10],['3.2','Aprendizaje',3],['3.3','Evaluación',5]]
 const {tabla,puntos,sub,p,tema,pesos}=partes(63,temas),fig=f=>figure(f)
 const mini=(t,v,alt,d)=>`<div class="gMini"><b>${t}</b>${T.comic([v],alt).svg}<small>${d}</small></div>`

 function peso(){
  return card('peso','Lectura es la mitad de la prueba, pero la ortografía y el diálogo costaron más',0,
   `<p>Ordenados desde el subdominio con menor logro promedio en el país en 2025.</p>${pesos()}`+
   puntos([['Ortografía y comunicación oral tuvo el menor logro.','Fue 37,2 %, y son contenidos acotados: reglas de tilde, palabras que suenan igual, gestión del diálogo y exposición. Es un buen lugar para empezar.'],['Lectura fue la mitad de la forma.','Tuvo 31 de las 60 preguntas de 2024. Se prepara leyendo textos breves de todo tipo y nombrando el género, el propósito y el recurso.'],['Enseñar Lenguaje sumó 18.','Piden elegir la actividad, reconocer un error o decidir cómo retroalimentar.'],['Son datos distintos.','El logro viene del informe nacional de 2025. El conteo es una clasificación propia de la forma de 2024, porque la de 2025 no está publicada.']]))
 }
 function metodo(){
  return card('metodo','Unas 40 de las 60 preguntas de 2024 traen algo para leer',0,
   `<p>Pueden ser un poema, una noticia, un cómic, un diagrama o el trabajo de un estudiante. Conviene leer la pregunta antes que el texto.</p>`+
   tabla(['Si la pregunta pide','Mira primero','Trampa frecuente'],[
    ['El género','Quién actúa, cuándo ocurre y para qué se escribió','Elegir por el tema y no por los rasgos'],
    ['El propósito','La última oración y los verbos que valoran o piden','Quedarse con el dato que aparece al inicio'],
    ['Una figura literaria','Si hay nexo, exageración o sonido repetido','Llamar metáfora a todo'],
    ['Un problema del texto','Qué te hizo detenerte al leer','Confundir coherencia con registro'],
    ['Una actividad','El verbo del objetivo','Elegir una actividad buena que apunta a otro objetivo'],
    ['Una retroalimentación','Quién hace el trabajo de pensar','Elegir la que entrega la respuesta']])+
   puntos([['Dos alternativas parecen buenas.','Vuelve al enunciado y busca la palabra que las separa: «totalidad», «planificación», «predomina», «destacada».'],['Ante un texto largo,','marca solo lo que responde la pregunta. No necesitas recordar todo.'],['Si una alternativa es verdadera,','comprueba que además responda lo que se pregunta.']]))
 }

 const secciones={
 '1.1':()=>tema('1.1','Géneros, voces, poemas y cómics',
  sub('Géneros narrativos')+tabla(['Género','Se reconoce por','Se confunde con'],[
   ['Mito','Dioses o fuerzas sobrenaturales que explican un origen, en un tiempo anterior a la historia','La leyenda, que tiene lugar y época reconocibles'],
   ['Leyenda','Un hecho extraordinario ligado a un lugar, un pueblo o una época','El mito'],
   ['Fábula','Animales u objetos que actúan como personas y dejan una enseñanza','Un cuento con animales, que puede no tener moraleja'],
   ['Epopeya','Poema extenso sobre un héroe que representa a su pueblo','La novela de aventuras'],
   ['Cuento','Relato breve, con un conflicto principal y un solo efecto','La novela'],
   ['Novela','Relato extenso, con varios episodios y personajes más desarrollados','El cuento']])+
  sub('Quién cuenta')+tabla(['Narrador','Qué sabe','Ejemplo'],[
   ['Omnisciente','Todo, incluso lo que sienten y piensan','Ana sonrió, aunque por dentro temblaba.'],
   ['Observador','Solo lo que se ve y se oye','Ana sonrió y cerró la puerta.'],
   ['Testigo','Lo que presenció, porque estaba ahí','Vi a Ana sonreír. No sé por qué.'],
   ['Protagonista','Lo que le pasa a él o ella','Sonreí, aunque temblaba.']])+
  sub('Cómo se cuenta lo que se dijo')+tabla(['Estilo','Marca','Ejemplo'],[
   ['Directo','Raya o comillas y un verbo de decir','—Mañana vuelvo —dijo Luis.'],
   ['Indirecto','«Que» y cambio de tiempo verbal','Luis dijo que volvería al día siguiente.'],
   ['Indirecto libre','La voz del personaje dentro del relato, sin aviso','Luis tomó su bolso. Volvería mañana, claro que sí.']])+
  sub('Figuras literarias del temario')+tabla(['Figura','Qué hace','Ejemplo'],[
   ['Metáfora','Dice que una cosa es otra, sin nexo','Tu voz es un río.'],
   ['Comparación','Une dos cosas con un nexo: como, cual, parece','Tu voz es como un río.'],
   ['Personificación','Da rasgos humanos a lo que no es humano','La noche se peina.'],
   ['Hipérbole','Exagera','Te esperé mil años.'],
   ['Onomatopeya','Imita un sonido','Tic, tac.'],
   ['Aliteración','Repite un sonido para producir un efecto','Susurra suave la sombra.']])+
  sub('Rima y formas métricas')+tabla(['Forma','Versos','Rima o tema'],[
   ['Soneto','14 versos de 11 sílabas: dos cuartetos y dos tercetos','Consonante'],
   ['Romance','Cantidad libre de versos de 8 sílabas','Asonante en los versos pares'],
   ['Décima','10 versos de 8 sílabas','Consonante, abbaaccddc'],
   ['Haikú','3 versos de 5, 7 y 5 sílabas','Sin rima. Un instante, casi siempre de la naturaleza'],
   ['Limerick','5 versos','aabba. Un personaje absurdo'],
   ['Poema diamante','7 versos que suman y restan palabras','Une dos opuestos'],
   ['Oda','Medida variable','Exalta a una persona, una idea o un objeto']])+
  puntos([['Rima consonante:','desde la última vocal acentuada coinciden vocales y consonantes: tierra, sierra.'],['Rima asonante:','coinciden solo las vocales: calandria, blanca.'],['Al contar sílabas,','une la vocal final con la inicial de la palabra siguiente. Suma una si el verso termina en aguda y resta una si termina en esdrújula.']])+
  sub('Leer un cómic')+`<div class="gGrid3">${
   mini('Globo de habla',{fondo:'#fff7ea',personas:[{x:120,y:196,cara:'habla',color:T.naranja}],globos:[{t:['¡Llegué!'],x:120,y:24,a:[120,98],size:18}]},'Un personaje habla. La cola del globo termina en punta y sale de su boca.','La cola apunta a quien habla.')}${
   mini('Globo de pensamiento',{fondo:'#eef4ff',personas:[{x:88,y:196,color:T.azul}],extra:`<g fill="#fff" stroke="${T.tinta}" stroke-width="2"><circle cx="112" cy="94" r="5"/><circle cx="126" cy="80" r="7"/><path d="M88 52q-8 -22 18 -26q12 -16 36 -8q24 -12 40 4q28 0 26 20q6 22 -24 22q-16 12 -36 4q-28 10 -42 -4q-16 0 -18 -12z"/></g>`+T.texto(146,49,'¿Y si no?',{size:17,w:600})},'Un personaje piensa. El globo es una nube unida por círculos.','Los círculos indican que no lo dice en voz alta.')}${
   mini('Onomatopeya y movimiento',{fondo:'#f3f9f4',extra:`<path d="M20 176h200" stroke="${T.tinta}" stroke-width="3"/><circle cx="168" cy="146" r="28" fill="${T.naranja}" stroke="${T.tinta}" stroke-width="2.5"/><path d="M28 96q50 -6 104 26M22 122q46 -4 100 18M28 148q40 -2 88 6" stroke="${T.gris}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`+T.texto(152,70,'¡PUM!',{size:36,w:800})},'Una pelota golpea el suelo. Hay líneas detrás de ella y la palabra «¡PUM!».','Las líneas muestran la trayectoria y la palabra, el ruido.')}</div>`+
  puntos([['Para el tema,','pregunta qué cambió entre la primera viñeta y la última.'],['Para el recurso,','busca lo que no es literal: un tamaño exagerado, una repetición, una contradicción o una referencia conocida.'],['Efecto no es lo mismo que figura.','La figura es el recurso. El efecto es lo que provoca: calma, risa, angustia.']])+
  p('En 2024 también se preguntó por géneros dramáticos, acotaciones, Barroco y modernismo. El temario de 2026 no los nombra en este subdominio. Los verás en las preguntas oficiales 29 a 35.')),

 '1.2':()=>{
  const {tinta,azul}=T,caja=(x,y,w,t,s)=>`<rect x="${x}" y="${y}" width="${w}" height="56" rx="10" fill="#f8f0e9" stroke="${tinta}" stroke-width="2"/>`+T.texto(x+w/2,y+24,t,{size:15,w:750})+T.texto(x+w/2,y+44,s,{size:13,fill:T.gris,w:500}),
   fl=(a,b)=>`<path d="M${a} 48H${b-3}m-9 -7l9 7l-9 7" fill="none" stroke="${azul}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`
  return tema('1.2','Para qué se escribió y a quién se dirige',
   sub('Situación de enunciación')+fig(T.lienzo(400,186,'Esquema: el emisor dirige un texto a un destinatario. Debajo, el propósito es lo que se busca conseguir y el soporte es donde aparece.',
    caja(4,20,112,'Emisor','¿quién firma?')+fl(118,144)+caja(144,20,112,'Texto','¿qué dice?')+fl(258,284)+caja(284,20,112,'Destinatario','¿a quién habla?')+caja(44,112,150,'Propósito','¿qué busca lograr?')+caja(206,112,150,'Soporte','¿dónde aparece?'),440))+
   p('Una carta al director llega al diario, pero muchas veces le pide algo a una autoridad. Quien recibe el texto y a quien se le pide algo pueden ser distintos.')+
   sub('Géneros y propósito')+tabla(['Género','Propósito','Cómo se nota'],[
    ['Noticia','Informar un hecho reciente','Qué, quién, cuándo y dónde al comienzo'],
    ['Artículo informativo','Explicar un tema','Vale en cualquier fecha. Define, describe y da ejemplos'],
    ['Biografía','Dar a conocer la vida de alguien','Tercera persona y orden cronológico'],
    ['Relato histórico','Explicar un proceso del pasado','Épocas, causas y consecuencias'],
    ['Editorial','Formar opinión con la postura del medio','Sin firma personal'],
    ['Columna','Formar opinión con la postura de una persona','Firma, tesis y argumentos'],
    ['Carta al director','Opinar, reclamar o pedir','Saludo, problema y petición'],
    ['Entrevista','Dar a conocer a alguien o sus ideas','Preguntas y respuestas'],
    ['Afiche','Invitar o persuadir','Frase breve, imagen y verbos que piden una acción']])+
   sub('Hecho, opinión o las dos cosas')+tabla(['Oración','Es','Por qué'],[
    ['La feria abrió a las 9:00.','Hecho','Se puede comprobar'],
    ['La feria fue maravillosa.','Opinión','Depende de quien habla'],
    ['Recién a las 9:00 abrió la feria.','Hecho con opinión','«Recién» sugiere que fue tarde'],
    ['El alcalde dijo que fue un éxito.','Hecho sobre una opinión','Se comprueba que lo dijo, no que lo fuera']])+
   sub('Qué hace la imagen junto al texto')+tabla(['Relación','Ejemplo'],[
    ['Repite','El texto dice 40 % y el gráfico muestra 40 %'],
    ['Amplía','El diagrama agrega un paso que el texto no menciona'],
    ['Ejemplifica','La foto muestra un caso de lo que se explica'],
    ['Contradice','El titular dice «subió siempre» y una barra baja']])+
   puntos([['Un mismo texto puede informar y opinar.','El propósito es lo que predomina y lo que ordena el resto.'],['Un dato puede estar al servicio de una opinión.','En una columna, las cifras son argumentos.'],['Tipos de argumento:','datos y hechos, causas, ejemplos, autoridad y experiencia. Pregúntate en qué se apoya.'],['En un diagrama de flujo,','el rombo es una decisión y el rectángulo, una acción.']]))
 },

 '2.1':()=>tema('2.1','Que se entienda y que esté bien unido',
  sub('Tres problemas distintos')+tabla(['Problema','Qué falla','Ejemplo'],[
   ['Coherencia','El sentido: falta una idea, sobra otra o se contradicen','Es muy grave lo que hacen. (¿Quiénes?)'],
   ['Cohesión','La unión entre las partes: conectores, referentes y puntuación','Estudié. Por lo tanto, me fue mal.'],
   ['Adecuación','El registro para esa situación','Estimada directora: la sala está súper fome.']])+
  sub('Un mismo párrafo, antes y después')+pasaje({cita:'El zorro es un cánido. El zorro vive en el sur y el zorro come frutos y el zorro ayuda al bosque.',fuente:'Antes: repite el nombre y la conjunción «y»'})+
  pasaje({cita:'El zorro es un cánido que vive en el sur. [[Este animal]] come frutos y dispersa sus semillas. [[Así]], ayuda a que el bosque crezca.',fuente:'Después: sustitución, punto y un conector de consecuencia'})+
  sub('Cómo se repara cada problema')+tabla(['Problema','Pista','Solución'],[
   ['Exceso de «y»','Todas las acciones van en una sola oración','Puntos y conectores de tiempo'],
   ['Repetición','El mismo nombre en cada oración','Sinónimo, pronombre o sujeto omitido'],
   ['Pronombre ambiguo','«Ella» puede ser más de una persona','Volver a nombrar a la persona'],
   ['Conector equivocado','La relación no es la que anuncia','Cambiarlo según la relación real'],
   ['Oración que no corresponde','Habla de otro tema','Quitarla o moverla'],
   ['Puntuación','Coma entre el sujeto y el verbo, o ideas pegadas','Quitar la coma y separar con punto']])+
  sub('Conectores por relación')+tabla(['Relación','Conectores'],[
   ['Agregar','además, también, asimismo'],['Oponer','pero, sin embargo, en cambio, aunque'],['Causa','porque, ya que, debido a'],['Consecuencia','por lo tanto, así que, en consecuencia'],['Condición','si, siempre que, a menos que'],['Explicar','es decir, o sea, en otras palabras'],['Ordenar','primero, luego, por último'],['Cerrar','en resumen, en conclusión']])+
  puntos([['Prueba del reemplazo.','Cambia el pronombre por el nombre. Si caben dos, hay ambigüedad.'],['Prueba del conector.','Pregunta si lo segundo es lo que esperabas. Si no, hay oposición.'],['«Si» marca una condición.','Compara: «saldrá bien porque ensayaste» es una causa y «saldrá bien si ensayas» es una condición.']])),

 '2.2':()=>{
  const {tinta,azul,gris}=T,cols=[['Esdrújula','PÁ-ja-ro',0,'Siempre'],['Grave','ÁR-bol',1,'Si no termina','en n, s o vocal'],['Aguda','ca-MIÓN',2,'Si termina','en n, s o vocal']]
  const s=cols.map(([n,e,k,a,b],i)=>{const x=6+i*131
   return T.texto(x+63,24,n,{size:16,w:750})+[0,1,2].map(j=>`<rect x="${x+j*43}" y="38" width="38" height="34" rx="7" fill="${j===k?azul:'#e9edf5'}"/>`).join('')+T.texto(x+63,98,e,{size:15,w:600,fill:gris})+T.texto(x+63,126,a,{size:14,w:600})+(b?T.texto(x+63,144,b,{size:14,w:600}):'')}).join('')
  return tema('2.2','Tildes, letras, diálogo y exposición',
   sub('Dónde está la sílaba tónica')+fig(T.lienzo(400,152,'Tres esquemas de tres sílabas. Esdrújula: tónica en la antepenúltima, siempre lleva tilde. Grave: tónica en la penúltima, lleva tilde si no termina en n, s o vocal. Aguda: tónica en la última, lleva tilde si termina en n, s o vocal.',s,460))+
   puntos([['Hiato:','si la i o la u suenan fuerte junto a a, e, o, siempre llevan tilde: baúl, país, frío.'],['Una sílaba, sin tilde:','fui, dio, vio, fue, pie, ti. La excepción es la tilde diacrítica.'],['Al pasar a plural','la palabra puede cambiar de grupo: examen, exámenes; canción, canciones.']])+
   sub('Tilde diacrítica')+tabla(['Con tilde','Sin tilde'],[
    ['Tú llegaste (pronombre)','Tu casa (de ti)'],['Él canta (persona)','El canto (artículo)'],['Para mí (pronombre)','Mi libro (de mí)'],['Sé la respuesta (saber)','Se fue (pronombre)'],['Dé las gracias (dar)','Casa de madera (preposición)'],['Sí, quiero (afirmación)','Si quieres (condición)'],['Té con leche (bebida)','Te llamo (pronombre)'],['Quiero más (cantidad)','Quiso, mas no pudo (pero)'],['Aún no llega (todavía)','Aun cansada, siguió (incluso)'],['No sé dónde está (pregunta indirecta)','La casa donde vivo (lugar ya nombrado)']])+
   sub('Palabras que suenan igual')+tabla(['Se escribe','Cuando','Ejemplo'],[
    ['por qué','Pregunta, con o sin signos','No sé por qué llora.'],['porque','Da una causa','Llora porque se cayó.'],['porqué','Es «el motivo»','No dijo el porqué.'],
    ['a ver','Equivale a «veamos»','A ver si llega.'],['haber','Es el verbo haber','Debe haber pan.'],
    ['hecho','Viene de hacer','He hecho la tarea.'],['echo','Viene de echar','Te echo de menos.'],
    ['cayó','Viene de caer','Se cayó el vaso.'],['calló','Viene de callar','El curso se calló.']])+
   puntos([['-sión o -ción:','busca la familia. Expreso y sucesivo llevan s: expresión, sucesión. Atento y canto llevan t: atención, canción.'],['Recoger, proteger, dirigir','mantienen la g ante e, i: recogió. Usan j ante a, o: recojo.'],['Conocer, crecer, nacer','usan zc: conozco, crezca, nazco.']])+
   sub('Gestionar un diálogo')+tabla(['Acción','Cómo suena'],[
    ['Mantener el foco','Volvamos a la pregunta: ¿por qué se fue?'],['Complementar','A lo que dijo Sofía agregaría un ejemplo.'],['Ofrecer una sugerencia','¿Y si empezamos por el final?'],['Aceptar una sugerencia','Buena idea, cambiemos el orden.'],['Disentir con respeto','Entiendo tu punto, pero lo veo distinto porque…'],['Fundamentar','Lo digo porque en el capítulo dos ella avisa.'],['Buscar acuerdo','En eso tienes razón. ¿Dejamos las dos ideas?']])+
   sub('Una exposición clara')+tabla(['Parte','Qué hace'],[
    ['Introducción','Saluda, presenta el tema y anuncia el recorrido'],['Desarrollo','Avanza por subtemas, con ejemplos y datos que tienen fuente'],['Cierre','Resume la idea principal y agradece']])+
   puntos([['Registro formal','no significa palabras difíciles. Significa trato de usted o ustedes, vocabulario preciso y sin muletillas.'],['Información confiable:','se menciona quién la entrega, su cargo o su institución.']]))
 },

 '3.1':()=>{
  const {tinta,azul,gris}=T,et=[['Planificar','para quién y para qué'],['Escribir','un borrador'],['Revisar','las ideas'],['Reescribir','lo que falta'],['Editar','ortografía y formato']]
  const s=et.map(([a,b],i)=>`<rect x="6" y="${6+i*52}" width="282" height="40" rx="9" fill="${i===2?'#f8f0e9':'#fff'}" stroke="${tinta}" stroke-width="2"/>`+T.texto(20,31+i*52,a,{size:15,w:750,anchor:'start'})+T.texto(118,31+i*52,b,{size:14,fill:gris,anchor:'start'})+(i<4?`<path d="M147 ${47+i*52}v8" stroke="${tinta}" stroke-width="2.5"/>`:'')).join('')+
   `<path d="M290 182h36V78h-30m9 -7l-9 7l9 7" fill="none" stroke="${azul}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`+T.texto(336,126,'se vuelve',{size:13,anchor:'start',fill:azul,w:650})+T.texto(336,143,'las veces',{size:13,anchor:'start',fill:azul,w:650})+T.texto(336,160,'necesarias',{size:13,anchor:'start',fill:azul,w:650})
  return tema('3.1','La actividad que sí logra el objetivo',
   sub('Parte por el verbo del objetivo')+tabla(['Si el objetivo dice','La actividad debe','No alcanza con'],[
    ['Explicar una actitud según sus motivos','Relacionar lo que hace el personaje con lo que siente o busca','Ordenar los hechos'],
    ['Comparar y justificar una preferencia','Contrastar dos textos y pedir una elección con razones','Una tabla de diferencias'],
    ['Inferir el significado de una palabra','Usar las pistas que la rodean y comprobar','Buscarla en el diccionario'],
    ['Extraer información implícita','Preguntar algo que el texto sugiere y pedir la pista','Copiar una oración'],
    ['Argumentar un punto de vista','Pedir una postura y su porqué','Pedir un resumen'],
    ['Leer por gusto','Dar a elegir y compartir lecturas','Una prueba del libro']])+
   sub('Estrategias de comprensión')+tabla(['Momento','Qué hacer','Para qué'],[
    ['Antes','Recordar experiencias, predecir por el título, fijar un propósito','Activar lo que ya saben'],
    ['Durante','Preguntarse, visualizar, releer lo que no se entendió','Detectar y resolver dudas'],
    ['Después','Resumir, relacionar, opinar con citas','Integrar y profundizar']])+
   sub('Proceso de escritura')+fig(T.lienzo(412,264,'Etapas de la escritura: planificar, escribir un borrador, revisar las ideas, reescribir y editar. Desde la reescritura una flecha vuelve al borrador.',s,440))+
   p('Revisar es mirar si se entiende y si cumple su propósito. Editar es corregir la ortografía y la presentación. Las preguntas suelen mezclar las dos.')+
   sub('Investigar')+tabla(['Paso','Cómo se modela'],[
    ['Delimitar','Pasar del tema a una pregunta que se pueda responder'],['Buscar','Elegir palabras clave y usar el catálogo o el buscador'],['Evaluar la fuente','Mirar autor, fecha, institución y respaldo'],['Registrar','Anotar con palabras propias y guardar la referencia'],['Organizar','Agrupar por subtemas en un esquema'],['Comunicar','Escribir o exponer para una audiencia']])+
   sub('Ante una dificultad')+tabla(['Situación','Apoyo que mantiene el objetivo'],[
    ['Lee muy lento y no comprende','Lecturas repetidas de textos breves, con modelo'],['No sabe qué escribir','Conversar, anotar ideas y elegir una'],['Se pone nervioso al exponer','Ensayar con un compañero y usar preguntas guía por subtema'],['Memoriza la exposición','Cambiar el texto por una tarjeta con palabras clave'],['Copia de internet','Practicar la paráfrasis con un párrafo corto']])+
   puntos([['Un buen apoyo ayuda sin quitar la tarea.','Desconfía de eximir, de reemplazar la actividad o de resolverla por el estudiante.'],['Al responder una duda,','elige la explicación que es correcta y que se entiende a esa edad. Suele incluir un ejemplo cercano.'],['El recurso depende del objetivo.','Un mapa conceptual ordena ideas. Un blog o un afiche sirve para compartir. Las tarjetas ayudan a ordenar una historia.']]))
 },
 '3.2':()=>tema('3.2','Lo que se necesita antes y lo que suele fallar',
  sub('Conocimientos previos')+tabla(['Para aprender','Se necesita'],[
   ['Los tipos de narrador','Diferenciar a quien escribe de la voz que cuenta'],['Las reglas de acentuación','Separar en sílabas y reconocer la tónica'],['Los conectores de causa','Reconocer que un hecho puede producir otro'],['Escribir un artículo con varias fuentes','Parafrasear'],['Distinguir hechos de opiniones','Saber qué se puede comprobar'],['Interpretar una metáfora','Distinguir el sentido literal del figurado']])+
  sub('Errores frecuentes')+tabla(['El estudiante','Idea que hay detrás','Pregunta que ayuda'],[
   ['Llama comparación a «tus manos son nido»','Basta con que dos cosas se parezcan','¿Qué palabra une las dos cosas?'],
   ['Escribe «fué» y «dió»','Toda aguda terminada en vocal lleva tilde','¿Cuántas sílabas tiene?'],
   ['Copia una frase cuando se pide una causa','La respuesta siempre está escrita','¿Qué te hizo pensar eso?'],
   ['Confunde al autor con el narrador','«Yo» es quien escribió el libro','¿Puede un adulto escribir como si fuera un niño?'],
   ['Repite «él» en cada oración','Cada verbo necesita su sujeto','¿Se entiende si lo quitas?'],
   ['Dice que «le» es el sujeto','El pronombre que nombra a la persona es el sujeto','¿Quién hace la acción y quién la recibe?'],
   ['Toma un dato como la opinión del autor','Todo lo que aparece es lo que el autor piensa','¿Esto lo afirma o lo usa como prueba?']])+
  puntos([['Para encontrar la causa de un error,','busca qué regla estaría aplicando. Casi siempre es una regla correcta usada fuera de lugar.'],['Un conocimiento previo','es aquello sin lo cual la clase no se entiende. Descarta lo que se aprende después.'],['Reconoce lo que sí hizo bien.','Es el punto de partida de la retroalimentación.']])),
 '3.3':()=>tema('3.3','Evidencia, instrumento y retroalimentación',
  sub('El indicador muestra el objetivo')+tabla(['Objetivo','Sí lo evalúa','No lo evalúa'],[
   ['Comprender lo implícito','Explica una emoción no nombrada y cita la pista','Subraya los nombres de los personajes'],
   ['Fundamentar una petición','Escribe una carta con una petición y dos razones','Tiene buena letra'],
   ['Exponer con progresión temática','Divide el tema en subtemas que se conectan','Usa muchos conectores'],
   ['Releer mientras escribe','Marca las ideas incompletas de su texto','Pide a otra persona que lo corrija'],
   ['Complementar ideas en un diálogo','Retoma lo que dijo un compañero y agrega','Participa tres veces']])+
  sub('Qué instrumento conviene')+tabla(['Instrumento','Qué registra','Cuándo se usa'],[
   ['Rúbrica','Niveles de logro descritos por criterio','Exposiciones, cuentos, ensayos'],
   ['Lista de cotejo','Si un aspecto está o no está','Partes de una carta'],
   ['Escala de apreciación','Grado o frecuencia','Participación en varias conversaciones'],
   ['Ticket de salida','Una respuesta breve al cierre','Decidir la próxima clase'],
   ['Prueba con textos nuevos','Si aplica lo aprendido','Comprensión de lectura']])+
  sub('Retroalimentar')+tabla(['Ayuda poco','Ayuda más'],[
   ['¡Muy bien!','Tu opinión quedó clara. ¿Qué razón la apoya?'],
   ['Está malo, revisa la metáfora.','¿Con qué se compara el campo en este verso?'],
   ['La respuesta correcta es…','Vuelve al segundo párrafo. ¿Qué pista encuentras?'],
   ['¿Quedó claro?','Explícalo con tus palabras y da otro ejemplo.']])+
  puntos([['Secuencia que funciona:','conocer cómo pensó, orientar con una pregunta y comprobar si ahora puede hacerlo.'],['Si se equivoca la mayoría,','conviene volver a enseñar con otra actividad y dar una nueva oportunidad.'],['Que el estudiante exprese la idea con sus palabras','es mejor evidencia que un «sí, entendí».']]))
 }
 const iconos={'1.1':'book-open','1.2':'file-text','2.1':'network','2.2':'pen-line','3.1':'presentation','3.2':'brain','3.3':'clipboard-list'}
 const de={'1.1':'Géneros, narradores, figuras, formas métricas y cómics','1.2':'Propósito, emisor, hechos, opiniones, gráficos y afiches','2.1':'Referentes, conectores, repeticiones y puntuación','2.2':'Reglas de tilde, letras, diálogo y exposición oral','3.1':'Actividades para leer, escribir, hablar e investigar','3.2':'Conocimientos previos y origen de los errores','3.3':'Indicadores, instrumentos y retroalimentación'}
 GUIAS[63]={temas,
  sections:[['peso','Qué priorizar','target'],['metodo','Cómo leer las preguntas','search'],...temas.map(([n,t])=>[n,n+' '+t,iconos[n]])],
  render:{peso,metodo,...secciones},
  previos:{peso:'Los temas que más costaron en el país y cuánto pesan',metodo:'Qué mirar primero según lo que se pregunta'},
  tema:Object.fromEntries(temas.map(([n])=>[n,{d:+n[0],de:de[n],p:bank.map((q,i)=>i).filter(i=>bank[i].subject===63&&bank[i].anio===2024&&bank[i].ind.startsWith(n+'-'))}])),
  note:'Material propio de Aula ECEP. No reemplaza el temario oficial ni las Bases Curriculares.'}
}
