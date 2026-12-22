# Fuentes, alcance y validación de Ruta B

## Material utilizado

- El [portal de CONASET](https://mejoresconductores.conaset.cl/) y la [ficha Clase B](https://mejoresconductores.conaset.cl/LicenciaClaseB/) conducen al [Libro para la conducción en Chile, Clase B, febrero de 2026](https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_27-02-2026.pdf). Fue la edición más reciente localizada. El [enlace con nombre de octubre de 2024](https://mejoresconductores.conaset.cl/assets/data/pdf/B-ESP/Libro_para_la_conduccion_en_Chile_Clase_B_oct%202024.pdf) también entregó un PDF con créditos de febrero de 2026. El visor web falló en ese enlace, pero la descarga directa permitió abrir ambos.
- Se incluye el PDF de 170 páginas de CONASET. La página 2 contiene el crédito y la autorización de reproducción. Su SHA-256 es `31ABBF7DE7C96CE20F3D683BDE6770E061B3EACD524CA9E85C12D353F523CCF2`. Para la navegación se tomó la página con el contenido. Por ejemplo, los cruces ferroviarios están en la 107 aunque el índice indica 126.
- Las [preguntas frecuentes de Clase B](https://mejoresconductores.conaset.cl/DudasFrecuentes/LicenciaClaseB/) y el [anuncio de Nexteo](https://www.conaset.cl/mtt-anuncia-nuevo-examen-teorico-y-libro-de-estudio-para-la-obtencion-de-la-licencia-de-conducir/index.html) sustentan las reglas de puntaje y duración. Hay 35 preguntas, 45 minutos, tres dobles y un mínimo de 33 sobre 38.
- El [Decreto 170 en Ley Chile](https://www.bcn.cl/leychile/Navegar?idNorma=10426) identifica los temas de doble puntuación. Se sortea entre preguntas de alcohol, drogas o sustancias sicotrópicas, velocidad, casco, cinturón y retención infantil. La vista de impresión de Ley Chile no mostró el articulado completo en el visor. La disposición se comprobó en el texto indexado de la norma. También se contrastaron las fichas de [cinturón y retención infantil](https://www.conaset.cl/normativa-cinturon/index.html) y de [Ley No Chat](https://www.conaset.cl/si-manejas-no-chatees/preguntas-frecuentes-ley-no-chat/index.html).
- Se consultaron las partes públicas de [PracticaTest](https://practicatest.cl/examen-teorico/clase-B/simulador-clase-b) y [Aprueba Licencia](https://apruebalicencia.cl/) como referencia de presentación y práctica. Algunas funciones de PracticaTest requieren registro. No se importaron preguntas ni soluciones de esos sitios.

## Límites

No se localizó un examen oficial de muestra para Clase B en los dos portales consultados. CONASET indica que las preguntas y alternativas reales son reservadas. No se pudo confirmar una lista exhaustiva de formatos, cantidad fija de opciones, proporción de preguntas visuales o pauta temática por simulacro. Tampoco es posible certificar equivalencia de dificultad con Nexteo.

La práctica usa selección única con tres alternativas y corrección al entregar. En estudio y repaso se corrige al responder. La mezcla de capítulos, la prioridad de errores y preguntas nuevas, las ilustraciones y las explicaciones son propias. Los SVG son esquemas educativos basados en las páginas 150 a 155. El simulador no está avalado por CONASET.

## Revisión del lenguaje

Se reescribieron los 430 enunciados y sus 1.290 alternativas. Las preguntas tratan al postulante de usted y plantean situaciones con vocabulario habitual en Chile. Se mantuvieron los términos técnicos, los identificadores, las páginas de referencia, las claves de respuesta y los criterios de puntuación. Se probó la actualización desde la versión anterior con un error de estudio y un simulacro a medio responder. Ambos se conservaron al recargar sin conexión.

## Cobertura y pruebas

| Sección | Páginas de contenido | Preguntas | Cupo en el simulacro |
|---|---:|---:|---:|
| 1. Los siniestros de tránsito | 6–9 | 14 | 2 |
| 2. Los principios de la conducción | 11–31 | 63 | 5 |
| 3. Convivencia vial | 33–35 | 12 | 2 |
| 4. La persona en el tránsito | 37–66 | 57 | 5 |
| 5. Las y los usuarios vulnerables | 68–75 | 34 | 3 |
| 6. Normas de circulación | 77–107 | 107 | 6 |
| 7. Conducción en circunstancias especiales | 109–125 | 52 | 4 |
| 8. Conducción eficiente | 127–134 | 21 | 2 |
| 9. Informaciones importantes | 136–148 | 41 | 3 |
| Anexo 1. Señales | 150–155 | 21 | 2 |
| Anexo 3. Primera licencia | 168–169 | 8 | 1 |
| **Total** | | **430** | **35** |

Se redactaron las soluciones consultando el contenido de las páginas citadas. Se contrastaron también términos de referencia de cada registro con el texto extraído del PDF. Esta comprobación temática ayuda a detectar páginas equivocadas. La validez semántica descansa en la revisión editorial y no está certificada por una autoridad o por un segundo revisor independiente.

Se revisaron los pares con vocabulario más próximo en los enunciados, las respuestas y las explicaciones. No se identificaron duplicados ni variantes triviales. La similitud léxica no garantiza por sí sola la ausencia de equivalencias semánticas.

Resultados de la ejecución local de validar.cjs y de las pruebas de interfaz en Microsoft Edge con vistas de 320 a 1360 píxeles, servicio local bajo /clase-b/ y desconexión simulada. Se repitieron las pruebas de interfaz para la versión móvil de seis archivos. Se usaron vistas móviles simuladas. Queda sin comprobar en teléfonos físicos.

```text
Preguntas válidas 430 · IDs y enunciados únicos · Sin alternativas repetidas
Mayor similitud de vocabulario (Jaccard) 0.500 B10-020 / B10-012
Señales SVG vinculadas 23
Los siniestros de tránsito 14
Los principios de la conducción 63
Convivencia vial 12
La persona en el tránsito 57
Las y los usuarios vulnerables 34
Normas de circulación 107
Conducción en circunstancias especiales 52
Conducción eficiente 21
Informaciones importantes 41
Señales de tránsito 21
Tu primera licencia 8
1.000 simulacros válidos con 35 preguntas, 3 dobles y máximo de 38 puntos. Se observaron los 6 órdenes de alternativas.
OK · recarga offline, PDF íntegro y peticiones parciales.
OK · estudio, explicación, repaso y resolución de errores.
OK · modo oscuro, recuperación de tiempo y respuestas, sin solución previa.
OK · puntajes 33, 32, 38, límite de tiempo, 35 omitidas e historial persistente.
OK · sin desbordamientos en 9 anchos ni errores JS.
```
