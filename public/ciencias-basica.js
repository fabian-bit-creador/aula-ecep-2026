'use strict'
// Ciencias Naturales de Educación Básica: 100 preguntas propias, al menos dos por indicador del temario 2026 (código 65).
// Ningún enunciado proviene de un cuadernillo. Los casos, datos y figuras se crearon para esta aplicación.
// Los experimentos de las preguntas usan datos simulados y verosímiles.
// P(indicador, tema, bloques, alternativas, clave, pista, pasos, errores de los distractores en orden)
{
 const T=Dibujo,vistos={}
 const P=(ind,topic,blocks,alts,key,hint,steps,errores)=>{
  vistos[ind]=(vistos[ind]||0)+1
  const k='ABCD'.indexOf(key),why=[...errores];why.splice(k,0,'')
  const leer=b=>typeof b==='string'?b:Array.isArray(b)?b.map(r=>r.join(' ')).join('. '):b.alt
  bank.push({subject:65,ind,src:'propia',id:'Propia C'+ind+'abcdefghij'[vistos[ind]-1],d:'D'+ind[0],topic,raw:blocks.map(leer),blocks,opts:alts,key,hint,steps,exp:steps.join(' '),why})
 }
 // ---------- Piezas para los esquemas ----------
 const {tinta,gris,azul,naranja,verde,rect,trazo,flecha,foco,pila}=T,celeste='#dfeafd',crema='#fff3e2'
 const num=(x,y,n)=>T.circulo([x,y],14,{relleno:'#fff',color:azul,ancho:2.5})+T.texto(x,y+5.5,n,{size:16,w:700,fill:azul})

 // ---------- 1.1 La célula ----------
 P('1.1-1','Osmosis en un trozo de papa',
  ['Un grupo de octavo deja un bastón de papa en agua con mucha sal durante una hora. Estos son sus registros:',[['Momento','Masa del bastón','Consistencia'],['Antes','12 g','Firme'],['Después','10 g','Blanda']],'¿Qué explica el cambio?'],
  ['El agua salió de las células de la papa hacia el agua salada.','La sal salió de las células de la papa hacia el agua salada.','El agua salada entró a las células de la papa y las ablandó.','La sal disolvió la membrana y la papa perdió sus células.'],'A',
  'La masa bajó. ¿Qué sustancia atraviesa fácilmente la membrana?',
  ['El bastón perdió 2 g, así que algo salió de él.','En la osmosis, el agua atraviesa la membrana hacia la solución que tiene más soluto.','Hay más sal afuera que dentro de las células. El agua sale y la papa queda blanda.'],
  ['La membrana deja pasar el agua con mucha más facilidad que la sal. Además, hay menos sal adentro que afuera.','Si hubiera entrado agua, la masa habría aumentado.','La sal no disuelve la membrana. Las células siguen ahí, con menos agua.'])
 P('1.1-1','Una célula que rodea una partícula',
  ['Observa las tres etapas de un proceso celular:',(()=>{
   const x=[52,168,300],y=62,ini=T.circulo([x[0],y],34,{relleno:celeste})+T.circulo([x[0]+54,y],8,{relleno:naranja,color:naranja})
   const med=trazo(`M${x[1]+26} ${y-22}C${x[1]+44} ${y-34} ${x[1]+66} ${y-22} ${x[1]+62} ${y-8}C${x[1]+50} ${y-14} ${x[1]+36} ${y-12} ${x[1]+34} ${y}C${x[1]+36} ${y+12} ${x[1]+50} ${y+14} ${x[1]+62} ${y+8}C${x[1]+66} ${y+22} ${x[1]+44} ${y+34} ${x[1]+26} ${y+22}A34 34 0 1 1 ${x[1]+26} ${y-22}z`,{relleno:celeste})+T.circulo([x[1]+49,y],8,{relleno:naranja,color:naranja})
   const fin=T.circulo([x[2],y],38,{relleno:celeste})+T.circulo([x[2]+10,y],15,{relleno:'#fff'})+T.circulo([x[2]+10,y],8,{relleno:naranja,color:naranja})
   return T.lienzo(360,132,'Tres etapas. En la primera, una partícula está fuera de la célula. En la segunda, la membrana se extiende y la rodea. En la tercera, la partícula está dentro de la célula, en una vesícula.',ini+med+fin+['Etapa 1','Etapa 2','Etapa 3'].map((t,i)=>T.texto([66,186,300][i],124,t,{size:15,fill:gris})).join(''))
  })(),'¿Qué mecanismo de transporte se representa?'],
  ['Difusión facilitada','Osmosis','Exocitosis','Endocitosis'],'D',
  'Fíjate en la dirección: ¿la partícula entra o sale?',
  ['La membrana se deforma y envuelve la partícula.','Al final, la partícula queda dentro de la célula, encerrada en una vesícula.','La entrada de material en vesículas se llama endocitosis. Cuando se trata de partículas grandes, como una bacteria, se habla de fagocitosis.'],
  ['Las sustancias pasan por proteínas de la membrana, sin formar vesículas.','Es el paso de agua a través de la membrana.','También usa vesículas, pero para sacar material de la célula.'])
 P('1.1-1','Sacar sodio de la célula',
  ['La tabla muestra la concentración de dos iones dentro y fuera de una neurona, en mmol/L:',[['Ion','Dentro','Fuera'],['Sodio','12','145'],['Potasio','140','4']],'La neurona expulsa sodio todo el tiempo. ¿Qué caracteriza ese transporte?'],
  ['Va a favor del gradiente y no usa energía.','Va a favor del gradiente y usa energía.','Va en contra del gradiente y usa energía.','Va en contra del gradiente y no usa energía.'],'C',
  '¿El sodio va hacia donde hay más o hacia donde hay menos?',
  ['El sodio sale desde donde hay 12 hacia donde ya hay 145.','Va de menor a mayor concentración: en contra del gradiente.','Ese movimiento no es espontáneo. La célula gasta energía (ATP) en una bomba de la membrana. Es transporte activo.'],
  ['Describe la difusión, que llevaría el sodio hacia adentro.','A favor del gradiente la célula no necesita gastar energía.','Mover iones hacia donde ya hay más siempre tiene un costo de energía.'])
 P('1.1-2','Reconocer moléculas en alimentos',
  ['Un curso prueba tres alimentos con reactivos. El lugol detecta almidón y el reactivo de Biuret detecta proteínas.',[['Alimento','Lugol','Biuret','Mancha grasa en papel'],['1','Positivo','Negativo','No'],['2','Negativo','Positivo','No'],['3','Negativo','Negativo','Sí']],'¿Qué función cumple en la célula la molécula detectada en el alimento 2?'],
  ['Guarda la información hereditaria.','Forma estructuras y acelera reacciones.','Es la principal reserva de energía.','Disuelve y transporta sustancias.'],'B',
  'Primero identifica la molécula con el reactivo que resultó positivo.',
  ['El alimento 2 dio positivo con Biuret: contiene proteínas.','Las proteínas forman estructuras, como fibras y canales de membrana.','Las enzimas son proteínas que aceleran las reacciones de la célula.'],
  ['Es la función del ADN, un ácido nucleico.','Corresponde a los lípidos, que en la tabla se detectan en el alimento 3.','Es el papel del agua, una molécula inorgánica.'])
 P('1.1-2','Encontrar un error en un resumen',
  ['Una estudiante resume las moléculas de la célula en esta tabla:',[['N.º','Molécula','Función'],['1','Agua','Medio donde ocurren las reacciones'],['2','Lípidos','Forman las membranas'],['3','Ácidos nucleicos','Aportan energía inmediata'],['4','Proteínas','Actúan como enzimas']],'¿Qué fila tiene un error?'],
  ['La 1, porque el agua es una molécula inorgánica.','La 2, porque los lípidos solo guardan energía.','La 3, porque su función es guardar información.','La 4, porque las proteínas solo dan estructura.'],'C',
  'Pregúntate qué molécula usa la célula como combustible rápido.',
  ['El ADN y el ARN son ácidos nucleicos. Guardan y transmiten la información hereditaria.','La energía inmediata viene de los carbohidratos, como la glucosa.','Las otras tres filas son correctas, así que el error está en la 3.'],
  ['Es cierto que es inorgánica, pero su función está bien descrita.','Los fosfolípidos forman la membrana. Los lípidos cumplen más de una función.','Las enzimas son proteínas. La fila es correcta.'])

 // ---------- 1.2 Procesos vitales ----------
 P('1.2-1','El recorrido por el corazón',
  ['El esquema muestra las cuatro cavidades del corazón. Las cavidades 1 y 2 están en el lado derecho de la persona.',T.lienzo(300,214,'Corazón dividido en cuatro cavidades. Arriba, las aurículas: la 1 en el lado derecho y la 3 en el lado izquierdo. Abajo, los ventrículos: el 2 en el lado derecho y el 4 en el lado izquierdo.',
   T.texto(84,20,'Lado derecho',{size:15,fill:gris})+T.texto(216,20,'Lado izquierdo',{size:15,fill:gris})+
   rect(30,32,114,64,{relleno:'#e6ecfb',r:20})+rect(156,32,114,64,{relleno:'#fdeee4',r:20})+rect(30,112,114,88,{relleno:'#e6ecfb',r:26})+rect(156,112,114,88,{relleno:'#fdeee4',r:26})+
   num(87,64,'1')+num(213,64,'3')+num(87,156,'2')+num(213,156,'4')+flecha([60,88],[60,122],{color:gris})+flecha([240,88],[240,122],{color:gris})),'La sangre llega desde el cuerpo con poco oxígeno. ¿Qué recorrido sigue hasta volver a salir hacia el cuerpo?'],
  ['1, 2, pulmones, 3 y 4.','3, 4, pulmones, 1 y 2.','1, 3, pulmones, 2 y 4.','2, 1, pulmones, 4 y 3.'],'A',
  'La sangre entra siempre por una aurícula y sale por un ventrículo.',
  ['La sangre del cuerpo entra a la aurícula derecha (1) y pasa al ventrículo derecho (2).','El ventrículo derecho la envía a los pulmones, donde recibe oxígeno.','Vuelve a la aurícula izquierda (3), pasa al ventrículo izquierdo (4) y sale hacia todo el cuerpo.'],
  ['A la aurícula izquierda llega la sangre de los pulmones, no la del cuerpo.','Las dos aurículas no se comunican entre sí.','Va al revés: la sangre pasa de la aurícula al ventrículo.'])
 P('1.2-1','Aire que entra y aire que sale',
  ['La tabla compara la cantidad aproximada de dos gases en el aire:',[['Gas','Aire que entra','Aire que sale'],['Oxígeno','21 %','16 %'],['Dióxido de carbono','0,04 %','4 %']],'¿Qué estructura y qué proceso explican la diferencia?'],
  ['La tráquea: sus cilios retienen el oxígeno y liberan el dióxido de carbono.','Los alvéolos: el oxígeno pasa a la sangre y el dióxido de carbono, al aire.','Los bronquios: transforman el oxígeno del aire en dióxido de carbono.','El diafragma: al contraerse separa el oxígeno del dióxido de carbono.'],'B',
  'Busca el lugar donde el aire y la sangre quedan muy cerca.',
  ['Sale menos oxígeno del que entra, porque una parte quedó en el cuerpo.','Sale más dióxido de carbono, un desecho que producen las células.','El intercambio ocurre por difusión en los alvéolos, que tienen paredes muy delgadas y están rodeados de capilares.'],
  ['Los cilios arrastran moco y polvo. No separan gases.','Los bronquios conducen el aire. No transforman un gas en otro.','El diafragma permite que el aire entre y salga. No separa gases.'])
 P('1.2-1','Vellosidades aplanadas',
  ['En una persona con enfermedad celíaca sin tratamiento, las vellosidades del intestino delgado se aplanan. ¿Qué proceso se ve afectado en forma directa?'],
  ['La trituración del alimento','La producción de la bilis','El paso de nutrientes a la sangre','La acidez del jugo gástrico'],'C',
  '¿Qué ventaja da una superficie con muchos pliegues?',
  ['Las vellosidades aumentan mucho la superficie del intestino delgado.','Por esa superficie, los nutrientes ya digeridos pasan a la sangre: es la absorción.','Si se aplanan, hay menos superficie y se absorben menos nutrientes.'],
  ['Ocurre en la boca y en el estómago.','La bilis se produce en el hígado.','El ácido se produce en el estómago.'])
 P('1.2-2','Cómo se multiplica un virus',
  ['Estos son cuatro eventos de una infección viral, en desorden:',[['N.º','Evento'],['1','Salen virus nuevos que pueden infectar otras células'],['2','El virus se une a un receptor de la célula'],['3','La célula fabrica las piezas del virus'],['4','El material genético del virus entra a la célula']],'¿Cuál es el orden correcto?'],
  ['2, 4, 3 y 1','4, 2, 3 y 1','2, 3, 4 y 1','4, 3, 1 y 2'],'A',
  'Primero tiene que reconocer a la célula. ¿Qué necesita ella para fabricar las piezas?',
  ['El virus se une a un receptor de la superficie (2). Por eso infecta solo ciertas células.','Luego ingresa su material genético (4), que contiene las instrucciones.','La célula fabrica con ellas las piezas del virus (3). Se arman virus nuevos y salen (1).'],
  ['El material genético no entra antes de que el virus se una a la célula.','Sin instrucciones, la célula no puede fabricar las piezas.','La unión al receptor es el inicio, no el final.'])
 P('1.2-2','Antibióticos y resfrío',
  ['Un apoderado pregunta por qué el médico no indicó antibióticos para un resfrío, que es causado por un virus. ¿Qué explicación es correcta?'],
  ['Los virus son más grandes que las bacterias y resisten la dosis habitual.','Los virus tienen una pared celular más gruesa que la de las bacterias.','Los virus viven fuera de las células, donde el antibiótico no llega.','Los virus carecen de las estructuras que el antibiótico ataca.'],'D',
  '¿Un virus tiene las mismas partes que una bacteria?',
  ['Los antibióticos actúan sobre partes propias de las bacterias, como su pared o sus ribosomas.','Un virus no es una célula. No tiene pared ni ribosomas.','Se multiplica con los recursos de la célula que infecta, así que el antibiótico no lo afecta.'],
  ['Es al revés: los virus son mucho más pequeños.','Los virus no tienen pared celular.','Necesitan entrar a una célula para multiplicarse.'])
 P('1.2-3','Una rodilla roja y caliente',
  ['Un niño se raspa la rodilla en el patio. Al rato, la zona está roja, hinchada y caliente. ¿Qué explica esos signos?'],
  ['Los anticuerpos reconocen a cada bacteria que entra por la herida.','Los vasos se dilatan y llegan más células que ingieren microbios.','La piel libera sudor y grasa para impedir la entrada de microbios.','Los linfocitos recuerdan una infección anterior en la misma zona.'],'B',
  'Es una respuesta rápida, igual para cualquier microbio.',
  ['Las células dañadas liberan sustancias que dilatan los vasos sanguíneos.','Llega más sangre: la zona se pone roja y caliente. También sale líquido, y se hincha.','Con la sangre llegan fagocitos, que ingieren microbios. Es la inflamación, parte de la segunda barrera.'],
  ['Los anticuerpos son parte de la respuesta específica, más lenta.','Es la primera barrera. Actúa antes de que se rompa la piel.','La memoria inmunológica pertenece a la tercera barrera.'])
 P('1.2-3','La primera barrera',
  ['¿Cuál de estos ejemplos corresponde a la primera barrera de defensa del cuerpo?'],
  ['El moco de la nariz atrapa polvo y microbios del aire.','La fiebre dificulta que las bacterias se multipliquen.','Un macrófago ingiere una bacteria dentro de la herida.','Un linfocito fabrica anticuerpos contra el sarampión.'],'A',
  'La primera barrera impide la entrada. ¿Cuál actúa en la superficie?',
  ['La primera barrera está en la superficie: piel, mucosas, lágrimas, saliva y ácido del estómago.','El moco atrapa microbios antes de que entren a los tejidos.','Las otras actúan cuando el microbio ya entró.'],
  ['Es una respuesta interna y general: segunda barrera.','La fagocitosis dentro del tejido es parte de la segunda barrera.','Es una respuesta específica: tercera barrera.'])
 P('1.2-4','Quién llega primero a la herida',
  ['El gráfico muestra las células encontradas en una herida a distintas horas. Son datos simulados para la clase.',T.barras({cat:['6 h','24 h','48 h','96 h'],series:[['Neutrófilos',[40,90,50,10]],['Macrófagos',[5,20,60,80]]],hasta:100,paso:25,w:400,alt:'Barras de células por muestra. Neutrófilos: 40 a las 6 horas, 90 a las 24, 50 a las 48 y 10 a las 96. Macrófagos: 5, 20, 60 y 80.'}),'¿Qué se concluye a partir de los datos?'],
  ['Los macrófagos llegan primero y los neutrófilos predominan al final.','Las dos células llegan juntas y en cantidades muy parecidas.','Los neutrófilos llegan primero y los macrófagos predominan después.','Los neutrófilos aumentan durante todo el tiempo que se midió.'],'C',
  'Compara las dos barras en la primera medición y en la última.',
  ['A las 6 y a las 24 horas hay muchos más neutrófilos.','A las 48 horas los macrófagos los superan y a las 96 son ocho veces más.','Coincide con lo que se conoce: los neutrófilos responden rápido y viven poco. Los macrófagos llegan después y limpian la zona.'],
  ['Es lo contrario de lo que muestran la primera y la última medición.','Las cantidades son distintas en todas las mediciones.','Disminuyen desde las 24 horas.'])
 P('1.2-4','Qué distingue a un macrófago',
  ['Los neutrófilos y los macrófagos ingieren microbios. ¿Qué característica es propia del macrófago?'],
  ['Es el único de los dos capaz de ingerir bacterias.','Vive más tiempo y activa a los linfocitos T.','Produce los anticuerpos que se unen al microbio.','Es el primero en llegar y muere en pocas horas.'],'B',
  'Piensa en la conexión entre la segunda y la tercera barrera.',
  ['Ambos son fagocitos, así que ingerir microbios no los diferencia.','El macrófago vive semanas o meses. Después de digerir el microbio, muestra una parte en su superficie.','Con esa señal se activan los linfocitos T. Así conecta la respuesta general con la específica.'],
  ['El neutrófilo también ingiere bacterias.','Los anticuerpos los producen los linfocitos B.','Describe al neutrófilo.'])

 // ---------- 1.3 Nutrición y salud ----------
 P('1.3-1','La energía de una colación',
  ['La etiqueta de una colación de 30 g indica:',[['Nutriente','Cantidad','Energía por gramo'],['Proteínas','3 g','4 kcal'],['Grasas','9 g','9 kcal'],['Carbohidratos','15 g','4 kcal']],'¿Qué nutriente aporta más energía a la colación?'],
  ['Las proteínas, con 27 kcal','Los carbohidratos, con 60 kcal','Los carbohidratos, con 135 kcal','Las grasas, con 81 kcal'],'D',
  'No basta con mirar los gramos. Multiplica cada cantidad por su energía.',
  ['Proteínas: 3 × 4 = 12 kcal.','Grasas: 9 × 9 = 81 kcal.','Carbohidratos: 15 × 4 = 60 kcal. Las grasas aportan más, aunque pesan menos.'],
  ['Multiplica 3 g por 9 kcal. A las proteínas les corresponden 4 kcal por gramo.','El cálculo es correcto, pero 60 es menor que 81.','Usa 9 kcal por gramo, que es el valor de las grasas.'])
 P('1.3-1','Un nutriente con nitrógeno',
  ['El análisis de un nutriente muestra largas cadenas de aminoácidos, con carbono, hidrógeno, oxígeno y nitrógeno. ¿Qué nutriente es y cuál es su función principal?'],
  ['Proteína: forma y repara tejidos.','Lípido: reserva energía y aísla.','Carbohidrato: entrega energía rápida.','Vitamina: regula procesos en dosis bajas.'],'A',
  '¿Qué nutriente está formado por aminoácidos?',
  ['Los aminoácidos son las unidades de las proteínas.','El nitrógeno las distingue de los carbohidratos y de la mayoría de los lípidos.','El cuerpo las usa sobre todo para construir y reparar tejidos.'],
  ['Los lípidos se forman, en general, con ácidos grasos.','Los carbohidratos están formados por azúcares simples.','Las vitaminas son moléculas pequeñas, no cadenas de aminoácidos.'])
 P('1.3-2','Nutrientes en el embarazo',
  ['En un control, una matrona explica a una mujer con ocho semanas de embarazo dos nutrientes que debe cuidar especialmente. ¿Cuáles son y por qué?'],
  ['Fibra y sodio, porque evitan que la madre retenga líquido.','Hierro y ácido fólico, por la sangre y el tubo neural del embrión.','Azúcares y grasas, porque se debe duplicar la energía diaria.','Cafeína y agua, porque mejoran el sueño y la digestión.'],'B',
  'Durante el embarazo aumenta la sangre y se forma el sistema nervioso del embrión.',
  ['El volumen de sangre de la madre aumenta. Se necesita más hierro para formar hemoglobina.','El ácido fólico participa en el cierre del tubo neural, que ocurre en las primeras semanas.','Por eso se indican ambos, incluso antes del embarazo.'],
  ['El sodio en exceso favorece la retención de líquido.','No se come por dos. La energía extra necesaria es moderada y casi nula al comienzo.','La cafeína se limita durante el embarazo y dificulta el sueño.'])
 P('1.3-2','Una colación con absorción lenta',
  ['En un curso hay un estudiante con diabetes. Su equipo de salud pide evitar alzas rápidas de glucosa. ¿Qué colación se ajusta mejor a esa indicación?'],
  ['Un jugo en caja con galletas rellenas','Un pan blanco con mermelada de frutilla','Una manzana con cáscara y unas nueces','Una bebida azucarada y un plátano'],'C',
  'Busca fibra y poca azúcar agregada.',
  ['Los azúcares simples pasan rápido a la sangre y suben la glucosa.','La fibra de la fruta entera y las grasas de las nueces hacen más lenta la absorción.','La C no tiene azúcar agregada y contiene fibra. En cada caso manda la indicación del equipo de salud.'],
  ['El jugo y el relleno tienen azúcares de absorción rápida.','El pan blanco y la mermelada elevan rápido la glucosa.','La bebida azucarada produce un alza rápida.'])
 P('1.3-3','Sustancias del humo del cigarrillo',
  ['El humo del cigarrillo contiene, entre otras sustancias, nicotina, alquitrán y monóxido de carbono. ¿Cuál genera la dependencia y cuál ocupa el lugar del oxígeno en la sangre, en ese orden?'],
  ['La nicotina y el monóxido de carbono','El alquitrán y la nicotina','El monóxido de carbono y el alquitrán','El alquitrán y el monóxido de carbono'],'A',
  'Una actúa en el cerebro y la otra se une a la hemoglobina.',
  ['La nicotina actúa en el cerebro y produce dependencia.','El monóxido de carbono se une a la hemoglobina con más fuerza que el oxígeno, y la sangre transporta menos oxígeno.','El alquitrán se deposita en los pulmones y contiene sustancias que causan cáncer.'],
  ['El alquitrán daña los pulmones, pero no es el que genera la dependencia.','El monóxido de carbono no genera la dependencia.','Acierta en la segunda sustancia, pero no en la primera.'])
 P('1.3-3','El alcohol y la euforia',
  ['Un estudiante afirma: «El alcohol es estimulante, porque quien bebe se pone alegre y habla más». ¿Qué explicación corrige esa idea?'],
  ['Es estimulante al inicio y por eso se clasifica así.','Es alucinógeno, porque cambia lo que la persona percibe.','Acelera las neuronas, y el hígado causa el cansancio.','Deprime el sistema nervioso y debilita el autocontrol.'],'D',
  '¿Qué pasa con los reflejos, el equilibrio y el habla?',
  ['El etanol hace más lenta la actividad del sistema nervioso central: es un depresor.','Lo primero que se debilita son las zonas que frenan la conducta. Por eso la persona parece más desinhibida.','Al seguir bebiendo se pierden los reflejos y la coordinación, y puede perderse la conciencia.'],
  ['La alegría inicial es pérdida de inhibición. No indica que sea estimulante.','Las sustancias alucinógenas alteran la percepción. No es el efecto principal del alcohol.','Las hace más lentas. El hígado se encarga de eliminar el alcohol.'])

 // ---------- 1.4 Sexualidad humana ----------
 P('1.4-1','El recorrido de los espermatozoides',
  ['¿Cuál es el recorrido de los espermatozoides desde donde se producen hasta que salen del cuerpo?'],
  ['Testículo, uretra, epidídimo y conducto deferente','Testículo, epidídimo, conducto deferente y uretra','Epidídimo, testículo, conducto deferente y uretra','Testículo, conducto deferente, epidídimo y uretra'],'B',
  'Entre la producción y el transporte hay una etapa de maduración.',
  ['Se producen en los testículos.','Maduran y se almacenan en el epidídimo.','Durante la eyaculación pasan por el conducto deferente y salen por la uretra.'],
  ['La uretra es el tramo final, no el segundo.','El epidídimo no los produce.','Al conducto deferente llegan después de madurar en el epidídimo.'])
 P('1.4-1','Dónde ocurre la fecundación',
  ['Observa el esquema del sistema reproductor femenino:',T.lienzo(330,214,'Esquema de frente. El 1 señala una de las glándulas ovaladas de los lados. El 2 señala uno de los tubos que salen de la parte alta del órgano central. El 3 señala el órgano central, con forma de pera. El 4 señala el conducto que baja desde él.',
   trazo('M165 52C130 44 92 40 66 62C54 72 52 82 58 90',{ancho:9,color:'#e9b9a4'})+trazo('M165 52C200 44 238 40 264 62C276 72 278 82 272 90',{ancho:9,color:'#e9b9a4'})+
   trazo('M128 50C140 40 190 40 202 50C206 86 186 110 182 134H148C144 110 124 86 128 50z',{relleno:'#f7d9cc'})+trazo('M146 134H184V196H146z',{relleno:'#fbebe4'})+
   `<ellipse cx="80" cy="104" rx="22" ry="14" fill="${crema}" stroke="${tinta}" stroke-width="2"/><ellipse cx="250" cy="104" rx="22" ry="14" fill="${crema}" stroke="${tinta}" stroke-width="2"/>`+
   T.linea([36,132],[66,112],{color:gris,ancho:1.5})+num(26,140,'1')+T.linea([60,28],[88,46],{color:gris,ancho:1.5})+num(48,20,'2')+num(165,82,'3')+num(165,166,'4')),'¿En qué estructura ocurre habitualmente la fecundación?'],
  ['En la 1, donde madura el ovocito','En la 2, que conduce el ovocito','En la 3, que recibe al embrión','En la 4, donde llega el semen'],'B',
  'El ovocito sobrevive cerca de un día. ¿Dónde está durante ese tiempo?',
  ['El ovocito sale del ovario (1) y entra a la trompa uterina (2).','Los espermatozoides avanzan por la vagina (4) y el útero (3) hasta encontrarlo en la trompa.','El embrión llega al útero varios días después y se implanta en el endometrio.'],
  ['El ovario libera el ovocito. La fecundación ocurre fuera de él.','El útero recibe al embrión ya formado.','Es el inicio del recorrido de los espermatozoides.'])
 P('1.4-2','La hormona del día 21',
  ['La tabla resume dos hormonas en un ciclo de 28 días:',[['Día','LH','Progesterona'],['5','Baja','Baja'],['14','Muy alta','Baja'],['21','Baja','Alta'],['28','Baja','Baja']],'¿Qué estructura produce la progesterona del día 21?'],
  ['El folículo que madura en el ovario','La hipófisis, en la base del cerebro','El endometrio que se desprende','El cuerpo lúteo que queda en el ovario'],'D',
  '¿Qué queda en el ovario después de la ovulación?',
  ['El alza de LH del día 14 provoca la ovulación.','Lo que queda del folículo se transforma en el cuerpo lúteo, que produce progesterona.','Esa hormona mantiene el endometrio. Si no hay embarazo, el cuerpo lúteo se degrada y la progesterona baja.'],
  ['Antes de la ovulación, el folículo produce sobre todo estrógenos.','La hipófisis produce FSH y LH.','El endometrio responde a las hormonas. No las produce.'])
 P('1.4-2','El ovario durante la menstruación',
  ['En el día 2 de un ciclo, el endometrio se está desprendiendo. ¿Qué ocurre al mismo tiempo en el ovario?'],
  ['Comienzan a crecer folículos por efecto de la FSH.','Se libera un ovocito por el alza de la LH.','El cuerpo lúteo produce mucha progesterona.','El folículo maduro alcanza su mayor tamaño.'],'A',
  'La menstruación marca el inicio de los dos ciclos, el del útero y el del ovario.',
  ['El ciclo uterino y el ovárico ocurren a la vez.','Al bajar la progesterona, el endometrio se desprende y la hipófisis libera más FSH.','La FSH estimula el crecimiento de folículos. Es el inicio de la fase folicular.'],
  ['La ovulación ocurre cerca de la mitad del ciclo.','El cuerpo lúteo se forma después de la ovulación. Su desaparición es la que da paso a la menstruación.','Alcanza su mayor tamaño justo antes de la ovulación.'])
 P('1.4-3','Un método que además protege de infecciones',
  ['En una clase se comparan cuatro métodos. ¿Cuál reduce también el riesgo de una infección de transmisión sexual y por qué?'],
  ['La píldora, porque su hormona impide la ovulación.','El DIU de cobre, porque afecta a los espermatozoides.','El condón, porque evita el contacto con los fluidos.','El implante, porque espesa el moco del cuello uterino.'],'C',
  'Separa dos preguntas: cómo evita el embarazo y cómo se transmite una infección.',
  ['Muchas infecciones se transmiten por el contacto con fluidos o mucosas.','El condón es una barrera física que reduce ese contacto.','Los otros tres métodos evitan el embarazo, pero no impiden el contacto.'],
  ['Describe bien cómo evita el embarazo, pero no protege de infecciones.','El cobre reduce la movilidad de los espermatozoides. No detiene bacterias ni virus.','El moco espeso dificulta el paso de espermatozoides, no el contagio.'])
 P('1.4-3','Un método con ciclos irregulares',
  ['Una pareja quiere usar el método del calendario. Los últimos ciclos de ella duraron 24, 35 y 28 días. ¿Cuál es la principal limitación en este caso?'],
  ['El método altera las hormonas y vuelve más irregular el ciclo.','No permite anticipar con seguridad cuándo será la ovulación.','El ovocito sobrevive más de una semana después de salir.','Los espermatozoides mueren apenas entran al cuerpo.'],'B',
  'El método usa la duración de los ciclos anteriores para calcular los días fértiles.',
  ['El método del calendario estima los días fértiles con los ciclos anteriores.','Entre el más corto y el más largo hay 11 días de diferencia. La ovulación puede ocurrir en fechas muy distintas.','Por eso el cálculo no es confiable para esta pareja.'],
  ['Es un método natural. No interviene en las hormonas.','Sobrevive cerca de un día.','Pueden sobrevivir hasta unos cinco días.'])

 // ---------- 2.1 Fotosíntesis ----------
 P('2.1-1','Las dos etapas de la fotosíntesis',
  ['El esquema resume la fotosíntesis dentro de un cloroplasto. X sale hacia el aire. Y pasa de la primera etapa a la segunda.',T.lienzo(370,210,'Dos cajas. A la etapa 1, que necesita luz, entran luz y agua, y sale X hacia el aire. De la etapa 1 a la etapa 2 pasa Y. A la etapa 2 entra dióxido de carbono y sale glucosa.',
   rect(26,78,124,58,{relleno:celeste})+rect(220,78,124,58,{relleno:crema})+T.texto(88,103,'Etapa 1',{size:16,w:700})+T.texto(88,123,'necesita luz',{size:14,fill:gris})+T.texto(282,103,'Etapa 2',{size:16,w:700})+T.texto(282,123,'fija carbono',{size:14,fill:gris})+
   flecha([88,176],[88,140],{color:azul})+T.texto(88,196,'Luz y agua',{size:15})+flecha([88,74],[88,38],{color:naranja})+T.texto(88,28,'X',{size:18,w:700,fill:naranja})+
   flecha([153,107],[217,107],{color:verde})+T.texto(185,97,'Y',{size:18,w:700,fill:verde})+flecha([282,176],[282,140],{color:azul})+T.texto(282,196,'Dióxido de carbono',{size:15})+flecha([282,74],[282,38],{color:naranja})+T.texto(282,28,'Glucosa',{size:15})),'¿Qué representan X e Y, en ese orden?'],
  ['Dióxido de carbono; oxígeno','Glucosa; agua y minerales','Oxígeno; ATP y NADPH','Oxígeno; dióxido de carbono'],'C',
  '¿Qué gas se libera al separar el agua? ¿Qué necesita la segunda etapa para formar glucosa?',
  ['En la etapa 1, la luz permite separar el agua y se libera oxígeno. Eso es X.','La energía de la luz queda guardada en dos moléculas, ATP y NADPH. Eso es Y.','En la etapa 2, con esa energía y el dióxido de carbono del aire, se forma glucosa.'],
  ['El dióxido de carbono entra en la etapa 2. El oxígeno no alimenta esa etapa.','La glucosa es el producto de la etapa 2.','X está bien, pero el dióxido de carbono entra desde el aire y no viene de la etapa 1.'])
 P('2.1-1','Más luz ya no ayuda',
  ['Un grupo cuenta las burbujas que libera una planta acuática al aumentar la luz.',T.plano({x:[0,6],y:[0,7],u:34,tramos:[[[0,0],[1,2],[2,4],[3,5.5],[4,6],[5,6],[6,6]]],ejes:['Intensidad de luz','Burbujas por minuto'],rotY:v=>v*4,alt:'La curva sube desde 0 hasta 24 burbujas por minuto cuando la luz llega a 4. Desde ahí se mantiene horizontal en 24.'}),'¿Qué explica que la curva se vuelva horizontal?'],
  ['Otro factor, como el dióxido de carbono, limita ahora el proceso.','La planta deja de hacer fotosíntesis cuando hay mucha luz.','La planta agotó toda su clorofila y necesita formar más.','El oxígeno que se libera vuelve a entrar y forma glucosa.'],'A',
  'Horizontal no significa cero. ¿La planta sigue liberando burbujas?',
  ['Al principio, más luz significa más burbujas: la luz es el factor que limita.','Desde la intensidad 4, el ritmo se mantiene en 24 burbujas por minuto aunque haya más luz.','Entonces falta otra cosa: dióxido de carbono, una temperatura adecuada o más enzimas disponibles.'],
  ['Si se detuviera, las burbujas bajarían a cero.','La clorofila no se gasta en el proceso: se recupera y vuelve a usarse.','El oxígeno es un producto. No se usa para formar glucosa.'])
 P('2.1-1','Una hoja con papel de aluminio',
  ['Una planta estuvo dos días en oscuridad. Después se cubrió con aluminio la mitad de una hoja y se dejó la planta al sol. Al final se aplicó lugol, que se pone azul oscuro si hay almidón.',[['Parte de la hoja','Color con lugol'],['Descubierta','Azul oscuro'],['Cubierta con aluminio','Amarillento']],'¿Qué se puede concluir?'],
  ['El aluminio absorbió el almidón de la parte cubierta.','La hoja obtiene el almidón ya formado desde el suelo.','La clorofila desaparece de la hoja en pocas horas.','La luz fue necesaria para que se formara almidón.'],'D',
  'Las dos partes son de la misma hoja. ¿Qué fue lo único distinto?',
  ['Los dos días de oscuridad sirvieron para que la planta gastara sus reservas de almidón.','Las dos mitades recibieron la misma agua y el mismo aire. Solo cambió la luz.','Solo la parte iluminada tiene almidón, que se forma a partir de la glucosa de la fotosíntesis.'],
  ['El aluminio solo impide el paso de la luz.','Del suelo la planta toma agua y minerales. Además, la parte cubierta también tendría almidón.','El experimento no midió la clorofila, y no desaparece tan rápido.'])
 P('2.1-1','De dónde sale la masa de una planta',
  ['Una planta creció un año en un macetero. Se regó solo con agua y se midió la masa seca al inicio y al final:',[['Medida','Inicio','Final'],['Planta','10 g','260 g'],['Tierra','5.000 g','4.990 g']],'¿De dónde proviene la mayor parte de la masa nueva?'],
  ['De los minerales del suelo','Del aire y del agua','De la luz del sol','Del oxígeno que respira'],'B',
  'Compara cuánto ganó la planta y cuánto perdió la tierra.',
  ['La planta ganó 250 g y la tierra perdió solo 10 g. El suelo no explica el aumento.','En la fotosíntesis, la planta usa dióxido de carbono del aire y agua para formar glucosa.','Con esa glucosa construye celulosa, almidón y otras moléculas. De ahí viene casi toda su masa seca.'],
  ['Los minerales son necesarios, pero aportan apenas unos gramos.','La luz aporta energía, no materia.','El oxígeno se usa para obtener energía de la glucosa. No es el origen de la masa.'])

 // ---------- 2.2 Ecología ----------
 P('2.2-1','Niveles en un humedal',
  ['En un humedal viven 120 cisnes de cuello negro, 300 taguas, peces y totoras. ¿Cuál de estos conjuntos es una comunidad?'],
  ['Los 120 cisnes que viven en el humedal','Los cisnes, el agua, el aire y el suelo','Un cisne y las totoras que lo rodean','Los cisnes, las taguas, los peces y las totoras'],'D',
  'Una comunidad reúne varias poblaciones, sin contar los factores sin vida.',
  ['Una población está formada por individuos de la misma especie en un lugar y un tiempo.','Una comunidad es el conjunto de poblaciones de distintas especies que conviven.','Si se agregan el agua, el aire y el suelo, se habla de ecosistema.'],
  ['Es una sola especie: una población.','Incluye factores sin vida, así que se acerca a la idea de ecosistema.','Es un individuo con parte de su ambiente, no poblaciones completas.'])
 P('2.2-1','Zorros en dos valles',
  ['Dos grupos de zorros viven en valles separados y tienen un pelaje de distinto tono. Cuando se juntan, se cruzan y sus crías son fértiles. ¿Cómo se clasifican?'],
  ['Son una sola especie, en dos poblaciones.','Son dos especies, porque viven separados.','Son dos especies, porque su pelaje varía.','Son una sola población, porque se cruzan.'],'A',
  'El dato que decide es si las crías son fértiles.',
  ['Pertenecen a la misma especie los individuos que se reproducen entre sí y tienen crías fértiles.','Aquí eso se cumple, así que es una especie.','Viven en lugares distintos: forman dos poblaciones de esa especie.'],
  ['Vivir separados define poblaciones distintas, no especies distintas.','Dentro de una especie hay variación de color y tamaño.','Una población comparte el lugar. Estos grupos viven en valles diferentes.'])
 P('2.2-2','Las capturas de una caleta',
  ['El gráfico muestra las capturas de un pez en una caleta. Son datos simulados.',T.barras({cat:['2014','2016','2018','2020'],series:[['Toneladas',[90,120,70,30]]],hasta:150,paso:50,w:380,unidad:'Toneladas capturadas',alt:'Barras de toneladas capturadas: 90 en 2014, 120 en 2016, 70 en 2018 y 30 en 2020.'}),'La cantidad de botes no cambió. ¿Qué interpretación y qué medida son adecuadas?'],
  ['Hay más peces que antes. Conviene ampliar la temporada de pesca.','Se pescó más de lo que se repone. Conviene una veda reproductiva.','Los peces se fueron. Conviene capturar ejemplares más pequeños.','Hubo pocos botes. Conviene duplicarlos para recuperar la captura.'],'B',
  'Si el esfuerzo de pesca es el mismo y se captura menos, ¿qué pasó con la población?',
  ['Las capturas suben hasta 2016 y luego caen a la cuarta parte.','Con los mismos botes, una caída así indica que quedan menos peces: se extrajo más rápido de lo que se reproducen.','Una veda en la época reproductiva permite que la población se recupere y mantiene el trabajo a largo plazo.'],
  ['Si hubiera más peces, la captura no caería.','Capturar ejemplares pequeños impide que lleguen a reproducirse.','La cantidad de botes no cambió. Más botes acelerarían la caída.'])
 P('2.2-2','Evaluar una plantación forestal',
  ['En una comuna se reemplaza bosque nativo por una plantación de eucaliptos. ¿Qué evaluación incluye un beneficio y un perjuicio reales?'],
  ['Da empleo y madera, y aumenta la variedad de especies nativas.','Da empleo y madera, y protege mejor el suelo que el bosque nativo.','Da empleo y madera, pero reduce el hábitat de especies nativas.','Reduce el agua disponible y además elimina todo el empleo local.'],'C',
  'Comprueba las dos partes de cada alternativa.',
  ['La plantación entrega trabajo y materia prima: es un beneficio real.','Reemplaza un bosque con muchas especies por una sola, así que se pierde hábitat y diversidad.','Evaluar significa considerar ambos lados con evidencia.'],
  ['La variedad de especies nativas disminuye.','El bosque nativo tiene varias capas de vegetación que protegen el suelo, y no se corta por completo cada cierta cantidad de años.','Puede reducir el agua, pero también genera empleo. Solo menciona perjuicios y uno es falso.'])

 // ---------- 3.1 Materia ----------
 P('3.1-1','Contar partículas de un ion',
  ['Una partícula tiene las siguientes cantidades:',[['Protones','Neutrones','Electrones'],['17','18','18']],'¿Cuál es su carga y su número másico?'],
  ['Carga +1 y número másico 36','Carga 0 y número másico 35','Carga −1 y número másico 36','Carga −1 y número másico 35'],'D',
  'Para la carga compara protones y electrones. Para el número másico suma lo que hay en el núcleo.',
  ['Hay 17 cargas positivas y 18 negativas: 17 − 18 = −1.','El número másico cuenta protones y neutrones: 17 + 18 = 35.','Es un ion negativo, porque tiene un electrón más que protones.'],
  ['Invierte el signo y suma los electrones.','Tendría carga 0 si hubiera 17 electrones.','La carga está bien, pero 36 resulta de sumar neutrones y electrones.'])
 P('3.1-1','Tres partículas sin nombre',
  ['La tabla compara tres partículas del átomo. La masa está expresada en relación con el protón.',[['Partícula','Masa relativa','Carga relativa'],['X','1','0'],['Y','{1|1836}','−1'],['Z','1','+1']],'¿Qué partículas son X, Y y Z?'],
  ['Protón, electrón y neutrón','Neutrón, electrón y protón','Neutrón, protón y electrón','Electrón, neutrón y protón'],'B',
  'Empieza por la carga: negativa, positiva o sin carga.',
  ['X no tiene carga y su masa es parecida a la del protón: neutrón.','Y es muy liviana y tiene carga negativa: electrón.','Z tiene carga positiva y masa 1: protón.'],
  ['Intercambia el protón con el neutrón. X no tiene carga.','El protón no es liviano ni tiene carga negativa.','El electrón tiene una masa mucho menor que 1.'])
 P('3.1-2','Duplicar la temperatura absoluta',
  ['Un recipiente rígido y cerrado contiene un gas a 27 °C (300 K) y 2,0 atm. Se calienta hasta 327 °C (600 K). ¿Cuál es la nueva presión?'],
  ['1,0 atm','2,0 atm','4,0 atm','24 atm'],'C',
  'Trabaja con la temperatura en kelvin.',
  ['El volumen no cambia, así que la presión es proporcional a la temperatura absoluta.','La temperatura pasa de 300 K a 600 K: se duplica.','La presión también se duplica: 2,0 × 2 = 4,0 atm.'],
  ['Supone que la presión baja al calentar.','Supone que no cambia. Eso ocurriría si el recipiente pudiera expandirse libremente.','Usa grados Celsius: 327 dividido por 27 es cerca de 12.'])
 P('3.1-2','El envase de aerosol',
  ['Un envase de aerosol advierte: «No exponer al calor». Según el modelo de partículas, ¿por qué aumenta la presión del gas al calentarlo?'],
  ['Las partículas se mueven más rápido y golpean más las paredes.','Las partículas aumentan de tamaño y ocupan más espacio.','Las partículas se multiplican y el envase queda más lleno.','Las partículas se atraen más y empujan hacia el centro.'],'A',
  'El envase está cerrado. ¿Qué cambia y qué no cambia en las partículas?',
  ['La cantidad y el tamaño de las partículas no cambian.','Al aumentar la temperatura, aumenta su energía cinética.','Chocan más veces y con más fuerza contra las paredes. Eso es una mayor presión.'],
  ['El tamaño de las partículas no cambia con la temperatura. Lo que cambia es su movimiento.','El envase está cerrado: la cantidad es la misma.','En un gas la atracción es muy débil, y no aumenta al calentar.'])
 P('3.1-3','Arena, sal y hierro',
  ['Un grupo recibe una mezcla seca de arena, sal y limaduras de hierro. Quiere recuperar los tres sólidos por separado. ¿Qué secuencia sirve?'],
  ['Evaporar, pasar un imán y agregar agua para filtrar','Pasar un imán, agregar agua, filtrar y evaporar','Agregar agua, evaporar y pasar un imán a la arena','Pasar un imán, tamizar y dejar decantar la mezcla'],'B',
  'Busca qué propiedad distingue a cada sólido: magnetismo, solubilidad, tamaño.',
  ['El imán retira el hierro, que es el único magnético.','Al agregar agua se disuelve la sal, pero no la arena. Al filtrar, la arena queda en el papel.','Al evaporar el agua se recupera la sal.'],
  ['La mezcla está seca: no hay nada que evaporar. Además, al final la sal queda disuelta en el agua.','Al evaporar sin filtrar, la sal y la arena vuelven a quedar juntas.','Un tamiz no sirve si los granos tienen tamaños parecidos, y sin agua nada decanta.'])
 P('3.1-3','Dos líquidos que se mezclan',
  ['Se necesita separar una mezcla homogénea de dos líquidos:',[['Líquido','Punto de ebullición','¿Se mezcla con agua?'],['Agua','100 °C','No aplica'],['Acetona','56 °C','Sí, por completo']],'¿Qué método conviene y por qué?'],
  ['Filtración, porque sus partículas son de distinto tamaño.','Decantación, porque sus densidades son distintas.','Tamizado, porque uno queda retenido en la malla.','Destilación, porque hierven a temperaturas distintas.'],'D',
  '¿Qué dato de la tabla muestra una diferencia que puedas aprovechar?',
  ['Los líquidos se mezclan por completo, así que no forman capas.','Sus puntos de ebullición son distintos: 56 °C y 100 °C.','Al calentar, el vapor sale con mucha más acetona. Luego se enfría y se recoge. Es una destilación.'],
  ['Un filtro no separa líquidos que están mezclados.','La decantación exige que se formen capas.','El tamiz separa sólidos de distinto tamaño.'])
 P('3.1-3','Elegir el método según la mezcla',
  ['¿En cuál de estos casos el método de separación y su justificación son correctos?'],
  ['Agua y aceite: decantación, porque no se mezclan.','Agua y sal: filtración, porque la sal es un sólido.','Harina y piedrecillas: destilación, porque son secas.','Agua y alcohol: tamizado, porque son transparentes.'],'A',
  'La razón debe nombrar una propiedad que el método aproveche.',
  ['El aceite y el agua no se mezclan. Forman dos capas y el aceite, menos denso, queda arriba.','Con un embudo de decantación se separan las capas.','Las otras justificaciones no corresponden al método.'],
  ['La sal está disuelta y atraviesa el filtro. Se recupera evaporando el agua.','Conviene un tamiz, porque sus tamaños son distintos.','El tamiz separa sólidos. Para estos líquidos sirve la destilación.'])

 // ---------- 4.1 Fuerza y movimiento ----------
 P('4.1-1','Un robot en Marte',
  ['Un robot explorador pesa 490 N en la Tierra.',[['Lugar','Aceleración de gravedad'],['Tierra','9,8 m/s²'],['Marte','3,7 m/s²']],'¿Cuáles son su masa y su peso en Marte?'],
  ['50 kg y 490 N','19 kg y 185 N','50 kg y 185 N','19 kg y 490 N'],'C',
  'La masa es la misma en cualquier planeta.',
  ['Masa: 490 ÷ 9,8 = 50 kg. No cambia al viajar.','Peso en Marte: 50 × 3,7 = 185 N.','Pesa menos porque Marte lo atrae con menos fuerza.'],
  ['El peso es el de la Tierra. En Marte la gravedad es menor.','El peso está bien, pero la masa no disminuye.','Cambia la masa y conserva el peso. Ocurre lo contrario.'])
 P('4.1-1','El peso y la distancia al Sol',
  ['Un estudiante afirma: «Mientras más lejos del Sol está un planeta, menos pesamos en él».',[['Planeta','Distancia al Sol (Tierra = 1)','Gravedad (m/s²)'],['Mercurio','0,4','3,7'],['Tierra','1','9,8'],['Marte','1,5','3,7'],['Júpiter','5,2','24,8']],'¿Qué comparación contradice su afirmación?'],
  ['Júpiter está más lejos que la Tierra, y ahí pesamos más.','Marte está más lejos que la Tierra, y ahí pesamos menos.','Mercurio está más cerca que Marte, y ahí pesamos menos.','La Tierra está más cerca que Júpiter, y ahí pesamos más.'],'A',
  'Busca un planeta más lejano con una gravedad mayor.',
  ['Si la afirmación fuera cierta, Júpiter tendría una gravedad menor que la de la Tierra.','En la tabla ocurre lo contrario: 24,8 frente a 9,8.','El peso depende de la masa y del tamaño del planeta, no de su distancia al Sol.'],
  ['Es verdad, pero apoya la afirmación en lugar de contradecirla.','La tabla muestra la misma gravedad en ambos.','En Júpiter pesaríamos más que en la Tierra.'])
 P('4.1-2','Una hoja extendida y una arrugada',
  ['Se dejan caer dos hojas iguales desde la misma altura. Una está extendida y la otra, arrugada como una pelota.',[['Hoja','Masa','Tiempo de caída'],['Extendida','5 g','1,6 s'],['Arrugada','5 g','0,7 s']],'¿Qué explica la diferencia?'],
  ['La hoja arrugada pesa más, porque está más comprimida.','La hoja extendida encuentra más resistencia del aire.','La gravedad atrae menos a los objetos que son planos.','La hoja extendida pierde masa mientras va cayendo.'],'B',
  'La tabla muestra un dato que es igual en ambas.',
  ['Las dos hojas tienen la misma masa y, por lo tanto, el mismo peso.','Lo que cambia es la forma. La extendida choca con más aire al caer.','La resistencia del aire se opone a su movimiento y la hace más lenta.'],
  ['Arrugar no cambia la masa. La tabla indica 5 g para ambas.','La gravedad depende de la masa, no de la forma.','La masa se mantiene durante la caída.'])
 P('4.1-2','Una pluma y una moneda sin aire',
  ['Dentro de un tubo al que se le extrajo el aire se dejan caer juntas una pluma y una moneda. ¿Qué se observa?'],
  ['Llega antes la moneda, porque su peso es mayor.','Llega antes la pluma, porque es más liviana.','Quedan flotando, porque sin aire no hay gravedad.','Llegan juntas, porque caen con igual aceleración.'],'D',
  '¿Qué fuerza desaparece al sacar el aire?',
  ['Sin aire no hay resistencia que frene a la pluma.','La Tierra atrae a la moneda con más fuerza, pero la moneda también tiene más masa. Ambas aceleran igual.','Si parten juntas desde la misma altura, llegan al mismo tiempo.'],
  ['Es la idea más común. El peso mayor se compensa con la masa mayor.','Ser liviana no la hace caer más rápido.','La gravedad no depende del aire. En el vacío los cuerpos también caen.'])
 P('4.1-3','Una caja que se mueve con fuerzas iguales',
  ['Una caja ya se está moviendo hacia la derecha sobre el piso. Sobre ella actúan estas fuerzas horizontales:',T.lienzo(360,128,'Una caja sobre el piso. A la derecha, una flecha de 30 newton: el empujón de la persona. A la izquierda, otra flecha de 30 newton: el roce.',
   T.linea([20,106],[340,106],{color:gris})+rect(142,52,76,53,{relleno:crema})+flecha([219,78],[296,78],{color:azul,ancho:4})+flecha([141,78],[64,78],{color:naranja,ancho:4})+T.texto(270,64,'30 N',{size:16,w:700,fill:azul})+T.texto(90,64,'30 N',{size:16,w:700,fill:naranja})+T.texto(278,98,'Empujón',{size:14,fill:gris})+T.texto(82,98,'Roce',{size:14,fill:gris})+flecha([150,30],[210,30],{color:tinta,ancho:2})+T.texto(180,19,'movimiento',{size:14,fill:gris})),'¿Qué ocurre con la caja mientras las fuerzas se mantienen así?'],
  ['Se detiene de inmediato, porque se anulan.','Aumenta su rapidez, porque ya se movía.','Sigue con la misma rapidez y dirección.','Comienza a retroceder, por efecto del roce.'],'C',
  'Calcula la fuerza neta. ¿Qué ocurre con la velocidad cuando es cero?',
  ['Las fuerzas miden 30 N y tienen sentidos opuestos: la fuerza neta es 0.','Sin fuerza neta, la velocidad no cambia.','La caja ya se movía, así que sigue en línea recta y con rapidez constante.'],
  ['Que se anulen significa que la velocidad no cambia. No significa que se detenga.','Para aumentar la rapidez se necesita una fuerza neta hacia la derecha.','El roce se opone al movimiento, pero aquí está equilibrado.'])
 P('4.1-3','Una pelota bajo el agua',
  ['Una persona hunde una pelota en una piscina y la suelta. El esquema muestra las fuerzas al soltarla:',T.lienzo(260,226,'Una pelota bajo el agua. Hacia arriba, una flecha de 8 newton: el empuje. Hacia abajo, una flecha de 5 newton: el peso.',
   rect(16,26,228,190,{relleno:'#e3effc',color:'#9dbde6',r:4})+T.circulo([130,122],26,{relleno:'#fff'})+flecha([130,95],[130,40],{color:azul,ancho:4})+flecha([130,149],[130,186],{color:naranja,ancho:4})+T.texto(178,62,'Empuje',{size:15})+T.texto(178,81,'8 N',{size:16,w:700,fill:azul})+T.texto(174,170,'Peso',{size:15})+T.texto(174,189,'5 N',{size:16,w:700,fill:naranja})),'¿Qué ocurre con la pelota y por qué?'],
  ['Queda quieta, porque el agua la rodea por todos lados.','Sube, porque la fuerza neta es de 3 N hacia arriba.','Baja, porque el peso siempre actúa hacia el centro de la Tierra.','Sube, porque bajo el agua los cuerpos dejan de tener peso.'],'B',
  'Resta las dos fuerzas y mira hacia dónde apunta la mayor.',
  ['El empuje mide 8 N hacia arriba y el peso, 5 N hacia abajo.','Fuerza neta: 8 − 5 = 3 N hacia arriba.','La pelota acelera hacia la superficie.'],
  ['Quedaría quieta si las dos fuerzas midieran lo mismo.','El peso actúa hacia abajo, pero aquí el empuje es mayor.','Sube, pero la razón es falsa: el peso sigue siendo de 5 N.'])

 // ---------- 4.2 Energía ----------
 P('4.2-1','Una olla y una taza a 60 °C',
  ['Una olla tiene 2 litros de agua a 60 °C. Una taza tiene 200 mL de agua a 60 °C. ¿Qué afirmación es correcta?'],
  ['Tienen la misma temperatura, pero la olla puede ceder más calor.','La olla tiene más temperatura, porque contiene más cantidad de agua.','La taza tiene más temperatura, porque concentra el calor en poca agua.','Tienen la misma temperatura, así que pueden ceder el mismo calor.'],'A',
  'La temperatura no depende de la cantidad. ¿Y la energía que puede entregar?',
  ['Ambas están a 60 °C: sus partículas tienen la misma energía cinética promedio.','La olla tiene diez veces más agua.','Al enfriarse hasta la misma temperatura ambiente, entrega diez veces más calor.'],
  ['La temperatura es la misma. La cantidad de agua no la cambia.','El enunciado dice que ambas están a 60 °C.','Confunde temperatura con calor. El calor que ceden depende también de la masa.'])
 P('4.2-1','El metal se siente más frío',
  ['En una sala a 20 °C hay una mesa de madera con patas de metal. Un termómetro marca 20 °C en ambos materiales, pero al tocarlos el metal se siente más frío. ¿Por qué?'],
  ['El metal tiene menos temperatura que la madera.','El metal traspasa a la mano el frío que guarda.','La madera produce calor y por eso se siente tibia.','El metal saca calor de la mano con más rapidez.'],'D',
  'El termómetro indica lo mismo. ¿Qué detecta la piel?',
  ['Los dos materiales están a 20 °C y la mano, cerca de 32 °C.','El calor pasa de la mano al material, que está más frío que ella.','El metal conduce mejor el calor. La mano se enfría más rápido y lo sentimos más frío.'],
  ['El termómetro indica que es la misma.','El frío no se transfiere. Lo que pasa de un cuerpo a otro es calor.','La madera no produce calor. Es mala conductora y enfría la mano más lento.'])
 P('4.2-2','Frío al salir de la piscina',
  ['Una persona sale mojada de la piscina en un día caluroso y siente frío. ¿Qué lo explica?'],
  ['El agua entrega calor a la piel cuando se evapora.','El agua absorbe calor de la piel cuando se evapora.','La piel deja de producir calor cuando está mojada.','El agua de la piel se congela en una capa delgada.'],'B',
  'Para pasar de líquido a gas, ¿el agua necesita energía o la libera?',
  ['El agua de la piel pasa de líquido a gas: se evapora.','La evaporación absorbe calor, y lo toma de la piel.','La piel se enfría. Es el mismo efecto que cumple el sudor.'],
  ['Es al revés. El agua libera calor cuando se condensa.','El cuerpo sigue produciendo calor. Lo pierde más rápido.','En un día caluroso el agua no llega a 0 °C.'])
 P('4.2-2','Hielo que no cambia de temperatura',
  ['Se calienta hielo en forma constante y se mide su temperatura:',T.plano({x:[0,6],y:[-2,5],u:34,tramos:[[[0,-2],[1,0],[3,0],[6,5]]],ejes:['Tiempo (min)','Temperatura (°C)'],abajo:true,rotX:v=>v*2,rotY:v=>v*5<0?'−'+Math.abs(v*5):v*5,alt:'La temperatura sube de −10 °C a 0 °C entre los minutos 0 y 2. Se mantiene en 0 °C desde el minuto 2 hasta el 6. Luego sube hasta 25 °C en el minuto 12.'}),'¿Qué ocurre entre los minutos 2 y 6?'],
  ['El hielo deja de recibir calor durante ese tiempo.','El hielo libera calor mientras cambia a líquido.','El hielo absorbe calor y lo usa para fundirse.','El agua líquida se enfría hasta volver a ser hielo.'],'C',
  'La fuente de calor nunca se apagó. ¿En qué se usa la energía si la temperatura no sube?',
  ['El calor llega en forma constante durante todo el experimento.','Entre los minutos 2 y 6 la temperatura se mantiene en 0 °C, el punto de fusión.','La energía se usa para separar las partículas del sólido. Hay un cambio de estado, sin aumento de temperatura.'],
  ['El calentamiento es constante. Que la temperatura no cambie no significa que falte calor.','La fusión absorbe calor. Al congelarse, el agua lo libera.','Después del minuto 6 la temperatura sube: ya hay líquido, no hielo.'])
 P('4.2-3','Una bicicleta con dínamo',
  ['Al pedalear, la rueda mueve un dínamo que enciende el foco de la bicicleta. ¿Qué secuencia de transformaciones de energía ocurre, desde el cuerpo hasta el foco?'],
  ['Cinética, química, eléctrica y luminosa','Eléctrica, cinética, química y luminosa','Química, eléctrica, cinética y luminosa','Química, cinética, eléctrica y luminosa'],'D',
  '¿De dónde sale la energía que usan los músculos?',
  ['Los músculos usan la energía química de los nutrientes.','La transforman en energía cinética: se mueven los pedales y la rueda.','El dínamo convierte el movimiento en energía eléctrica y el foco, en luz. En cada paso una parte se transforma en calor.'],
  ['El movimiento viene después de la energía química.','La energía eléctrica aparece recién en el dínamo.','El dínamo necesita primero el movimiento.'])
 P('4.2-3','Transformaciones de todos los días',
  ['Un estudiante completa esta tabla:',[['N.º','Proceso','Energía inicial','Energía final'],['1','Planchar','Eléctrica','Térmica'],['2','Correr','Química','Cinética y térmica'],['3','Fotosíntesis','Química','Luminosa'],['4','Vela encendida','Química','Luminosa y térmica']],'¿Qué fila debe corregir?'],
  ['La 3, porque la planta transforma luz en energía química.','La 1, porque la plancha transforma el calor en electricidad.','La 2, porque el cuerpo no produce calor al correr.','La 4, porque la cera guarda energía eléctrica.'],'A',
  'Revisa qué entra y qué sale en cada proceso.',
  ['En la fotosíntesis entra luz y se forma glucosa.','La glucosa guarda energía química. La transformación es de luminosa a química.','La fila 3 está invertida. Las otras son correctas.'],
  ['La plancha recibe electricidad y entrega calor, como dice la tabla.','Al correr aumenta la temperatura del cuerpo. La fila es correcta.','La cera es un combustible: guarda energía química.'])
 // Circuito simple con un interruptor abierto señalado con X.
 P('4.2-4','La función de un elemento del circuito',
  ['Observa el circuito. El elemento marcado con X está abierto.',T.lienzo(300,196,'Circuito rectangular con una pila abajo, una ampolleta apagada arriba y, en el lado derecho, un elemento X que interrumpe el cable.',
   trazo('M40 40V160H260V126',{ancho:2.5})+trazo('M40 40H260V76',{ancho:2.5})+foco(150,40,false)+pila(150,160)+T.punto([260,126],{color:tinta})+T.punto([260,76],{color:tinta})+T.linea([260,126],[232,84],{ancho:3})+T.texto(286,106,'X',{size:18,w:700,fill:azul})+T.texto(150,80,'Ampolleta',{size:15,fill:gris})+T.texto(150,138,'Pila',{size:15,fill:gris})),'¿Qué función cumple X?'],
  ['Entrega energía a las cargas del circuito.','Transforma la energía eléctrica en luz.','Abre o cierra el paso de la corriente.','Mide la corriente que recorre el cable.'],'C',
  '¿Qué pasaría con la ampolleta si X tocara los dos puntos?',
  ['X es un interruptor. Está abierto y deja un corte en el camino.','La corriente necesita un camino cerrado para circular. Por eso la ampolleta está apagada.','Al cerrarlo, la corriente circula y la ampolleta se enciende.'],
  ['Es la función de la pila.','Es la función de la ampolleta.','Es la función de un amperímetro. X no mide.'])
 P('4.2-4','Probar materiales en un circuito',
  ['Un grupo deja un espacio en un circuito y lo une con distintos materiales:',[['Material','¿Enciende la ampolleta?'],['Clip de acero','Sí'],['Goma de borrar','No'],['Mina de grafito','Sí'],['Regla plástica','No']],'¿Qué conclusión se apoya en los datos?'],
  ['Solo los metales dejan pasar la corriente.','El acero y el grafito pueden conducir la corriente.','Los materiales sólidos dejan pasar la corriente.','La goma y el plástico conducen con menos fuerza.'],'B',
  'El grafito no es un metal. ¿Qué cambia con ese dato?',
  ['La ampolleta encendió con el clip y con el grafito: ambos conducen.','No encendió con la goma ni con el plástico: son aislantes en estas condiciones.','La conclusión debe quedarse en lo que se probó.'],
  ['El grafito no es metal y conduce.','La goma y el plástico son sólidos y no condujeron.','La ampolleta no encendió. No hay evidencia de que conduzcan.'])
 P('4.2-5','Un globo frotado con lana',
  ['Un globo neutro se frota con un paño de lana neutro. El globo queda con carga negativa. ¿Qué ocurrió?'],
  ['Pasaron protones del globo a la lana.','Pasaron electrones de la lana al globo.','Se crearon electrones nuevos en el globo.','Pasaron electrones del globo a la lana.'],'B',
  '¿Qué partículas se mueven al frotar? ¿Quién quedó con más?',
  ['Al frotar pasan electrones de un cuerpo a otro. Los protones no se mueven del núcleo.','El globo quedó negativo: ganó electrones.','Esos electrones salieron de la lana, que queda positiva en la misma cantidad.'],
  ['Los protones están en el núcleo y no se transfieren por frotación.','La carga no se crea: se redistribuye.','Así el globo quedaría con carga positiva.'])
 P('4.2-5','Atraer sin tocar',
  ['Se acerca una barra con carga negativa a una esfera metálica neutra, sin tocarla:',T.lienzo(320,140,'Barra con signos negativos a la izquierda. A la derecha, una esfera metálica con signos positivos en el lado cercano a la barra y negativos en el lado lejano.',
   rect(14,54,120,30,{relleno:celeste,r:15})+[34,58,82,106].map(x=>T.texto(x+4,75,'−',{size:20,w:700,fill:azul})).join('')+T.circulo([228,69],50,{relleno:'#f3f5f9'})+[[190,54],[186,76],[194,98]].map(([x,y])=>T.texto(x,y,'+',{size:20,w:700,fill:naranja})).join('')+[[264,54],[268,76],[260,98]].map(([x,y])=>T.texto(x,y,'−',{size:20,w:700,fill:azul})).join('')+T.texto(74,108,'Barra',{size:15,fill:gris})+T.texto(228,137,'Esfera neutra',{size:15,fill:gris})),'¿Qué mecanismo de electrización se representa?'],
  ['Inducción: las cargas se reordenan sin contacto.','Contacto: la barra entrega electrones a la esfera.','Frotación: la esfera pierde electrones por el roce.','Conducción: la esfera entrega protones a la barra.'],'A',
  'Cuenta los signos de la esfera y mira si se tocan.',
  ['La barra no toca la esfera, así que no hay traspaso de electrones.','Los electrones de la esfera se alejan de la barra, porque cargas iguales se repelen.','El lado cercano queda positivo y el lejano, negativo. La esfera sigue siendo neutra en total. Es inducción.'],
  ['No hay contacto entre los cuerpos.','No se frotaron, y la esfera tiene tantas cargas positivas como negativas.','Los protones no se trasladan de un cuerpo a otro.'])
 P('4.2-6','Calcular la intensidad',
  ['Por un punto de un cable pasan 12 coulomb de carga en 4 segundos. ¿Cuál es la intensidad de la corriente?'],
  ['0,33 A','8 A','48 A','3 A'],'D',
  'La intensidad indica cuánta carga pasa en cada segundo.',
  ['La intensidad es la carga dividida por el tiempo: I = {Q|t}.','12 ÷ 4 = 3.','Pasan 3 coulomb en cada segundo: 3 ampere.'],
  ['Divide al revés: 4 ÷ 12.','Resta los datos. La relación es una división.','Multiplica la carga por el tiempo.'])
 P('4.2-6','Tres definiciones',
  ['Una estudiante anotó estas definiciones:',[['N.º','Concepto','Definición'],['1','Electricidad','Fenómenos que se deben a las cargas eléctricas'],['2','Corriente eléctrica','Movimiento ordenado de cargas por un conductor'],['3','Intensidad','Energía que la pila entrega a cada carga']],'¿Cuál debe corregir y por qué?'],
  ['La 1, porque la electricidad es la corriente que llega a la casa.','La 2, porque la corriente son cargas en reposo en el cable.','La 3, porque la intensidad es la carga que pasa por segundo.','La 3, porque la intensidad es la oposición al paso de la carga.'],'C',
  'Piensa en qué se mide en ampere.',
  ['La electricidad es el conjunto de fenómenos. Incluye los rayos y la electricidad estática.','La corriente es un movimiento de cargas. La intensidad dice cuánta carga pasa por segundo y se mide en ampere.','La energía que la pila entrega por unidad de carga es el voltaje. La 3 confunde ambos conceptos.'],
  ['La corriente de la casa es solo un ejemplo. La definición 1 es correcta.','Si las cargas están en reposo, no hay corriente.','La fila es la correcta, pero la oposición al paso de la carga es la resistencia.'])
 P('4.2-7','Retirar una ampolleta',
  ['En los dos circuitos las ampolletas están encendidas.',T.lienzo(400,186,'Dos circuitos. En el 1, dos ampolletas están una después de la otra en un solo camino. En el 2, cada ampolleta está en su propia rama entre los mismos dos cables.',
   trazo('M18 40H172V140H18z',{ancho:2.5})+foco(66,40)+foco(126,40)+pila(95,140)+T.texto(95,178,'Circuito 1',{size:16,w:650})+
   trazo('M228 26H382V140H228z',{ancho:2.5})+trazo('M228 84H382',{ancho:2.5})+foco(305,26)+foco(305,84)+pila(305,140)+T.texto(305,178,'Circuito 2',{size:16,w:650})),'¿Qué ocurre si se retira una ampolleta de cada circuito?'],
  ['En los dos se apaga la otra ampolleta.','En el 1 se apaga la otra y en el 2 sigue encendida.','En el 1 sigue encendida la otra y en el 2 se apaga.','En los dos sigue encendida la otra ampolleta.'],'B',
  'Sigue el cable con el dedo. ¿Queda un camino cerrado?',
  ['En el circuito 1 hay un solo camino: es un circuito en serie. Al retirar una ampolleta, el camino se corta.','En el 2 cada ampolleta tiene su propia rama: es un circuito en paralelo.','Al retirar una, la corriente sigue circulando por la otra rama. Por eso las casas se conectan en paralelo.'],
  ['En el circuito 2 queda un camino cerrado por la otra rama.','Está al revés: el circuito en serie es el que se corta.','En serie, al retirar una ampolleta no queda un camino cerrado.'])
 P('4.2-7','La corriente en serie y en paralelo',
  ['Se dispone de una pila de 12 V y dos resistencias de 6 Ω. ¿En qué conexión circula más corriente total y cuánta es?'],
  ['En serie, con 1 A','En serie, con 2 A','En paralelo, con 1 A','En paralelo, con 4 A'],'D',
  'Calcula primero la resistencia total de cada conexión.',
  ['En serie las resistencias se suman: 6 + 6 = 12 Ω. La corriente es 12 ÷ 12 = 1 A.','En paralelo, dos resistencias iguales equivalen a la mitad: 3 Ω. La corriente es 12 ÷ 3 = 4 A.','Circula más corriente en paralelo, porque la resistencia total es menor.'],
  ['El valor es correcto para la serie, pero en paralelo circula más.','2 A es la corriente de una sola resistencia conectada a 12 V.','1 A corresponde a la conexión en serie.'])

 // ---------- 5.1 Tierra ----------
 P('5.1-1','Cuánta agua retiene un suelo',
  ['Se vierten 100 mL de agua en tres muestras de suelo seco del mismo tamaño. El gráfico muestra el agua que escurrió en cinco minutos:',T.barras({cat:['Arenoso','Franco','Arcilloso'],series:[['Agua que escurrió',[80,45,15]]],hasta:100,paso:25,w:360,unidad:'mL que escurrieron',alt:'Barras de agua que escurrió: 80 mililitros en el suelo arenoso, 45 en el franco y 15 en el arcilloso.'}),'¿Qué suelo retuvo más agua y por qué?'],
  ['El arenoso, porque sus granos grandes guardan más agua.','El franco, porque mezcla partículas de varios tamaños.','El arcilloso, porque sus partículas dejan poros muy finos.','El arenoso, porque de él escurrió la mayor cantidad.'],'C',
  'El gráfico muestra lo que salió. Lo retenido es lo que falta para llegar a 100.',
  ['Agua retenida: arenoso 100 − 80 = 20 mL, franco 55 mL y arcilloso 85 mL.','El arcilloso retuvo más.','Sus partículas son muy pequeñas y dejan poros finos, por donde el agua pasa con dificultad.'],
  ['Entre los granos grandes quedan espacios amplios y el agua escurre rápido.','El franco retuvo 55 mL, menos que el arcilloso.','Escurrir más significa retener menos.'])
 P('5.1-1','Elegir un suelo para la huerta',
  ['Un curso describe tres muestras para su huerta escolar:',[['Muestra','Color','Al tacto','Con agua'],['1','Claro','Áspera, se desarma','Escurre rápido'],['2','Oscuro','Suave, con grumos','Queda húmeda, sin charcos'],['3','Rojizo','Pegajosa, forma tiras','Se forman charcos']],'¿Cuál conviene usar para cultivar hortalizas?'],
  ['La 2, porque tiene materia orgánica y retiene el agua necesaria.','La 1, porque el agua que escurre rápido llega mejor a las raíces.','La 3, porque un suelo encharcado entrega más oxígeno a las raíces.','La 3, porque el color rojizo indica abundante materia orgánica.'],'A',
  'Las raíces necesitan agua y también aire.',
  ['El color oscuro suele indicar materia orgánica, que aporta nutrientes.','La muestra 2 retiene agua sin encharcarse, así que queda aire entre los grumos.','La 1 es arenosa y se seca pronto. La 3 es arcillosa y se encharca.'],
  ['Si el agua escurre rápido, las raíces alcanzan a tomar poca.','En un suelo encharcado falta oxígeno para las raíces.','El color rojizo suele deberse a óxidos de hierro.'])
 P('5.1-2','Vida bajo los 1.000 metros',
  ['La tabla describe tres zonas del océano:',[['Profundidad','Luz','Temperatura'],['0 a 200 m','Abundante','18 °C'],['200 a 1.000 m','Escasa','10 °C'],['Más de 1.000 m','Nula','4 °C']],'¿Qué seres vivos se espera encontrar bajo los 1.000 m?'],
  ['Algas que hacen fotosíntesis con muy poca luz','Peces que comen algas adheridas a las rocas','Plantas marinas con hojas de mayor tamaño','Animales que comen restos que caen de arriba'],'D',
  'Sin luz no hay fotosíntesis. ¿De dónde llega la energía?',
  ['Bajo los 1.000 m no llega luz, así que no hay algas ni plantas que hagan fotosíntesis.','La energía llega sobre todo como restos de seres vivos que caen desde la superficie.','Ahí viven animales que comen esos restos o que cazan a otros animales.'],
  ['La luz es nula, no escasa. Sin luz no hay fotosíntesis.','Las algas crecen en la zona iluminada.','Unas hojas más grandes no sirven si no hay luz.'])
 P('5.1-2','Aguas frías que suben',
  ['Frente al norte de Chile, el viento desplaza el agua de la superficie. En su lugar sube agua profunda, fría y rica en nutrientes. ¿Qué efecto tiene en la vida marina?'],
  ['Disminuye el fitoplancton, porque el agua fría impide la fotosíntesis.','Aumenta el fitoplancton y, con él, los peces que dependen de él.','Aumenta la temperatura del mar y llegan especies tropicales.','Disminuyen los nutrientes y los peces migran a mayor profundidad.'],'B',
  'Los nutrientes llegan a la zona donde hay luz. ¿Quién los aprovecha primero?',
  ['Este ascenso de agua se llama surgencia.','En la superficie hay luz. Con más nutrientes, el fitoplancton crece.','El fitoplancton sostiene la red trófica. Por eso la costa del norte tiene tanta pesca.'],
  ['El agua fría no impide la fotosíntesis. Estas aguas están entre las más productivas del mundo.','El agua que sube es fría.','Los nutrientes aumentan en la superficie.'])
 P('5.1-3','Dos placas frente a Chile',
  ['El esquema muestra un corte de la costa chilena:',T.lienzo(370,196,'Corte de dos placas. A la izquierda, la placa de Nazca avanza hacia la derecha y se inclina por debajo de la placa Sudamericana, que está a la derecha y tiene un volcán.',
   rect(0,58,168,30,{relleno:'#cfe2fb',color:'#cfe2fb',r:0})+trazo('M0 88H150L316 176L300 194L142 116H0z',{relleno:'#d9d3c7'})+trazo('M160 88L178 64H258L280 34L302 64H370V150H268L160 90z',{relleno:'#f1e2c4'})+trazo('M280 34V96',{color:'#c2570c',ancho:3})+flecha([22,104],[92,104],{color:azul})+flecha([350,112],[290,112],{color:azul})+T.texto(74,136,'Placa de Nazca',{size:15,w:650})+T.texto(318,140,'Sudamericana',{size:14,w:650})+T.texto(68,78,'Océano',{size:15,fill:'#2b4b7d'})+T.texto(326,56,'Volcán',{size:14,fill:gris})),'¿Qué proceso explica los grandes sismos y los volcanes del país?'],
  ['Las dos placas se separan y sale magma entre ellas.','Las dos placas se deslizan de lado, sin hundirse.','La placa de Nazca se hunde bajo la Sudamericana.','La placa Sudamericana se hunde bajo la de Nazca.'],'C',
  'Sigue el borde de la placa oceánica en el esquema.',
  ['Las flechas muestran que las placas se acercan: es un límite convergente.','La placa de Nazca, oceánica y más densa, se hunde bajo la Sudamericana. Es la subducción.','En el contacto se acumula energía que se libera en los sismos. A mayor profundidad se forma magma, que alimenta los volcanes.'],
  ['Es un límite divergente, como el del centro del océano Atlántico.','Es un límite transformante. No forma una cadena de volcanes.','Se hunde la placa más densa, que es la oceánica.'])
 P('5.1-3','Un fenómeno con otro origen',
  ['¿Cuál de estos fenómenos tiene un origen distinto del movimiento de las placas tectónicas?'],
  ['La marea que sube y baja en Chiloé','El terremoto de 2010 en el Maule','Una erupción del volcán Villarrica','La formación de la cordillera de los Andes'],'A',
  'Tres se relacionan con la energía interna de la Tierra. El otro, con la Luna.',
  ['Las mareas se deben a la atracción gravitacional de la Luna y, en menor medida, del Sol.','Los sismos, los volcanes y la cordillera de los Andes se explican por la convergencia de placas.','Clasificar un fenómeno exige identificar la fuente de energía y la fuerza que lo provoca.'],
  ['Se produjo en el contacto entre la placa de Nazca y la Sudamericana.','El magma de este volcán se relaciona con la subducción.','Se levantó por la compresión entre las placas.'])
 P('5.1-4','Zanjas después de un incendio',
  ['Un incendio dejó sin vegetación una ladera de la zona central. Tras las lluvias aparecieron zanjas profundas y barro al pie del cerro. ¿Qué proceso ocurrió y qué medida ayuda?'],
  ['Erosión por viento. Conviene regar la ladera a diario.','Erosión por hielo. Conviene retirar las rocas sueltas.','Meteorización química. Conviene agregar cal al suelo.','Erosión por agua. Conviene cubrir y replantar la ladera.'],'D',
  '¿Qué agente estuvo presente justo antes de las zanjas?',
  ['Las zanjas aparecieron con la lluvia: el agente es el agua.','Sin raíces ni hojas, las gotas golpean el suelo y el agua que escurre lo arrastra.','Cubrir el suelo y replantar frena el agua y sujeta las partículas.'],
  ['El viento mueve partículas secas. No forma zanjas después de la lluvia.','En el caso no hay hielo ni glaciares.','La meteorización altera la roca en el mismo lugar. Aquí el suelo fue arrastrado.'])
 P('5.1-4','Tres bandejas con lluvia simulada',
  ['Un curso inclina tres bandejas con la misma tierra, les echa la misma cantidad de agua y mide el suelo arrastrado:',[['Bandeja','Suelo arrastrado'],['Con pasto','5 g'],['Con hojas secas','18 g'],['Sin cubierta','96 g']],'¿Qué conclusión se apoya en los datos?'],
  ['El agua arrastra la misma cantidad de suelo en todos los casos.','La cubierta vegetal reduce el suelo que arrastra el agua.','Las hojas secas protegen el suelo mejor que el pasto vivo.','La tierra sin cubierta absorbe mejor el agua de la lluvia.'],'B',
  'Compara cada bandeja cubierta con la que no tiene cubierta.',
  ['Sin cubierta se perdieron 96 g. Con hojas, 18 g. Con pasto, 5 g.','La tierra, la inclinación y el agua fueron iguales. Solo cambió la cubierta.','Las hojas amortiguan las gotas y las raíces sujetan el suelo.'],
  ['Las cantidades son muy distintas.','El pasto protegió más: 5 g frente a 18 g.','El dato muestra arrastre, no absorción, y fue mayor justo sin cubierta.'])

 // ---------- 6.1 Razonamiento científico ----------
 P('6.1-1','Lo que se mantiene igual',
  ['Un grupo pone 20 semillas de lenteja en cada una de tres placas, con la misma agua. Deja una a 10 °C, otra a 20 °C y otra a 30 °C, y cuenta cuántas germinan. ¿Cuál es una variable controlada?'],
  ['La cantidad de agua de cada placa','La temperatura de cada placa','El número de semillas que germinan','El porcentaje de germinación final'],'A',
  'Una variable se cambia, otra se mide y las demás se mantienen iguales.',
  ['Se cambia a propósito la temperatura: variable independiente.','Se mide cuántas germinan: variable dependiente.','El agua y el número inicial de semillas son iguales en las tres placas. Son variables controladas.'],
  ['Es la que el grupo cambia: la independiente.','Es el resultado que se mide: la dependiente.','Se calcula con el resultado. También es la dependiente.'])
 P('6.1-1','Una pastilla en agua',
  ['Se colocan pastillas efervescentes iguales en 200 mL de agua a 10 °C, 25 °C y 50 °C. ¿Cuál es la variable dependiente?'],
  ['La temperatura del agua','El volumen de agua usado','El tiempo que tarda en disolverse','La masa inicial de la pastilla'],'C',
  '¿Qué se registra con un cronómetro?',
  ['La temperatura cambia por decisión del equipo: es la independiente.','El volumen y el tipo de pastilla no cambian: son controladas.','El tiempo depende de la temperatura y se mide: es la dependiente.'],
  ['Es la que se cambia a propósito.','Siempre son 200 mL: está controlado.','Las pastillas son iguales. También está controlada.'])
 P('6.1-2','Chanchitos de tierra',
  ['Hipótesis: «Los chanchitos de tierra prefieren los lugares húmedos». ¿Qué diseño permite ponerla a prueba?'],
  ['Observar 20 chanchitos en una caja húmeda y anotar cómo se mueven durante diez minutos.','Dejar 20 chanchitos en una caja mitad húmeda y mitad seca, con igual luz, y contar cuántos hay en cada lado.','Dejar 20 chanchitos en una caja con un lado húmedo y oscuro y otro seco e iluminado, y contarlos.','Dejar un chanchito en una caja mitad húmeda y mitad seca, y anotar hacia dónde camina primero.'],'B',
  'Tiene que haber dos opciones, y solo la humedad puede ser distinta.',
  ['Para hablar de preferencia, los animales deben poder elegir entre húmedo y seco.','La luz y la temperatura deben ser iguales en ambos lados. Si no, no se sabrá qué causó la elección.','Con 20 individuos, el resultado no depende de un caso aislado.'],
  ['Sin un lado seco no hay elección ni comparación.','Cambian la humedad y la luz a la vez. No se sabría cuál prefieren.','Un solo individuo no basta para sacar una conclusión.'])
 P('6.1-2','Una pregunta que se puede investigar',
  ['Un quinto básico quiere hacer un experimento en la sala. ¿Cuál pregunta permite cambiar una variable y medir su efecto?'],
  ['¿Por qué el azúcar es más rica que la sal en los postres?','¿Quién descubrió que el azúcar se disuelve en el agua?','¿De qué está hecho el azúcar que venden en el almacén?','¿Cómo influye revolver en el tiempo que tarda en disolverse?'],'D',
  'Busca una causa que se pueda cambiar y un efecto que se pueda medir.',
  ['La D nombra una variable que el grupo puede cambiar: revolver o no revolver.','También nombra un efecto que se mide con un cronómetro.','Las demás piden una opinión, un dato histórico o una descripción.'],
  ['Es un gusto personal.','Se responde buscando información, no con un experimento.','Se responde leyendo la etiqueta o consultando una fuente.'])
 P('6.1-2','Vasos al sol',
  ['Hipótesis: «El agua de un vaso negro se calienta más que la de un vaso blanco». Se proponen cuatro diseños:',[['Diseño','Vasos','Agua en cada uno','Lugar'],['1','Negro y blanco','200 mL y 200 mL','Ambos al sol'],['2','Negro y blanco','200 mL y 100 mL','Ambos al sol'],['3','Negro y blanco','200 mL y 200 mL','Negro al sol, blanco a la sombra'],['4','Dos negros','200 mL y 200 mL','Ambos al sol']],'¿Cuál permite poner a prueba la hipótesis?'],
  ['El 1, porque solo cambia el color del vaso.','El 2, porque usa dos cantidades de agua.','El 3, porque compara el sol con la sombra.','El 4, porque los dos vasos son iguales.'],'A',
  'Compara cada diseño y busca cuántas cosas cambian a la vez.',
  ['La hipótesis trata del color. Es lo único que debe cambiar.','En el diseño 1 el agua y el lugar son iguales, y los colores son distintos.','En los otros cambian otras variables o no cambia el color.'],
  ['El agua también influye: 100 mL se calientan más rápido que 200 mL.','El sol y la sombra explicarían la diferencia sin considerar el color.','Sin un vaso blanco no hay comparación de color.'])
 P('6.1-3','Mejorar un experimento con plantas',
  ['Para saber si un abono ayuda a crecer, un grupo usó una planta con abono y otra sin abono. La primera creció 4 cm y la segunda, 3 cm. ¿Qué cambio haría más confiable la conclusión?'],
  ['Regar más la planta que tiene abono','Eliminar la planta que no tiene abono','Usar varias plantas en cada grupo','Medir solo la planta que creció más'],'C',
  'La diferencia es de 1 cm. ¿Podría deberse a esa planta en particular?',
  ['Dos plantas iguales pueden crecer distinto aunque reciban lo mismo.','Con una sola por grupo no se sabe si la diferencia se debe al abono.','Con varias se calcula un promedio y la conclusión es más confiable.'],
  ['Cambiaría dos variables a la vez, el agua y el abono.','Sin el grupo sin abono no hay con qué comparar.','Se pierde la comparación entre grupos.'])
 P('6.1-3','Dos vasos con té',
  ['Un grupo quiere saber si una tapa conserva el calor del té:',[['Vaso','Al inicio','A los 15 minutos'],['Con tapa','80 °C','65 °C'],['Sin tapa','70 °C','58 °C']],'Concluyó que la tapa no sirve, porque ese vaso bajó más grados. ¿Qué debería modificar?'],
  ['Usar un vaso más grande para el té con tapa','Comenzar ambos vasos a la misma temperatura','Medir la temperatura solo al final','Cambiar el té por agua en uno de los vasos'],'B',
  'Mira la primera columna. ¿Partieron en las mismas condiciones?',
  ['Un vaso comenzó a 80 °C y el otro a 70 °C.','Mientras más caliente está un cuerpo respecto del ambiente, más rápido se enfría. La comparación no es justa.','Si ambos comienzan igual, la única diferencia es la tapa.'],
  ['Agrega otra diferencia entre los vasos.','Sin la temperatura inicial no se sabe cuánto bajó cada uno.','Cambiaría también el líquido, otra variable.'])

 // ---------- 7.1 Estrategias de enseñanza ----------
 P('7.1-1','Una actividad para investigar',
  ['Objetivo de la clase: «Investigar en forma experimental un factor que influye en la fotosíntesis». ¿Qué actividad se ajusta mejor?'],
  ['Ver un video sobre la fotosíntesis y responder un cuestionario sobre sus etapas','Copiar la ecuación de la fotosíntesis y aprender sus reactivos y sus productos','Pintar un esquema de la hoja y rotular los estomas, los cloroplastos y las venas','Cambiar la luz que recibe una planta acuática y contar las burbujas que libera'],'D',
  'Subraya el verbo del objetivo.',
  ['El verbo es investigar en forma experimental.','La D cambia un factor, la luz, y mide un resultado, las burbujas.','Las demás sirven para conocer el tema, pero no para experimentar.'],
  ['Desarrolla la comprensión de información, no la investigación.','Exige memorizar.','Ayuda a reconocer estructuras de la hoja, que es otro objetivo.'])
 P('7.1-1','Comenzar una clase sobre flotación',
  ['Un docente de quinto básico quiere comenzar con indagación una clase sobre qué objetos flotan. ¿Qué actividad inicial conviene?'],
  ['Escribir en la pizarra la definición de densidad y explicarla con un ejemplo','Pedir que predigan qué objetos flotan, los prueben y comparen sus resultados','Leer en voz alta la historia de Arquímedes y comentar por qué fue importante','Resolver ejercicios de densidad con la fórmula y corregirlos entre todos'],'B',
  'La indagación parte de una pregunta y de lo que los estudiantes piensan.',
  ['Al predecir, los estudiantes muestran sus ideas previas.','Al probar, algunos resultados no coinciden con lo que esperaban, y surge la necesidad de explicar.','El concepto se construye después, con esa evidencia.'],
  ['Entrega la explicación antes de que aparezca la pregunta.','Puede motivar, pero no pone en juego las ideas de los estudiantes.','Aplica una fórmula que todavía no tiene sentido para ellos.'])
 P('7.1-1','Biodiversidad en el patio',
  ['Una docente quiere que sus estudiantes desarrollen la habilidad de observar y registrar datos en terreno. ¿Qué actividad conviene?'],
  ['Marcar cuadrantes de un metro y registrar las especies en una tabla','Recorrer el patio libremente y comentar en la sala lo que les gustó','Buscar en internet fotos de plantas nativas y armar un afiche','Escuchar a un guardaparques y escribir un resumen de su charla'],'A',
  'Busca una actividad con observación directa y con un registro ordenado.',
  ['Los estudiantes observan en forma directa.','El cuadrante fija un área igual para todos los grupos, y así pueden comparar.','La tabla obliga a registrar con un criterio común.'],
  ['Hay observación, pero sin un registro ni un criterio.','No trabajan en terreno.','El dato lo entrega otra persona. No lo recogen ellos.'])
 P('7.1-2','Un circuito como una red de agua',
  ['Para explicar un circuito, un docente lo compara con agua que circula por tuberías. ¿Qué parte de la analogía representa a la pila?'],
  ['El agua que circula por las tuberías','Las tuberías que conducen el agua','La bomba que impulsa el agua','La rueda que gira con el agua'],'C',
  '¿Qué hace la pila con las cargas?',
  ['La pila entrega la energía que mueve las cargas.','En la red de agua, eso lo hace la bomba.','El agua representa las cargas, las tuberías son los cables y la rueda es la ampolleta.'],
  ['El agua representa las cargas que se mueven.','Las tuberías representan los cables.','La rueda usa la energía, como la ampolleta.'])
 P('7.1-2','Un esquema que puede confundir',
  ['Para explicar las estaciones, un texto dibuja la órbita de la Tierra como un óvalo muy alargado, con el Sol cerca de un extremo. ¿Qué idea errónea puede reforzar?'],
  ['Que la Tierra demora un año en dar una vuelta','Que en verano la Tierra está más cerca del Sol','Que el eje de la Tierra está inclinado','Que en el sur es verano cuando en el norte es invierno'],'B',
  '¿Qué concluiría alguien que solo mira la distancia en el dibujo?',
  ['La órbita real es casi circular.','Si se dibuja muy alargada, parece que las estaciones dependen de la distancia al Sol.','La causa es la inclinación del eje. Por eso los hemisferios tienen estaciones opuestas. Conviene aclararlo al usar el esquema.'],
  ['Es correcto: demora cerca de 365 días.','Es correcto y es la causa de las estaciones.','Es correcto, y es un buen argumento contra la idea de la distancia.'])
 P('7.1-2','Demostrar que el aire tiene masa',
  ['Un docente quiere una demostración que muestre directamente que el aire tiene masa. ¿Cuál conviene?'],
  ['Soltar un globo inflado y observar cómo se desplaza por la sala','Soplar sobre una hoja de papel y observar cómo se levanta','Hundir un vaso boca abajo en agua y observar que no se llena','Equilibrar dos globos inflados en una varilla y desinflar uno'],'D',
  'Busca la demostración que compara masas.',
  ['Los dos globos inflados equilibran la varilla.','Al desinflar uno, la varilla se inclina hacia el globo que sigue inflado.','Lo único que cambió fue el aire. Entonces el aire tiene masa.'],
  ['Muestra que el aire que sale empuja el globo.','Muestra un efecto de la presión del aire en movimiento.','Muestra que el aire ocupa espacio: tiene volumen.'])
 P('7.1-3','«Las plantas comen tierra»',
  ['En sexto básico, una estudiante afirma: «Las plantas crecen porque comen tierra». ¿Qué intervención favorece más que revise su idea?'],
  ['Mostrar datos de masa de una planta y de su tierra, y pedirle que los explique','Decirle que está equivocada y dictar al curso la definición de fotosíntesis','Pedir a otro estudiante la respuesta correcta y continuar con la clase','Anotar su idea en la pizarra y pasar al siguiente tema del programa'],'A',
  'La mejor intervención la enfrenta a una evidencia que su idea no explica.',
  ['Si la planta gana mucha masa y la tierra casi no pierde, su idea entra en conflicto con los datos.','Al tener que explicarlos, la estudiante busca otro origen para la masa: el aire y el agua.','El cambio lo construye ella con apoyo docente.'],
  ['Recibe la respuesta, pero no comprende por qué su idea falla.','La corrección viene de otro y ella no revisa su razonamiento.','La idea queda registrada, pero sin trabajar.'])
 P('7.1-3','Un grupo donde trabaja una persona',
  ['Durante un laboratorio, en un grupo un solo estudiante manipula los materiales y los demás miran. ¿Qué decisión docente ayuda a que todos aprendan?'],
  ['Felicitar al estudiante que trabaja y ponerlo como ejemplo','Terminar la actividad y explicar el resultado en la pizarra','Asignar roles que rotan y pedir un registro a cada integrante','Separar al grupo y dejar que cada uno trabaje sin compañía'],'C',
  'Busca una decisión que mantenga el trabajo en equipo y reparta la participación.',
  ['Los roles definen qué hace cada integrante: manipular, medir, registrar, cuidar la seguridad.','Al rotar, todos practican cada habilidad.','El registro individual muestra lo que cada estudiante comprendió.'],
  ['Refuerza que uno solo haga el trabajo.','Nadie completa la experiencia.','Se pierde la discusión entre pares y puede faltar material.'])
 P('7.1-3','Un resultado inesperado',
  ['Al hervir agua, un grupo obtiene 97 °C en lugar de los 100 °C que esperaba. ¿Qué respuesta docente aprovecha mejor la situación?'],
  ['Pedir que anoten 100 °C, porque es el valor del texto','Pedir que copien el resultado de otro grupo del curso','Pedir que repitan el experimento hasta obtener 100 °C','Pedir que propongan causas y revisen cómo midieron'],'D',
  '¿Qué haría una persona que investiga con un dato que no esperaba?',
  ['Un dato distinto es una oportunidad para razonar.','Hay causas posibles: un termómetro mal calibrado, el bulbo apoyado en el vaso o la altura de la ciudad, porque a mayor altura el agua hierve a menos temperatura.','Analizarlas desarrolla el pensamiento científico y la honestidad con los datos.'],
  ['Enseña a cambiar los datos para que coincidan.','Reemplaza la evidencia propia por una ajena.','Repetir es útil, pero no con el propósito de forzar un valor.'])
 P('7.1-4','Masa y peso',
  ['Varios estudiantes de séptimo usan «masa» y «peso» como sinónimos. ¿Qué estrategia ayuda mejor a superar la dificultad?'],
  ['Pedir que copien ambas definiciones hasta memorizarlas','Medir un objeto con balanza y dinamómetro, y calcular su peso en la Luna','Explicar que en la vida diaria la gente usa mal la palabra peso','Resolver más ejercicios con la fórmula del peso en la Tierra'],'B',
  'La diferencia aparece cuando una cambia y la otra no.',
  ['Cada instrumento mide una magnitud distinta: la balanza compara masas y el dinamómetro mide fuerza.','En la Luna, la masa es la misma y el peso es cerca de seis veces menor.','Ver que una cambia y la otra no permite separarlas.'],
  ['Memorizar no evita que las sigan confundiendo.','Es verdad, pero no muestra en qué se diferencian.','Si solo se trabaja en la Tierra, ambas aumentan juntas y la confusión sigue.'])
 P('7.1-4','Dificultad para leer gráficos',
  ['Al leer gráficos de línea, varios estudiantes describen el dibujo («sube y después queda plano»), pero no dicen qué cambia. ¿Qué estrategia conviene?'],
  ['Que construyan un gráfico con datos que midieron y expliquen cada tramo','Que copien los gráficos del texto, con sus títulos y con sus colores','Que memoricen el nombre de cada tipo de gráfico y para qué se usa','Que respondan preguntas de selección sobre la forma de la línea'],'A',
  'La dificultad es relacionar la línea con las variables de los ejes.',
  ['Quien midió los datos sabe qué representa cada punto.','Al explicar cada tramo debe nombrar las dos variables: «entre los minutos 2 y 6 la temperatura no cambió».','Así la forma de la línea adquiere significado.'],
  ['Copiar no exige interpretar.','Reconocer el tipo de gráfico no enseña a leerlo.','Refuerza la descripción de la forma, que es justo la dificultad.'])
 P('7.1-4','La célula sin apoyo visual',
  ['En octavo hay una estudiante ciega. El curso estudiará las partes de la célula con imágenes. ¿Qué ajuste le permite alcanzar el mismo objetivo?'],
  ['Eximirla de la actividad y evaluarla con un trabajo de otro tema','Entregarle el texto con letra más grande y más tiempo para leerlo','Usar un modelo con texturas distintas y describir cada parte en voz alta','Pedir que un compañero haga la actividad y le cuente el resultado'],'C',
  'El objetivo no cambia. Cambia el modo de acceder a la información.',
  ['La estudiante necesita la misma información por otro canal.','Un modelo con relieve permite reconocer las partes con el tacto, y la descripción agrega el nombre y la función.','El modelo también ayuda al resto del curso.'],
  ['Cambia el objetivo y la excluye del aprendizaje.','Ampliar la letra ayuda en baja visión, pero no en ceguera.','El aprendizaje lo haría el compañero.'])

 // ---------- 7.2 Aprendizaje ----------
 P('7.2-1','Antes de los circuitos en paralelo',
  ['Un docente va a enseñar circuitos en paralelo. ¿Qué conocimiento previo es indispensable?'],
  ['Calcular la potencia de un electrodoméstico','Explicar cómo se genera la electricidad en una central','Conocer la historia de la ampolleta y de la pila','Reconocer que la corriente necesita un camino cerrado'],'D',
  '¿Qué debe saber alguien para seguir la corriente por dos ramas?',
  ['En un circuito en paralelo hay más de un camino para la corriente.','Para entenderlo hay que saber que circula solo si el camino está cerrado.','Con esa idea se puede predecir qué ocurre al abrir una rama.'],
  ['Es un contenido posterior, que usa el voltaje y la intensidad.','Es otro tema. No ayuda a comparar conexiones.','Es información de contexto.'])
 P('7.2-1','Antes de la energía en las cadenas alimentarias',
  ['En sexto básico se estudiará cómo fluye la energía en una cadena alimentaria. ¿Qué conocimiento previo permite entender por qué comienza con una planta?'],
  ['Que las plantas fabrican su alimento con energía de la luz','Que las plantas tienen raíz, tallo, hojas y flores','Que hay plantas nativas y otras que son introducidas','Que las plantas se reproducen por semillas y esporas'],'A',
  'La pregunta es por la entrada de energía.',
  ['La energía entra a la cadena cuando un productor transforma la luz en energía química.','Si el estudiante sabe que la planta fabrica su alimento, entiende por qué ocupa el primer lugar.','Los demás conocimientos describen a las plantas, pero no explican su papel en la energía.'],
  ['Es una descripción de sus partes.','Es una clasificación por origen.','Es un dato sobre su reproducción.'])
 P('7.2-1','Antes de las placas tectónicas',
  ['Para que un curso comprenda por qué se mueven las placas tectónicas, ¿qué conviene que sepa antes?'],
  ['Los nombres de los volcanes activos de Chile','La forma de actuar durante un sismo','Las capas de la Tierra y sus características','La diferencia entre la magnitud y la intensidad'],'C',
  '¿Qué hay debajo de las placas?',
  ['Las placas son fragmentos de la capa rígida exterior, la litósfera.','Se desplazan sobre una capa más caliente y deformable del manto.','Sin conocer las capas, no se entiende qué se mueve ni sobre qué.'],
  ['Es un dato que se relaciona después con los bordes de las placas.','Es autocuidado. No explica el movimiento.','Sirve para describir los sismos, que son una consecuencia.'])
 P('7.2-2','«Las plantas respiran al revés»',
  ['Un estudiante escribe: «De día las plantas toman dióxido de carbono y de noche respiran oxígeno». ¿Qué error muestra?'],
  ['Cree que las plantas liberan oxígeno durante el día.','Cree que la respiración de la planta ocurre solo de noche.','Cree que la planta necesita dióxido de carbono con luz.','Cree que las plantas usan oxígeno para respirar.'],'B',
  'Las células de una planta necesitan energía todo el día.',
  ['La planta respira de día y de noche, como cualquier ser vivo con células que usan oxígeno.','La fotosíntesis ocurre solo con luz. De día realiza ambos procesos.','El error está en separar la respiración como algo exclusivo de la noche.'],
  ['No lo dice, y además es correcto.','Es correcto: lo usa en la fotosíntesis.','Es correcto. Lo que falla es el horario.'])
 P('7.2-2','Fuerzas iguales y movimiento',
  ['Un profesor dibuja un auto que avanza con rapidez constante en línea recta y dice que la fuerza neta es cero. Una estudiante responde: «Entonces debería estar detenido». ¿Qué idea errónea tiene?'],
  ['Cree que la fuerza neta es la suma de las fuerzas.','Cree que el auto tiene masa aunque esté detenido.','Cree que la rapidez constante no tiene aceleración.','Cree que todo movimiento necesita una fuerza neta.'],'D',
  '¿Qué cambia cuando hay una fuerza neta: la posición o la velocidad?',
  ['La estudiante asocia fuerza neta cero con reposo.','Una fuerza neta es necesaria para cambiar la velocidad, no para mantenerla.','El auto puede seguir avanzando con velocidad constante. Conviene trabajar con ejemplos de poco roce, como un disco sobre hielo.'],
  ['Esa idea es correcta.','Esa idea es correcta y no se relaciona con su respuesta.','Esa idea es correcta. De hecho, resuelve su duda.'])
 P('7.2-2','Un solo cable',
  ['Un estudiante dibujó cómo encendería una ampolleta:',T.lienzo(300,138,'Dibujo de un estudiante. Un solo cable va desde el polo positivo de una pila hasta la base de una ampolleta. No hay otro cable.',
   rect(24,56,96,40,{relleno:celeste,r:6})+rect(120,67,9,18,{relleno:'#c9d5ea',r:2})+T.texto(44,82,'−',{size:20,w:700})+T.texto(100,82,'+',{size:20,w:700})+trazo('M129 76C160 76 168 112 196 112H226',{ancho:3,color:naranja})+
   T.circulo([240,58],26,{relleno:'#fff8dd'})+trazo('M230 66L235 52L240 64L245 52L250 66',{ancho:2})+rect(228,82,24,30,{relleno:'#e4e8f0',r:3})+T.texto(72,120,'Pila',{size:15,fill:gris})),'¿Qué idea errónea muestra su dibujo?'],
  ['Cree que basta un cable para que la corriente llegue y encienda.','Cree que la pila se gasta aunque la ampolleta esté apagada.','Cree que la corriente se reparte en partes iguales entre los cables.','Cree que la ampolleta guarda energía para encender sin la pila.'],'A',
  '¿Queda un camino cerrado en el dibujo?',
  ['El dibujo tiene un solo cable, desde un polo hasta la ampolleta.','La corriente necesita un camino de ida y de vuelta entre los dos polos.','Es una idea frecuente: imaginar que la corriente sale de la pila y se consume en la ampolleta. Probarlo con materiales reales permite descubrirlo.'],
  ['El dibujo no entrega información sobre eso.','Solo hay un cable.','La pila aparece conectada, así que la considera necesaria.'])

 // ---------- 7.3 Evaluación ----------
 P('7.3-1','Un indicador para el sistema digestivo',
  ['Objetivo: «Explicar la función de los principales órganos del sistema digestivo». ¿Qué indicador muestra su logro?'],
  ['Nombra los órganos del sistema digestivo en orden','Pinta cada órgano digestivo con el color indicado','Relaciona cada órgano con lo que hace en la digestión','Reconoce alimentos saludables en una pirámide'],'C',
  'El objetivo pide la función, no la ubicación.',
  ['El contenido clave es la función de cada órgano.','El indicador debe mostrar que el estudiante une órgano y función.','La C lo hace: por ejemplo, intestino delgado con la absorción de nutrientes.'],
  ['Muestra que conoce los nombres, no las funciones.','Es una tarea manual. No evidencia el aprendizaje.','Corresponde a un objetivo de alimentación.'])
 P('7.3-1','Evidencia de una habilidad',
  ['Se quiere evaluar la habilidad de planificar una investigación. ¿Qué evidencia es la más adecuada?'],
  ['Una lista de definiciones de pregunta, hipótesis y variable','Un plan propio con pregunta, variables, materiales y pasos','Un informe sobre la vida de una científica chilena','Una prueba de selección múltiple sobre la célula'],'B',
  'La evidencia debe mostrar al estudiante haciendo lo que se quiere evaluar.',
  ['Planificar es tomar decisiones: qué preguntar, qué cambiar, qué medir y cómo.','Un plan escrito por el estudiante muestra esas decisiones.','Conocer las definiciones ayuda, pero no demuestra que sepa usarlas.'],
  ['Evalúa memoria de conceptos.','Evalúa búsqueda y síntesis de información.','Evalúa un contenido, no la habilidad.'])
 P('7.3-1','Medir con un termómetro',
  ['Objetivo: «Medir y registrar temperaturas con instrumentos y unidades adecuadas». ¿Qué desempeño entrega evidencia directa?'],
  ['Explica por qué el agua hierve a 100 °C','Dibuja un termómetro y rotula sus partes','Ordena tres ciudades según su temperatura','Usa un termómetro y anota los valores en °C'],'D',
  'Busca los dos verbos del objetivo.',
  ['El objetivo tiene dos verbos: medir y registrar.','La D muestra ambos: usa el instrumento y anota el valor con su unidad.','Las demás son tareas útiles, pero no requieren medir.'],
  ['Evalúa la comprensión de un cambio de estado.','Muestra que conoce el instrumento, no que sabe usarlo.','Compara datos entregados por otra persona.'])
 P('7.3-2','Evaluar el trabajo en el laboratorio',
  ['Una docente quiere evaluar si sus estudiantes siguen un procedimiento seguro en el laboratorio. ¿Qué instrumento conviene?'],
  ['Una lista de cotejo que completa mientras trabajan','Una prueba escrita sobre las normas de seguridad','Un ensayo sobre la importancia de cuidarse','Una nota al grupo que termina primero'],'A',
  'Lo que se evalúa es una acción, y ocurre en el momento.',
  ['Seguir un procedimiento se observa mientras ocurre.','Una lista de cotejo registra si cada acción aparece: usa lentes, rotula, desecha bien los residuos.','Una prueba mostraría lo que saben, no lo que hacen.'],
  ['Saber las normas no asegura que las apliquen.','Evalúa la argumentación escrita.','Premia la rapidez, y eso puede perjudicar la seguridad.'])
 P('7.3-2','Saber si comprendieron la clase',
  ['Al terminar una clase sobre cambios de estado, un docente necesita información rápida para ajustar la siguiente. ¿Qué estrategia conviene?'],
  ['Una prueba con nota al final de la unidad','Un trabajo de investigación para el mes siguiente','Una pregunta breve que responden antes de salir','Una autoevaluación sobre la conducta en clases'],'C',
  'Dos condiciones: rápida y con información sobre el aprendizaje de hoy.',
  ['El propósito es formativo: decidir qué hacer en la clase siguiente.','Un boleto de salida toma pocos minutos y muestra qué comprendió cada estudiante.','Con las respuestas, el docente retoma lo que no quedó claro.'],
  ['Llega tarde para ajustar la próxima clase.','La información llegaría un mes después.','Informa sobre conducta, no sobre cambios de estado.'])
 P('7.3-2','Un ítem para interpretar gráficos',
  ['Se quiere evaluar si los estudiantes interpretan gráficos. ¿Qué ítem es el más pertinente?'],
  ['Definir qué es un gráfico de barras y qué es uno de línea','Presentar un gráfico nuevo y pedir una conclusión con sus datos','Repetir la conclusión del gráfico que se analizó en clases','Dibujar los ejes de un gráfico y escribir el título'],'B',
  'Si el gráfico ya se comentó en clases, ¿qué está mostrando el estudiante?',
  ['Interpretar es relacionar los datos y obtener una conclusión.','Con un gráfico nuevo, el estudiante debe aplicar la habilidad y no recordar una respuesta.','Pedir que use los datos permite ver en qué se apoya.'],
  ['Evalúa definiciones.','Evalúa memoria.','Evalúa la construcción de un gráfico, que es otra habilidad.'])
}
