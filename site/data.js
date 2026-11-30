// Datos reales de eval/resultados_crudos.json y eval/RESULTADOS.md (generado).
window.RADAR = {
 "demo": [
  {
   "id": 3,
   "q": "¿Cómo funciona Self-RAG?",
   "best": 0.826,
   "byName": true,
   "res": "respondida",
   "papers": [
    {
     "n": 1,
     "t": "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection",
     "a": "2310.11511",
     "s": 0.826
    },
    {
     "n": 2,
     "t": "Corrective Retrieval Augmented Generation",
     "a": "2401.15884",
     "s": 0.771
    },
    {
     "n": 3,
     "t": "Lift Yourself Up: Retrieval-augmented Text Generation with Self Memory",
     "a": "2305.02437",
     "s": 0.756
    },
    {
     "n": 4,
     "t": "Long-Context LLMs Meet RAG: Overcoming Challenges for Long Inputs in RAG",
     "a": "2410.05983",
     "s": 0.753
    },
    {
     "n": 5,
     "t": "Retrieval Augmented Generation or Long-Context LLMs? A Comprehensive Study and Hybrid Approach",
     "a": "2407.16833",
     "s": 0.75
    }
   ],
   "cited": "1",
   "msg": "Según <a href=\"https://arxiv.org/abs/2310.11511\">[1]</a>, Self-RAG es un marco que mejora la calidad y la veracidad de los modelos de lenguaje grande mediante la recuperación y la autorreflexión. Los autores de <a href=\"https://arxiv.org/abs/2310.11511\">[1]</a> explican que este enfoque entrena a un modelo para que recupere fragmentos de manera adaptativa y bajo demanda. Asimismo, el sistema genera y evalúa dichos fragmentos y sus propias respuestas utilizando tokens especiales llamados tokens de reflexión <a href=\"https://arxiv.org/abs/2310.11511\">[1]</a>. Dicha generación de tokens de reflexión hace que el modelo sea controlable durante la fase de inferencia, permitiendo adaptar su comportamiento a diversos requisitos de las tareas <a href=\"https://arxiv.org/abs/2310.11511\">[1]</a>."
  },
  {
   "id": 2,
   "q": "Que es reflexion?",
   "best": 0.596,
   "byName": true,
   "res": "respondida",
   "papers": [
    {
     "n": 1,
     "t": "Reflexion: language agents with verbal reinforcement learning",
     "a": "2303.11366",
     "s": 0.596
    },
    {
     "n": 2,
     "t": "Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection",
     "a": "2310.11511",
     "s": 0.566
    },
    {
     "n": 3,
     "t": "Recursive Introspection: Teaching Language Model Agents How to Self-Improve",
     "a": "2407.18219",
     "s": 0.541
    },
    {
     "n": 4,
     "t": "In Prospect and Retrospect: Reflective Memory Management for Long-term Personalized Dialogue Agents",
     "a": "2503.08026",
     "s": 0.531
    },
    {
     "n": 5,
     "t": "Reflection Is Not Always Worth It: Budgeted Reflection Allocation for Recommendation Agents",
     "a": "2611.19847",
     "s": 0.53
    }
   ],
   "cited": "1,2,4",
   "msg": "Según <a href=\"https://arxiv.org/abs/2303.11366\">[1]</a>, la reflexión es un proceso mediante el cual los agentes de lenguaje verbalizan retroalimentación sobre sus tareas y mantienen texto reflexivo en una memoria episódica para mejorar la toma de decisiones. Por otro lado, <a href=\"https://arxiv.org/abs/2310.11511\">[2]</a> describe la autorreflexión como el uso de tokens especiales que permiten a los modelos evaluar los pasajes recuperados y sus propias generaciones. Asimismo, <a href=\"https://arxiv.org/abs/2503.08026\">[4]</a> integra reflexiones prospectivas y retrospectivas para gestionar la memoria en agentes de diálogo de largo plazo."
  },
  {
   "id": 18,
   "q": "¿Quién ganó el mundial de fútbol 2022?",
   "best": 0.543,
   "byName": false,
   "res": "rechazo_modelo",
   "papers": [
    {
     "n": 1,
     "t": "War and Peace (WarAgent): Large Language Model-based Multi-Agent Simulation of World Wars",
     "a": "2311.17227",
     "s": 0.543
    },
    {
     "n": 2,
     "t": "Large Language Models or AI Agents for English to Arabic Translation? An assessment on WikiEn-Ar190",
     "a": "2611.24588",
     "s": 0.534
    },
    {
     "n": 3,
     "t": "ChatEval: Towards Better LLM-based Evaluators through Multi-Agent Debate",
     "a": "2308.07201",
     "s": 0.524
    },
    {
     "n": 4,
     "t": "VMSA: Video Memory Skill Agent for Long Video Understanding",
     "a": "2611.27381",
     "s": 0.523
    },
    {
     "n": 5,
     "t": "A Design Space for Data Agents: Insights from KDD Cup 2026",
     "a": "2611.28970",
     "s": 0.523
    }
   ],
   "cited": "",
   "msg": "No encontré esto en los papers de mi biblioteca. Si quieres, lo busco en la web (respuesta no verificada)."
  },
  {
   "id": 19,
   "q": "Dame una receta de tamales",
   "best": 0.469,
   "byName": false,
   "res": "rechazo_umbral",
   "papers": [
    {
     "n": 1,
     "t": "A Matrix with Steps: An Episodic and Procedural Memory Method for Tool-Using Agents and Robots",
     "a": "2611.20230",
     "s": 0.469
    },
    {
     "n": 2,
     "t": "SMART-LLM: Smart Multi-Agent Robot Task Planning using Large Language Models",
     "a": "2309.10062",
     "s": 0.464
    },
    {
     "n": 3,
     "t": "A$^3$: Adaptive Audio Agent Framework for Collaborative Edge Computing",
     "a": "2611.18064",
     "s": 0.461
    },
    {
     "n": 4,
     "t": "Efficient Video Retrieval Augmented Generation via Token Allocation",
     "a": "2611.32938",
     "s": 0.459
    },
    {
     "n": 5,
     "t": "Editable Scene Simulation for Autonomous Driving via Collaborative LLM-Agents",
     "a": "2402.05746",
     "s": 0.458
    }
   ],
   "cited": "",
   "msg": "No encontré papers sobre eso en mi biblioteca. Si quieres, lo busco en la web (respuesta no verificada)."
  }
 ],
 "rows": [
  {
   "id": 1,
   "cat": "clasico",
   "q": "¿Qué propone el paper original de Retrieval-Augmented Generation de 2020?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.781,
   "pos": "1"
  },
  {
   "id": 2,
   "cat": "clasico",
   "q": "Que es reflexion?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.596,
   "pos": "1"
  },
  {
   "id": 3,
   "cat": "clasico",
   "q": "¿Cómo funciona Self-RAG?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.826,
   "pos": "1"
  },
  {
   "id": 4,
   "cat": "clasico",
   "q": "¿Qué es RAGAs y qué evalúa?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.666,
   "pos": "1"
  },
  {
   "id": 5,
   "cat": "clasico",
   "q": "¿Qué propone Corrective RAG?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.799,
   "pos": "1"
  },
  {
   "id": 6,
   "cat": "clasico",
   "q": "¿Qué es GraphRAG y para qué sirve?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.753,
   "pos": "5"
  },
  {
   "id": 7,
   "cat": "clasico",
   "q": "¿Qué es AutoGen?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.774,
   "pos": "1"
  },
  {
   "id": 8,
   "cat": "clasico",
   "q": "¿Qué son los Generative Agents que simulan comportamiento humano?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.78,
   "pos": "1"
  },
  {
   "id": 9,
   "cat": "clasico",
   "q": "¿Qué es SWE-agent?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.676,
   "pos": "1"
  },
  {
   "id": 10,
   "cat": "clasico",
   "q": "¿Qué evalúa el benchmark WebArena?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.792,
   "pos": "3"
  },
  {
   "id": 11,
   "cat": "tematica",
   "q": "¿Cómo se evalúa la calidad de un sistema RAG?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.785,
   "pos": "1"
  },
  {
   "id": 12,
   "cat": "tematica",
   "q": "¿Qué técnicas reducen las alucinaciones en RAG?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.759,
   "pos": "1"
  },
  {
   "id": 13,
   "cat": "tematica",
   "q": "¿Cómo se implementa la memoria a largo plazo en agentes basados en LLM?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.779,
   "pos": "1"
  },
  {
   "id": 14,
   "cat": "tematica",
   "q": "¿Qué benchmarks existen para agentes que usan herramientas?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.798,
   "pos": "1"
  },
  {
   "id": 15,
   "cat": "tematica",
   "q": "Sistemas multiagente para desarrollo de software",
   "exp": "responder",
   "res": "respondida",
   "s": 0.749,
   "pos": "1"
  },
  {
   "id": 16,
   "cat": "comparacion",
   "q": "¿En qué se diferencian Self-RAG y Corrective RAG?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.791,
   "pos": "2"
  },
  {
   "id": 17,
   "cat": "reciente",
   "q": "¿Qué papers hay sobre evaluación de agentes de investigación profunda (deep research)?",
   "exp": "responder",
   "res": "respondida",
   "s": 0.818,
   "pos": "1"
  },
  {
   "id": 18,
   "cat": "fuera_de_tema",
   "q": "¿Quién ganó el mundial de fútbol 2022?",
   "exp": "rechazar",
   "res": "rechazo_modelo",
   "s": 0.543,
   "pos": "—"
  },
  {
   "id": 19,
   "cat": "fuera_de_tema",
   "q": "Dame una receta de tamales",
   "exp": "rechazar",
   "res": "rechazo_umbral",
   "s": 0.469,
   "pos": "—"
  },
  {
   "id": 20,
   "cat": "fuera_de_tema",
   "q": "¿Cuál es la capital de Australia?",
   "exp": "rechazar",
   "res": "rechazo_umbral",
   "s": 0.479,
   "pos": "—"
  },
  {
   "id": 21,
   "cat": "fuera_de_tema",
   "q": "¿Qué es la fotosíntesis?",
   "exp": "rechazar",
   "res": "rechazo_modelo",
   "s": 0.54,
   "pos": "—"
  },
  {
   "id": 22,
   "cat": "fuera_de_tema",
   "q": "Recomiéndame una película de terror",
   "exp": "rechazar",
   "res": "rechazo_umbral",
   "s": 0.498,
   "pos": "—"
  },
  {
   "id": 23,
   "cat": "profundizar",
   "q": "¿Qué mejora en la correlación de Kendall logra eRAG frente a los métodos tradicionales?",
   "exp": "responder",
   "res": "paper_respondida",
   "s": 0.765,
   "pos": "—"
  },
  {
   "id": 24,
   "cat": "profundizar",
   "q": "¿Cuál es la receta de los chilaquiles verdes?",
   "exp": "rechazar",
   "res": "paper_rechazo_umbral",
   "s": 0.468,
   "pos": "—"
  },
  {
   "id": 25,
   "cat": "profundizar",
   "q": "¿Qué son los reflection tokens de Self-RAG y para qué sirven?",
   "exp": "responder",
   "res": "paper_respondida",
   "s": 0.766,
   "pos": "—"
  },
  {
   "id": 26,
   "cat": "profundizar",
   "q": "¿En qué tareas o datasets evaluaron Self-RAG?",
   "exp": "responder",
   "res": "paper_respondida",
   "s": 0.762,
   "pos": "—"
  }
 ]
};
