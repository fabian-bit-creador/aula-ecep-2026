# Material de estudio de Chile

El [portal de la ECEP](https://www.evaluacionconocimientos.cl/#temarios) enlaza los 91 temarios de 2026. El [índice local](../public/temarios/index.json) identifica cada documento, su URL oficial y los códigos históricos relacionados. Hay una extracción de texto por temario. Para fórmulas, ilustraciones, saltos de página y notación usa siempre el documento oficial.

El [anuncio del CPEIP](https://cpeip.cl/ya-estan-disponibles-las-pruebas-ecep-2017-al-2020) enlaza cuatro carpetas públicas. Cada fila de [cpeip.json](cpeip.json) conserva tipo, año, subcarpeta, nombre original e identificador de Drive. Para consultar el PDF usa `https://drive.google.com/file/d/ID/view`. Los archivos de audio tienen carpetas aparte en los enlaces anuales.

Los códigos históricos corresponden a cuadernillos anteriores. Por ejemplo, Administración general de 2017 es una referencia para ambas menciones. Un temario 2026 puede no tener equivalente en esos años. Los nombres y los códigos permiten comprobar esa relación. Antes de reutilizar una pregunta revisa el gráfico y la clave de su misma forma.

## Archivo de pruebas liberadas

Para 2021 a 2024, [recientes.json](recientes.json) registra el [índice de ProfeIA](https://profeia.cl/pruebas-liberadas), los nombres y los identificadores de los documentos enlazados. Es un índice de terceros. Conviene comprobar el año y la especialidad dentro de los documentos. Los enlaces externos pueden cambiar y la disponibilidad de los audios varía por año.

Los archivos [claves](claves/) contienen las extracciones de 601 pautas en texto y filas de hojas de cálculo. [archivo.js](../public/archivo.js) y [recientes.js](../public/recientes.js) son las versiones que lee la aplicación. La entrada de cada forma usa año y código histórico, por ejemplo `2022-89`. La letra situada en la posición 0 de `answers` corresponde a la pregunta 1.

| Año | Cuadernillos | Con corrección | Respuestas puntuables |
| --- | ---: | ---: | ---: |
| 2017 | 84 | 84 | 4.948 |
| 2018 | 85 | 85 | 5.008 |
| 2019 | 84 | 82 | 4.834 |
| 2020 | 80 | 79 | 4.740 |
| 2021 | 70 | 63 | 3.370 |
| 2022 | 53 | 50 | 2.457 |
| 2023 | 64 | 63 | 3.146 |
| 2024 | 82 | 82 | 4.920 |
| **Total** | **602** | **588** | **33.423** |

### Casos revisados

- En `2019-2`, `2019-3` y `2020-37` el PDF de la pauta repite un número. Quedan sin puntuación automática.
- Las pautas de 2021 con códigos 9, 10, 80, 81, 82, 84 y 171 indican 2020 dentro del documento. Las de 2022 con códigos 3, 22 y 66 indican 2023. La forma `2023-2` carece de pauta verificable. Estas once formas también quedan para consulta manual. El campo `review` registra cada motivo.
- En Matemática de Educación Básica, los cuadernillos `2022-66` y `2023-66` son el mismo archivo. La guía los cuenta una sola vez. La cantidad de preguntas por subdominio de `public/guia-matematica.js` es una clasificación propia de siete formas (2017 a 2021, 2023 y 2024, con 392 preguntas). Sirve para orientar el estudio y no viene de una fuente oficial.
- En Lenguaje de Educación Básica, `public/lenguaje-2024.js` clasifica las 60 preguntas de `2024-63` por indicador y explica su clave. Es una clasificación propia. Las claves de P3, P47, P53, P55 y P56 admiten discusión y la explicación lo dice. Las preguntas P29 a P35 tratan géneros dramáticos y períodos literarios que el temario de 2026 no nombra en ese subdominio.
- En Ciencias Naturales de Educación Básica, `public/ciencias-2024.js` clasifica las 60 preguntas de `2024-65` por indicador y explica su clave. Es una clasificación propia. Las claves de P6, P12, P15, P22, P23, P24, P29, P41, P42 y P57 admiten discusión y la explicación lo dice. En P22, por ejemplo, la clave supone que el benceno y el alcohol no se mezclan, pero en la realidad sí se mezclan.
- Las formas `2021-58` y `2021-59` terminan en la pregunta 18. Se revisaron las páginas finales de los cuadernillos y las dos pautas breves.
- En `2023-3` el número 32 aparece al pie de una página y se repite junto a su clave B en la siguiente. [La segunda lectura](claves/2023-3-lectura.txt) recoge las 46 filas numeradas con letra, en orden, mediante `pdftotext -layout`. Se conserva además la extracción inicial en el JSON.
- En `2022-89`, página 15, la pregunta 25 presenta cuatro alternativas tabuladas. Se contrastaron los valores y la clave A con los dos PDF. El banco usa separadores de miles chilenos y encabezados breves en pantalla.
- Quechua y Rapa Nui cuentan con temario, sin cuadernillos asociados en este índice. La antigua forma de Discapacidad motora está en el archivo histórico. Las correspondencias entre años son orientativas.

## Descargar originales públicos

Se guardan en GitHub los temarios en texto, las pautas extraídas y los índices. La aplicación abre los PDF desde su origen para conservar el formato. Para guardar copias locales, desde la raíz con Node 22 o 24, elige una de estas opciones.

```sh
# Mostrar los identificadores disponibles
node scripts/descargar.mjs
# Descargar el temario, el cuadernillo y la pauta de un año
node scripts/descargar.mjs emtp_administracion_rrhh 2022
# Descargar un área completa
node scripts/descargar.mjs educacion_media_matematica
# Descargar todas las áreas y formas, sin audios
node scripts/descargar.mjs --todo
```

La opción completa puede consumir varios GB y depende de los límites de los servidores externos. El programa comprueba la firma PDF o ZIP de los originales y omite los que ya existen en `originales/`, carpeta excluida de Git. Si una descarga falla, se informa su URL y se puede repetir el comando. En redes con proxy configurado por variables de entorno se probó `node --use-env-proxy scripts/descargar.mjs emtp_administracion_rrhh 2022` con Node 24. No se ha validado individualmente la descarga de todos los PDF, planillas y audios.

## Resultados nacionales de 2025

`public/informe.js` usa el [Informe Nacional de Resultados ECEP 2025](https://www.docentemas.cl/?wpdmdl=22862), enlazado desde la [página de la ECEP en Docentemás](https://www.docentemas.cl/instrumentos-de-evaluacion/evaluacion-de-conocimientos-especificos-y-pedagogicos-ecep/). Las cantidades por categoría salen de los cuadros de las páginas 6, 7 y 11 a 19. Los porcentajes por subdominio se leyeron de los valores impresos en los gráficos de las páginas 33 a 72.

- La suma de los niveles (30.373 en 2025) es mayor que el total nacional publicado (28.348). No sumes ni mezcles ambas series.
- En Educación Parvularia, el gráfico muestra 7,5 % en Desarrollo socioemocional y 6,8 % en Desarrollo psicomotriz. Están fuera de la lista porque difieren mucho del resto y falta confirmarlos. La página lo advierte.
- En las pruebas técnico-profesionales, EPJA, lengua indígena y algunas de Educación Especial y Media, el informe publica solo el dominio pedagógico.
- No hay datos para Francés, Asistencia en Geología, Muebles y Terminaciones en Madera, Pesquería, Quechua ni Rapa Nui.
