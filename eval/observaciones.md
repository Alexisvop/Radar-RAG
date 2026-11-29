## Latencia en uso real

Medida en las 14 consultas reales hechas por Telegram el 28/11/2026 (pestaña `consultas`). No se usa la latencia de la
evaluación porque ahí las preguntas se procesan en lote.

| Tipo de respuesta | Consultas | Mediana | Máximo |
|---|---|---|---|
| Pregunta a la biblioteca | 7 | 2.6 s | 4.0 s |
| Pregunta sobre un paper (/profundizar) | 2 | 2.0 s | 2.1 s |
| Búsqueda web (plan B) | 1 | 2.6 s | 2.6 s |
| Rechazo por umbral | 4 | 1.9 s | 3.3 s |

Procesar un paper nuevo con /profundizar tarda entre 34 y 55 s (31-53 fragmentos); después queda en caché.

## Análisis de los casos no perfectos (revisión manual)

- **#6 GraphRAG (posición 5):** "GraphRAG" designa tanto una familia de métodos como el paper de Microsoft
  (*From Local to Global*). Las revisiones sobre Graph RAG quedaron por encima y la respuesta explica la familia
  de métodos. Es una ambigüedad de la pregunta más que un fallo.
- **#10 WebArena (posición 3):** versiones más recientes (WebArena-Pro, VisualWebArena) quedan por encima del
  original, pero la respuesta cita el original y coincide con su resumen.
- **#16 Self-RAG vs. Corrective RAG (posición 2):** los dos papers ocupan los lugares 1 y 2; la métrica toma el
  peor de los dos, así que en la práctica la recuperación es perfecta.
- **#26 Datasets de Self-RAG:** fallo real de recuperación. Los fragmentos recuperados no contienen los nombres de
  los datasets (están en la sección de experimentos) y el bot responde con generalidades, sin inventar. Una mejora
  posible es recuperar más fragmentos (top-8) o combinar con búsqueda por palabras clave (BM25).
- **Cifras con coma decimal:** el bot escribe "0,168"; la comprobación automática se corrigió para aceptarlo.

## Limitaciones de la evaluación

- **El juez es indulgente:** calificó con 5 la fidelidad y la relevancia de las 20 respuestas, incluida la #26,
  que no contesta lo que se preguntó. Es un modelo de la misma familia que el que responde, así que sus notas son
  una referencia optimista y deben contrastarse con revisión manual.
- **Conjunto pequeño:** 26 preguntas escritas por el autor. Sirven para comprobar el comportamiento, no para
  estimar el rendimiento general.
- **Coincidencia por título:** la recuperación se mide buscando el título esperado entre los 5 primeros, lo que no
  premia otros papers igualmente útiles.
