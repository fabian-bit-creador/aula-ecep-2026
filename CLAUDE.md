# Guía para continuar Aula ECEP 2026

Esta aplicación personal prepara la ECEP de Chile. El usuario quiere comparar operaciones como aparecen en las pruebas liberadas, entender los errores y retomar el estudio en el celular. Mantén el español de Chile, el formato numérico local y las unidades de cada caso.

## Qué está disponible

Lee el [recorrido de estudio](README.md) y el [inventario por año](fuentes/README.md). Hay 91 temarios locales, 602 cuadernillos enlazados, 588 hojas corregibles y 14 de consulta manual. De las 408 preguntas explicadas en cinco áreas, 102 tienen pasos numerados y 10 presentan tablas en las alternativas. Las respuestas de las hojas se comparan con la pauta al entregar. Solo se muestra una explicación si coincide el año, el área, el número y la letra de una pregunta trabajada.

- `public/temarios/index.json` asocia los textos de 2026 y sus enlaces a códigos históricos. El primer código identifica la práctica guiada cuando existe. Los restantes relacionan formas compartidas o antiguas.
- `public/archivo.js` y `public/recientes.js` contienen los documentos y secuencias A–D. `fuentes/` guarda índices y extracciones. Para descargar los PDF de un caso ejecuta `node scripts/descargar.mjs emtp_administracion_rrhh 2022`.
- `public/bank.js` conserva 360 posiciones originales de Recursos Humanos. `public/formatos.js` aplica mejoras por identificador a 74 casos. `public/seleccion.js` añade 48 adaptaciones de 2020 en Contabilidad, Logística, Matemática y Física.
- `public/areas.js` controla el catálogo, los dominios, la práctica de tablas y el material de referencia. `public/app.js` maneja el banco, las sesiones y la retroalimentación. `public/hojas.js` gestiona respuestas, entrega e historial. La presentación móvil está en `public/areas.css`.
- `public/guia.js`, el solucionario PDF y `public/taller.js` corresponden a Recursos Humanos. El taller guarda su avance en el dispositivo.

## Cómo preparar una pregunta

1. Abre el PDF y la pauta de la **misma forma**. Comprueba encabezado, año, número, unidades, signos, gráficos y todas las alternativas. Si falta información, mantén el enlace de consulta y documenta la duda. El texto extraído puede perder columnas o cambiar el orden.
2. Para corregir una presentación del banco original, añade una entrada en `layouts` por el identificador exacto. Usa `blocks` para intercalar párrafos y tablas. Cada matriz empieza con encabezados y todas las filas tienen el mismo tamaño. Usa `choices` para cuatro tablas A–D, una por alternativa. Conserva texto legible en `raw` y `opts` para que funcione la búsqueda.
3. Incluye una pista que ayude a elegir el procedimiento. En `steps` identifica la base, sustituye los datos, calcula y comprueba unidades y redondeos. En `why` indica el error concreto de cada distractor cuando sea identificable. Contrasta el razonamiento de forma independiente con la clave. Usa `caution` para supuestos dudosos y explica la reserva.
4. Añade nuevas adaptaciones **al final** de `public/seleccion.js`. Sigue el formato de los ejemplos existentes. El campo `ref` es el número de la pregunta y `subject` identifica el área. Puede repetirse un número entre áreas. Para otra especialidad añade el código a `subjects` y `priority`, con los dominios correctos. Revisa que haya ejercicios para cada botón.
5. Las adaptaciones con `subject` actualmente suponen el año 2020. Para incluir otros años generaliza primero `paperFor`, `paperCard`, `originOptions`, las etiquetas de origen y las pruebas. Evita atribuir una creación propia a una prueba histórica.

## Verificar y proteger el progreso

Usa Node 22 o 24. Desde la raíz, instala dependencias con `npm ci` y ejecuta `npm test`. Para probar sin datos personales sirve la carpeta con `python3 -m http.server 8080 --bind 127.0.0.1 --directory public`. Abre el sitio local sin conectar el perfil. El flujo de GitHub Actions en `.github/workflows/verificar.yml` ejecuta además `scripts/probar-movil.mjs` en Chrome a 375 y 1280 píxeles, con las solicitudes externas bloqueadas. Vercel publica `public/` y la función `api/progress.js`.

- Comprueba RR. HH. 2022 P25, 2023 P11 y P35, y Matemática 2020 P19 y P20. Ensaya una respuesta incorrecta, una correcta y una omitida. En el teléfono verifica que se distinga el encabezado de cada valor. Contrasta directamente con los PDF, ya que el navegador de pruebas no descarga los documentos externos.
- No reordenes ni reutilices índices de `bank`. Las prácticas, los marcadores y los registros los referencian. Conserva el identificador de cada hoja y su longitud. Si debes retirar una pauta ya publicada, prevé una migración de las respuestas previas antes de cambiar la validación.
- Revisa `public/sync.js` y `public/merge.js` al modificar el estado. Las hojas se guardan por año y código. Cada celda conserva la alternativa y el instante de edición. Una entrega congela el intento. Los datos se cifran en el navegador y se guardan en Vercel Blob privado. Usa almacenamiento de prueba independiente para verificar dispositivos reales.
- El repositorio es público. Mantén fuera de Git las credenciales, el enlace personal, el código del perfil, los respaldos y los originales descargados.

## Trabajo pendiente

Prioriza ampliar las cuatro selecciones de 12 preguntas y verificar los cuadernillos de consulta manual con otra publicación de la misma forma. El catálogo registra los motivos. Después, elige otra asignatura a partir de los temarios. Revisa gráficos y material auditivo en su documento original. Actualiza el inventario y las pruebas de cobertura junto con el banco.
