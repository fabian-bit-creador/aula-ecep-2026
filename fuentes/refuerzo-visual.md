# Refuerzo visual

En **Inicio**, selecciona una de las siete áreas con banco y pulsa **Refuerzo visual**. En **Áreas**, abre Ciencias Naturales de Educación Básica y pulsa **Refuerzo visual**. También puedes entrar desde el indicador correspondiente del mapa y cambiar de asignatura dentro de la actividad.

Las diez láminas incluyen veinte preguntas propias. Cada una ofrece una pista, la explicación de cada distractor y tres pasos de solución. Para revisar los conceptos, despliega **Para estudiar**. La autoevaluación del indicador se guarda con el mapa de la persona. Las respuestas individuales duran una ronda y no modifican los resultados de las pruebas anteriores.

[Contenido y figuras](../public/laminas.js) · [Interacción](../public/refuerzo.js) · [Créditos de los SVG](../public/img/creditos.json) · [Comprobaciones](../tests/refuerzo.test.js)

## Referencias por indicador

Los enlaces al temario determinan el alcance de cada indicador. Los textos de apoyo explican los conceptos. Las situaciones, cifras, nombres de actividades, diagramas y preguntas se crearon para este refuerzo. La biblioteca, el tren, el sensor y las empresas son ejemplos ficticios. Las lecturas de OpenStax están en inglés.

