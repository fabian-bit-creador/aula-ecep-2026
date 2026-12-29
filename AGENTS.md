# Indicaciones para ChatGPT y otros colaboradores

Aula ECEP prepara a docentes de Chile para la Evaluación de Conocimientos Específicos y Pedagógicos. La meta es ofrecerla como servicio. Aquí está lo que puedes aportar, cómo entregarlo y qué no se toca. La arquitectura del código está en [CLAUDE.md](CLAUDE.md) y el inventario de pruebas, en [fuentes/README.md](fuentes/README.md). Lee los tres antes de escribir.

Escribe en español de Chile, con coma decimal, punto de miles y el signo `$` antes de la cifra. Usa frases cortas. Evita las mayúsculas sostenidas y los elogios.

## Qué puedes aportar

1. **Imágenes y gráficos** para preguntas y guías. Es lo que más ayuda ahora.
2. **Preguntas propias** de una asignatura que falta, a partir de los indicadores de su temario.
3. **Revisión**: errores de contenido, claves discutibles, alternativas que se descartan solas y frases difíciles de leer.
4. **Apartados de guía** con tablas y ejemplos propios.

El orden de asignaturas es Educación Parvularia y Matemática de Educación Media. Matemática, Lenguaje y Ciencias Naturales de Educación Básica están completas y sirven de modelo.

## Derechos: qué se puede publicar

La aplicación se quiere vender, así que esta regla no tiene excepciones.

- **No copies** enunciados, alternativas, lecturas, figuras ni afiches de una prueba oficial, un texto escolar, un preuniversitario u otro simulador. Tampoco los parafrasees cambiando nombres o números. Parte del indicador del temario y crea un caso nuevo.
- Una pregunta propia lleva `src:'propia'`. No se presenta como oficial ni se le asigna un año.
- Para citar una obra literaria usa autores fallecidos hace más de 70 años, comprueba el texto en una edición confiable y anota autor y título. Si no puedes comprobarlo, escribe un texto propio.
- No uses logos, escudos ni la apariencia del Mineduc, el CPEIP, la Agencia de Calidad o Docentemás. No imites personajes, marcas ni el estilo de un artista vivo.
- No uses fotografías de personas reales ni de estudiantes.
- El contenido oficial está en archivos separados (`matematica-oficial.js`, `bank.js`, `formatos.js`, `seleccion.js`). No lo mezcles con el propio. `lenguaje-2024.js` y `ciencias-2024.js` comentan la prueba sin reproducirla, y así deben seguir.

## Imágenes

### Dibujo por código o imagen

| Necesitas | Usa |
| --- | --- |
| Gráficos, rectas, planos, figuras geométricas, cómics simples, circuitos y esquemas con flechas | `Dibujo`, en `public/dibujo.js`. Se ve nítido en cualquier tamaño y toma el color de la asignatura |
| Diagramas con más detalle: célula, corazón, aparato digestivo, capas de la Tierra | Un archivo SVG con texto real |
| Escenas ilustradas: un aula, un paisaje, un experimento | Una imagen WebP |

Los generadores de imágenes suelen equivocarse con letras, números y detalles científicos. Genera la escena **sin texto** y agrega los rótulos en SVG o en la pregunta. Si un diagrama es la base de la respuesta, dibújalo en SVG.

### Formato

- Carpeta `public/img/<código>/`, donde el código es el de la asignatura en `public/cursos.js`. Nombre en minúsculas, sin tildes y con guiones: `public/img/65/circuito-serie.svg`.
- WebP o PNG de 1.200 píxeles de ancho como máximo, en proporción 3:2 o 4:3. Cada archivo pesa hasta 200 KB.
- En un teléfono la imagen mide unos 340 píxeles de ancho. A ese tamaño, el texto de un SVG debe leerse como uno de 12 píxeles o más.
- El SVG lleva `viewBox`, sin scripts, tipografías externas ni enlaces.
- Fondo blanco o muy claro, trazo parejo de color `#162340`, formas simples y pocos colores. Que todas parezcan de la misma serie.
- El color no puede ser la única pista. Agrega un rótulo, una forma o una trama. El rojo y el verde indican error y acierto en la aplicación, así que evítalos para diferenciar partes.

| Asignatura | Código | Color principal | Fondo suave |
| --- | --- | --- | --- |
| Recursos Humanos | 89 | `#3157e7` | `#edf2ff` |
| Logística | 88 | `#b4500f` | `#fdf0e6` |
| Contabilidad | 26 | `#00749b` | `#e6f4fa` |
| Matemática Básica | 66 | `#7a3fd0` | `#f3edfd` |
| Lenguaje Básica | 63 | `#63300f` | `#f8f0e9` |
| Ciencias Básica | 65 | `#123c69` | `#eaf1f8` |
| Matemática Media | 12 | `#b5307c` | `#fceef6` |
| Física | 20 | `#5c6b10` | `#f3f6e2` |

Las asignaturas nuevas todavía no tienen color. Propón uno que se distinga de estos.

### Cómo se usa y se registra

En una pregunta o en una guía:

```js
Dibujo.imagen('65/circuito-serie.svg','Circuito con una pila y dos ampolletas conectadas una después de la otra.',600,400)
```

Los argumentos son el archivo, la descripción, el ancho y el alto reales. La descripción tiene 40 caracteres o más, cuenta lo que se ve y no revela la respuesta.

