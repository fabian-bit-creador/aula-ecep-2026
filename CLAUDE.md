# Guía para continuar Aula ECEP 2026

Esta aplicación personal prepara la ECEP de Chile. El usuario quiere comparar operaciones como aparecen en las pruebas liberadas, entender los errores y retomar el estudio en el celular. Mantén el español de Chile, el formato numérico local y las unidades de cada caso.

## Qué está disponible

Lee el [recorrido de estudio](README.md) y el [inventario por año](fuentes/README.md). Hay 91 temarios locales, 602 cuadernillos enlazados, 588 hojas corregibles y 14 de consulta manual. El banco tiene 662 preguntas explicadas en siete áreas: 468 históricas, adaptadas o de práctica, 98 propias de Matemática y 96 propias de Lenguaje, ambas de Educación Básica. Otras 60 entradas comentan la forma 2024 de Lenguaje sin reproducirla. Son 416 con pasos numerados. [AGENTS.md](AGENTS.md) explica a ChatGPT y a otros colaboradores cómo aportar preguntas e imágenes. Las respuestas de las hojas se comparan con la pauta al entregar. Solo se muestra una explicación si coincide el año, el área, el número y la letra de una pregunta trabajada.

- `public/temarios/index.json` asocia los textos de 2026 y sus enlaces a códigos históricos. El primer código identifica la práctica guiada cuando existe. Los restantes relacionan formas compartidas o antiguas.
- `public/archivo.js` y `public/recientes.js` contienen los documentos y secuencias A–D. `fuentes/` guarda índices y extracciones. Para descargar los PDF de un caso ejecuta `node scripts/descargar.mjs emtp_administracion_rrhh 2022`.
- `public/bank.js` conserva 360 posiciones originales de Recursos Humanos. `public/formatos.js` aplica mejoras por identificador a 74 casos. `public/seleccion.js` añade 48 adaptaciones de 2020 en Contabilidad, Logística, Matemática y Física.
- `public/matematica-basica.js` tiene 98 preguntas propias, dos por indicador del temario 2026. `public/guia-matematica.js` y `public/taller-matematica.js` son su guía y su taller. `public/dibujo.js` dibuja rectas, planos, figuras y barras en SVG, y da formato a fracciones y exponentes.
- `public/matematica-oficial.js` tiene las 60 preguntas de la forma 2024 del código 66, con `anio:2024`, `ref` y el indicador del temario. El enunciado y la clave son oficiales; las figuras y la explicación son propias.
- `public/lenguaje-basica.js` tiene 96 preguntas propias de Lenguaje (código 63), al menos dos por indicador. `C(texto,fuente)` crea un pasaje y `V(texto,fuente)` conserva los versos. `[[ ]]` destaca una parte. `Dibujo.comic` dibuja las viñetas.
- `public/lenguaje-2024.js` es una pauta comentada. Cada entrada lleva `consulta:true` y `pag`, describe qué pide la pregunta y explica la clave. No copia enunciados, lecturas ni alternativas, porque el cuadernillo incluye obras de terceros. Las prácticas y simulacros la excluyen, y la prueba oficial abre la hoja con el PDF.
- `public/img/` guarda imágenes con su registro en `creditos.json`. Se usan con `Dibujo.imagen`.
- Cada asignatura tiene un color. Los valores están al inicio de `public/style.css`, en `[data-area]`, y `pintaArea()` los aplica. Usa las variables `--blue`, `--fuerte`, `--claro`, `--pale`, `--borde` y `--rgb`, nunca un azul fijo. Evita el rojo y el verde, que indican error y acierto. `subjects` guarda además el ícono, de qué trata cada área y la descripción de sus dominios.
- El script al inicio de `public/index.html` recarga hasta dos veces si falta un archivo y después muestra un aviso. Vercel puede responder 403 a algunas solicitudes simultáneas cuando filtra tráfico automático.
- `public/areas.js` controla el catálogo, los dominios, la práctica de tablas y el material de referencia. `public/app.js` maneja el banco, las sesiones y la retroalimentación. `public/hojas.js` gestiona respuestas, entrega e historial. La presentación móvil está en `public/areas.css`.
- `public/plan.js` contiene el mapa de indicadores, el plan semanal y el repaso espaciado. `public/bienvenida.js` tiene la primera visita, el buscador de pruebas y las tarjetas de resultados nacionales. Sus estilos están en `public/plan.css`.
- `scripts/generar-mapas.mjs` crea `public/temarios/mapas/*.json` y `public/cursos.js` desde los textos de los temarios. No edites esos archivos a mano. Vuelve a ejecutar el script si cambia un temario.
- `public/informe.js` transcribe el Informe Nacional de Resultados ECEP 2025. Cada fila de `subdominios` lleva el nombre del informe, el porcentaje y el número del subdominio en el temario 2026. Si no hay equivalencia clara, el número se omite.
- `public/guia.js` y `public/taller.js` tienen el motor de la guía y del taller, y el contenido de Recursos Humanos. Las demás áreas se registran por código en `GUIAS` y `TALLERES`. `guia()` abre el índice y `guia('3.1')` abre un tema. `tema` indica por apartado su dominio, una descripción y las posiciones del banco (`p`) que se resuelven dentro de la guía. Esas respuestas se registran con `anotar`, igual que una práctica. El solucionario PDF es de Recursos Humanos. El taller guarda su avance en el dispositivo.