| Asignatura | Tema | Indicador del temario 2026 | Lectura de apoyo |
| --- | --- | --- | --- |
| Administración · Recursos Humanos (Técnico-profesional) | Liquidez y capital de trabajo | [1.1-7](https://www.evaluacionconocimientos.cl/coleccion/eee5b8a3-f463-48ec-b20e-15e8dfbf8d92/emtp_administracion_rrhh) | [OpenStax · Razones de liquidez](https://openstax.org/books/principles-finance/pages/6-3-liquidity-ratios) |
| Administración · Logística (Técnico-profesional) | Plazo de reposición | [4.1-2](https://www.evaluacionconocimientos.cl/coleccion/d1c19d27-8103-4fed-b705-c381a512ee58/emtp_administracion_logistica) | [Mecalux Chile · Punto de pedido](https://www.mecalux.cl/blog/punto-de-pedido) |
| Contabilidad (Técnico-profesional) | Ecuación contable y partida doble | [1.1-1](https://www.evaluacionconocimientos.cl/coleccion/79f19a77-babb-4592-a1f0-6994b3f17a67/emtp_contabilidad) | [OpenStax · Activo, pasivo y patrimonio](https://openstax.org/books/principles-financial-accounting/pages/2-2-define-explain-and-provide-examples-of-current-and-noncurrent-assets-current-and-noncurrent-liabilities-equity-revenues-and-expenses) |
| Matemática (Básica) | Porcentajes y cambio de base | [1.2-4](https://www.evaluacionconocimientos.cl/coleccion/7894b2d7-a9b3-4c0a-8f4c-b8503198731a/educacion_basica_matematica) | [OpenStax · Porcentajes](https://openstax.org/books/prealgebra-2e/pages/6-1-understand-percent) |
| Lenguaje y Comunicación (Básica) | Lectura crítica de un gráfico | [1.2-3](https://www.evaluacionconocimientos.cl/coleccion/3aadcdd4-87b0-422b-bd18-f783774f3cff/educacion_basica_lenguaje_y_comunicacion) | [OpenStax · Datos y gráficos de barras](https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling) |
| Matemática (Media) | Función inversa y recorrido | [2.1-3](https://www.evaluacionconocimientos.cl/coleccion/8fb95e03-44ab-46bd-94b0-9d1b125e623f/educacion_media_matematica) | [OpenStax · Funciones inversas](https://openstax.org/books/algebra-and-trigonometry-2e/pages/3-7-inverse-functions) |
| Física (Media) | Movimiento y observador | [2.1-1](https://www.evaluacionconocimientos.cl/coleccion/7fdd530a-8753-44d4-b9ef-4a10cd989576/educacion_media_fisica) | [OpenStax · Movimiento relativo](https://openstax.org/books/physics/pages/2-1-relative-motion-distance-and-displacement) |
| Ciencias Naturales (Básica) | Transporte de membrana | [1.1-1](https://www.evaluacionconocimientos.cl/coleccion/151a4b83-44d9-45b6-bc9f-7a21262b3a59/educacion_basica_ciencias_naturales) | [OpenStax · Transporte pasivo](https://openstax.org/books/biology-2e/pages/5-2-passive-transport) · [Transporte activo](https://openstax.org/books/biology-2e/pages/5-3-active-transport) · [Transporte por vesículas](https://openstax.org/books/biology-2e/pages/5-4-bulk-transport) |
| Ciencias Naturales (Básica) | El corazón y sus válvulas | [1.2-1](https://www.evaluacionconocimientos.cl/coleccion/151a4b83-44d9-45b6-bc9f-7a21262b3a59/educacion_basica_ciencias_naturales) | [OpenStax · Corazón y vasos sanguíneos](https://openstax.org/books/biology-2e/pages/40-3-mammalian-heart-and-blood-vessels) |
| Ciencias Naturales (Básica) | Respiración e intercambio gaseoso | [1.2-1](https://www.evaluacionconocimientos.cl/coleccion/151a4b83-44d9-45b6-bc9f-7a21262b3a59/educacion_basica_ciencias_naturales) | [OpenStax · Intercambio gaseoso](https://openstax.org/books/biology-2e/pages/39-2-gas-exchange-across-respiratory-surfaces) · [Sistema respiratorio](https://openstax.org/books/biology-2e/pages/39-1-systems-of-gas-exchange) |

## Uso de los SVG de Ciencias Naturales (65)

Los archivos están en `public/img/65/`. Las letras se usan durante la práctica. La versión rotulada se ofrece al abrir la explicación. Los rótulos se pueden ampliar en las dos vistas.

### Transporte de membrana · 1.1-1

Cada fila muestra una situación independiente. A la izquierda está el exterior de la célula. Compara volúmenes iguales. El rayo representa gasto de energía.

La difusión simple cruza la bicapa. La facilitada usa una proteína a favor del gradiente. En la ósmosis hay movimiento neto de agua. Una bomba puede consumir ATP para mover solutos contra el gradiente. En la endocitosis la membrana forma una vesícula.

```js
Dibujo.imagen('65/transporte-membrana-sin-rotulos.svg','En B hay seis hexágonos a la izquierda y dos a la derecha. En D ocurre lo inverso y hay un rayo. En C hay más cuadrados a la derecha. Las flechas apuntan a la derecha.',600,400)
Dibujo.imagen('65/transporte-membrana.svg','Cinco ejemplos de ingreso a la célula, con flechas desde el exterior hacia el interior y una leyenda de símbolos.',600,400)
```

**Los hexágonos representan moléculas sin carga. Si deja de haber ATP disponible y las concentraciones se mantienen por unos instantes, ¿qué ocurre con los flujos netos de B y D?**

- A. Ambos flujos se mantienen.
- B. Solo se mantiene el flujo de B.
- C. Solo se mantiene el flujo de D.
- D. Ambos flujos se detienen.

**Clave B.** B muestra un flujo desde mayor hacia menor concentración a través de un canal. D muestra el ingreso hacia donde ya hay más moléculas. La bomba necesita ATP. La difusión facilitada de B puede continuar cuando la bomba de D se detiene.

**En C, las gotas representan agua y los cuadrados, un soluto que no cruza la membrana. A igual presión, ¿qué explica el flujo neto indicado?**

- A. El soluto entra por el canal junto con el agua.
- B. El agua sale hacia donde hay menos soluto.
- C. El agua entra hacia donde hay más soluto.
- D. La membrana atrapa el agua en una vesícula.

**Clave C.** Hay más soluto por unidad de volumen en el interior. La membrana permite el paso de agua y retiene ese soluto. En estas condiciones el flujo neto de agua por ósmosis se dirige al interior.

### El corazón y sus válvulas · 1.2-1

Vista frontal. El lado derecho de la persona aparece a tu izquierda. Las flechas resumen el recorrido en distintas fases de un latido. La ubicación de los vasos está simplificada.

La sangre que vuelve del cuerpo pasa por la aurícula y el ventrículo derechos rumbo a los pulmones. Al regresar, recorre las cavidades izquierdas y sale por la aorta. Las válvulas se abren y cierran según la diferencia de presión para impedir el retroceso.

```js
Dibujo.imagen('65/corazon-sin-rotulos.svg','Cuatro cavidades en vista frontal. A la izquierda del dibujo, el recorrido es A, B, C, D, E y F. A la derecha es G, H, I, J, K y L.',600,400)
Dibujo.imagen('65/corazon.svg','Vista frontal de las cuatro cavidades cardíacas, las válvulas y la dirección del flujo de la sangre durante el ciclo cardíaco.',600,400)
```

**Durante la contracción de los ventrículos, la válvula C no se cierra por completo. ¿Hacia qué cavidad podría retroceder sangre desde D?**

- A. Hacia la aurícula derecha
- B. Hacia la aurícula izquierda
- C. Hacia el ventrículo izquierdo
- D. Hacia el ventrículo derecho

**Clave A.** D es el ventrículo derecho y B es la aurícula derecha. C es la válvula tricúspide. Al contraerse D aumenta su presión. Si C no cierra bien, parte de la sangre retrocede de D a B.

**Una gota de sangre acaba de pasar por la válvula I hacia J. ¿Qué vaso recorrerá al salir de ese ventrículo?**

- A. La arteria pulmonar
- B. Una vena pulmonar
- C. Una vena cava
- D. La arteria aorta

**Clave D.** La válvula I comunica la aurícula izquierda con el ventrículo izquierdo J. Al contraerse el ventrículo, la sangre cruza la válvula aórtica K. Entra en la aorta L para distribuirse por el cuerpo.

### Respiración e intercambio gaseoso · 1.2-1

La ampliación muestra el contacto entre un espacio con aire y un vaso sanguíneo pulmonar. Las flechas representan el intercambio habitual de gases en una persona sana en reposo.

El diafragma participa en la ventilación. El aire llega a los alvéolos por las vías respiratorias. En la superficie de intercambio, cada gas difunde según su propia diferencia de presión parcial entre aire y sangre.

```js
Dibujo.imagen('65/sistema-respiratorio-sin-rotulos.svg','D es una banda curva bajo los dos órganos. En la ampliación, F va de la zona superior a la inferior y G en sentido inverso. H señala el conducto inferior, que contiene células.',600,400)
Dibujo.imagen('65/sistema-respiratorio.svg','Vías respiratorias, pulmón, diafragma y detalle del paso de dos gases entre un alvéolo y un capilar sanguíneo.',600,400)
```

**¿Qué par identifica los gases que se desplazan en los sentidos F y G, respectivamente?**

- A. Nitrógeno y oxígeno
- B. Dióxido de carbono y oxígeno
- C. Oxígeno y dióxido de carbono
- D. Oxígeno y nitrógeno

**Clave C.** F va del aire del alvéolo a la sangre del capilar H. El oxígeno difunde hacia la sangre y el dióxido de carbono pasa al alvéolo. G representa la salida de dióxido de carbono, que se elimina al espirar.

**Cuando el músculo D se contrae durante una inspiración tranquila, ¿qué ocurre con el volumen del tórax y la presión del aire alveolar mientras entra aire?**

- A. El volumen baja y la presión supera la atmosférica.
- B. El volumen sube y la presión baja de la atmosférica.
- C. El volumen sube y la presión supera la atmosférica.
- D. El volumen baja y la presión baja de la atmosférica.

**Clave B.** El diafragma se contrae, se aplana y desciende. El volumen del tórax aumenta y los pulmones se expanden. El aire entra mientras la presión alveolar es menor que la atmosférica.

## Revisión pendiente de un docente

- En el corazón se muestra la dirección del flujo durante un ciclo. Las cuatro válvulas no se abren simultáneamente. El esquema agrupa las entradas venosas y simplifica la ubicación de los grandes vasos. La vista frontal muestra el lado derecho de la persona a la izquierda del papel.
- En el alvéolo, la flecha F indica el paso neto del oxígeno hacia la sangre. G muestra el paso del dióxido de carbono hacia el aire. El detalle está ampliado y no representa las proporciones anatómicas.
- En la lámina de membrana se asumen volúmenes iguales para comparar la cantidad de partículas y presiones iguales para la ósmosis. La endocitosis ejemplifica el transporte mediante vesículas.
- Comprobar que el lenguaje técnico y los distractores correspondan a docentes que preparan la ECEP. Para agregar una lámina, conservar el código de área, la clave del indicador y dos preguntas originales con sus tres distractores explicados. La colección está separada de los bancos que guardan avance por posición.
