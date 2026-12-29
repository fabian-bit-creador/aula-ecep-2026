'use strict'
// Ciencias Naturales de Educación Básica: pauta comentada de la forma 2024 (código 65).
// Aquí NO se copian enunciados, figuras ni alternativas: el cuadernillo incluye imágenes de terceros con derechos vigentes.
// Cada entrada indica dónde leer la pregunta en el PDF oficial, qué pide, y explica la clave con palabras propias.
// N(número, indicador, página del PDF, tema, qué pide, clave, pista, pasos, por qué falla cada alternativa en orden, con reservas)
{
 const N=(ref,ind,pag,topic,pide,key,hint,steps,errores,caution)=>{
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  bank.push({subject:65,anio:2024,ref,ind,pag,consulta:true,src:'2024',id:'Ciencias 2024 · P'+ref,d:'D'+ind[0],topic,raw:[pide],blocks:[pide],opts:[...'ABCD'].map(l=>'Alternativa '+l),key,hint,steps,exp:steps.join(' '),why,...(caution?{caution:true}:{})})
 }

 // ---------- Enseñanza-aprendizaje ----------
 N(1,'7.1-1',4,'Etapas de una investigación escolar','Pide ordenar las etapas de una investigación experimental que hará un sexto básico.','D',
  'Decide qué tiene que existir antes: ¿se pueden elegir variables sin una pregunta?',
  ['Todo parte de la pregunta (4) y de ella salen las variables que se van a estudiar (1).','Con eso claro, el equipo reparte tareas (3) y busca antecedentes (2).','Comunicar (5) siempre cierra el proceso. El orden es 4, 1, 3, 2 y 5.'],
  ['Deja las variables para el final, cuando ya deberían orientar la búsqueda y el trabajo.','Comunica antes de tener la pregunta, que aparece al final.','También termina con la pregunta. Sin ella no hay qué investigar.'])
 N(2,'7.1-1',5,'Una actividad sobre la segunda barrera','Pide la actividad que ayuda a comprender cómo actúa la segunda barrera de defensa.','A',
  'Ubica cada alternativa en la primera, segunda o tercera barrera.',
  ['La segunda barrera es interna e inespecífica: fagocitos, inflamación y fiebre.','La inflamación reúne a sus componentes en acción, y explicar un esquema propio exige comprender el mecanismo.'],
  ['El rechazo de órganos depende de linfocitos. Es inmunidad específica, la tercera barrera.','La especificidad de los anticuerpos también pertenece a la tercera barrera.','La saliva actúa en la entrada del cuerpo: es primera barrera.'])
 N(3,'7.1-2',6,'Qué enseña un esquema de difusión','Pide el objetivo de clase que se puede trabajar con un esquema de moléculas que atraviesan la membrana.','D',
  'Compara la cantidad de moléculas a cada lado al inicio y al final.',
  ['Al comienzo casi todas las moléculas están afuera. Con el tiempo se reparten en ambos lados.','Van desde donde hay más hacia donde hay menos, es decir, a favor del gradiente de concentración. Es difusión.'],
  ['La bicapa aparece, pero el esquema muestra un cambio en el tiempo. Para enseñar la estructura bastaría una sola imagen.','Solo hay un fluido extracelular. No se comparan tipos de células.','Es lo contrario de lo que se ve. Contra el gradiente sería transporte activo.'])
 N(4,'7.1-1',7,'Objetivo, contenido o habilidad','Pide reconocer a qué elemento del currículum corresponde una anotación del libro de clases.','C',
  'Mira la forma de la frase: ¿empieza con un verbo?',
  ['La anotación tiene un verbo de habilidad (describir), un contenido (capas de la Tierra) y un contexto.','Esa estructura es la de un objetivo de aprendizaje de la clase.'],
  ['El contenido sería solo «capas de la Tierra», sin verbo.','El nombre de una unidad es un título amplio, no una acción.','La habilidad es únicamente «describir». La frase dice además qué se describe.'])
 N(5,'7.1-2',7,'Una analogía para el modelo de Rutherford','Pide la analogía que representa cómo se ubican los electrones en el modelo atómico de Rutherford.','C',
  'Recuerda qué hay en el centro de ese modelo y cómo se mueven los electrones.',
  ['Rutherford propuso un núcleo pequeño, denso y positivo, con electrones que giran alrededor.','El Sol concentra casi toda la masa del sistema y los planetas giran a su alrededor a distintas distancias. Por eso se llama modelo planetario.'],
  ['Partículas incrustadas en una masa describen el modelo de Thomson.','Los satélites orbitan muy cerca de la Tierra. La analogía pierde la idea de un átomo casi vacío.','Los insectos se acercan y se alejan sin órbita.'])
 N(6,'7.2-1',8,'Repasar antes de elementos y compuestos','Pide la actividad que refuerza conocimientos previos y además hace trabajar en equipo.','D',
  'Hay dos condiciones. Descarta la que adelanta el contenido nuevo.',
  ['El conocimiento previo clave es cómo se comportan las partículas que forman la materia.','La D trabaja esas partículas y exige explicar en un producto común.','Reserva: la C también es grupal y repasa los estados de la materia. La diferencia es que se queda en clasificar, sin llegar a las partículas.'],
  ['Es en pareja y sirve para diagnosticar. Clasificar por estado no llega a la idea de partícula.','Adelanta el contenido nuevo: ya pide distinguir elementos y compuestos.','Es la más cercana. Clasifica por estado de agregación, pero no explica con partículas.'],true)
 N(7,'7.1-3',8,'Responder a una idea equivocada','Pide la mejor reacción docente cuando un estudiante afirma que el agua se evapora únicamente a 100 °C.','D',
  'Busca la respuesta que hace pensar al estudiante y no le entrega la solución.',
  ['La idea confunde evaporación, que ocurre en la superficie a cualquier temperatura, con ebullición.','Una pregunta que choque con la experiencia (¿por qué se seca la ropa tendida?) genera un conflicto cognitivo y lo lleva a revisar su idea.'],
  ['Traslada la tarea a internet y a otro día. No aprovecha el momento para razonar.','Recoger opiniones es útil, pero así queda una lista de ideas y no una reflexión sobre la contradicción.','Entrega la corrección. Además, el agua también puede evaporarse bajo los 0 °C.'])
 N(8,'7.1-1',9,'Preguntar para enseñar a leer gráficos','Pide la pregunta que desarrolla la habilidad de leer un gráfico de calentamiento del agua.','A',
  'Busca la pregunta que se responde mirando los ejes y la forma de la línea.',
  ['Leer un gráfico es relacionar las variables de los ejes.','En los tramos BC y DE la línea es horizontal: pasa el tiempo y la temperatura no cambia. Para saberlo hay que interpretar la curva.'],
  ['El estado aparece escrito en el gráfico. Basta copiar el rótulo.','Los cambios de estado también están rotulados. No hace falta relacionar variables.','Exige saber cómo se comportan las partículas, algo que el gráfico no muestra.'])
 N(9,'7.1-4',10,'Ordenar elementos por sus propiedades','Pide la estrategia para quienes no logran ordenar elementos según sus propiedades periódicas.','B',
  'La dificultad es de tendencia: hacia dónde crece y hacia dónde disminuye.',
  ['Las propiedades periódicas varían con regularidad a lo largo de grupos y períodos.','Las flechas sobre la tabla hacen visible esa dirección, que es justo lo que falta para ordenar.'],
  ['Conocer las definiciones no muestra cómo varían.','Memorizar por separado no ayuda a comprender la tendencia y se olvida pronto.','Describe con palabras una variación que es espacial. Es menos directa que las flechas.'])
 N(10,'7.1-1',10,'Una actitud para el laboratorio','Pide la actitud que se relaciona con cuidar la seguridad propia y la del grupo al usar reactivos.','A',
  'Fíjate en la palabra «seguridad».',
  ['Trabajar con reactivos exige protocolos: lentes, rótulos, desecho de residuos.','Valorar normas y procedimientos es la actitud que protege a cada persona y al grupo.'],
  ['Se refiere a alimentación, actividad física e higiene.','Es una actitud de trabajo en equipo. Puede existir sin medidas de seguridad.','Apunta al cuidado del ambiente, no a prevenir accidentes en la sala.'])
 N(11,'7.2-1',11,'Qué saber antes de la osmosis','Pide el contenido previo indispensable para entender el movimiento del agua a través de la membrana.','C',
  'Pregúntate qué se compara a ambos lados de la membrana.',
  ['En la osmosis el agua va desde la solución menos concentrada en soluto hacia la más concentrada.','Sin la noción de concentración no se puede explicar la dirección. Es el conocimiento previo clave.'],
  ['La presión osmótica se estudia después y se apoya en la osmosis.','Describe la estructura de la membrana. Ayuda, pero no explica hacia dónde va el agua.','La osmosis es uno de esos tipos. La clasificación se construye con ella y no antes.'])
 N(12,'7.2-2',12,'Una idea errónea sobre el ciclo','Pide reconocer la idea previa incorrecta sobre el ciclo menstrual, a partir de un esquema del endometrio.','B',
  'Mira qué le ocurre al grosor del endometrio en cada fase.',
  ['En la fase menstrual el endometrio se desprende: disminuye su grosor.','Se renueva después, en la fase proliferativa, por efecto de los estrógenos. La B confunde ambas fases.','Reserva: la A y la D también son discutibles. En el esquema la fase secretora es la más larga, y los 28 días son un promedio que varía entre personas.'],
  ['En el esquema la fase proliferativa dura menos que la secretora, así que la afirmación tampoco es exacta. En ciclos largos sí puede ser la mayor.','Es correcta: en esa fase el endometrio alcanza su mayor grosor.','El esquema muestra 28 días, que es un valor de referencia. En la realidad varía.'],true)
 N(13,'7.2-2',13,'Confundir la variable que se mide','Pide la dificultad que muestra una estudiante al clasificar las variables de un experimento con ciclistas.','B',
  'Pregúntate qué decide el equipo investigador y qué registra después.',
  ['La estudiante llamó dependiente al entrenamiento físico, que fija el equipo y se mantiene igual en ambos meses.','La variable dependiente es lo que se mide como resultado: la orina recolectada.','Su error es creer que la dependiente es algo que las personas investigadoras manejan.'],
  ['No las intercambió: identificó bien el líquido como variable independiente.','Eso es correcto. La independiente sí la manipula quien investiga.','Es la definición de variable dependiente, no un error.'])
 N(14,'7.2-2',14,'Un error con el número másico','Pide la dificultad detrás de una respuesta equivocada sobre protones, neutrones y electrones del aluminio.','D',
  'Compara la respuesta de los estudiantes con los datos: ¿qué cantidad está mal?',
  ['En un átomo neutro hay tantos electrones como protones: 13. Los estudiantes dijeron 27.','El 27 es el número másico, que cuenta protones y neutrones, las partículas del núcleo.','Usaron ese número para los electrones porque no saben qué representa.'],
  ['Es una lectura posible, pero describe el resultado y no el concepto que falta.','Asignaron bien los 13 protones, así que conocen el número atómico.','Si sumaran cargas positivas y negativas, 13 y 27 no darían el número másico.'])
 N(15,'7.3-1',15,'Un indicador sobre las mareas','Pide el indicador de evaluación que corresponde a una clase de mareas y Luna.','D',
  'Busca el indicador que relaciona el agua del mar con la Luna.',
  ['Las mareas se deben sobre todo a la atracción gravitacional de la Luna.','La D es la única que une el movimiento del agua con esa fuerza.','Reserva: habla de corrientes marinas, que no son lo mismo que las mareas. Las corrientes dependen principalmente del viento y de diferencias de densidad.'],
  ['Trata propiedades del océano, sin relación con la Luna.','Trata la vida según la profundidad.','Trata las fases de la Luna, pero no menciona el mar.'],true)
 N(16,'7.3-1',15,'Un indicador sobre átomos que interactúan','Pide el indicador que demuestra el logro de un objetivo de octavo sobre átomos que interactúan y forman partículas.','D',
  'Subraya en el objetivo «átomos que interactúan» y «generando».',
  ['El objetivo trata de lo que ocurre entre átomos.','Explicar los iones por la transferencia de electrones muestra una interacción que genera partículas nuevas.'],
  ['Describe el movimiento de las partículas según el estado, sin interacción entre átomos.','Trata los cambios de estado, donde las sustancias siguen siendo las mismas.','Identificar cambios en fenómenos cotidianos no llega al nivel atómico.'])
 N(17,'7.3-2',16,'Evaluar la argumentación','Pide la situación de evaluación adecuada para la argumentación con enfoque ciencia, tecnología y sociedad.','B',
  'Hay tres condiciones: argumentar, relacionar ciencia y sociedad, y un instrumento que describa el desempeño.',
  ['Un debate obliga a sostener y responder argumentos.','Las energías renovables relacionan ciencia, tecnología y efectos sociales.','La rúbrica analítica describe niveles para cada criterio de la argumentación.'],
  ['Un informe individual puede solo exponer. La pauta de cotejo registra si algo está o no está.','Una exposición informa, y una escala global no distingue criterios.','Una maqueta explica un proceso. No exige argumentar.'])
 N(18,'7.3-2',16,'Pasos para diseñar una evaluación','Pide ordenar los pasos para construir una evaluación válida sobre la erosión del suelo.','C',
  'Parte por lo que da sentido a todo lo demás.',
  ['Primero se define qué se evaluará: el objetivo (2).','Luego, qué se considerará logrado: los criterios (3).','Con eso se informa el temario (1) y se elige el instrumento que mejor recoge esa evidencia (4).'],
  ['Informa el temario antes de saber qué objetivo se evaluará.','Elige el instrumento antes de los criterios.','Comienza por el instrumento. La evaluación se adaptaría a la herramienta y no al aprendizaje.'])

 // ---------- Razonamiento científico ----------
 N(19,'6.1-1',17,'La variable dependiente en la fotosíntesis','Pide la variable dependiente de un montaje en que se acerca y se aleja una lámpara de una planta acuática.','C',
  '¿Qué se cambia a propósito y qué se cuenta como resultado?',
  ['Se cambia la distancia de la lámpara y, con ella, la intensidad de luz: variable independiente.','Se cuenta el resultado: las burbujas, que dependen de la luz.'],
  ['Se mantiene constante. Es una variable controlada.','Es lo que se modifica: la independiente.','No se mide ni se menciona en el montaje.'])
 N(20,'6.1-2',18,'Un diseño para comparar suelos','Pide el diseño que permite averiguar en qué tipo de suelo crece mejor una planta.','C',
  'La pregunta exige cambiar el suelo, mantener lo demás y medir.',
  ['La C cambia solo el tipo de suelo, en un mismo invernadero.','Mide con números la altura de la planta y lo hace varias veces.'],
  ['Usa un solo suelo y observaciones sin medidas. No hay con qué comparar.','Los lugares del patio difieren también en luz y humedad. No se sabría qué causó la diferencia.','Cambia el tamaño del macetero, no el suelo.'])
 N(21,'6.1-2',19,'De un gráfico a la pregunta','Pide la pregunta de investigación que se puede responder con un gráfico de oxígeno de dos grupos de plantas.','A',
  '¿Qué es lo que llama la atención al comparar las barras?',
  ['El grupo 2 liberó cerca del doble de oxígeno que el grupo 1.','La pregunta pide explicar esa diferencia, que es lo que el gráfico pone en evidencia.'],
  ['Pregunta por las condiciones controladas. Son parte del diseño, no lo que se investiga.','Es demasiado amplia. El gráfico no muestra condiciones distintas.','Relaciona las plantas entre sí. No apunta a la causa de la diferencia.'])
 N(22,'3.1-3',20,'Propiedades de tres líquidos','Pide la conclusión que se obtiene de una tabla con densidad, punto de ebullición y polaridad.','C',
  'La tabla trae polaridad. Recuerda la regla «lo semejante disuelve a lo semejante».',
  ['Agua y alcohol son polares y se mezclan entre sí. Eso descarta la A y la B.','El benceno es apolar y el alcohol, polar. Con la regla general se espera que no se mezclen, y esa es la clave.','Reserva importante: en la realidad el benceno y el alcohol etílico sí se mezclan, porque la molécula de etanol tiene una parte apolar. La clave solo se sostiene si se aplica la regla con los datos de la tabla.'],
  ['Se mezclan por completo, así que no se forman capas aunque sus densidades sean distintas.','La decantación separa líquidos que no se mezclan. Estos dos sí lo hacen.','Es lo que ocurre en un laboratorio. La tabla, leída con la regla de polaridad, lleva a la conclusión contraria.'],true)
 N(23,'6.1-3',21,'Qué se infiere de una tabla','Pide la inferencia sobre los efectos de cuatro reguladores de crecimiento en plantas de girasol.','B',
  'Compara cada tratamiento con el grupo control. Inferir es ir un paso más allá del dato.',
  ['Con Biogib la planta midió 181 cm y el control, 133 cm. Es el mayor aumento de altura.','La B propone una explicación biológica para ese aumento: más división y alargamiento de las células.','Reserva: la división celular no se midió. La C y la D describen datos que sí están en la tabla. La clave se sostiene si «inferir» significa explicar y no describir.'],
  ['Biozyme y Cultar dieron la misma altura y los mismos diámetros. No todos tuvieron efectos distintos.','Coincide con los datos: 101 cm de altura y pecíolo de 0,5 cm frente a 0,4 cm. Describe, pero no explica.','También coincide: tallo de 1,6 cm y 48 cm más de altura. Describe el resultado.'],true)
 N(24,'6.1-2',22,'Un experimento sobre cambios de estado','Pide explicar por qué un montaje con hielo, un frasco cerrado y una lámpara sirve para su objetivo.','D',
  'Distingue lo que ocurre de lo que se puede ver.',
  ['Según la clave, a simple vista se observan dos estados, sólido y líquido, y un cambio, la fusión del hielo.','El vapor de agua es invisible, por eso no se cuenta como un estado observable.','Reserva: al llevar el frasco a un lugar frío pueden verse gotas en las paredes. Eso muestra una condensación, así que otras alternativas también se podrían defender.'],
  ['Cuenta tres estados, pero el vapor no se ve.','Cuenta tres cambios de fase. La evaporación no se observa directamente.','Es la más cercana a lo que ocurre dentro del frasco. La clave exige lo observable.'],true)

 // ---------- Estructura y función de los seres vivos ----------
 N(25,'1.1-2',23,'Dónde se fabrica una hormona proteica','Pide el organelo del páncreas que se relaciona con la baja producción de una hormona en un tipo de diabetes.','B',
  'Identifica la hormona y qué tipo de molécula es.',
  ['La hormona es la insulina, que es una proteína.','Las proteínas que salen de la célula se fabrican en los ribosomas unidos al retículo endoplasmático rugoso.','El temario 2026 no nombra los organelos. Sí pide conocer la función de las proteínas.'],
  ['Produce lípidos y participa en la eliminación de tóxicos.','Contiene enzimas que degradan material dentro de la célula.','Modifica y empaqueta la proteína después de que se fabrica.'])
 N(26,'1.1-2',23,'Una célula que fabrica mucha insulina','Pide el organelo más desarrollado en las células que producen insulina.','D',
  'El enunciado ya dice qué tipo de molécula es la insulina.',
  ['La insulina es una proteína que se libera a la sangre.','Una célula que fabrica mucha proteína tiene un retículo endoplasmático rugoso muy desarrollado.'],
  ['Digieren material. No fabrican hormonas.','Aportan energía. Todas las células activas las necesitan, pero no fabrican la insulina.','Fabrica lípidos, por ejemplo, hormonas esteroidales.'])
 N(27,'1.2-1',24,'Eliminar desechos de las células','Pide los sistemas que eliminan los desechos que producen las células.','B',
  'Un desecho metabólico se forma dentro de la célula. ¿Por dónde salen el CO₂ y la urea?',
  ['El dióxido de carbono sale por los pulmones: sistema respiratorio.','La urea y otras sustancias salen por la orina: sistema renal.'],
  ['El linfático recoge líquido y participa en la defensa. No elimina desechos hacia el exterior.','Las heces son restos de alimentos que no entraron a las células.','El cardiovascular transporta los desechos, pero no los expulsa.'])
 N(28,'1.1-2',24,'Tejidos con muchos ribosomas','Pide el tejido en que se relaciona bien la función con la presencia de ribosomas.','C',
  'Los ribosomas fabrican proteínas. Comprueba cada dato de la alternativa.',
  ['El estómago secreta enzimas digestivas y las enzimas son proteínas.','Para producir muchas enzimas se necesitan muchos ribosomas. Las dos partes son correctas.'],
  ['La insulina la producen las células beta. Las alfa producen glucagón.','El ATP se produce sobre todo en las mitocondrias.','Los ribosomas no producen lisosomas. En el hígado, la desintoxicación ocurre en el retículo liso.'])
 N(29,'1.2-1',25,'Cómo se relacionan tres sistemas','Pide la relación entre los sistemas digestivo, respiratorio y circulatorio.','C',
  'Descarta las que contienen un error evidente.',
  ['La sangre recoge nutrientes en el intestino y oxígeno en los pulmones, y los lleva a las células.','Es el elemento común a los tres sistemas.','Reserva: decir que la sangre realiza la función principal de cada sistema es exagerado. La digestión y la ventilación no las hace la sangre. Es la alternativa menos incorrecta.'],
  ['La glucosa no se moviliza en el sistema respiratorio, y es una fuente de energía, no la energía.','La adrenalina no es el regulador principal de la digestión.','Es lo contrario: funcionan de manera coordinada.'],true)
 N(30,'1.2-1',25,'El recorrido de la sangre','Pide el origen, el tipo y el destino de la sangre en dos puntos: al entrar por la aurícula derecha y al salir del ventrículo izquierdo.','C',
  'Lado derecho: sangre que viene del cuerpo. Lado izquierdo: sangre que viene de los pulmones.',
  ['A la aurícula derecha llega sangre del cuerpo, con más dióxido de carbono.','Pasa por los pulmones, vuelve oxigenada y el ventrículo izquierdo la impulsa a todo el organismo.'],
  ['A la aurícula derecha no llega sangre de los pulmones. Esa entra por la izquierda.','El ventrículo izquierdo no envía sangre a los pulmones. Eso lo hace el derecho.','La sangre que sale del ventrículo izquierdo está oxigenada.'])
 N(31,'1.2-3',26,'Para qué sirve la fiebre','Pide la explicación de por qué hay fiebre en una infección por virus.','B',
  'La fiebre es parte de la segunda barrera. ¿Es específica?',
  ['Al subir la temperatura se dificulta la multiplicación de los microorganismos y se activa la respuesta de defensa.','Es una respuesta inespecífica: actúa igual ante distintos agentes.'],
  ['También aparece con bacterias y otros agentes. «Exclusivamente» la descarta.','A los linfocitos T los activan células que presentan partes del agente, no la fiebre.','No indica acostumbramiento, sino defensa activa.'])
 N(32,'1.2-3',26,'La microbiota como barrera','Pide el tipo de organismos y la barrera de defensa que corresponden a una descripción de la microbiota intestinal.','A',
  'La microbiota vive en superficies del cuerpo, como la piel y el intestino.',
  ['Está formada sobre todo por bacterias que compiten con los agentes que causan enfermedades.','Actúa en la superficie, antes de que entren a los tejidos: es parte de la primera barrera.'],
  ['La segunda barrera es interna: fagocitos, inflamación y fiebre.','El organismo es correcto, pero la barrera no.','Los anticuerpos son moléculas, no organismos. La tercera barrera corresponde a los linfocitos.'])
 N(33,'1.2-1',27,'Transfusión para una persona A negativo','Pide los grupos sanguíneos que puede recibir una persona A Rh negativo.','B',
  'No puede recibir antígenos que su cuerpo no tiene: ni B ni Rh.',
  ['Los glóbulos rojos A negativos tienen antígeno A y carecen de B y de Rh.','Los grupos O negativo y A negativo no aportan antígenos nuevos. Son compatibles.','El temario 2026 no nombra los grupos sanguíneos, aunque sí el sistema circulatorio.'],
  ['Incluye los grupos B y AB, que tienen antígeno B.','El O positivo tiene antígeno Rh. El factor sí importa.','Al ser positivos, aportan el antígeno Rh, que la persona no tiene.'])
 N(34,'1.3-1',28,'De qué están hechos los lípidos','Pide la composición química de los lípidos y su función.','C',
  'Piensa en un aceite: mucho carbono e hidrógeno, y poco oxígeno.',
  ['Los lípidos tienen sobre todo carbono e hidrógeno, y poco oxígeno.','Son la principal reserva de energía del organismo. También forman membranas y aíslan.'],
  ['Tienen mucho hidrógeno, no poco.','Nitrógeno y azufre son propios de las proteínas. La energía inmediata viene de los carbohidratos.','El nitrógeno no es uno de sus componentes principales.'])
 N(35,'1.3-1',28,'Reconocer una molécula por la bilis','Pide el tipo de molécula a partir de su composición y de su reacción con la bilis.','A',
  '¿Qué nutriente necesita bilis para digerirse?',
  ['Carbono, hidrógeno y oxígeno hay en lípidos y en carbohidratos.','La bilis emulsiona, es decir, divide en gotas pequeñas las grasas. Eso define a los lípidos.'],
  ['Las proteínas contienen además nitrógeno.','Tienen los mismos elementos, pero se disuelven o se digieren sin bilis.','Los ácidos nucleicos contienen nitrógeno y fósforo.'])
 N(36,'1.3-3',28,'Drogas depresoras y estimulantes','Pide el par de drogas formado por una depresora y una estimulante, en ese orden.','C',
  'Depresora: hace más lento el sistema nervioso. Estimulante: lo acelera.',
  ['El alcohol disminuye la actividad del sistema nervioso central.','La cocaína la aumenta: acelera el pulso y reduce el sueño. El orden coincide.'],
  ['Está al revés: la pasta base estimula y la morfina deprime.','La marihuana se suele clasificar como perturbadora, porque altera la percepción.','El LSD es alucinógeno, no depresor.'])
 N(37,'1.4-3',29,'Qué ocurre con una vasectomía','Pide la consecuencia de cortar el conducto que muestra la imagen.','B',
  'Identifica el conducto y qué transporta.',
  ['La imagen muestra el conducto deferente cortado.','Los espermatozoides ya no llegan al semen, por lo que no pueden fecundar.','La persona sigue produciendo hormonas y eyaculando.'],
  ['La testosterona viaja por la sangre, no por ese conducto.','El epidídimo almacena y madura los espermatozoides. El que los transporta es el conducto deferente. Además, la pregunta pide la consecuencia para la persona.','La eyaculación se mantiene. El semen viene en su mayor parte de las vesículas seminales y la próstata.'])
 N(38,'1.4-2',30,'Ordenar los eventos del ciclo','Pide ordenar cuatro eventos del ciclo menstrual.','C',
  'Parte por la menstruación y piensa qué la produce.',
  ['Las contracciones del miometrio (2) ayudan a desprender el endometrio y luego sale el sangrado (1).','A mitad del ciclo, la LH provoca la ovulación (4).','Después, la progesterona mantiene el endometrio con abundantes vasos (3). El orden es 2, 1, 4 y 3.'],
  ['Pone la progesterona antes de la ovulación.','Deja la contracción al final y la progesterona antes de la LH.','Ubica el engrosamiento antes del sangrado y la ovulación al final.'])
 N(39,'1.4-3',30,'Elegir un método anticonceptivo','Pide los métodos adecuados para dos matrimonios con plazos y preferencias distintas.','A',
  'Anota las condiciones: uno pide método hormonal y varios años; el otro, barrera y pocos meses.',
  ['El implante subdérmico es hormonal y dura varios años. Sirve para el matrimonio A.','El diafragma es de barrera y se deja de usar en cualquier momento. Sirve para el B.'],
  ['El diafragma no es hormonal, así que no cumple con A.','Ogino-Knaus es un método natural, que ambos descartaron. El anillo es hormonal.','El anillo vaginal es hormonal y el matrimonio B pide barrera.'])

 // ---------- Organismo y ambiente ----------
 N(40,'2.1-1',31,'El destino del oxígeno del agua','Pide dónde aparece un átomo de oxígeno marcado en el agua que usa una planta.','B',
  '¿De qué molécula viene el oxígeno que libera la fotosíntesis?',
  ['En la etapa dependiente de la luz, la planta separa el agua. Es la fotólisis.','El oxígeno del agua se libera como O₂ al aire. El hidrógeno se usa para formar compuestos.'],
  ['El agua se separó. Su oxígeno ya no está en ella.','El oxígeno sale como gas a la atmósfera.','El CO₂ es otro reactivo. Su oxígeno queda en la glucosa y en agua nueva.'])
 N(41,'2.2-1',32,'Poblaciones en una red trófica','Pide qué se puede observar sobre los organismos de una red trófica de arrecife.','B',
  'Población: individuos de una misma especie en un lugar. Compara lo dibujado con lo rotulado.',
  ['En la imagen hay varios corales y muchos organismos de zooplancton, no uno solo.','La clave interpreta esos conjuntos como poblaciones presentes en el ecosistema.','Reserva: coral, fitoplancton y zooplancton reúnen muchas especies. En rigor, ninguno es una sola población, y la D se apoya en el mismo criterio.'],
  ['«Algas» o «crustáceo» son grupos con muchas especies.','Una red trófica relaciona poblaciones que se alimentan unas de otras.','Es muy parecida a la clave. La diferencia es discutible.'],true)
 N(42,'2.2-2',33,'Una amenaza para el búho','Pide la acción que amenaza a un búho que se alimenta principalmente de ratones.','B',
  'Usa los dos datos del enunciado: dónde vive y qué come.',
  ['Los ratones son su alimento principal. Si comen veneno, el búho lo recibe al cazarlos.','El rodenticida reduce su alimento y además lo intoxica.','Reserva: la tala de bosque nativo también lo afecta. La clave se apoya en que el búho vive en varios ambientes y su dieta es más limitada.'],
  ['Reduce uno de sus ambientes, pero también vive en costa, cordillera y valles. Es la alternativa más cercana.','Puede contaminar el agua. Su efecto sobre el búho es indirecto.','Más ratones significan más alimento.'],true)

 // ---------- Materia y sus transformaciones ----------
 N(43,'3.1-1',33,'Masa y carga de las partículas','Pide las partículas de masa parecida y distinta carga.','A',
  'Compara la masa del electrón con la de las otras dos.',
  ['El protón y el neutrón tienen una masa casi igual, cercana a 1 uma.','El protón tiene carga +1 y el neutrón, 0.'],
  ['El electrón tiene una masa unas 1.800 veces menor que el protón.','El electrón también es mucho más liviano que el neutrón.','El electrón no tiene una masa similar a las otras.'])
 N(44,'3.1-1',33,'Qué hace el neutrón','Pide la afirmación correcta sobre las partículas subatómicas.','B',
  'Piensa qué ocurriría con un núcleo formado solo por cargas positivas.',
  ['Los protones se repelen por tener la misma carga.','Los neutrones contribuyen a la fuerza que mantiene unido el núcleo y le dan estabilidad.'],
  ['En el enlace participan los electrones de valencia.','Los isótopos se diferencian en el número de neutrones.','Dos especies son isoelectrónicas cuando tienen la misma cantidad de electrones.'])
 N(45,'3.1-2',34,'Presión y temperatura a volumen constante','Pide el gráfico de presión y temperatura de un gas ideal cuyo volumen no cambia.','B',
  'Si la temperatura en kelvin se duplica, ¿qué pasa con la presión?',
  ['Al aumentar la temperatura, las partículas se mueven más rápido y chocan más con las paredes.','La presión es directamente proporcional a la temperatura absoluta: una recta que parte del origen.'],
  ['El eje vertical es 1/P. Una recta ahí indicaría que la presión disminuye al calentar.','Muestra que la presión baja al subir la temperatura.','La presión sí aumenta, pero en forma curva. La relación es lineal.'])
 N(46,'3.1-3',35,'Separar dos líquidos','Pide el método para separar una mezcla de dos líquidos con interfase y el mismo punto de ebullición.','A',
  'Interfase significa que se ven dos capas.',
  ['Un componente se mezcla con el agua y el otro no, por eso forman capas.','Con un embudo de decantación se retira primero la capa inferior.'],
  ['Separa un sólido de un líquido. Aquí ambos son líquidos.','Necesita puntos de ebullición distintos, y son iguales.','Ambos se evaporarían a la vez.'])

 // ---------- Fuerza, energía y movimiento ----------
 N(47,'4.1-3',35,'Un cuerpo sin fuerzas','Pide qué ocurre con un objeto lanzado en el espacio sin otros cuerpos alrededor.','D',
  'Si ninguna fuerza actúa, ¿puede cambiar la velocidad?',
  ['Sin fuerza neta, la velocidad no cambia. Es el principio de inercia.','El objeto sigue en línea recta y con rapidez constante.'],
  ['Para detenerse necesita una fuerza en contra, y no la hay.','El movimiento es predecible: con la rapidez se conoce la distancia en cualquier instante.','La inercia conserva el estado de movimiento. No lo frena.'])
 N(48,'4.1-2',35,'Fuerza y velocidad','Pide una diferencia entre fuerza y velocidad para un cuerpo que cae. La redacción del enunciado es confusa.','C',
  'Las dos son vectores. ¿Qué tiene la fuerza que la velocidad no necesita?',
  ['Ambas tienen magnitud, dirección y sentido.','Una fuerza se aplica en un punto del cuerpo y su efecto depende de él. La velocidad describe el movimiento y no se aplica.'],
  ['La velocidad sí tiene magnitud: la rapidez.','Las dos se representan con vectores.','La dirección de ambas se puede describir con un ángulo.'])
 N(49,'4.1-3',36,'Qué caracteriza a un vector','Pide el elemento que corresponde a una magnitud vectorial, con su característica.','B',
  'Un vector tiene módulo, dirección y sentido.',
  ['La dirección es uno de los tres elementos y corresponde a la recta sobre la que está el vector.','La docente se equivocó: la fuerza es vectorial.'],
  ['La longitud es una magnitud escalar.','La velocidad es una magnitud vectorial completa, no un elemento de ella.','El módulo nunca es negativo. El signo indica el sentido.'])
 N(50,'4.2-1',37,'Calor, temperatura y masa','Pide la explicación de lo que ocurre al calentar dos volúmenes distintos de agua hasta hervir.','C',
  'Ambos llegan a la misma temperatura, pero uno demora el doble.',
  ['El recipiente A tiene el doble de agua y tarda 10 minutos en vez de 5, con el mismo calentador.','Recibió el doble de energía para el mismo cambio de temperatura.','El calor necesario depende de la masa. La temperatura final no.'],
  ['La temperatura no se aplica: lo que se transfiere es calor. Tampoco depende de la masa.','El calor específico es una propiedad del agua. No es algo que se alcance.','Si recibieran el mismo calor, el de mayor masa subiría menos su temperatura.'])
 N(51,'4.2-3',38,'De movimiento a electricidad','Pide la situación en que la energía cinética de las personas pasa a energía eléctrica.','A',
  'Busca movimiento humano al inicio y electricidad al final.',
  ['Al bailar, las personas mueven el suelo: energía cinética.','Los generadores que están bajo la pista convierten ese movimiento en electricidad.'],
  ['Parte de la energía térmica del cuerpo, no del movimiento.','Aprovecha el peso y la altura del ascensor: energía potencial gravitatoria.','Usa la caída del agua, no el movimiento de las personas.'])
 N(52,'4.2-3',38,'Química, eléctrica y térmica','Pide el proceso que transforma energía química en eléctrica y luego en calor.','C',
  '¿Dónde hay energía química guardada y además un circuito?',
  ['Las pilas guardan energía química y producen corriente.','La corriente pasa por la ampolleta, que emite luz y calor.'],
  ['La casa recibe energía que ya es eléctrica.','El cuerpo transforma energía química en movimiento y calor.','El gas pasa de energía química a calor, sin electricidad.'])
 N(53,'4.2-4',39,'Lo mínimo para que funcione un circuito','Pide los elementos necesarios para que un circuito en serie funcione.','A',
  'Busca tres funciones: entregar energía, usarla y conducirla.',
  ['La fuente entrega la energía y el receptor la transforma, por ejemplo, en luz.','Los conductores unen todo en un camino cerrado.'],
  ['Falta el conductor. El interruptor es útil, pero no indispensable.','El termistor y el centro de control no son necesarios.','No incluye conductores, y el interruptor no es indispensable.'])
 N(54,'4.2-5',39,'Quedar con carga positiva','Pide explicar cómo un objeto neutro queda con carga positiva al tocar un cable.','D',
  'En un sólido, ¿qué partículas se pueden mover?',
  ['Quedar positivo significa perder electrones.','Los electrones pasaron desde el objeto hacia el cable.'],
  ['Los protones están en el núcleo y no se trasladan.','Los neutrones no tienen carga ni salen del núcleo.','Si el objeto recibiera electrones, quedaría negativo.'])
 N(55,'4.2-4',39,'El largo de un cable','Pide el factor que depende directamente del largo del tendido eléctrico.','A',
  'Imagina una manguera cada vez más larga.',
  ['En un conductor más largo, los electrones chocan más veces en su recorrido.','La resistencia es directamente proporcional al largo: R = ρL/A.'],
  ['El área es el grosor del cable. No cambia con el largo.','Es una propiedad de las partículas.','Con el mismo voltaje, la corriente disminuye al aumentar el largo. La relación es inversa.'])
 N(56,'4.2-7',40,'Cuatro ampolletas en serie y en paralelo','Pide la tabla que compara bien la resistencia total y la luz de las ampolletas en serie y en paralelo.','A',
  'Más caminos para la corriente, menos resistencia total.',
  ['En serie las resistencias se suman: la total es mayor, pasa menos corriente y las ampolletas alumbran menos.','En paralelo cada ampolleta recibe los 3 V completos. La resistencia total es menor y alumbran más.'],
  ['Invierte la resistencia total.','Invierte ambas filas.','La resistencia está bien, pero invierte la luz.'])

 // ---------- Tierra ----------
 N(57,'5.1-3',41,'Un volcán y los suelos cercanos','Pide el efecto de una erupción en los suelos que rodean un volcán.','C',
  'La pregunta trata del suelo, no de los seres vivos.',
  ['La ceniza cambia la composición química del suelo y con ella su pH.','Las otras alternativas se refieren a la vegetación o son demasiado generales.','Reserva: la ceniza reciente suele ser ácida y baja el pH. El aumento puede ocurrir después, según los minerales que libera. La D también describe un efecto real, pero sobre la flora y la fauna.'],
  ['La desertificación se debe sobre todo a la sequía y al uso inadecuado del suelo.','Con el tiempo la ceniza aporta nutrientes. Los suelos volcánicos suelen ser fértiles.','Puede ocurrir en el corto plazo, pero describe un efecto en los seres vivos y no en el suelo.'],true)
 N(58,'5.1-3',41,'Qué es El Niño','Pide la definición del fenómeno de El Niño.','C',
  'Recuerda si el Pacífico se calienta o se enfría.',
  ['El Niño se repite cada cierta cantidad de años.','Aumenta la temperatura superficial del Pacífico ecuatorial y cambia los vientos y las lluvias. En la zona central de Chile suele traer más precipitaciones.'],
  ['Una disminución de la temperatura corresponde a La Niña.','Describe la formación de un huracán.','El Niño se debe a la interacción entre el océano y la atmósfera, y produce calentamiento.'])
 N(59,'5.1-3',42,'Richter y Mercalli','Pide comparar dos sismos de igual magnitud ocurridos en países distintos.','B',
  'Una escala mide la energía y la otra, los efectos.',
  ['Richter mide la magnitud, que depende de la energía liberada. Es la misma en ambos.','Mercalli describe lo que se siente y los daños. Cambia con la distancia, el suelo y las construcciones.'],
  ['La magnitud no puede ser distinta si la energía es la misma.','Está al revés.','Los daños difieren aunque la energía sea la misma.'])
 N(60,'5.1-1',42,'Estudiar las propiedades del suelo','Pide el procedimiento para investigar las propiedades físicas de muestras de suelo.','D',
  'Propiedad física: se observa o se toca, sin analizar seres vivos ni química.',
  ['El color se observa y la textura se siente al frotar la muestra entre los dedos.','Son dos propiedades físicas que un sexto básico puede registrar sin instrumentos.'],
  ['La materia orgánica es parte de la composición del suelo.','Los organismos son un componente biológico.','El pH es una propiedad química y una cinta radiactiva no mide el suelo.'])
}