## Cómo preparar una pregunta

1. Abre el PDF y la pauta de la **misma forma**. Comprueba encabezado, año, número, unidades, signos, gráficos y todas las alternativas. Si falta información, mantén el enlace de consulta y documenta la duda. El texto extraído puede perder columnas o cambiar el orden.
2. Para corregir una presentación del banco original, añade una entrada en `layouts` por el identificador exacto. Usa `blocks` para intercalar párrafos y tablas. Cada matriz empieza con encabezados y todas las filas tienen el mismo tamaño. Usa `choices` para cuatro tablas A–D, una por alternativa. Conserva texto legible en `raw` y `opts` para que funcione la búsqueda.
3. Incluye una pista que ayude a elegir el procedimiento. En `steps` identifica la base, sustituye los datos, calcula y comprueba unidades y redondeos. En `why` indica el error concreto de cada distractor cuando sea identificable. Contrasta el razonamiento de forma independiente con la clave. Usa `caution` para supuestos dudosos y explica la reserva.
4. Añade nuevas adaptaciones **al final** de `public/seleccion.js`. Sigue el formato de los ejemplos existentes. El campo `ref` es el número de la pregunta y `subject` identifica el área. Puede repetirse un número entre áreas. Para otra especialidad añade el código a `subjects` y `priority`, con los dominios correctos. Revisa que haya ejercicios para cada botón.
5. Las adaptaciones con `subject` suponen el año 2020, salvo que tengan `anio`. Para incluir otra forma usa `anio` y revisa `originOptions` y las pruebas. Evita atribuir una creación propia a una prueba histórica.

## Cómo completar una asignatura

Matemática (código 66) y Lenguaje (código 63) de Educación Básica son los modelos. Requiere cinco partes.

