'use strict'
// Lenguaje y Comunicación de Educación Básica: preguntas propias, al menos dos por cada indicador del temario 2026.
// Son creaciones de Aula ECEP. No reproducen preguntas del CPEIP ni se atribuyen a una forma histórica.
// Los fragmentos literarios son de autores de dominio público y llevan su fuente. Los demás textos se escribieron para esta práctica.
// P(indicador, tema, enunciado, alternativas, clave, pista, pasos, error de cada distractor en orden)
// El enunciado mezcla párrafos, citas C(), versos V(), tablas (matrices) y figuras de Dibujo. Agrega preguntas nuevas al final.
{
 const T=Dibujo,vistos={}
 const C=(cita,fuente)=>({cita,fuente}),V=(cita,fuente)=>({cita,fuente,verso:true})
 const P=(ind,topic,blocks,alts,key,hint,steps,errores)=>{
  vistos[ind]=(vistos[ind]||0)+1
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  const leer=b=>typeof b==='string'?b:Array.isArray(b)?b.map(r=>r.join(' ')).join('. '):b.cita?b.cita.replace(/\n+/g,' / ').replace(/\[\[|\]\]/g,'')+(b.fuente?' ('+b.fuente+')':''):b.alt
  bank.push({subject:63,ind,src:'propia',id:'Propia L'+ind+'abcdefghij'[vistos[ind]-1],d:'D'+ind[0],topic,raw:blocks.map(leer),blocks,opts:alts,key,hint,steps,exp:steps.join(' '),why})
 }

 // ---------- Dominio 1: Lectura. 1.1 Textos literarios ----------
 P('1.1-1','Un relato sobre las mareas',
  ['Lee el siguiente relato:',C('Antes de que hubiera ríos, la Luna y el Mar peleaban por gobernar la noche. Cansado de oírlos, el padre de ambos partió el mundo en dos: a la Luna le dio lo alto y al Mar, lo profundo. Desde entonces el agua se empina para mirarla, y por eso hay mareas.'),'¿A qué género narrativo corresponde?'],
  ['Leyenda','Fábula','Epopeya','Mito'],'D',
  'Pregúntate qué explica el relato, cuándo ocurre y quiénes actúan.',
  ['Ocurre en un tiempo anterior al mundo conocido: «antes de que hubiera ríos».','Actúan fuerzas divinas: la Luna, el Mar y su padre.','Explica el origen de un fenómeno natural, las mareas. Esos tres rasgos caracterizan al mito.'],
  ['La leyenda se ubica en un lugar y una época reconocibles, y suele tener protagonistas humanos.','La fábula hace actuar como personas a animales u objetos para dejar una enseñanza. Aquí no hay moraleja.','La epopeya narra en un poema extenso las hazañas de un héroe que representa a su pueblo.'])
 P('1.1-1','Leyenda o mito',
  ['Lee el siguiente relato:',C('Dicen en el pueblo que, en tiempos del salitre, un arriero escondió su última paga en la quebrada y murió sin volver a buscarla. En las noches de camanchaca todavía se oye el cencerro de su mula. Por eso nadie cruza solo.'),'¿Qué rasgo del relato permite clasificarlo como leyenda y no como mito?'],
  ['Explica el origen de un elemento de la naturaleza del lugar.','Ubica un hecho extraordinario en un lugar y una época reconocibles.','Entrega una enseñanza para la vida que se enuncia al final del relato.','Cuenta las hazañas de un héroe que representa a su pueblo.'],'B',
  'Ambos géneros incluyen hechos extraordinarios. Fíjate en el cuándo y en el dónde.',
  ['El relato se sitúa en una quebrada cercana a un pueblo y en la época del salitre.','A ese marco histórico se suma algo sobrenatural: el cencerro que se sigue oyendo.','La mezcla de historia, lugar y hecho extraordinario, transmitida oralmente («dicen en el pueblo»), es propia de la leyenda.'],
  ['Eso identifica al mito. El relato no explica cómo se formó la quebrada ni por qué hay niebla.','Eso identifica a la fábula. «Nadie cruza solo» es una costumbre del pueblo, no una moraleja.','Eso identifica a la epopeya. El arriero no realiza ninguna hazaña.'])
 P('1.1-1','La zorra y el busto',
  ['Lee el siguiente texto:',V('Dijo la Zorra al Busto,\ndespués de olerlo:\n«Tu cabeza es hermosa,\npero sin seso».\nComo éste hay muchos,\nque, aunque parecen hombres,\nsólo son bustos.','Félix María de Samaniego, «La zorra y el busto»'),'¿Qué elementos permiten clasificarlo como una fábula?'],
  ['Un animal que actúa como persona y una enseñanza explícita','Un objeto antiguo y un lugar que se puede reconocer','Un narrador que participa en los hechos y versos breves','Un conflicto entre dos personajes y un final inesperado'],'A',
  'Busca quién habla y qué función cumplen los tres últimos versos.',
  ['La zorra habla y juzga, es decir, se comporta como una persona.','Los tres últimos versos dejan la historia y aplican la idea a la gente: hay quienes tienen buena apariencia y poco juicio.','Animal humanizado y moraleja son los dos rasgos centrales de la fábula.'],
  ['El busto no remite a una época ni a un sitio conocido. Eso importaría en una leyenda.','El narrador cuenta y comenta, pero no participa. Además, una fábula puede estar en prosa.','La zorra solo emite un juicio sobre el busto. El conflicto con final sorpresivo es más propio del cuento.'])
 P('1.1-1','Epopeya y novela',
  ['Una docente lleva a su curso dos comienzos:',C('Canta, voz antigua, al capitán que durante nueve días sostuvo solo el puente para que su pueblo huyera. Los dioses lo miraban y el río le prestaba su fuerza.','Texto 1'),C('A Rosa le quedaban dos pasajes en la tarjeta y una entrevista a las nueve. Repasó la respuesta que nunca le salía y pensó que quizás su hermana tenía razón.','Texto 2'),'Si el primero abre una epopeya y el segundo, una novela, ¿qué diferencia entre ambos géneros se aprecia?'],
  ['La epopeya inventa los hechos que narra y la novela cuenta sucesos que ocurrieron en la realidad.','La epopeya se narra en primera persona y la novela, en tercera.','En la epopeya el héroe actúa por su pueblo y en la novela importa lo que siente una persona común.','En la epopeya actúa un solo personaje y en la novela intervienen varios que se relacionan entre sí.'],'C',
  'Compara por quién actúa cada protagonista y qué llegamos a saber de lo que piensa.',
  ['El capitán resiste para salvar a su pueblo y los dioses intervienen. Es un héroe colectivo.','De Rosa conocemos su presupuesto, sus nervios y sus dudas. Es una persona corriente vista por dentro.','Esa es la diferencia que muestran los textos: héroe que representa a su comunidad frente a individuo con vida interior.'],
  ['Las dos son obras de ficción, aunque una epopeya pueda inspirarse en hechos históricos.','Ambos fragmentos están en tercera persona.','En el primero también aparecen el pueblo y los dioses.'])
 P('1.1-1','Qué distingue a un cuento',
  ['Un curso comparará cuentos y novelas.','¿Qué característica distingue mejor al cuento de la novela?'],
  ['Narra hechos ficticios.','Usa un narrador que conoce lo que piensan los personajes.','Se organiza en inicio, desarrollo y desenlace.','Concentra la acción en un conflicto y busca un efecto único.'],'D',
  'Descarta todo lo que también se podría decir de una novela.',
  ['Ficción, narrador omnisciente y estructura de tres momentos aparecen en los dos géneros.','El cuento es breve porque se concentra: un conflicto principal, pocos personajes y un efecto.','La novela tiene espacio para varias historias, más personajes y mayor desarrollo.'],
  ['Es cierto, pero la novela también narra hechos ficticios.','El narrador omnisciente aparece en cuentos y en novelas.','Muchas novelas siguen ese orden, con más episodios. No sirve para distinguirlos.'])
 P('1.1-1','Lo que sabe el narrador',
  ['Lee el siguiente fragmento:',C('Pablo se aferró instintivamente a las piernas de su padre. Zumbábanle los oídos y el piso que huía debajo de sus pies le producía una extraña sensación de angustia.','Baldomero Lillo, «La compuerta número 12»'),'Según su conocimiento de los hechos, ¿qué tipo de narrador hay?'],
  ['Omnisciente, porque conoce las sensaciones del personaje.','Protagonista, porque vive lo que cuenta.','Testigo, porque acompaña al niño en la escena.','Objetivo, porque solo registra lo que se ve desde fuera.'],'A',
  'Pregúntate si alguien que mirara la escena podría saber todo lo que se cuenta.',
  ['Un observador vería que Pablo se aferra a su padre.','No podría saber que le zumban los oídos ni que siente angustia. Son sensaciones internas.','El narrador está fuera de la historia y conoce lo que siente el personaje: es omnisciente.'],
  ['Habla de Pablo en tercera persona. Un protagonista diría «me aferré».','No hay marcas de alguien presente en la escena, como «yo vi» o «estábamos».','Lo visible es el gesto de aferrarse. El zumbido y la angustia no se ven desde fuera.'])
 P('1.1-1','Del estilo directo al indirecto',
  ['Lee el siguiente fragmento:',C('—No pienso volver —dijo Elena, y cerró la maleta.'),'¿Cómo queda en estilo indirecto?'],
  ['Elena dijo: «No pienso volver», y cerró la maleta.','Elena dijo que no pensaba volver y cerró la maleta.','Elena cerró la maleta. No, no pensaba volver.','No pienso volver, dijo Elena cerrando la maleta.'],'B',
  'En el estilo indirecto el narrador cuenta lo dicho con un «que» y ajusta el verbo.',
  ['El estilo directo reproduce las palabras exactas, con raya o comillas.','El indirecto las incorpora a la voz del narrador: «dijo que…».','Cambian la persona y el tiempo: «pienso» pasa a «pensaba».'],
  ['Las comillas reproducen las palabras exactas. Sigue siendo estilo directo.','Es estilo indirecto libre: el pensamiento aparece sin «dijo que».','Conserva «pienso» en primera persona y presente. Es directo, aunque falten los signos.'])

 P('1.1-2','Una nariz descomunal',
  ['Lee los siguientes versos:',V('Érase un hombre a una nariz pegado,\nérase una nariz superlativa','Francisco de Quevedo, «A un hombre de gran nariz»'),'¿Qué figura literaria predomina?'],
  ['Aliteración','Comparación','Hipérbole','Onomatopeya'],'C',
  'Imagina la escena al pie de la letra. ¿Es posible?',
  ['El verso no dice que el hombre tiene una nariz grande, sino que él está pegado a ella.','La medida se lleva a un extremo imposible.','Exagerar para intensificar es una hipérbole. Aquí, además, produce burla.'],
  ['Se repiten palabras completas, no un sonido escogido por su efecto.','No hay un nexo como «cual» o «parece» que una dos elementos semejantes.','Ninguna palabra imita un ruido.'])
 P('1.1-2','El viento en puntillas',
  ['Lee los siguientes versos:',V('El viento entró en puntillas,\napagó la vela\ny se fue sin despedirse.'),'¿Qué figura literaria se reconoce?'],
  ['Personificación','Metáfora','Hipérbole','Comparación'],'A',
  'Observa los verbos. ¿Quién suele hacer esas acciones?',
  ['Entrar en puntillas y despedirse son acciones humanas.','El sujeto que las realiza es el viento, que no es una persona.','Atribuir rasgos humanos a algo que no lo es corresponde a la personificación.'],
  ['La metáfora identifica una cosa con otra, como «el viento es un ladrón». Aquí no se le da otro nombre al viento.','No se exagera una cualidad ni una cantidad.','No hay un nexo que relacione el viento con otro elemento.'])
 P('1.1-2','Cuatro versos y sus figuras',
  ['Una estudiante reunió cuatro versos y anotó una figura para cada uno.','¿En cuál opción la figura está bien reconocida?'],
  ['«Tu risa es un cascabel en la cocina»: comparación','«Como un barco cansado vuelve mi padre»: metáfora','«La tarde se quedó dormida en el parque»: onomatopeya','«El rápido río rueda y ruge en las rocas»: aliteración'],'D',
  'Distingue primero si hay nexo («como», «cual», «parece») y después si importa el significado o el sonido.',
  ['La aliteración repite un sonido para producir un efecto. En «rápido río rueda y ruge en las rocas» la r evoca el agua que golpea.','«Es un cascabel» identifica sin nexo: metáfora. «Como un barco» usa nexo: comparación.','La tarde dormida hace algo propio de los seres vivos: personificación.'],
  ['Falta el nexo. Afirma que la risa es un cascabel, por lo que es metáfora.','El nexo «como» une al padre con el barco. Es comparación.','No imita ningún ruido. La tarde actúa como una persona.'])
 P('1.1-2','Un poema que suena',
  ['Lee los siguientes versos:',V('Tic, tac, la gotera.\nTic, tac, la cuchara.\nY en el techo de zinc,\nel chaparrón: ¡tracatrá!'),'¿Qué figura usa el poema para que quien lee «oiga» la escena?'],
  ['Hipérbole','Onomatopeya','Metáfora','Personificación'],'B',
  'Lee en voz alta las palabras que no aparecerían en una descripción común.',
  ['«Tic, tac» y «tracatrá» no nombran objetos ni acciones.','Imitan el ruido de la gotera, de la cuchara y de la lluvia sobre el zinc.','Imitar un sonido con palabras es una onomatopeya.'],
  ['El chaparrón es ruidoso, pero no se lleva a un extremo imposible.','No se reemplaza una cosa por otra.','La gotera y la cuchara no hacen nada propio de personas.'])

 P('1.1-3','La rima de un cuarteto',
  ['Lee los siguientes versos:',V('Un soneto me manda hacer Violante;\nen mi vida me he visto en tal aprieto,\ncatorce versos dicen que es soneto,\nburla burlando van los tres delante.','Lope de Vega'),'¿Qué rima tienen?'],
  ['Asonante, con el esquema ABAB','Consonante, con el esquema ABBA','Consonante, con el esquema AABB','Asonante, solo en los versos pares'],'B',
  'Compara los finales desde la última vocal acentuada. ¿Coinciden solo las vocales o también las consonantes?',
  ['Los finales son Viol-ante, apri-eto, son-eto y del-ante.','Coinciden vocales y consonantes: la rima es consonante.','El primer verso rima con el cuarto y el segundo con el tercero: ABBA. Es la disposición habitual del cuarteto de un soneto.'],
  ['Coinciden también las consonantes, y los versos que riman no están alternados.','Reconoce bien el tipo de rima, pero en AABB rimarían el primero con el segundo.','Es el esquema del romance. Aquí riman los cuatro versos y con todos sus sonidos.'])
 P('1.1-3','Rasgos de un romance',
  ['Lee los siguientes versos:',V('cuando canta la calandria\ny responde el ruiseñor,\ncuando los enamorados\nvan a servir al amor;\nsino yo, triste, cuitado,\nque vivo en esta prisión','«Romance del prisionero», anónimo. Ortografía modernizada'),'¿Qué rasgos permiten reconocer un romance?'],
  ['Catorce versos de once sílabas con rima consonante','Diez versos de ocho sílabas con rima consonante','Tres versos de cinco, siete y cinco sílabas','Versos de ocho sílabas con rima asonante en los pares'],'D',
  'Cuenta las sílabas de un verso y fíjate en cuáles riman.',
  ['«cuan-do-can-ta-la-ca-lan-dria» tiene ocho sílabas.','«y-res-pon-deel-rui-se-ñor» tiene siete y suma una por terminar en aguda: ocho.','Los versos pares terminan en ó: ruiseñor, amor, prisión. Entre «amor» y «prisión» solo coincide la vocal, así que la rima es asonante. Se mantiene en todo el poema.'],
  ['Esos son los rasgos del soneto.','Esos son los rasgos de la décima.','Esos son los rasgos del haikú.'])
 P('1.1-3','El charco',
  ['Lee el siguiente poema:',V('Pozo en la calle.\nUn niño salta y rompe\nel cielo quieto.'),'¿Qué forma métrica tiene?'],
  ['Haikú','Limerick','Poema diamante','Romance'],'A',
  'Cuenta los versos y las sílabas. Une la vocal final con la inicial de la palabra siguiente.',
  ['Tiene tres versos.','«Po-zoen-la-ca-lle» suma 5, «Un-ni-ño-sal-tay-rom-pe» suma 7 y «el-cie-lo-quie-to» suma 5.','Cinco, siete y cinco sílabas, sin rima y con una imagen de un instante: es un haikú.'],
  ['El limerick tiene cinco versos con rima y un tono humorístico.','El poema diamante tiene siete versos que forman un rombo.','El romance es una serie de versos de ocho sílabas con rima asonante en los pares.'])
 P('1.1-3','Un señor de Taltal',
  ['Lee el siguiente poema:',V('Un señor que vivía en Taltal\nsalía a pescar sin morral;\nllevaba un paraguas,\nbrincaba en las aguas\ny volvía oliendo a sal.'),'¿Qué forma poética se reconoce?'],
  ['Oda','Haikú','Limerick','Soneto'],'C',
  'Observa la cantidad de versos, qué versos riman entre sí y el tono.',
  ['Tiene cinco versos.','Riman el primero, el segundo y el quinto (Taltal, morral, sal), y aparte el tercero y el cuarto (paraguas, aguas): AABBA.','Presenta a un personaje absurdo con humor. Esos rasgos definen al limerick.'],
  ['La oda expresa admiración por alguien o algo, sin este esquema fijo.','El haikú tiene tres versos y no lleva rima.','El soneto tiene catorce versos.'])
 P('1.1-3','Un poema con forma de rombo',
  ['Un estudiante escribió este poema diamante:',V('noche\noscura, quieta\ndormir, soñar, callar\ngrillos, luna, gallo, pan\ndespertar, correr, cantar\nclaro, tibio\ndía'),'¿Qué rasgo propio de esta forma cumple?'],
  ['Cada verso tiene ocho sílabas y riman los pares.','Aumenta y luego disminuye las palabras por verso y une dos opuestos.','Tiene cinco versos, y riman el primero, el segundo y el quinto.','Elogia con admiración un objeto cotidiano que parece no tener importancia.'],'B',
  'Cuenta las palabras de cada verso y compara la primera con la última.',
  ['La cantidad de palabras es 1, 2, 3, 4, 3, 2, 1. Eso dibuja el rombo.','Empieza en «noche» y termina en «día», que son opuestos.','El verso central hace el cambio: los grillos y la luna son de la noche; el gallo y el pan, de la mañana.'],
  ['Es el romance. Aquí no importa la cantidad de sílabas ni hay rima.','Es el limerick. Este poema tiene siete versos.','Es más propio de la oda. El poema pasa de un término a su opuesto, sin elogiar.'])
 P('1.1-3','A una cuchara',
  ['Lee el siguiente fragmento:',V('Te celebro, cuchara,\nluna pequeña de la sopa,\ncompañera de todos los inviernos,\nhumilde y necesaria.'),'¿Qué característica permite reconocerlo como parte de una oda?'],
  ['Exalta con admiración un objeto.','Lamenta la pérdida de un ser querido.','Narra la hazaña de un héroe.','Critica un vicio de la sociedad con burla.'],'A',
  'Fíjate en el primer verbo y en la actitud de quien habla.',
  ['El hablante se dirige a la cuchara y la «celebra».','La nombra con términos elogiosos: «compañera», «necesaria».','La oda canta y exalta a una persona, una idea o un objeto, incluso uno cotidiano.'],
  ['Es propio de la elegía. Aquí no hay pérdida ni dolor.','Es propio de la épica. El fragmento no cuenta una acción.','Es propio de la sátira. El tono es de aprecio, no de burla.'])

 P('1.1-4','Las notas dormidas',
  ['Lee los siguientes versos:',V('Del salón en el ángulo oscuro,\nde su dueño tal vez olvidada,\nsilenciosa y cubierta de polvo\nveíase el arpa.\n\n¡Cuánta nota dormía en sus cuerdas,\ncomo el pájaro duerme en las ramas,\nesperando la mano de nieve\nque sabe arrancarlas!','Gustavo Adolfo Bécquer, Rima VII'),'¿Qué sentido tiene que las notas «duerman» en las cuerdas?'],
  ['El instrumento está roto y ya no puede producir ningún sonido.','El dueño descansa mientras otra persona toca.','Hay una música posible que espera a quien la despierte.','La música del arpa provoca sueño.'],'C',
  'Lo que duerme puede despertar. Relaciónalo con «esperando la mano».',
  ['El arpa está abandonada y en silencio.','Las notas no han desaparecido: duermen, como el pájaro en la rama, y «esperan».','La personificación expresa un talento que existe, pero necesita que alguien lo haga sonar.'],
  ['El arpa está olvidada y con polvo. Nada indica que esté rota.','El dueño quizás la olvidó. En estos versos nadie está tocando.','Lee «dormir» como el efecto en quien escucha, pero quienes duermen son las notas.'])
 P('1.1-4','Enero en julio',
  ['Lee los siguientes versos:',V('Mi abuela guarda el verano\nen frascos de mermelada.\nEn julio abre uno\ny se llena la casa de enero.'),'¿Qué expresa el verso «y se llena la casa de enero»?'],
  ['El sabor trae de vuelta la calidez y los recuerdos del verano.','La casa se entibia porque alguien acaba de encender la estufa.','La abuela confunde los meses del año.','El verano se adelantó.'],'A',
  'Pregúntate qué hay en realidad dentro del frasco y qué representa.',
  ['En el frasco hay mermelada hecha con fruta del verano.','En Chile, enero es verano y julio, invierno.','Al abrirlo, el olor y el sabor devuelven esa estación. «Enero» representa el verano recordado.'],
  ['Toma el calor de manera literal y agrega un dato que no aparece.','Lee «enero» como un error y no como una imagen.','El poema dice que es julio. La estación no cambia, cambia lo que se siente.'])
 P('1.1-4','Lluvia tras los cristales',
  ['Lee los siguientes versos:',V('Una tarde parda y fría\nde invierno. Los colegiales\nestudian. Monotonía\nde lluvia tras los cristales.','Antonio Machado, «Recuerdo infantil»'),'¿Qué relación crea la imagen de la lluvia con lo que ocurre en la clase?'],
  ['Interrumpe el estudio y alegra a los niños.','Anuncia que vendrá un tiempo mejor.','Obliga a suspender la lección.','Refleja el tedio de una jornada que se repite.'],'D',
  'Detente en la palabra «monotonía». ¿A qué más se puede aplicar?',
  ['La lluvia cae siempre igual: eso es «monotonía».','El adjetivo «parda» y el frío apagan la escena donde los colegiales estudian.','El paisaje y la clase comparten el mismo ánimo: repetición y aburrimiento.'],
  ['Nada se interrumpe: «los colegiales estudian».','No hay señales de cambio. El tono es apagado.','La lluvia queda «tras los cristales» y la clase continúa.'])

 P('1.1-5','El agua mustia',
  ['Lee los siguientes versos:',V('Sobre el campo el agua mustia\ncae fina, grácil, leve;\ncon el agua cae angustia;\nllueve…','Carlos Pezoa Véliz, «Tarde en el hospital»'),'¿Qué efecto produce que el agua sea «mustia» y que con ella caiga «angustia»?'],
  ['Da movimiento y alegría al paisaje.','Traslada al paisaje la tristeza del hablante.','Vuelve la descripción precisa y científica.','Crea suspenso sobre lo que va a ocurrir.'],'B',
  '¿Puede el agua estar triste? Piensa en quién siente eso.',
  ['«Mustia» significa triste o marchita. Es un estado de ánimo puesto en el agua.','La angustia cae junto con la lluvia, como si estuviera en el aire.','El lenguaje figurado hace que el paisaje muestre lo que siente quien habla. El poema transmite melancolía.'],
  ['El agua cae «leve» y el ánimo es de angustia.','El verso no informa cuánto llueve ni por qué. Expresa un sentimiento.','No se anuncia ningún hecho. La lluvia se mantiene igual.'])
 P('1.1-5','El hermano que ronca',
  ['Lee el siguiente poema:',V('Mi hermano ronca tan fuerte\nque despierta a los volcanes.\nEl vecino, por si acaso,\nduerme con casco y con guantes.'),'¿Qué efecto busca la exageración en el poema completo?'],
  ['Miedo ante un peligro de la naturaleza que amenaza a la familia','Nostalgia por la infancia','Humor, al volver descomunal algo cotidiano','Compasión por un hermano enfermo'],'C',
  'Compara lo que ocurre de verdad con la forma en que se cuenta.',
  ['El hecho real es común: alguien ronca.','La hipérbole lo agranda hasta despertar volcanes, y el vecino responde con casco y guantes.','La distancia entre lo pequeño del hecho y lo enorme de la imagen provoca risa.'],
  ['Los volcanes son parte de la exageración, no una amenaza real.','No se recuerda un pasado. Se habla en presente.','El ronquido no se presenta como un problema de salud.'])
 P('1.1-5','La sombra del sauce',
  ['Lee los siguientes versos en voz alta:',V('Suave susurra la sombra\nsobre el silencio del sauce,\ny el sueño, sin hacer ruido,\nse sienta a soñar en su cauce.'),'¿Qué efecto produce la repetición del sonido s?'],
  ['Sugiere un ambiente de calma y murmullo.','Marca un ritmo de marcha.','Transmite enojo.','Imita el estruendo de una tormenta que se acerca.'],'A',
  'Relaciona el sonido con el significado de «susurra», «silencio» y «sueño».',
  ['El sonido s se repite en casi todas las palabras: es una aliteración.','Es un sonido suave y continuo, parecido a un susurro.','Se suma a «suave», «silencio» y «sin hacer ruido»: el efecto es de calma.'],
  ['Una marcha pide golpes regulares y sonidos fuertes, como p o t.','Ninguna palabra expresa molestia.','El sonido y el vocabulario indican lo contrario: silencio y suavidad.'])

 {
  // Cómics dibujados para esta práctica.
  const {tinta,gris,azul,naranja,verde}=T
  const mesa=`<path d="M20 160h200l10 38H10z" fill="#e9d8c4" stroke="${tinta}" stroke-width="2"/>`
  const fono=(x,y)=>`<rect x="${x}" y="${y}" width="18" height="28" rx="3" fill="#dff1fb" stroke="${tinta}" stroke-width="2"/>`
  P('1.1-6','Tres teléfonos y una pregunta',
   ['Observa el siguiente cómic:',T.comic([
     {fondo:'#fff7ea',personas:[{x:120,y:168,cara:'habla',color:naranja},{x:48,y:176,color:azul,alto:62},{x:192,y:176,color:verde,alto:62}],extra:mesa+fono(40,150)+fono(184,150),globos:[{t:['¿Cómo les fue hoy?'],x:120,y:14,a:[120,70]}]},
     {fondo:'#fff7ea',personas:[{x:120,y:168,cara:'triste',color:naranja},{x:48,y:176,color:azul,alto:62},{x:192,y:176,color:verde,alto:62}],extra:mesa+fono(40,150)+fono(184,150),globos:[{t:['…'],x:120,y:24,size:18}]},
     {fondo:'#fff7ea',personas:[{x:120,y:168,color:naranja},{x:48,y:176,cara:'feliz',color:azul,alto:62},{x:192,y:176,cara:'feliz',color:verde,alto:62}],extra:mesa+fono(40,150)+fono(184,150)+fono(111,146),globos:[{t:['Mensaje: ¿Cómo les fue?'],x:120,y:8,size:13},{t:['¡Bien!'],x:44,y:54,size:13},{t:['¡Genial!'],x:196,y:54,size:13}]}
    ],'Cómic de tres viñetas en una mesa familiar. En la primera, una mujer pregunta «¿Cómo les fue hoy?» a dos niños que miran sus teléfonos. En la segunda hay silencio y la mujer está triste. En la tercera, ella escribe la misma pregunta en su teléfono y los niños, que siguen en la mesa, responden contentos.'),
    '¿Cuál es el tema central?'],
   ['El alto precio de los teléfonos','La pérdida de la conversación cara a cara','La falta de tiempo para comer en familia durante la semana','La utilidad de los teléfonos en los estudios'],'B',
   'Compara la segunda viñeta con la tercera. ¿Qué cambió y qué siguió igual?',
   ['La pregunta es la misma en la primera y en la tercera viñeta. También están sentados a la misma mesa.','Solo hay respuesta cuando la pregunta llega por el teléfono.','El cómic muestra una conversación que se pierde aunque las personas estén juntas.'],
   ['No hay ninguna referencia al costo.','La familia sí está comiendo reunida. Lo que falta es la conversación.','Los niños no usan el teléfono para estudiar.'])
  const cartel=(l,borroso)=>`<rect x="118" y="60" width="108" height="64" rx="4" fill="#fff" stroke="${tinta}" stroke-width="2"/><path d="M172 124v66" stroke="${tinta}" stroke-width="5"/>`+(borroso?`<path transform="translate(0 26)" d="M128 56q10 6 20 0t20 0t20 0t24 2M130 78q12 8 22 0t22 2t30 -2M146 60v26M184 58v32" stroke="${azul}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>`:l.map((s,i)=>T.texto(172,86+i*21,s,{size:16,w:750,fill:azul})).join(''))
  const llave=(gota)=>`<path d="M8 104h34v12" fill="none" stroke="${gris}" stroke-width="9" stroke-linejoin="round"/>`+(gota?`<path d="M42 118v${gota}" stroke="#4aa8d8" stroke-width="7" stroke-linecap="round"/>`:'')
  const charco=(w)=>`<ellipse cx="${w}" cy="190" rx="${w-6}" ry="9" fill="#a9d8ef"/>`
  P('1.1-6','El cartel del agua',
   ['Observa el siguiente cómic:',T.comic([
     {fondo:'#f3f9f4',atras:cartel(['CUIDA','EL AGUA']),personas:[{x:92,y:190,cara:'feliz',color:naranja,mira:1}],globos:[{t:['¡Quedó perfecto!'],x:66,y:12,a:[88,96]}]},
     {fondo:'#f3f9f4',atras:cartel(['CUIDA','EL AGUA'])+llave(66)+charco(60),personas:[{x:92,y:190,cara:'feliz',color:naranja,mira:1}],globos:[{t:['Dejo el pincel en agua','y voy a contarles'],x:104,y:6,a:[92,98],size:12}]},
     {fondo:'#f3f9f4',atras:llave(66)+charco(114)+cartel([],true),personas:[{x:92,y:190,cara:'triste',color:naranja,mira:1}]}
    ],'Cómic de tres viñetas. En la primera, un niño termina un cartel que dice «Cuida el agua». En la segunda deja la llave abierta para lavar el pincel y se va contento, mientras se forma un charco. En la tercera, la llave sigue abierta, el agua inundó el lugar y las letras del cartel se borraron.'),
    '¿Cuál es el tema central?'],
   ['La importancia del arte en la escuela','La escasez de agua que afecta a las ciudades del país','La perseverancia de quien vuelve a intentarlo tras un error','La contradicción entre lo que se dice y lo que se hace'],'D',
   'Compara el mensaje del cartel con lo que hace el personaje.',
   ['El cartel pide cuidar el agua.','Su autor deja la llave abierta y no se da cuenta.','El agua derramada borra su propio mensaje. El cómic habla de no actuar de acuerdo con lo que uno defiende.'],
   ['Pintar el cartel es la situación, no el tema.','No se muestra falta de agua, sino que se desperdicia.','El personaje no vuelve a intentarlo.'])
  const bla=(n)=>{const w=[70,130,214][n],h=[42,78,128][n],f=[13,14,15][n],s=['bla bla','bla bla bla bla','bla bla bla bla bla bla'][n],filas=Math.floor((h-12)/18),cola=['M184 51L182 74L198 51','M184 87L182 96L198 87','M196 137L236 166L212 137']
   return `<rect x="${230-w}" y="10" width="${w-6}" height="${h}" rx="13" fill="#fff" stroke="${tinta}" stroke-width="2"/><path d="${cola[n]}" fill="#fff" stroke="${tinta}" stroke-width="2" stroke-linejoin="round"/>`+Array.from({length:filas},(_,i)=>T.texto(230-w/2-3,24+(h-filas*18)/2+i*18,s.slice(0,Math.floor((w-24)/(f*.5))).trim(),{size:f,w:600,fill:gris})).join('')}
  P('1.1-7','El globo que crece',
   ['Observa el siguiente cómic. Un docente explica algo a un estudiante.',T.comic([
     {fondo:'#f4f4fb',personas:[{x:178,y:196,cara:'habla',color:gris,alto:96,mira:-1},{x:62,y:196,color:azul,alto:80,mira:1}],extra:bla(0)},
     {fondo:'#f4f4fb',personas:[{x:178,y:196,cara:'habla',color:gris,alto:76,mira:-1},{x:58,y:196,color:azul,alto:54,mira:1}],extra:bla(1)},
     {fondo:'#f4f4fb',personas:[{x:40,y:197,cara:'triste',color:azul,alto:34,mira:1}],extra:bla(2)}
    ],'Cómic de tres viñetas. Un docente habla con un globo lleno de «bla bla». En cada viñeta el globo ocupa más espacio y el estudiante aparece más pequeño. En la última casi no queda lugar para él.'),
    '¿Qué sentido aportan los cambios de tamaño del globo y del estudiante?'],
   ['Muestran que el docente se aleja del estudiante.','Muestran que pasaron varios años.','Muestran que el discurso abruma al estudiante.','Muestran que el estudiante aprende más en cada viñeta.'],'C',
   'En un cómic el tamaño puede expresar importancia o cómo se siente un personaje.',
   ['El globo repite «bla bla»: importa la cantidad de palabras y no su contenido.','A medida que crece, el estudiante se achica hasta quedar en un rincón y triste.','Es una metáfora visual, con exageración: se siente aplastado por tanta explicación.'],
   ['La distancia no cambia. Lo que crece es el globo.','No hay señales del paso del tiempo, como otra ropa o más edad.','El gesto final es de desánimo, no de comprensión.'])
  const sofa=`<path d="M34 128h172v48H34z" fill="#c9d3ea" stroke="${tinta}" stroke-width="2"/><path d="M22 142h22v46H22zM196 142h22v46h-22z" fill="#aab8d8" stroke="${tinta}" stroke-width="2"/>`
  const hoja=(d)=>`<rect x="10" y="66" width="46" height="42" rx="4" fill="#fff" stroke="${tinta}" stroke-width="2"/><path d="M10 78h46" stroke="${naranja}" stroke-width="6"/>`+T.texto(33,101,d,{size:15,w:700})
  // Telaraña en una esquina: hilos desde el centro y arcos que los unen.
  const red=(x,y,r,desde)=>{const pt=(d,j)=>{const g=(desde+j*22.5)*Math.PI/180;return [x+d*Math.cos(g),y+d*Math.sin(g)].map(v=>v.toFixed(1)).join(' ')}
   return `<path d="${[0,1,2,3,4].map(j=>`M${x} ${y}L${pt(r,j)}`).join('')}${[.35,.65,.92].map(k=>[0,1,2,3].map(j=>`M${pt(r*k,j)}Q${pt(r*k*.86,j+.5)} ${pt(r*k,j+1)}`).join('')).join('')}" stroke="${gris}" stroke-width="1.5" fill="none"/>`}
  const tela=red(2,2,62,0)+red(238,112,58,90)
  P('1.1-7','Mañana sin falta',
   ['Observa el siguiente cómic:',T.comic([['LUN',''],['JUE',''],['DIC',tela]].map(([d,x],i)=>({fondo:'#faf6f1',atras:hoja(d)+sofa,personas:[{x:120,y:178,cara:i<2?'feliz':'calma',color:verde,alto:66}],extra:x,globos:[{t:['Mañana sin falta','empiezo a correr'],x:142,y:8,a:[124,90],size:13}]})),
     'Cómic de tres viñetas. Una persona sentada en un sillón dice en las tres «Mañana sin falta empiezo a correr». El calendario de la pared dice lunes, luego jueves y luego diciembre. En la última viñeta hay telarañas sobre el sillón.'),
    '¿Qué recurso da sentido al cómic y con qué efecto?'],
   ['La repetición y las telarañas, que exageran la espera para burlarse de quien posterga.','El calendario, que informa con exactitud las fechas de una competencia de atletismo.','La personificación del sillón, que atrapa al personaje e impide que pueda levantarse.','La onomatopeya, que imita el ruido de los pasos de quien sale a correr por la calle.'],'A',
   'Mira qué se repite en las tres viñetas y qué cambia a su alrededor.',
   ['La frase y la postura son idénticas en las tres viñetas.','El calendario avanza y aparecen telarañas: el personaje no se ha movido en meses.','Esa exageración visual contradice el «sin falta». El efecto es irónico y humorístico.'],
   ['El calendario marca el paso del tiempo. No se menciona ninguna competencia.','El sillón no actúa como persona. Quien no se mueve es el personaje.','No hay ninguna palabra que imite un sonido.'])
 }

 // ---------- 1.2 Textos no literarios ----------
 P('1.2-1','El comienzo de una noticia',
  ['Lee la siguiente noticia:',C('Caleta Los Boldos, 3 de marzo. Seis pescadores liberaron ayer en la mañana a una ballena enredada en una red. La maniobra duró dos horas y contó con la asesoría de la Armada. El animal nadó mar adentro sin heridas visibles.'),'¿Qué característica del género se observa en el comienzo?'],
  ['Expone la opinión del medio sobre el hecho.','Desarrolla las causas del problema con citas de expertos.','Responde qué ocurrió, quiénes participaron, cuándo y dónde.','Presenta los hechos en orden cronológico desde su origen.'],'C',
  'Intenta responder las preguntas básicas usando solo la primera oración y su encabezado.',
  ['Dónde: caleta Los Boldos. Cuándo: ayer en la mañana. Quiénes: seis pescadores. Qué: liberaron a una ballena.','La noticia entrega primero lo esencial y deja los detalles para después.','Ese comienzo se conoce como entrada o lead.'],
  ['No hay valoraciones. La opinión del medio aparece en la editorial.','No hay citas ni causas. Eso es más propio de un reportaje.','Empieza por el resultado, no por el origen. La noticia ordena por importancia.'])
 P('1.2-1','Artículo informativo o noticia',
  ['Lee el siguiente texto:',C('El desierto florido es un fenómeno que ocurre algunos años en Atacama. Cuando la lluvia es suficiente, germinan semillas que han permanecido enterradas. En pocas semanas aparecen numerosas especies, entre ellas la añañuca y la pata de guanaco.'),'¿Qué rasgo permite clasificarlo como artículo informativo y no como noticia?'],
  ['Explica un fenómeno general, sin depender de un hecho reciente.','Usa un lenguaje objetivo, sin palabras que valoren lo que describe.','Entrega datos que se pueden comprobar en otras fuentes.','Está escrito en tercera persona.'],'A',
  'Descarta los rasgos que también tendría una noticia.',
  ['La noticia informa un suceso actual. Este texto sirve igual hoy o en cinco años.','Dice qué es el fenómeno, cuándo se produce y qué se observa.','Explicar un tema de manera general es el propósito del artículo informativo.'],
  ['La noticia también busca un lenguaje objetivo.','La noticia también entrega datos comprobables.','La noticia también se escribe en tercera persona.'])
 P('1.2-1','La vida de Eloísa Díaz',
  ['Lee el siguiente fragmento:',C('Eloísa Díaz Insunza nació en Santiago en 1866. Estudió en la Escuela de Medicina de la Universidad de Chile y se tituló a comienzos de 1887. Fue la primera médica del país. Murió en Santiago en 1950.'),'¿Qué característica de la biografía organiza el texto?'],
  ['Narra en primera persona la vida de quien escribe.','Registra día a día las vivencias personales de quien escribe.','Reproduce las preguntas y las respuestas de una conversación.','Presenta en orden cronológico hechos de la vida de otra persona.'],'D',
  'Observa las fechas y quién cuenta los hechos.',
  ['El texto habla de Eloísa Díaz en tercera persona.','Las fechas avanzan: 1866, 1887, 1950.','Selecciona hitos de una vida real y los ordena en el tiempo. Eso es una biografía.'],
  ['Es la autobiografía. Aquí no hay un «yo».','Es el diario de vida. El texto resume más de ochenta años en cuatro oraciones.','Es la entrevista. No hay preguntas ni respuestas.'])

 P('1.2-2','Fichas de salitre',
  ['Lee el siguiente texto:',C('A fines del siglo XIX, el salitre era una de las principales fuentes de ingreso del Estado chileno. Miles de personas viajaron a trabajar al norte. Vivían en campamentos y muchas recibían su paga en fichas que solo se podían usar en la pulpería de la oficina. Esas condiciones ayudan a entender las huelgas de comienzos del siglo XX.'),'¿Cuál es su propósito comunicativo?'],
  ['Convencer de modificar las leyes laborales actuales','Explicar un proceso del pasado y sus consecuencias','Entretener con una aventura ambientada en el norte','Dar instrucciones para investigar sobre el salitre'],'B',
  'Mira qué hace la última oración con todo lo anterior.',
  ['Ubica el proceso en una época: fines del siglo XIX.','Describe las condiciones de vida y de pago.','Las relaciona con un hecho posterior: «ayudan a entender las huelgas». Un relato histórico expone y explica el pasado.'],
  ['No plantea una tesis ni pide un cambio en el presente.','No hay personajes ni conflicto. Se habla de miles de personas y de condiciones generales.','No indica pasos que alguien deba seguir.'])
 P('1.2-2','Lo que revela la superestructura',
  ['Un texto tiene estas partes: el título «¿Cómo respiran los peces?», una introducción que presenta la pregunta, dos párrafos que describen las branquias y el recorrido del agua, un esquema rotulado y una síntesis.','¿Qué propósito comunicativo revela esa organización?'],
  ['Convencer de proteger a los peces','Contar una historia ambientada en el mar','Indicar paso a paso cómo cuidar una pecera','Hacer comprender un proceso natural'],'D',
  'La superestructura es el esqueleto del texto. ¿Qué tipo de texto parte con una pregunta y termina con una síntesis?',
  ['El título abre una pregunta sobre un proceso.','El desarrollo describe sus partes y su funcionamiento, y el esquema lo aclara.','La síntesis cierra la respuesta. Es la organización de un artículo que explica.'],
  ['Un texto persuasivo tendría una tesis y argumentos.','Una narración tendría personajes, conflicto y desenlace.','Un instructivo tendría materiales y pasos.'])
 P('1.2-2','Ocho kilómetros',
  ['Lee el siguiente fragmento de una biografía:',C('De manos pequeñas y voz firme, la profesora Rosa Ulloa caminó durante treinta años los ocho kilómetros que separaban su casa de la escuela. Nunca faltó a una clase.'),'¿Qué función cumplen la descripción y los datos en el propósito del texto?'],
  ['Informar el estado de los caminos rurales','Criticar la falta de transporte escolar','Destacar el compromiso de la profesora','Presentar a un personaje de ficción'],'C',
  'Une los tres datos: treinta años, ocho kilómetros y ninguna falta. ¿Qué dicen de ella?',
  ['La biografía informa sobre la vida de alguien y elige qué mostrar.','La distancia, los años y la asistencia perfecta apuntan a la misma cualidad.','La descripción «voz firme» la refuerza. Los recursos destacan su compromiso.'],
  ['La distancia sirve para mostrar su esfuerzo. No se describe el camino.','Puede inferirse como problema, pero el texto no reclama ni acusa.','El texto se presenta como biografía y entrega datos de una vida.'])

 P('1.2-3','Un titular y su gráfico',
  ['Un boletín escolar afirma: «Los préstamos de la biblioteca crecieron todos los meses». Junto al texto aparece este gráfico:',T.barras({cat:['Marzo','Abril','Mayo','Junio'],series:[['Préstamos',[120,150,140,180]]],hasta:200,paso:50,unidad:'Libros prestados',alt:'Gráfico de barras de libros prestados: marzo 120, abril 150, mayo 140 y junio 180.'}),'¿Qué relación hay entre el texto y el gráfico?'],
  ['El gráfico contradice la afirmación, porque en mayo los préstamos bajaron.','El gráfico confirma la afirmación, porque junio supera a marzo.','El gráfico amplía la afirmación, porque explica las causas del aumento.','El gráfico no se relaciona con la afirmación, porque usa cantidades.'],'A',
  'La afirmación dice «todos los meses». Comprueba cada paso, no solo el primero y el último.',
  ['De marzo a abril sube de 120 a 150.','De abril a mayo baja de 150 a 140.','Basta un mes de baja para que «crecieron todos los meses» sea falso, aunque el total del período haya aumentado.'],
  ['Compara solo los extremos y pasa por alto la baja de mayo.','El gráfico muestra cantidades, no causas.','Las cantidades son justamente los préstamos de los que habla el texto.'])
 {
  const {tinta,azul}=T,nodos=[['Mar',200,214],['Vapor',74,158],['Nubes',112,56],['Lluvia',288,56],['Ríos',326,158]]
  const fl=nodos.map(([,x,y],i)=>{const [,u,v]=nodos[(i+1)%5],d=Math.hypot(u-x,v-y),a=(u-x)/d,b=(v-y)/d,r=39,p=[x+a*r,y+b*r],q=[u-a*r,v-b*r]
   return T.linea(p,q,{color:azul,ancho:2.5})+T.poligono([q,[q[0]-a*11-b*6,q[1]-b*11+a*6],[q[0]-a*11+b*6,q[1]-b*11-a*6]],{relleno:azul,color:azul,ancho:1})}).join('')
  P('1.2-3','Lo que agrega un diagrama',
   ['Un artículo dice: «El agua del mar se evapora, forma nubes y cae como lluvia». Lo acompaña este diagrama:',T.lienzo(400,256,'Diagrama circular con flechas: del mar al vapor, del vapor a las nubes, de las nubes a la lluvia, de la lluvia a los ríos y de los ríos al mar.',fl+nodos.map(([n,x,y])=>T.circulo([x,y],35,{relleno:'#edf2ff',color:tinta})+T.texto(x,y+5,n,{size:15,w:650})).join(''),420),'¿Qué información agrega el diagrama al texto?'],
   ['La cantidad de agua que se evapora cada día','La causa por la que el agua se evapora','El paso del vapor a las nubes','El regreso del agua al mar por los ríos'],'D',
   'Sigue las flechas y separa lo que ya decía el texto de lo que solo aparece en el dibujo.',
   ['El texto nombra mar, evaporación, nubes y lluvia, y ahí termina.','El diagrama suma los ríos y una flecha que vuelve al mar.','Esa flecha cierra el círculo: el proceso se repite. Es la información nueva.'],
   ['No hay cantidades en el diagrama.','Las flechas muestran el orden, no el motivo.','Eso ya está en el texto: «se evapora, forma nubes».'])
 }
 P('1.2-3','El último bus',
  ['Un aviso municipal dice: «Desde marzo cambian los horarios. Revisa la tabla y planifica tu regreso».',[['Recorrido','Primer bus','Último bus','Frecuencia'],['Norte','6:30','22:00','Cada 20 min'],['Sur','7:00','21:00','Cada 40 min']],'Una persona sale de su trabajo a las 21:30 y necesita el recorrido Sur. ¿Qué concluye al relacionar el aviso con la tabla?'],
  ['Debe esperar hasta 40 minutos.','No alcanza a tomarlo, porque el último sale a las 21:00.','Puede tomarlo hasta las 22:00.','Le conviene esperar el primer bus, que sale a las 7:00 de la noche.'],'B',
  'Ubica primero la fila correcta y después la columna que responde la pregunta.',
  ['La fila es Sur y el dato que importa es «Último bus».','El último sale a las 21:00.','A las 21:30 ya no hay servicio. Por eso el aviso pide planificar el regreso.'],
  ['La frecuencia solo sirve mientras hay servicio.','Lee la hora del recorrido Norte.','El de las 7:00 es el primero de la mañana.'])

 {
  const {tinta,verde,naranja}=T
  P('1.2-4','Diez pilas por un árbol',
   ['Observa el siguiente afiche:',T.lienzo(340,300,'Afiche municipal: «¡Tus pilas valen un árbol! Trae 10 pilas usadas y llévate un quillay. Sábado, 10:00 a 14:00, Plaza de Armas. Municipalidad de Los Boldos».',
     `<rect x="4" y="4" width="332" height="292" rx="12" fill="#eef7ef" stroke="${tinta}" stroke-width="2"/>`+T.texto(170,46,'¡Tus pilas valen un árbol!',{size:23,w:800,fill:verde})+
     [70,104,138].map(x=>`<rect x="${x-9}" y="94" width="18" height="44" rx="3" fill="#fff" stroke="${tinta}" stroke-width="2"/><rect x="${x-4}" y="87" width="8" height="8" fill="${tinta}"/><rect x="${x-9}" y="120" width="18" height="18" fill="${naranja}"/>`).join('')+
     `<path d="M168 116h32m-9 -8l9 8l-9 8" fill="none" stroke="${tinta}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M246 144v-34" stroke="#7a4b22" stroke-width="7"/><circle cx="246" cy="96" r="24" fill="${verde}" stroke="${tinta}" stroke-width="2"/>`+
     T.texto(170,180,'Trae 10 pilas usadas y llévate un quillay',{size:15.5,w:650})+T.texto(170,212,'Sábado, 10:00 a 14:00, Plaza de Armas',{size:15,w:550})+T.linea([24,238],[316,238],{ancho:1.5})+T.texto(170,268,'Municipalidad de Los Boldos',{size:15,w:700}),360),
     '¿Cuál es la situación de enunciación?'],
   ['Una empresa ofrece pilas nuevas a los clientes que visitan su tienda.','Un vecino reclama por la basura de su barrio.','Una municipalidad invita a sus vecinos a entregar pilas usadas.','Una escuela informa los resultados de una campaña.'],'C',
   'Identifica quién firma, a quién le habla y qué quiere que haga.',
   ['Emisor: la Municipalidad de Los Boldos, que firma el afiche.','Destinatario: los vecinos, a quienes trata de tú («trae», «llévate»).','Finalidad: que lleven pilas usadas el sábado. Es una invitación a actuar.'],
   ['Las pilas se reciben, no se venden, y quien firma no es una empresa.','No hay queja ni la voz de un vecino.','La actividad todavía no ocurre. No hay resultados.'])
 }
 P('1.2-4','El paradero sin techo',
  ['Lee la siguiente carta:',C('Señora directora:\nEl paradero de la calle Los Aromos lleva ocho meses sin techo. Este invierno, decenas de estudiantes esperarán el bus bajo la lluvia. Pido a la autoridad que cumpla el compromiso que firmó en marzo.\nMarta Soto, apoderada','Carta enviada a un diario'),'¿A quién va dirigida la petición y con qué propósito?'],
  ['A la autoridad responsable, para que repare el paradero','A la directora del diario, para que publique un reportaje','A los estudiantes, para que lleven paraguas','A los vecinos, para informarles el estado de la calle'],'A',
  'El saludo indica quién recibe la carta. Busca aparte a quién se le pide algo.',
  ['La carta llega a la directora porque así se publica en un diario.','La petición es explícita: «Pido a la autoridad que cumpla».','El propósito es conseguir que se repare el paradero. Al publicarla, la petición se vuelve pública.'],
  ['La directora es la vía para publicar la carta, pero no se le pide un reportaje.','Los estudiantes son los afectados, no los destinatarios.','La información sobre el estado de la calle apoya la petición.'])
 P('1.2-4','Una etiqueta',
  ['Lee el siguiente texto:',C('Mantener fuera del alcance de los niños.\nNo mezclar con cloro.\nEn caso de contacto con los ojos, lavar con abundante agua.','Etiqueta de un producto de limpieza'),'¿Qué caracteriza su situación de enunciación?'],
  ['Un médico receta un tratamiento a un paciente intoxicado.','Una tienda destaca las ventajas de un producto.','Una clienta cuenta a otras personas su experiencia con el producto.','El fabricante indica al usuario cómo prevenir accidentes.'],'D',
  'Observa la forma de los verbos: mantener, no mezclar, lavar.',
  ['El texto está en el envase: habla el fabricante.','Se dirige a cualquier persona que use el producto.','Los verbos en infinitivo dan instrucciones. La finalidad es prevenir accidentes.'],
  ['Lavar los ojos es una indicación de seguridad, no una receta para un paciente.','No se menciona ninguna ventaja.','No hay un «yo» que cuente algo que le ocurrió.'])

 P('1.2-5','Un festival',
  ['Lee el siguiente fragmento de una nota de prensa:',C('El festival reunió a 3.200 personas en dos días. Fue una fiesta inolvidable. Actuaron catorce grupos y la entrada costó $2.000.'),'¿Cuál oración corresponde a una opinión?'],
  ['El festival reunió a 3.200 personas en dos días.','Fue una fiesta inolvidable.','Actuaron catorce grupos.','La entrada costó $2.000.'],'B',
  'Pregúntate qué se podría comprobar con un registro.',
  ['La asistencia, la cantidad de grupos y el precio se pueden verificar.','«Inolvidable» depende de quién lo diga: es una valoración.','Por eso esa oración es una opinión, aunque aparezca entre datos.'],
  ['Es un dato que se puede contar.','Es un dato que figura en el programa.','Es un dato que se puede comprobar en la entrada.'])
 P('1.2-5','Un hecho teñido de opinión',
  ['Un curso busca oraciones que presenten un hecho comprobable y, al mismo tiempo, muestren la opinión de quien escribe.','¿Cuál oración cumple con las dos condiciones?'],
  ['El puente se inauguró el lunes.','Me parece que el puente debió construirse mucho antes en esta ciudad.','Con un retraso vergonzoso, el puente se inauguró el lunes.','El puente mide 140 metros y tiene dos pistas.'],'C',
  'Quita las palabras que valoran. ¿Queda un dato?',
  ['Al quitar «con un retraso vergonzoso» queda «el puente se inauguró el lunes», que se puede comprobar.','«Vergonzoso» es un juicio de quien escribe.','La oración combina hecho y opinión. En la prensa es la forma más difícil de detectar.'],
  ['Solo contiene un hecho.','Solo expresa una opinión, marcada con «me parece».','Solo entrega datos medibles.'])
 P('1.2-5','El dato y quien lo comenta',
  ['Lee el siguiente fragmento:',C('Según el registro oficial, la matrícula bajó 2 % este año. Un vocero lo calificó como «una señal preocupante».'),'¿Qué debería concluir un lector que distingue hechos de opiniones?'],
  ['La baja es un dato y «preocupante» es una valoración.','Las dos son hechos, porque vienen de fuentes oficiales.','Las dos son opiniones, porque alguien las dijo.','La baja es una opinión y la preocupación es un hecho.'],'A',
  'Una fuente oficial también puede opinar.',
  ['El 2 % se puede verificar en el registro.','«Señal preocupante» interpreta ese dato. Otra persona podría pensar distinto.','Que el vocero lo dijo es un hecho. Lo que dijo es una opinión.'],
  ['El cargo de quien habla no convierte un juicio en un hecho.','El dato se puede comprobar, sin importar quién lo mencione.','Invierte los dos conceptos.'])

 P('1.2-6','Una ciudad y sus árboles',
  ['Lee el siguiente fragmento de la editorial de un diario local:',C('Una ciudad que corta sus árboles para ensanchar calles se equivoca dos veces: pierde sombra y gana tacos. El municipio todavía está a tiempo de corregir el proyecto.'),'¿Qué función cumple este texto periodístico?'],
  ['Entretener','Informar','Educar','Formar opinión'],'D',
  'Busca verbos y expresiones que valoren, además de lo que se pide al final.',
  ['«Se equivoca dos veces» es un juicio del medio.','Lo apoya con razones: pierde sombra y gana tacos.','La última oración propone un cambio. La editorial busca influir en lo que piensa la audiencia: formar opinión.'],
  ['El tono es crítico y el tema es público. No busca divertir.','Menciona un proyecto, pero no entrega sus datos. Lo evalúa.','No enseña un contenido ni un procedimiento.'])
 P('1.2-6','El cochayuyo',
  ['Una sección semanal de un diario publica lo siguiente:',C('¿Sabías que el cochayuyo es un alga? Se recolecta en gran parte de la costa chilena. Aquí te enseñamos a reconocerlo, limpiarlo y cocinarlo.'),'¿Qué función predomina?'],
  ['Formar opinión','Educar','Informar un hecho reciente','Denunciar un problema'],'B',
  'Piensa con qué se queda el lector al terminar: ¿una noticia, una postura o un aprendizaje?',
  ['La pregunta inicial introduce un conocimiento.','La sección «enseña» a reconocer, limpiar y cocinar.','El lector termina sabiendo hacer algo. La función es educar.'],
  ['No defiende una postura.','No ocurrió nada nuevo. Lo que dice sirve en cualquier fecha.','No señala a nadie ni expone un daño.'])
 P('1.2-6','En qué se apoya una columna',
  ['Lee el siguiente fragmento de una columna:',C('Conviene que los recreos sean al aire libre. En nuestra escuela, los cursos que salen al patio pasaron de nueve interrupciones por semana a cuatro.'),'La columna busca formar opinión. ¿En qué apoya su postura?'],
  ['En la opinión de una persona experta','En una comparación con otra escuela','En un dato observado en la propia escuela','En una norma del Ministerio de Educación'],'C',
  'Separa la postura de la razón. ¿De dónde sale el número?',
  ['La postura es la primera oración: conviene que los recreos sean al aire libre.','La razón es la disminución de nueve a cuatro interrupciones.','El dato se observó «en nuestra escuela». Es evidencia propia, y conviene preguntarse si alcanza para generalizar.'],
  ['No se cita a nadie.','Los datos son de la misma escuela, antes y después.','No se menciona ninguna norma.'])

 // ---------- Dominio 2: Escritura y comunicación oral ----------
 P('2.1-1','Y después, y después',
  ['Lee el siguiente texto:',C('Fuimos a la feria y compramos sopaipillas y mi hermana se cayó y se puso a llorar y mi papá la levantó y después volvimos a la casa y nos acostamos.','Estudiante de cuarto básico'),'¿Qué problema de cohesión presenta?'],
  ['Uso excesivo de la conjunción «y»','Falta de concordancia entre el sujeto y el verbo','Uso de pronombres sin referente','Uso de un conector de causa en lugar de uno de oposición'],'A',
  'Cuenta cuántas veces aparece la misma palabra de unión.',
  ['Todas las acciones están unidas con «y», que aparece seis veces.','No hay puntos ni otros conectores que separen o relacionen las ideas.','Se mejora con puntos y conectores de tiempo: «Compramos sopaipillas. De pronto, mi hermana se cayó…».'],
  ['Los verbos concuerdan: «fuimos», «se cayó», «volvimos».','«La» se refiere con claridad a la hermana.','No hay conectores de causa. El único que varía es «después».'])
 P('2.1-1','El puma, el puma',
  ['Lee el siguiente texto:',C('El puma es un felino. El puma vive en la cordillera. El puma se alimenta de guanacos. El puma está protegido por la ley.'),'¿Qué cambio resuelve su problema de cohesión?'],
  ['Agregar adjetivos que describan mejor el aspecto del puma','Unir todas las oraciones en una sola mediante la conjunción «y»','Reemplazar algunas menciones por «este animal» y omitir otras','Pasar todos los verbos al pasado'],'C',
  'El problema es la repetición. ¿Con qué recursos se evita?',
  ['«El puma» aparece en las cuatro oraciones, siempre completo.','La sustitución léxica («este animal») y la omisión del sujeto mantienen el tema sin repetir.','Por ejemplo: «El puma es un felino que vive en la cordillera. Este animal se alimenta de guanacos y está protegido por la ley».'],
  ['Mejora la descripción, pero la repetición sigue.','Cambia un problema por otro: repetiría «y».','El tiempo verbal es correcto y no se relaciona con la repetición.'])
 P('2.1-1','¿Quién se puso contenta?',
  ['Lee el siguiente texto:',C('Camila le contó a Josefa que [[su]] mamá había ganado el concurso. [[Ella]] se puso muy contenta.'),'¿Qué problema de cohesión presenta?'],
  ['El verbo «contó» no concuerda con su sujeto.','Falta un conector de tiempo entre las oraciones.','Los nombres se repiten en exceso.','No queda claro a quién se refieren «su» y «Ella».'],'D',
  'Reemplaza cada palabra destacada por un nombre. ¿Cuántas opciones calzan?',
  ['«Su mamá» puede ser la de Camila o la de Josefa.','«Ella» puede ser Camila, Josefa o la mamá.','El referente es ambiguo. Se corrige nombrándolo: «la mamá de Josefa» y «Josefa se puso muy contenta».'],
  ['«Camila contó» concuerda en singular.','El orden de los hechos se entiende sin conector.','Cada nombre aparece una sola vez.'])
 P('2.1-1','Dónde va la pausa',
  ['Lee el siguiente texto, que tiene errores de puntuación:',C('Mientras llovía los niños, jugaban en el pasillo la profesora los miraba.'),'¿Cuál versión los corrige?'],
  ['Mientras llovía los niños jugaban, en el pasillo la profesora los miraba.','Mientras llovía, los niños jugaban en el pasillo. La profesora los miraba.','Mientras, llovía los niños jugaban en el pasillo, la profesora los miraba.','Mientras llovía los niños jugaban en el pasillo la profesora, los miraba.'],'B',
  'Entre el sujeto y su verbo no va coma. Ubica los sujetos: los niños y la profesora.',
  ['«Mientras llovía» indica el tiempo y va al inicio: se separa con coma.','«Los niños jugaban» no se puede separar, porque es sujeto y verbo.','Con «la profesora» empieza otra idea completa. Se separa con un punto.'],
  ['Falta la coma después de «llovía» y se une el pasillo con la profesora.','Separa «mientras» de «llovía» y junta dos ideas completas con una coma.','Falta la coma inicial y pone una entre el sujeto y su verbo: «la profesora, los miraba».'])
 P('2.1-1','El conector preciso',
  ['Lee el siguiente texto:',C('Estudié toda la semana. [[Por lo tanto]], me fue mal en la prueba.'),'¿Qué conector debe reemplazar al destacado?'],
  ['Además','Es decir','Sin embargo','En consecuencia'],'C',
  'Pregúntate si lo segundo es lo que se espera de lo primero.',
  ['Después de estudiar se espera un buen resultado.','Ocurrió lo contrario: hay una oposición entre las dos ideas.','«Sin embargo» expresa ese contraste. «Por lo tanto» anuncia una consecuencia.'],
  ['Suma información en la misma dirección. Aquí hay un contraste.','Introduce una explicación de lo mismo con otras palabras.','Significa lo mismo que «por lo tanto» y mantiene el error.'])
 P('2.1-1','La oración que sobra',
  ['Lee el siguiente texto con sus oraciones numeradas:',C('(1) Las abejas polinizan muchos cultivos. (2) Sin ellas habría menos frutas. (3) A mi primo le gustan las motos. (4) Por eso conviene plantar flores en las ciudades.'),'¿Qué oración rompe la coherencia y por qué?'],
  ['La 3, porque no se relaciona con el tema del texto.','La 2, porque repite la información de la 1.','La 4, porque introduce una recomendación.','La 1, porque es demasiado general para empezar.'],'A',
  'Formula el tema en una frase corta y prueba si cada oración habla de eso.',
  ['El tema es la importancia de las abejas.','La 1 y la 2 explican qué aportan, y la 4 propone qué hacer.','La 3 habla de los gustos de un primo. Además, «por eso» deja de entenderse, porque debería retomar la 2.'],
  ['La 2 agrega una consecuencia, no repite.','La recomendación se desprende de lo anterior.','Presentar el tema con una idea general es un buen comienzo.'])
 P('2.1-1','La condición',
  ['Lee la siguiente oración:',C('El huerto dará tomates en enero [[si lo regamos durante la primavera]].'),'¿Qué función cumple la parte destacada?'],
  ['Señala la causa de un hecho que ya ocurrió en el pasado.','Expresa una consecuencia de lo anterior.','Opone una idea a la anterior.','Indica el requisito para que se cumpla lo anterior.'],'D',
  'Fíjate en la palabra que une las dos partes. ¿Están asegurados los tomates?',
  ['El nexo «si» introduce una condición.','Dar tomates depende de regar. Si no se riega, no se cumple.','La parte destacada es el requisito. Con «porque» sería una causa.'],
  ['Una causa se introduce con «porque» o «ya que», y aquí nada ha ocurrido todavía.','La consecuencia es la cosecha, que está en la primera parte.','Una oposición usaría «aunque» o «pero».'])

 P('2.2-1','Tildes que cambian el significado',
  ['Una docente revisa la tilde diacrítica.','¿Cuál oración está escrita correctamente?'],
  ['No se si vendrás a mi casa.','Sé que a él le gusta el té.','Te lo doy a tí, no a ella.','Aún los más pequeños participaron.'],'B',
  'Comprueba cada monosílabo por su significado: ¿es verbo, pronombre o artículo?',
  ['«Sé» es del verbo saber y lleva tilde.','«Él» es pronombre personal y «té» es la bebida. Ambos llevan tilde.','El artículo «el» de «el té» no lleva. La oración es correcta.'],
  ['Falta la tilde en «sé», del verbo saber.','«Ti» nunca lleva tilde. No hay otra palabra con la que confundirla.','Aquí «aun» significa «incluso» y no lleva tilde. «Aún» equivale a «todavía».'])
 P('2.2-1','Palabras graves',
  ['Un curso clasifica palabras según su acento.','¿En cuál serie todas son graves y están bien escritas?'],
  ['lápiz, árbol, examén','cárcel, dificil, azúcar','examen, joven, volumen','fácil, útil, jóvenes'],'C',
  'Las graves llevan tilde cuando no terminan en n, s o vocal.',
  ['ex-A-men, JO-ven y vo-LU-men tienen el acento en la penúltima sílaba.','Las tres terminan en n, por lo que no llevan tilde.','En plural son esdrújulas y sí llevan: exámenes, jóvenes, volúmenes. De ahí viene la confusión.'],
  ['«Examen» es grave terminada en n: no lleva tilde.','Falta la tilde en «difícil», grave terminada en l.','Están bien escritas, pero «jóvenes» es esdrújula.'])
 P('2.2-1','La tilde del hiato',
  ['¿Qué palabra lleva tilde para marcar un hiato y no por la regla general?'],
  ['baúl','canción','lápices','café'],'A',
  'Busca una vocal cerrada (i, u) acentuada junto a una abierta (a, e, o).',
  ['«Ba-úl» es aguda y termina en l. Según la regla general no llevaría tilde.','La u es cerrada, está acentuada y va junto a la a. La tilde muestra que se pronuncian en sílabas distintas.','Las otras tres siguen la regla general de agudas y esdrújulas.'],
  ['Es aguda terminada en n. Cumple la regla general.','Es esdrújula, y todas llevan tilde.','Es aguda terminada en vocal. Cumple la regla general.'])
 P('2.2-1','Por qué, porque y porqué',
  ['Completa el siguiente texto:',C('No entiendo ____ llegaste tarde. Dijiste que fue ____ perdiste el bus, pero quiero saber el verdadero ____.'),'¿Qué opción contiene las formas correctas, en orden?'],
  ['porque, por qué, porqué','por qué, porqué, porque','por que, porque, por qué','por qué, porque, porqué'],'D',
  'Prueba a cambiar cada espacio por «por qué razón», «ya que» y «motivo».',
  ['«No entiendo por qué razón» es una pregunta indirecta: por qué.','«Fue ya que perdiste el bus» expresa causa: porque.','«El verdadero motivo» es un sustantivo y lleva artículo: porqué.'],
  ['Invierte la pregunta y la causa.','Usa el sustantivo «porqué» donde hay una causa.','En la pregunta indirecta «qué» lleva tilde, y con el artículo «el» se usa «porqué».'])
 P('2.2-1','Suenan igual',
  ['Un estudiante confunde palabras que se pronuncian igual.','¿Cuál oración está escrita correctamente?'],
  ['Te hecho de menos desde que te fuiste.','Vamos a ver si puede haber una solución.','Haber si vienes mañana.','Han echo un buen trabajo.'],'B',
  '«Hecho» viene de hacer y «echo», de echar. «A ver» se puede cambiar por «veamos».',
  ['«Vamos a ver» es el verbo ver con la preposición a.','«Puede haber» es el verbo haber y equivale a «puede existir».','Las dos expresiones están bien usadas.'],
  ['«Echar de menos» viene de echar y va sin h: te echo.','Equivale a «veamos si vienes»: corresponde «a ver».','Es del verbo hacer y va con h: han hecho.'])
 P('2.2-1','Sustantivos terminados en -sión',
  ['¿Cuál de los siguientes sustantivos está escrito correctamente?'],
  ['discución','excurción','expresión','atensión'],'C',
  'Busca una palabra de la misma familia: expreso, excursionista, atento.',
  ['«Expresión» se relaciona con «expreso» y «expresivo», con s.','«Excursión» también lleva s, como «excursionista». «Discusión» viene de discutir, que pierde la t, igual que admitir y admisión.','«Atención» va con c, como «atento», que conserva la t.'],
  ['Se escribe discusión, como admisión y emisión.','Se escribe excursión, como excursionista.','Se escribe atención, de la familia de atento.'])
 P('2.2-1','Una oración sin errores',
  ['¿Cuál oración está escrita sin errores de ortografía literal?'],
  ['El garaje queda cerca de la ferretería.','Recojió todas las hojas secas del jardín.','La lluvia calló durante toda la noche.','No conosco a los nuevos vecinos del barrio.'],'A',
  'Revisa el infinitivo de cada verbo: recoger, caer, conocer.',
  ['«Garaje» se escribe con j: las palabras terminadas en -aje la llevan.','«Ferretería» lleva doble erre porque suena fuerte entre vocales.','No hay errores en la oración.'],
  ['Viene de recoger. Mantiene la g ante i: recogió.','Es del verbo caer: cayó. «Calló» es de callar.','Los verbos terminados en -ocer usan zc en la primera persona: conozco.'])

 P('2.2-2','El diario mural',
  ['Lee la siguiente conversación entre estudiantes:',C('—Propongo que el diario mural trate del agua.\n—Me gusta tu idea. Podríamos sumar los consejos que reunió Tomás.\n—Sí, así participamos todos.'),'¿Qué elemento de la gestión del diálogo muestra la segunda intervención?'],
  ['Cambia el foco de la conversación.','Expresa un desacuerdo y lo fundamenta con una razón.','Complementa la idea de otra persona con una sugerencia.','Cierra el diálogo con una decisión que el grupo ya tomó.'],'C',
  'Separa la intervención en dos partes: qué dice de la idea anterior y qué agrega.',
  ['«Me gusta tu idea» muestra acuerdo.','«Podríamos sumar los consejos» agrega algo sobre el mismo tema.','Es complementar y sugerir, dos acciones que hacen avanzar un acuerdo.'],
  ['Sigue hablando del diario mural y del agua.','Está de acuerdo con la propuesta.','«Podríamos» deja abierta la propuesta. La respuesta final la acepta.'])
 P('2.2-2','No estoy de acuerdo',
  ['En una discusión sobre un cuento, un estudiante dice que la protagonista fue irresponsable. Una compañera piensa distinto.','¿Qué respuesta muestra desacuerdo con respeto y fundamenta la postura?'],
  ['Entiendo tu punto, pero lo veo distinto: ella avisa antes de irse.','Eso no tiene ningún sentido. Nadie más del curso lo leyó de esa manera.','Está bien, dejémoslo como dices tú.','Yo creo otra cosa. Mejor hablemos del otro personaje del cuento.'],'A',
  'Busca las tres partes: reconocer la idea del otro, disentir y dar una razón del texto.',
  ['«Entiendo tu punto» reconoce la idea del compañero.','«Lo veo distinto» expresa el desacuerdo sin descalificar.','«Ella avisa antes de irse» es una prueba tomada del cuento.'],
  ['Descalifica la idea y no entrega razones.','Renuncia a su postura. No hay desacuerdo expresado.','Disiente, pero no fundamenta y cambia de tema.'])
 P('2.2-2','Volver al tema',
  ['Un grupo debe acordar el final de un cuento colectivo. Lleva varios minutos hablando del paseo de curso.','¿Qué intervención ayuda a mantener el foco?'],
  ['Mejor que cada uno escriba su propio final y después los leemos todos.','Qué buen paseo. Volvamos al final: ¿cuál de las dos propuestas elegimos?','¡Silencio, que se acaba el tiempo y todavía no tenemos nada escrito!','El paseo también podría ser en diciembre, cuando ya no haya tantas pruebas.'],'B',
  'Mantener el foco es retomar la tarea sin cortar la conversación.',
  ['Reconoce lo que conversaban sin alargarlo.','Recuerda en qué quedaron: tenían dos propuestas.','Termina con una pregunta que permite decidir entre todos.'],
  ['Abandona el acuerdo, que era el propósito del trabajo.','Hace callar, pero no retoma el tema.','Alarga el desvío.'])

 P('2.2-3','Cómo empezar',
  ['Cuatro estudiantes comienzan una exposición sobre los volcanes ante su curso y sus familias.','¿Qué inicio usa un registro formal y un vocabulario preciso?'],
  ['Ya, hola, yo voy a hablar de los volcanes y todo eso que hacen cuando explotan.','Los volcanes son unas cosas que hay en la cordillera y que botan otras cosas calientes.','Bueno, me tocó este tema, así que lo voy a leer altiro para que terminemos luego.','Buenos días. Hoy les explicaré cómo se forma un volcán y por qué hay tantos en Chile.'],'D',
  'Revisa el saludo, las palabras comodín, como «cosa» y «eso», y si se anuncia lo que viene.',
  ['Saluda y trata a la audiencia de ustedes: registro formal.','Usa verbos precisos: explicaré, se forma.','Anuncia dos temas. La audiencia sabe qué va a escuchar.'],
  ['«Ya, hola» y «todo eso» son informales e imprecisos.','Repite la palabra comodín «cosas».','«Altiro» es coloquial y muestra desinterés por el tema.'])
 P('2.2-3','Dar fundamento',
  ['Lee el siguiente fragmento de una exposición:',C('Los perros ayudan a muchas personas. Por ejemplo, los perros guía acompañan a quienes no ven. Además, en nuestra encuesta, 18 de 24 compañeros dijeron que su mascota los calma cuando están tristes.'),'¿Con qué recursos se fundamenta la idea inicial?'],
  ['Con una pregunta y una conclusión','Con un ejemplo y un dato reunido por el grupo','Con una definición y la cita de una experta','Con una comparación y una anécdota'],'B',
  'Busca qué viene después de «por ejemplo» y de «además».',
  ['«Por ejemplo» introduce el caso de los perros guía.','«18 de 24 compañeros» es un dato, y se indica de dónde salió.','La idea se apoya en un ejemplo y en un dato.'],
  ['No hay preguntas ni una conclusión.','No se define ningún término ni se cita a nadie.','No se comparan dos elementos ni se cuenta una historia personal.'])
 P('2.2-3','Ordenar la exposición',
  ['Estas son partes de una exposición sobre reciclaje, en desorden:',[['N.º','Fragmento'],['1','En resumen, reciclar depende de separar bien los materiales.'],['2','Primero veremos qué se recicla y después cómo separarlo.'],['3','El vidrio, por ejemplo, se puede reciclar muchas veces.'],['4','¿Sabían que una botella puede volver a ser botella?']],'¿Qué orden presenta una introducción, un desarrollo y un cierre?'],
  ['4, 2, 3, 1','2, 4, 1, 3','3, 4, 2, 1','4, 3, 1, 2'],'A',
  'Identifica primero los extremos: qué parte capta la atención y cuál resume.',
  ['La pregunta (4) capta la atención y el anuncio (2) presenta el recorrido: es la introducción.','El ejemplo del vidrio (3) pertenece al desarrollo.','«En resumen» (1) marca el cierre.'],
  ['Deja el resumen antes del ejemplo.','Empieza con un ejemplo antes de presentar el tema.','Anuncia el recorrido cuando la exposición ya terminó.'])

 // ---------- Dominio 3: Enseñanza-aprendizaje ----------
 P('3.1-1','Las imágenes de un poema',
  ['Un docente quiere que su quinto básico explique cómo el lenguaje de un poema crea imágenes y sugiere estados de ánimo.','¿Qué actividad aborda mejor ese objetivo?'],
  ['Copiar el poema y subrayar todas las comparaciones','Dibujar la imagen que sugiere un verso y explicar qué palabras la provocan','Memorizar el poema y recitarlo ante el curso con la entonación adecuada','Investigar la vida del autor y ubicar sus obras principales en una línea de tiempo'],'B',
  'Busca la actividad que obliga a unir las palabras del poema con el efecto que producen.',
  ['El objetivo pide explicar una relación: lenguaje, imagen y estado de ánimo.','Dibujar hace visible la imagen que cada uno construyó.','Explicar qué palabras la provocaron vuelve al texto. Ahí se logra el objetivo.'],
  ['Reconoce figuras, pero no explica qué producen.','Trabaja la expresión oral y la memoria. No pide interpretar.','Entrega contexto, pero no analiza el lenguaje del poema.'])
 P('3.1-1','Palabras desconocidas',
  ['Una docente de cuarto básico quiere que sus estudiantes infieran el significado de palabras a partir del contexto.','¿Qué actividad es la más adecuada?'],
  ['Buscar diez palabras del texto en el diccionario antes de comenzar a leer','Escribir una oración propia con cada una de las palabras del glosario','Leer una versión del texto con las palabras difíciles ya reemplazadas','Leer lo que rodea a la palabra, proponer un significado y comprobarlo'],'D',
  'La habilidad es inferir. Descarta las actividades donde el significado ya viene dado.',
  ['Inferir por contexto es usar lo que rodea a la palabra para proponer un significado.','La actividad sigue ese camino: mirar alrededor, proponer y comprobar.','Comprobar si calza permite corregir la hipótesis.'],
  ['El diccionario entrega el significado. No hay inferencia.','Usa palabras cuyo significado ya fue explicado.','Quita el problema que los estudiantes debían resolver.'])
 P('3.1-2','Antes de leer sobre terremotos',
  ['Un sexto básico leerá un artículo sobre terremotos.','¿Qué estrategia activa los conocimientos previos antes de la lectura?'],
  ['Leer el primer párrafo en voz alta y pedir que lo repitan con fluidez','Entregar las definiciones de «magnitud» e «intensidad» para que las copien','Recordar el último temblor y anotar qué esperan que explique el artículo','Resumir cada párrafo al terminar de leer y comparar los resúmenes'],'C',
  'Fíjate en dos cosas: que ocurra antes de leer y que use lo que los estudiantes ya saben.',
  ['Recordar un temblor trae al presente una experiencia propia.','Anotar lo que esperan del artículo une esa experiencia con el texto y da un propósito para leer.','Las dos acciones ocurren antes de la lectura.'],
  ['Trabaja la fluidez y ya es parte de la lectura.','Entrega conocimiento nuevo. No averigua lo que ya saben.','Es útil, pero ocurre después de leer.'])
 P('3.1-2','Perder el hilo',
  ['Una estudiante termina un párrafo y dice: «Leí que ella se fue de la casa, pero no sé quién es ella».','¿Qué estrategia conviene modelar?'],
  ['Releer las oraciones anteriores para buscar a quién se nombra','Seguir leyendo para no perder el ritmo y confiar en que se aclarará','Leer primero el final del cuento para saber cómo termina','Contarle quién se fue y pedirle que continúe con el párrafo siguiente'],'A',
  'La estudiante ya detectó qué no entendió. ¿Dónde está la información que le falta?',
  ['El problema es preciso: no sabe a quién reemplaza un pronombre.','El referente suele estar antes. Releer con ese propósito lo resuelve.','Si la docente lo modela en voz alta, la estudiante podrá usar la estrategia sola.'],
  ['Continuar con la duda hace más difícil lo que sigue.','El final no aclara el pronombre y adelanta la historia.','Resuelve este caso, pero no enseña qué hacer la próxima vez.'])
 P('3.1-3','Revisar no es editar',
  ['Un curso ya tiene el borrador de una carta a la dirección. La docente quiere que revisen el contenido antes de editar.','¿Qué actividad corresponde a esa etapa?'],
  ['Corregir las tildes y las mayúsculas del borrador con un diccionario','Pasar la carta en limpio con letra clara y buena presentación','Hacer una lluvia de ideas sobre los temas que se podrían plantear','Leer la carta de un compañero y decirle si se entiende qué pide'],'D',
  'Revisar mira las ideas. Editar mira la ortografía y la presentación.',
  ['El propósito de la carta es conseguir algo. Lo primero es que la petición y sus razones se entiendan.','Un lector que no la escribió detecta lo que falta.','Con esos comentarios se reescribe y después se edita.'],
  ['Es parte de la edición.','Es la última etapa, cuando el texto ya está listo.','Es parte de la planificación. Ya existe un borrador.'])
 P('3.1-3','Un cuento para primero básico',
  ['Un cuarto básico escribirá cuentos para leerlos a primero básico. Hoy comienza la planificación.','¿Qué actividad corresponde?'],
  ['Escribir el inicio del cuento y leerlo en voz alta a un compañero de banco','Completar un esquema con personajes, problema y final para niños de seis años','Reemplazar las palabras repetidas por sinónimos y volver a leer la historia','Ilustrar las escenas principales y encuadernar los cuentos para la biblioteca'],'B',
  'Planificar es decidir qué se dirá, para quién y con qué propósito, antes de redactar.',
  ['El esquema ordena las ideas: personajes, problema y final.','Pensar en niños de seis años considera al destinatario y el propósito.','Todavía no se redacta. Es planificación.'],
  ['Ya es la escritura del borrador.','Es parte de la revisión.','Es parte de la edición y la publicación.'])
 P('3.1-4','Leer las diapositivas',
  ['En las exposiciones de un sexto básico, casi todos leen sus diapositivas de corrido y sin mirar al curso.','¿Qué actividad ayuda a que se expresen con claridad ante una audiencia?'],
  ['Ensayar en parejas con palabras clave y comentar volumen, mirada y claridad','Escribir el texto completo de la exposición y aprenderlo de memoria en la casa','Usar menos diapositivas, con letra más grande, y leerlas más lento','Cambiar la exposición por un informe escrito que se entrega al docente'],'A',
  'Busca una actividad que quite el texto para leer y agregue práctica con comentarios.',
  ['Las palabras clave apoyan la memoria sin permitir la lectura de corrido.','Ensayar con un compañero es practicar frente a alguien.','Los comentarios sobre volumen, mirada y claridad apuntan a lo que se quiere mejorar.'],
  ['Cambia leer por recitar. Un olvido corta la exposición.','Sigue siendo lectura.','Evita la dificultad y abandona la comunicación oral.'])
 P('3.1-4','La primera exposición',
  ['Un tercero básico hará su primera exposición oral.','¿Qué estrategia prepara mejor a los estudiantes?'],
  ['Calificar la primera exposición para que todos se esfuercen al prepararla','Entregar la pauta de evaluación el mismo día en que deben exponer','Mostrar una exposición breve y acordar con el curso qué la hizo clara','Pedir que elijan un tema libre y que expongan en la próxima clase'],'C',
  'Nadie puede hacer bien algo que no ha visto. ¿Qué opción muestra un modelo?',
  ['La docente modela: el curso ve cómo es una exposición lograda.','Al conversar qué la hizo clara, los estudiantes descubren los criterios.','Con esos criterios pueden preparar y ensayar la suya.'],
  ['Evalúa algo que todavía no se ha enseñado.','Los criterios llegan tarde para orientar la preparación.','Elegir el tema motiva, pero no muestra cómo exponer.'])
 P('3.1-5','Un tema demasiado amplio',
  ['Dos estudiantes de quinto básico quieren investigar sobre «los animales».','¿Cómo conviene acompañarlos en la delimitación del tema?'],
  ['Pedirles que busquen todo lo que encuentren sobre animales y después elijan','Ayudarlos a formular una pregunta, como qué come el zorro culpeo en invierno','Asignarles otro tema que sea más fácil de investigar en el tiempo disponible','Pedirles que comiencen por escribir el índice y la portada del informe'],'B',
  'Delimitar es pasar de un tema a una pregunta que se pueda responder.',
  ['«Los animales» no se puede investigar en unas pocas clases.','Una pregunta fija el animal, el aspecto y la época.','Con ella saben qué buscar y cuándo terminaron. La decisión sigue siendo de los estudiantes.'],
  ['Sin una pregunta reunirán información dispersa.','Resuelve por ellos. No aprenden a delimitar.','No se puede ordenar lo que aún no se define.'])
 P('3.1-5','Tres páginas, tres datos',
  ['Un grupo encontró tres páginas web con cifras distintas sobre la población de huemules.','¿Qué estrategia conviene modelar?'],
  ['Quedarse con la primera página que mostró el buscador','Calcular el promedio de las tres cifras','Descartar lo que aparece en internet y usar solo libros de la biblioteca','Comparar autor, fecha y respaldo de cada página antes de decidir'],'D',
  'El problema no es encontrar información, sino decidir en cuál confiar.',
  ['Cifras distintas pueden venir de fechas o fuentes distintas.','Revisar quién publica, cuándo y con qué respaldo permite evaluarlas.','Es una estrategia que sirve para cualquier investigación.'],
  ['El orden del buscador no indica calidad.','Mezcla datos de distinta calidad y produce una cifra que nadie informó.','Un libro también puede estar desactualizado. Se evalúa la fuente, no el soporte.'])
 P('3.1-6','Metáfora y comparación',
  ['Un estudiante de quinto básico pregunta: «¿Qué diferencia hay entre una metáfora y una comparación?».','¿Qué respuesta es comprensible y conceptualmente correcta?'],
  ['«Son lo mismo, porque las dos embellecen un poema. La diferencia es que la metáfora suena más bonita».','«La comparación se hace entre cosas u objetos. La metáfora, en cambio, solo se hace entre personas».','«Las dos unen cosas parecidas. “Son como estrellas” compara con un nexo. “Son estrellas” es metáfora».','«La metáfora siempre lleva la palabra “es”. Por eso, “ella es alta” también se considera una metáfora».'],'C',
  'Comprueba que la explicación sea verdadera y que se pueda aplicar a otro verso.',
  ['Dice qué tienen en común: relacionan elementos semejantes.','Dice qué las distingue: el nexo.','Usa el mismo ejemplo en las dos formas, y así se ve lo que cambia.'],
  ['No aclara nada y es incorrecto: son figuras distintas.','La diferencia no depende de qué se relaciona.','«Ella es alta» es una descripción literal. El verbo ser no basta para que haya metáfora.'])
 P('3.1-6','Camión y joven',
  ['Una estudiante pregunta: «¿Por qué “camión” lleva tilde y “joven” no, si las dos terminan en n?».','¿Qué respuesta es correcta y comprensible?'],
  ['«“Camión” es aguda y “joven” es grave. Si terminan en n, las agudas llevan tilde y las graves no».','«“Camión” se pronuncia con más fuerza que “joven”, y las palabras más fuertes son las que llevan tilde».','«“Camión” es una palabra aguda y todas las palabras agudas llevan tilde, sin importar cómo terminan».','«“Joven” es una excepción a la regla. Hay que memorizarla junto con otras palabras parecidas».'],'A',
  'La respuesta debe usar los dos datos: la sílaba tónica y la terminación.',
  ['ca-MIÓN tiene el acento en la última sílaba. JO-ven, en la penúltima.','La misma terminación en n tiene efectos opuestos en agudas y en graves.','La respuesta entrega la parte de la regla que explica este caso.'],
  ['Todas las palabras tienen una sílaba más fuerte. Eso no decide la tilde.','«Pared» y «reloj» son agudas y no llevan tilde.','«Joven» cumple la regla general. No es una excepción.'])
 P('3.1-7','Hechos y opiniones en la prensa',
  ['Una docente quiere que su sexto básico distinga hechos de opiniones.','¿Qué recurso es el más apropiado?'],
  ['Un cuento ilustrado sobre el trabajo de una periodista','Dos textos de prensa sobre el mismo hecho: una noticia y una columna','Un diccionario de sinónimos y antónimos para cada grupo','Una línea de tiempo con los hitos en la historia de los diarios chilenos'],'B',
  'Elige el recurso que permite ver las dos cosas y compararlas.',
  ['La noticia presenta el hecho y la columna lo valora.','Como el hecho es el mismo, la diferencia está en cómo se trata.','Los estudiantes pueden marcar y contrastar en los textos.'],
  ['La ficción no presenta hechos comprobables de la actualidad.','Ayuda con el vocabulario, no con la distinción.','Informa sobre los medios, pero no permite comparar textos.'])
 P('3.1-7','Ordenar una historia',
  ['En segundo básico, los estudiantes trabajarán la secuencia de una narración.','¿Qué recurso es el más apropiado?'],
  ['Un mapa conceptual sobre la vida y la obra del autor','Una rúbrica para evaluar la expresión oral','Un audio con sonidos de la naturaleza','Tarjetas con escenas del cuento para ordenar'],'D',
  'Piensa en la edad y en la acción que pide el aprendizaje: ordenar.',
  ['Secuenciar es ubicar los hechos en el orden en que ocurren.','Las tarjetas se mueven y se corrigen con facilidad.','Con las escenas ordenadas cuentan la historia y usan «primero», «después» y «al final».'],
  ['El autor no se relaciona con el orden de los hechos.','La rúbrica evalúa. No es un recurso para aprender a ordenar.','Crea ambiente, pero no muestra los hechos del cuento.'])
 P('3.1-8','Leer lento',
  ['Un estudiante de tercero básico lee palabra por palabra y al terminar no recuerda lo que leyó.','¿Qué estrategia ataca la causa de la dificultad?'],
  ['Lecturas repetidas de textos breves, con el modelo de la docente','Textos más largos, para que practique más tiempo en cada sesión','Eximirlo de leer y contarle los cuentos para que no se frustre','Leer en voz alta ante el curso, sin preparación, para que se acostumbre'],'A',
  'Si toda la atención se va en descifrar, queda poca para comprender.',
  ['La lectura no es fluida y eso consume su atención.','Repetir un texto breve, después de oír un modelo, aumenta la fluidez.','Con más fluidez puede atender al significado. El avance visible además lo motiva.'],
  ['Aumenta la dificultad que ya lo supera.','Accede al cuento, pero no aprende a leer mejor.','Lo expone y puede aumentar su rechazo a la lectura.'])
 P('3.1-8','La hoja en blanco',
  ['Al empezar un cuento, un estudiante lleva quince minutos sin escribir. Dice: «No se me ocurre nada».','¿Qué apoyo le permite superar la dificultad?'],
  ['Darle quince minutos más, en silencio, para que se concentre','Entregarle un cuento breve para que lo copie en su cuaderno','Conversar sobre algo que le haya pasado y anotar sus ideas','Cambiarle la tarea por ejercicios de ortografía del mismo nivel'],'C',
  'Lo que falta es generar ideas. ¿Qué opción lo ayuda a encontrarlas?',
  ['La dificultad está en la planificación, no en la redacción.','Hablar de una experiencia propia hace aparecer ideas.','Con sus ideas anotadas puede elegir una y empezar. El cuento sigue siendo suyo.'],
  ['Más tiempo no le entrega una forma de encontrar ideas.','Tendrá un texto, pero no habrá creado uno.','Cambia de objetivo y confirma que no puede escribir.'])

 P('3.2-1','Antes de estudiar al narrador',
  ['Un sexto básico aprenderá a distinguir al narrador omnisciente del narrador protagonista.','¿Qué conocimiento previo necesita?'],
  ['Conocer la biografía del autor y el contexto en que escribió la obra','Escribir un cuento con dos narradores que se alternen','Reconocer figuras literarias en un poema','Diferenciar a quien escribe el relato de la voz que lo cuenta'],'D',
  'Pregúntate sin qué idea la clase no se entendería.',
  ['Para clasificar al narrador hay que saber que es una voz de la ficción.','Quien confunde al autor con el narrador creerá que «yo» es siempre el escritor.','Por eso la distinción entre autor y narrador va antes.'],
  ['Puede interesar, pero no se necesita para reconocer la voz que narra.','Es una aplicación posterior y más compleja.','Es otro contenido, de la poesía.'])
 P('3.2-1','Antes de las reglas de acentuación',
  ['Un curso comenzará a aplicar las reglas de las palabras agudas, graves y esdrújulas.','¿Qué conocimiento previo es indispensable?'],
  ['Conocer de memoria una lista de palabras que llevan tilde','Separar palabras en sílabas y reconocer la más intensa','Usar la tilde diacrítica','Distinguir sustantivos de adjetivos'],'B',
  'Recuerda qué haces tú primero cuando clasificas una palabra.',
  ['Clasificar exige ubicar la sílaba tónica: última, penúltima o antepenúltima.','Para eso hay que separar la palabra en sílabas y oír cuál es más intensa.','Recién entonces se mira la terminación y se aplica la regla.'],
  ['Una lista no permite decidir con palabras nuevas.','Es un caso especial que se estudia después.','La clase de palabra no influye en estas reglas.'])
 P('3.2-1','Antes de los conectores de causa',
  ['Un quinto básico aprenderá a usar conectores de causa y consecuencia en sus textos.','¿Qué necesita saber antes?'],
  ['Identificar el núcleo del sujeto','Escribir textos argumentativos completos','Reconocer que un hecho puede producir otro','Memorizar una lista de treinta conectores'],'C',
  'El conector expresa una relación. ¿Qué hay que comprender primero?',
  ['«Por lo tanto» no tiene sentido para quien no ve la relación entre dos hechos.','Reconocer que uno produce el otro es anterior a elegir la palabra que lo expresa.','Después se aprende qué conectores señalan la causa y cuáles, la consecuencia.'],
  ['No se necesita para relacionar dos ideas.','Es una tarea posterior, donde los conectores se usan.','Conocer las palabras no asegura que se comprenda la relación.'])
 P('3.2-2','El viento era un lobo',
  ['Una estudiante afirma que «El viento era un lobo» es una comparación, «porque compara el viento con un lobo».','¿Qué explica su error?'],
  ['Se guía por el parecido y no advierte que falta el nexo.','No se da cuenta de que el viento y el lobo se parecen.','Cree que la frase es literal.','Confunde al viento con un personaje.'],'A',
  'Su razón contiene algo cierto. ¿Qué parte de la definición no consideró?',
  ['Reconoce bien que el verso relaciona dos elementos semejantes.','Las dos figuras hacen eso. Lo que las separa es el nexo: «como», «cual», «parece».','Conviene partir de lo que sí vio y preguntarle qué cambia si escribe «era como un lobo».'],
  ['Lo dice en su respuesta: «compara el viento con un lobo».','Si lo creyera literal, no hablaría de una figura.','No menciona personajes.'])
 P('3.2-2','Tildes que sobran',
  ['En el cuaderno de un estudiante se repiten estas palabras: «fuí», «dió», «vió» y «pié».','¿Cuál es la causa más probable del error?'],
  ['No distingue cuál es la sílaba tónica de cada palabra.','Confunde las vocales que forman hiato con un diptongo.','Aplica la regla de las agudas a palabras de una sílaba.','Olvida escribir las tildes.'],'C',
  'Todas tienen algo en común. Cuenta sus sílabas.',
  ['Las cuatro terminan en vocal, como las agudas que llevan tilde: «café», «comió».','Son monosílabos y no llevan tilde, salvo la diacrítica.','El estudiante extiende una regla correcta a un caso donde no se aplica. Se retroalimenta comparando «vio» con «comió».'],
  ['Marca la vocal que suena más fuerte. La ubica bien.','Las escribe como una sola sílaba. El problema es ponerles tilde.','Ocurre lo contrario: agrega tildes.'])
 P('3.2-2','La respuesta está en el texto',
  ['Un cuento dice: «Ana miró el cielo despejado y guardó el paraguas en la mochila». Ante la pregunta «¿Por qué guardó el paraguas?», un estudiante responde: «Porque lo guardó en la mochila».','¿Qué error muestra?'],
  ['Inventa información que contradice lo que dice el texto.','Repite información literal en vez de inferir la causa.','Confunde a los personajes.','No reconoce el orden de los hechos.'],'B',
  'Compara lo que se pregunta con lo que se responde: causa o lugar.',
  ['La causa no está dicha: hay que unir «cielo despejado» con «guardó el paraguas».','El estudiante copia una parte del texto que dice dónde lo guardó.','Busca una respuesta literal ante una pregunta que pide inferir. Ayuda preguntarle qué vio Ana justo antes.'],
  ['Lo que dice está en el texto.','Hay un solo personaje.','No altera la secuencia.'])

 P('3.3-1','Evidencia de una inferencia',
  ['El objetivo es comprender información implícita en una narración.','¿Qué desempeño muestra que un estudiante lo logró?'],
  ['Subraya los nombres de todos los personajes que participan en el cuento.','Lee el cuento completo en silencio y dentro del tiempo asignado.','Explica una emoción que el texto no nombra y cita la pista que usó.','Copia la oración en que el narrador dice cómo se siente el personaje.'],'C',
  'Implícito significa que no está dicho. Busca dónde el estudiante agrega algo y lo respalda.',
  ['La emoción no aparece nombrada, por lo que tuvo que inferirla.','La cita muestra que no inventó: se apoyó en una pista.','El desempeño es observable y corresponde al objetivo.'],
  ['Localiza información explícita.','No deja evidencia de lo que comprendió.','Si el texto lo dice, es información explícita.'])
 P('3.3-1','Una carta para convencer',
  ['El objetivo es escribir una carta que presente una petición y la fundamente.','¿Qué producto entrega la mejor evidencia de logro?'],
  ['Una carta que plantea la petición y la apoya con dos razones','Una lista de conectores de causa','El resumen de una columna de opinión','Una carta con buena letra, sin faltas de ortografía y bien presentada'],'A',
  'Vuelve a los dos verbos del objetivo: presentar y fundamentar.',
  ['El producto debe contener una petición y razones.','La primera opción cumple con las dos partes.','La ortografía se puede evaluar aparte, pero no muestra si la petición se fundamenta.'],
  ['Conocer conectores ayuda, pero no es escribir la carta.','Muestra comprensión de otro texto.','Evalúa la presentación. Puede no tener ninguna razón.'])
 P('3.3-1','Construir sobre la idea de otro',
  ['En una conversación literaria se espera que los estudiantes complementen las ideas de los demás.','¿Qué indicador permite observarlo?'],
  ['Levanta la mano antes de hablar.','Participa al menos tres veces durante la conversación del curso.','Escucha en silencio y con atención lo que dicen sus compañeros.','Retoma lo que dijo un compañero y agrega un ejemplo del cuento.'],'D',
  'Complementar es más que participar. ¿En qué conducta aparece la idea del otro?',
  ['«Retoma lo que dijo un compañero» muestra que escuchó.','«Agrega un ejemplo del cuento» muestra que hizo avanzar la idea.','Se puede observar y corresponde a lo que se espera.'],
  ['Es una norma de convivencia.','Cuenta intervenciones, pero no lo que aportan.','Es necesario para complementar, pero no lo demuestra.'])
 P('3.3-2','Cómo evaluar una exposición',
  ['Una docente evaluará la exposición oral de su curso y quiere mostrar a cada estudiante qué logró y qué le falta.','¿Qué instrumento es el más pertinente?'],
  ['Una prueba de selección múltiple sobre las partes de una exposición','Una rúbrica con criterios y niveles de desempeño descritos','Una autoevaluación con caritas al final de la clase','Un control de lectura sobre el tema expuesto'],'B',
  'El desempeño es una actuación con distintos grados de logro.',
  ['Exponer se demuestra exponiendo, y se logra en distintos grados.','La rúbrica describe cada nivel por criterio, como claridad, organización y registro.','Con esas descripciones el estudiante sabe qué le falta para el nivel siguiente.'],
  ['Evalúa lo que sabe sobre las exposiciones, no cómo expone.','Recoge su percepción, sin criterios que orienten la mejora.','Evalúa la comprensión del tema.'])
 P('3.3-2','Comparar personajes',
  ['El objetivo es comparar personajes de dos cuentos leídos.','¿Qué tarea de evaluación es la más pertinente?'],
  ['Resumir cada cuento por separado, con su inicio, su desarrollo y su final','Dibujar al personaje favorito','Completar una ficha con el título, el autor y la editorial de cada cuento','Escribir una semejanza y una diferencia, con ejemplos de ambos cuentos'],'D',
  'Comparar exige mirar los dos textos a la vez.',
  ['La tarea pide una semejanza y una diferencia: eso es comparar.','Los ejemplos obligan a volver a los dos cuentos.','La respuesta muestra el razonamiento y no solo el resultado.'],
  ['Trabaja cada texto aislado. No hay comparación.','Muestra una preferencia por un solo personaje.','Registra datos que no son de los personajes.'])
 P('3.3-2','Un cierre breve',
  ['Al terminar una clase sobre el propósito de los textos, un docente quiere saber en cinco minutos quiénes lo comprendieron, para decidir cómo seguir mañana.','¿Qué estrategia le conviene?'],
  ['Pedir a cada uno el propósito de un texto corto nuevo y la pista que usó','Preguntar a todo el curso, antes del recreo, si quedó alguna duda sobre el tema','Aplicar una prueba con nota la semana siguiente, cuando hayan repasado','Revisar los cuadernos al final de la unidad para ver quién tomó apuntes'],'A',
  'Necesita evidencia de cada estudiante, hoy y en poco tiempo.',
  ['Un texto nuevo muestra si pueden aplicar lo aprendido.','La pista muestra cómo lo pensaron.','Son respuestas breves, de todo el curso, que alcanza a leer antes de la próxima clase.'],
  ['Muchos no reconocen sus dudas o no las dicen. No hay evidencia de todos.','Llega tarde para decidir la clase de mañana.','Llega cuando la unidad ya terminó.'])
 P('3.3-3','Comentar un borrador',
  ['Un estudiante escribió: «Deberían arreglar el patio. Está feo». Debía expresar una opinión y fundamentarla.','¿Qué comentario lo ayuda a mejorar?'],
  ['«Tu opinión está clara. Falta una razón: ¿qué viste en el patio que haya que arreglar?»','«¡Muy buen trabajo! Se nota que te esforzaste. Sigue así y verás cómo mejoras cada vez más».','«Nota 4,5. Faltan argumentos y el texto es muy corto para lo que se pedía en la pauta».','«Te escribí al margen la razón que faltaba. Cópiala al final y el texto quedará completo».'],'A',
  'Una buena retroalimentación dice qué está logrado, qué falta y cómo avanzar.',
  ['Reconoce lo logrado: la opinión está clara.','Señala lo que falta en relación con el objetivo: una razón.','La pregunta orienta el paso siguiente sin escribirlo por él.'],
  ['Anima, pero no informa qué está bien ni qué mejorar.','Dice que falta algo, pero no cómo resolverlo.','Resuelve la tarea por el estudiante.'])
 P('3.3-3','Diecinueve de veintiocho',
  ['En una prueba, 19 de 28 estudiantes confundieron hechos con opiniones.','¿Qué decisión usa ese resultado de manera formativa?'],
  ['Registrar las notas en el libro y continuar con la unidad siguiente','Repetir la misma prueba al día siguiente para que suban la nota','Analizar dos respuestas frecuentes y volver a intentarlo con otro texto','Enviar a la casa una guía con la definición y pedir que la estudien'],'C',
  'Si se equivoca la mayoría, hay algo que ajustar en la enseñanza.',
  ['El resultado muestra una dificultad extendida.','Analizar respuestas reales, sin nombres, permite ver qué idea hay detrás del error.','Un segundo intento con otro texto comprueba si aprendieron.'],
  ['La evidencia no cambia nada.','Sin enseñanza nueva pueden recordar las respuestas, pero no comprender.','Ya conocen la definición. El problema es aplicarla.'])
 P('3.3-3','Una pregunta más',
  ['Lee la siguiente interacción:',C('Docente: ¿Cómo supiste que el personaje estaba asustado?\nEstudiante: Porque se escondió.\nDocente: Bien visto. ¿Qué otra pista del cuento apoya tu idea?'),'¿Qué valor formativo tiene la última intervención?'],
  ['Confirma la respuesta y cierra el tema para pasar a otra pregunta.','Reconoce lo logrado y pide más evidencia para profundizar.','Corrige un error sin explicarlo.','Comprueba si recuerda el final del cuento.'],'B',
  'Mira las dos partes de la intervención: «bien visto» y la pregunta.',
  ['«Bien visto» confirma que usó una pista del texto.','La nueva pregunta lo lleva a fundamentar mejor su interpretación.','El estudiante sigue pensando. La retroalimentación hace avanzar, no solo califica.'],
  ['La pregunta abre el tema en lugar de cerrarlo.','La respuesta era correcta. No había un error.','Pide relacionar pistas, no recordar un dato.'])
}
