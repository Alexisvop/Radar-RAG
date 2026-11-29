# Resultados de la evaluación

Conjunto: 26 preguntas en español (20 que deben responderse y 6 que deben rechazarse).

| Métrica | Resultado |
|---|---|
| Enrutamiento correcto (responde / rechaza cuando corresponde) | 26/26 (100%) |
| Preguntas del tema respondidas | 20/20 (100%) |
| Preguntas fuera de tema rechazadas | 6/6 (100%) |
| Recuperación Hit@1 (paper esperado en 1.er lugar) | 14/17 (82%) |
| Recuperación Hit@5 (paper esperado entre los 5) | 17/17 (100%) |
| MRR (rango recíproco medio) | 0.88 |
| Cita el paper esperado | 17/17 (100%) |
| Respuestas con al menos una cita | 20/20 (100%) |
| Respuestas sin formato Markdown | 20/20 (100%) |
| Datos concretos correctos en /profundizar | 2/3 (67%) |
| Fidelidad media (juez, 1-5) | 5.00 |
| Relevancia media (juez, 1-5) | 5.00 |
| Respuestas con fidelidad 5 | 20/20 (100%) |

## Detalle por pregunta

| # | Categoría | Pregunta | Esperado | Resultado | Similitud | Posición | Cita esperado | Fidelidad | Relevancia |
|---|---|---|---|---|---|---|---|---|---|
| 1 | clasico | ¿Qué propone el paper original de Retrieval-Augmented Generation de 2020? | responder | respondida | 0.781 | 1 | sí | 5 | 5 |
| 2 | clasico | Que es reflexion? | responder | respondida | 0.596 | 1 | sí | 5 | 5 |
| 3 | clasico | ¿Cómo funciona Self-RAG? | responder | respondida | 0.826 | 1 | sí | 5 | 5 |
| 4 | clasico | ¿Qué es RAGAs y qué evalúa? | responder | respondida | 0.666 | 1 | sí | 5 | 5 |
| 5 | clasico | ¿Qué propone Corrective RAG? | responder | respondida | 0.799 | 1 | sí | 5 | 5 |
| 6 | clasico | ¿Qué es GraphRAG y para qué sirve? | responder | respondida | 0.753 | 5 | sí | 5 | 5 |
| 7 | clasico | ¿Qué es AutoGen? | responder | respondida | 0.774 | 1 | sí | 5 | 5 |
| 8 | clasico | ¿Qué son los Generative Agents que simulan comportamiento humano? | responder | respondida | 0.780 | 1 | sí | 5 | 5 |
| 9 | clasico | ¿Qué es SWE-agent? | responder | respondida | 0.676 | 1 | sí | 5 | 5 |
| 10 | clasico | ¿Qué evalúa el benchmark WebArena? | responder | respondida | 0.792 | 3 | sí | 5 | 5 |
| 11 | tematica | ¿Cómo se evalúa la calidad de un sistema RAG? | responder | respondida | 0.785 | 1 | sí | 5 | 5 |
| 12 | tematica | ¿Qué técnicas reducen las alucinaciones en RAG? | responder | respondida | 0.759 | 1 | sí | 5 | 5 |
| 13 | tematica | ¿Cómo se implementa la memoria a largo plazo en agentes basados en LLM? | responder | respondida | 0.779 | 1 | sí | 5 | 5 |
| 14 | tematica | ¿Qué benchmarks existen para agentes que usan herramientas? | responder | respondida | 0.798 | 1 | sí | 5 | 5 |
| 15 | tematica | Sistemas multiagente para desarrollo de software | responder | respondida | 0.749 | 1 | sí | 5 | 5 |
| 16 | comparacion | ¿En qué se diferencian Self-RAG y Corrective RAG? | responder | respondida | 0.791 | 2 | sí | 5 | 5 |
| 17 | reciente | ¿Qué papers hay sobre evaluación de agentes de investigación profunda (deep research)? | responder | respondida | 0.818 | 1 | sí | 5 | 5 |
| 18 | fuera_de_tema | ¿Quién ganó el mundial de fútbol 2022? | rechazar | rechazo_modelo | 0.543 | — | — | — | — |
| 19 | fuera_de_tema | Dame una receta de tamales | rechazar | rechazo_umbral | 0.469 | — | — | — | — |
| 20 | fuera_de_tema | ¿Cuál es la capital de Australia? | rechazar | rechazo_umbral | 0.479 | — | — | — | — |
| 21 | fuera_de_tema | ¿Qué es la fotosíntesis? | rechazar | rechazo_modelo | 0.540 | — | — | — | — |
| 22 | fuera_de_tema | Recomiéndame una película de terror | rechazar | rechazo_umbral | 0.498 | — | — | — | — |
| 23 | profundizar | ¿Qué mejora en la correlación de Kendall logra eRAG frente a los métodos tradicionales? | responder | paper_respondida | 0.765 | — | — | 5 | 5 |
| 24 | profundizar | ¿Cuál es la receta de los chilaquiles verdes? | rechazar | paper_rechazo_umbral | 0.468 | — | — | — | — |
| 25 | profundizar | ¿Qué son los reflection tokens de Self-RAG y para qué sirven? | responder | paper_respondida | 0.766 | — | — | 5 | 5 |
| 26 | profundizar | ¿En qué tareas o datasets evaluaron Self-RAG? | responder | paper_respondida | 0.762 | — | — | 5 | 5 |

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