1. **Preguntas propias.** Crea un archivo con la función `P` de `public/matematica-basica.js`, dos preguntas por indicador, y cárgalo en `public/index.html` después de los bancos existentes. Usa `src:'propia'` y el campo `ind` con la clave del mapa, por ejemplo `'3.1-4'`. No lleva `ref` ni año, así que nunca se presenta como oficial. Parte del indicador y no de un cuadernillo. Escribe `{3|4}` para una fracción y `10^{−2}` para una potencia. Las figuras de `Dibujo` llevan una descripción que no revele la respuesta. Cuida que las alternativas tengan un largo parecido: las pruebas fallan si la correcta suele ser la más larga.
2. **Guía.** Registra `GUIAS[código]` con un apartado por subdominio. Si cuentas preguntas por tema, aclara que la clasificación es propia y revisa que dos años no traigan el mismo cuadernillo. `guiaPartes.partes(código,temas)` entrega las tablas, los puntos y el cierre de cada tema.
3. **Preguntas oficiales.** Comenta la última forma liberada como en `public/lenguaje-2024.js`, con el indicador y la página de cada pregunta. Reproducir el enunciado, como en `public/matematica-oficial.js`, requiere autorización para el uso comercial. Compara la cadena de claves con `archive` y cada figura con el PDF. Si la clave es discutible, conserva la letra oficial, usa `caution` y explica la reserva.
4. **Taller.** Si hay cálculo, registra `TALLERES[código]`. Cada generador devuelve `intro`, `data`, `ask`, `ans`, `u`, `tol` y `steps`, y el último paso contiene el resultado.
5. **Área.** Añade el código a `subjects` y a `priority`, con su color, ícono y descripciones. Con `exam` se define la cantidad de preguntas por subdominio del simulacro.

Resuelve cada pregunta otra vez con un cálculo separado, sin mirar la solución escrita. Comprueba además los cursos en las Bases Curriculares. Indica al usuario qué conviene que revise un docente de la especialidad.

## Verificar y proteger el progreso

Usa Node 22 o 24. Desde la raíz, instala dependencias con `npm ci` y ejecuta `npm test`. Para probar sin datos personales sirve la carpeta con `python3 -m http.server 8080 --bind 127.0.0.1 --directory public`. Abre el sitio local sin conectar el perfil. El flujo de GitHub Actions en `.github/workflows/verificar.yml` ejecuta además `scripts/probar-movil.mjs` en Chrome a 375 y 1280 píxeles, con las solicitudes externas bloqueadas. Vercel publica `public/` y la función `api/progress.js`.

- Comprueba RR. HH. 2022 P25, 2023 P11 y P35, y Matemática 2020 P19 y P20. En Matemática Básica revisa 1.2-1a, 3.2-4a y 4.2-2a, que tienen figuras o tablas. En Lenguaje revisa los cómics L1.1-6a a L1.1-7b y el poema L1.1-3b. Ensaya una respuesta incorrecta, una correcta y una omitida. En el teléfono verifica que se distinga el encabezado de cada valor. Contrasta directamente con los PDF, ya que el navegador de pruebas no descarga los documentos externos.
- No reordenes ni reutilices índices de `bank`. Las prácticas, los marcadores y los registros los referencian. Conserva el identificador de cada hoja y su longitud. Si debes retirar una pauta ya publicada, prevé una migración de las respuestas previas antes de cambiar la validación.
- El estado incluye `data.plan` y `data.map`. Cada marca se guarda por temario, subdominio y posición, por ejemplo `data.map['2026-educacion_media_ingles']['1.1-3']`. Cuando lleguen los temarios de 2027 usa la clave `2027-` y no reutilices las marcas de 2026 sin revisar la equivalencia.
- El informe no mide cuánto se preparó cada docente. No escribas que prepararse antes aumenta el resultado como si fuera un dato del informe. El argumento es la cantidad de indicadores frente a las semanas disponibles.
- Revisa `public/sync.js` y `public/merge.js` al modificar el estado. Las hojas se guardan por año y código. Cada celda conserva la alternativa y el instante de edición. Una entrega congela el intento. Los datos se cifran en el navegador y se guardan en Vercel Blob privado. Usa almacenamiento de prueba independiente para verificar dispositivos reales.
- El repositorio es público. Mantén fuera de Git las credenciales, el enlace personal, el código del perfil, los respaldos y los originales descargados.

## Trabajo pendiente

Prioriza ampliar las cuatro selecciones de 12 preguntas y verificar los cuadernillos de consulta manual con otra publicación de la misma forma. El catálogo registra los motivos. El orden acordado para completar asignaturas es Ciencias Naturales de Educación Básica, luego Educación Parvularia y Matemática de Educación Media. Revisa gráficos y material auditivo en su documento original. Actualiza el inventario y las pruebas de cobertura junto con el banco.
