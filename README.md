# Aula ECEP 2026

Simulador personal de Administración, mención Recursos Humanos. Incluye 360 preguntas (322 de las formas oficiales 2017 a 2024), práctica por dominio, simulacros de 60 preguntas, un taller de cálculo con 12 tipos de ejercicios de datos al azar y un [solucionario en PDF](public/Solucionario-ECEP-2026.pdf).

El taller de cálculo (public/taller.js) genera ejercicios de remuneraciones, finiquitos, impuesto único, seguro de cesantía, honorarios, IVA e importaciones, con la solución paso a paso. Sus cifras de UF, UTM, topes y comisiones son datos del ejercicio. Los intentos del taller se guardan solo en el navegador.

## Cómo estudiar desde varios dispositivos

1. Abre el enlace privado de la tarjeta personal o entra al sitio, pulsa **Conectar** y escribe el código.
2. Antes de cambiar de dispositivo, espera a ver **Sincronizado**. En el otro equipo vuelve a abrir el enlace privado. Pulsa **Continuar** para retomar la pregunta actual.
3. El simulacro tiene un plazo absoluto de 150 minutos. Cambiar de dispositivo no reinicia el reloj.
4. Si usas dos dispositivos a la vez, el simulador combina el avance de ambos: conserva todas las sesiones terminadas, suma los intentos y junta las respuestas de una misma práctica. Si había dos prácticas distintas abiertas, sigue la más reciente y la otra pasa al historial. En un navegador compartido, desconecta tu cuenta al terminar.
5. En **Conectar** o **Sincronizado** puedes exportar o importar el avance. Los archivos JSON contienen el historial sin cifrar. Guárdalos en privado.

El código y el enlace personal dan acceso de lectura y escritura. No los publiques. Si entras sin vincular tu dispositivo, puedes practicar en modo local. El registro queda en el navegador. La versión web no puede leer el almacenamiento de un HTML descargado anteriormente.

## Despliegue de una copia propia

- Importa el repositorio en Vercel como proyecto de tipo Other, con Node 22 o 24. El archivo vercel.json publica la carpeta public y la función api/progress.js.
- Crea una tienda privada de Vercel Blob y conéctala al proyecto para que Vercel configure BLOB_READ_WRITE_TOKEN. Vuelve a desplegar después de conectarla.
- Para una instalación independiente, genera una clave nueva con el siguiente comando en un entorno privado. Coloca solo el valor del hash en ECEP_ACCESS_HASH en Vercel y vuelve a desplegar. No uses el verificador predeterminado de esta instalación para otras personas.

```sh
node --input-type=module -e "import {randomBytes,createHash} from 'node:crypto';const code=randomBytes(24).toString('hex'),h=x=>createHash('sha256').update(x).digest('hex');console.log('Código personal',code,'\\nECEP_ACCESS_HASH',h(h('aula-proof-1:'+code)))"
```

La aplicación es de un solo perfil. Cambiar la clave no descifra el progreso anterior. Para migrar, exporta antes el avance y usa un almacén privado nuevo. La clave se conserva en el navegador de confianza. Una prueba de acceso distinta de la clave autentica la API. El navegador cifra los datos con AES-GCM y un IV aleatorio por escritura. La API comprueba la versión de cada escritura con el ETag de Vercel Blob.

## Desarrollo y fuentes

Usa **npm ci** y **npm test** para instalar y probar el servidor. Usa **vercel dev** para probar la aplicación completa con almacenamiento independiente de la versión de producción. La carpeta public también funciona desde un servidor estático para practicar en modo local.

El contenido adapta el [banco compartido en Claude](https://claude.ai/artifact/V5wL1JWe817PuKzjzB6bXb). Las formas 2017 a 2024 usan la clave oficial del CPEIP; las preguntas de práctica son propuestas. Las preguntas históricas conservan criterios y cifras de su época. Las explicaciones son una ayuda de estudio. Consulta el [temario oficial](https://evaluacionconocimientos.cl/coleccion/eee5b8a3-f463-48ec-b20e-15e8dfbf8d92/emtp_administracion_rrhh). Los avisos de licencia de Inter y Lucide se incluyen en public/index.html.