Cada archivo necesita una entrada en `public/img/creditos.json`:

```json
{"archivo":"65/circuito-serie.svg","autor":"Aula ECEP","herramienta":"ChatGPT, revisado por una persona","licencia":"Propia","fecha":"2027-01-10","descripcion":"Circuito en serie para la pregunta 4.2-7a"}
```

Si la imagen viene de un banco libre, anota autor, enlace y licencia. Acepta dominio público, CC0 o CC BY. Las licencias que prohíben el uso comercial (NC) no sirven. `npm test` comprueba que cada archivo tenga crédito, tamaño y formato correctos.

### Encargos listos

Todos son para la guía de Ciencias Naturales de Educación Básica, `public/guia-ciencias.js`. La guía ya tiene esquemas simples de la membrana, las hormonas del ciclo, los circuitos y las placas. En esos temas la imagen debe aportar más detalle. Entrégalos en SVG con rótulos y también en una versión sin rótulos, para preguntar por las partes.

1. Transporte a través de la membrana: difusión simple, difusión facilitada, ósmosis, transporte activo y vesículas.
2. Corazón con cuatro cavidades, válvulas y sentido del flujo.
3. Sistema respiratorio e intercambio de gases en un alvéolo.
4. Sistema digestivo.
5. Etapas de la infección de una célula por un virus.
6. Ciclo ovárico y uterino en una misma línea de tiempo, con sus hormonas.
7. Fotosíntesis: qué entra, qué sale y dónde ocurre cada etapa.
8. Modelo de partículas de un gas a dos temperaturas.
9. Montajes de decantación, filtración, tamizado, evaporación y destilación.
10. Diagramas de fuerzas: libro en una mesa, caja que se arrastra, objeto que cae y objeto que flota.
11. Circuitos en serie y en paralelo, con dibujo y con símbolos.
12. Electrización por frotamiento, contacto e inducción.
13. Tres tipos de límites entre placas tectónicas.
14. Zonas del océano y de un lago según luz y profundidad.
15. Suelos arenoso, arcilloso y orgánico, y la retención de agua de cada uno.

Un ejemplo de pedido para una escena:

> Ilustración plana, trazo parejo azul oscuro #162340, fondo blanco, pocos colores. Tres estudiantes de unos 11 años y una docente miden la temperatura del agua en dos vasos sobre una mesa de sala de clases en Chile. Sin texto, sin números, sin logos. Proporción 3:2. Los termómetros se ven completos.

Antes de entregar, revisa la cantidad de dedos, las conexiones de los circuitos, el sentido de las flechas, las proporciones y que nada contradiga la pregunta.

## Preguntas

Escribe dos por indicador en `public/<asignatura>-basica.js`, con el formato de `public/lenguaje-basica.js` o de `public/ciencias-basica.js`:

```js
P('1.2-1','Título breve',
 ['Contexto o texto.','¿Pregunta directa al final?'],
 ['Alternativa A','Alternativa B','Alternativa C','Alternativa D'],'B',
 'Una pista que ayude a elegir el procedimiento, sin entregar la respuesta.',
 ['Primer paso.','Segundo paso.','Conclusión.'],
 ['Por qué no es A.','Por qué no es C.','Por qué no es D.'])
```

`1.2-1` es la clave del indicador en `public/temarios/mapas/`. Las explicaciones de las alternativas van en orden y se omite la correcta.

Revisa cada pregunta con esta lista.

- Tiene una sola respuesta correcta y se puede justificar con el enunciado.
- Las cuatro alternativas tienen largo y forma parecidos. En el conjunto, la correcta no es la más larga con más frecuencia que las demás.
- Cada alternativa incorrecta representa un error que un docente podría cometer.
- Las claves se reparten entre A, B, C y D.
- No usa «todas las anteriores» ni «ninguna de las anteriores».
- Los datos y las fechas se comprobaron en una fuente. Si dudas, dilo en la entrega.
- Una segunda resolución, sin mirar la clave, llega al mismo resultado.

## Qué no se toca

- El orden y los índices de `bank`. El avance de cada persona los usa. Lo nuevo se agrega al final, en un archivo que se carga después de los existentes.
- `public/temarios/mapas/` y `public/cursos.js`, que se generan con `scripts/generar-mapas.mjs`.
- `public/sync.js`, `public/merge.js` y `api/progress.js`, salvo que el encargo sea sobre la sincronización.
- Las pruebas. Si una falla, corrige el contenido. No la borres ni la debilites.
- El repositorio es público. No subas claves, enlaces personales, códigos de perfil, respaldos, datos de docentes ni PDF descargados.

## Cómo entregar

Con acceso al repositorio:

1. Crea una rama desde `main`. No publiques directo en `main`.
2. Haz un aporte acotado, por ejemplo, un subdominio o cinco imágenes.
3. Ejecuta `npm ci` y `npm test`.
4. Mira el resultado en un ancho de 375 píxeles y en uno de 1.280.
5. Abre un pull request. Indica qué agregaste, de dónde salió cada dato, qué no pudiste comprobar y qué debe revisar un docente de la especialidad.

Sin acceso al repositorio, entrega los archivos con su nombre y carpeta final, la entrada de `creditos.json` y la línea de código que los usa. Así quien los reciba solo los copia.
