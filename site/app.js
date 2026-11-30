(() => {
  "use strict";
  const MAG = '<svg class="sym" viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.8" cy="6.8" r="4.6"/><path d="m10.3 10.3 4 4"/></svg>';
  const D = window.RADAR;
  const THR = 0.52, LO = 0.44, STEP = 0.04, NCELLS = 11;

  const T = {
    es: {
      "doc.title": "Radar RAG · Un bot que responde con citas o no responde",
      skip: "Saltar a la demo",
      "f.project": "Proyecto", "f.course": "Curso", "f.courseV": "Inteligencia Artificial · FI UNAM · 2027-1",
      "f.sections": "Secciones", "f.lang": "Idioma", "f.repo": "Repositorio",
      "nav.demo": "Demo", "nav.eval": "Evaluación", "nav.annex": "Telegram", "nav.how": "Cómo funciona", "nav.stack": "Stack",
      "hero.title": "Responde con citas. Si no sabe, no responde.",
      "hero.lede": "Un bot de Telegram que responde en español preguntas sobre investigación en <b>RAG y agentes de IA</b>. Cada afirmación cita uno de los <b>1,210 papers</b> de su biblioteca, con enlace a arXiv.",
      "cta.repo": "Ver el código en GitHub", "cta.how": "Cómo funciona",
      "hero.legend": "La demo usa preguntas y resultados <b>reales</b> de la evaluación. Cada fila marca la similitud del paper con la pregunta; la línea es el umbral <b>0.52</b>.",
      "exam.title": "Pregunta", "exam.demoTitle": "Demo con preguntas de la evaluación", "exam.papers": "Papers recuperados", "exam.sim": "Similitud",
      "exam.decision": "Decisión", "exam.answer": "Responde", "exam.refuse": "Rechaza", "exam.reply": "Respuesta del bot",
      "exam.thr": "umbral 0.52",
      "exam.web": "Ofrece buscar en la web (respuesta no verificada)", "exam.more": "Leer la respuesta completa",
      "eval.title": "Cómo contestó las 26 preguntas de la evaluación",
      "eval.lede": "Preguntas en español sobre papers clásicos, temas, comparaciones, preguntas fuera de tema y preguntas sobre el texto completo. Cada fila es una pregunta; pasa el cursor o tócala para leerla.",
      "eval.colRoute": "Responde · Rechaza", "eval.colPos": "Posición del paper", "eval.colSim": "Sim.",
      "eval.reading": "Lectura", "eval.tally": "Hoja de cotejo",
      "m.route": "Enrutamiento correcto (responde / rechaza)", "m.hit1": "Paper esperado en 1.er lugar (Hit@1)",
      "m.hit5": "Paper esperado entre los 5 (Hit@5)", "m.mrr": "Rango recíproco medio (MRR)",
      "m.cites": "Cita el paper esperado", "m.facts": "Datos exactos en /profundizar", "m.lat": "Latencia mediana en uso real",
      "eval.note": "Un juez LLM dio 5/5 de fidelidad a todo, incluida una respuesta que no contestaba la pregunta, así que sus notas se tratan como optimistas y se revisaron a mano. El conjunto es pequeño y lo escribió el autor.",
      "eval.link": "Resultados completos",
      "annex.title": "Lo que ves en Telegram",
      "annex.lede": "Capturas reales del bot. Es privado: solo responde a los chats autorizados, por eso aquí no hay demo en vivo.",
      "annex.a": `Respuesta citada: cada afirmación lleva su <b>[n]</b>, al final van las fuentes y un botón ${MAG} por paper.`,
      "annex.b": "<b>/profundizar</b> descarga el PDF y responde desde sus fragmentos, citados como <b>[F#]</b>.",
      "annex.c": "<b>/fuentes on</b> muestra los papers recuperados y su similitud.",
      "annex.d": "Fuera de tema: rechaza y ofrece buscar en la web, marcando la respuesta como <b>no verificada</b>.",
      "how.title": "Cómo responde una pregunta",
      "how.lede": "El orden importa: el rechazo ocurre antes de llamar al modelo.",
      "how.1": "Telegram entrega el mensaje a <b>n8n</b> por un túnel HTTPS de cloudflared. Los chats que no están autorizados solo reciben su ID.",
      "how.2": "La pregunta se convierte en un vector con <b>gemini-embedding-2</b> y se buscan los 5 papers más parecidos en <b>Qdrant</b>.",
      "how.3": "Si la mejor similitud no llega a <b>0.52</b> (y ningún nombre de paper coincide), rechaza en ese momento y ofrece buscar en la web. <b>No llama al modelo.</b>",
      "how.4": "Si pasa, los títulos, años, venues y resúmenes de los 5 papers van a <b>gemini-3.5-flash-lite</b>, que debe citarlos como <b>[P#]</b> o rechazar.",
      "how.5": `Las citas se convierten en enlaces a arXiv, una lista de fuentes y un botón ${MAG} por paper citado.`,
      "how.6": "La consulta, las puntuaciones, el resultado y la latencia se registran en <b>Google Sheets</b>.",
      "how.aside": "En modo <b>/profundizar</b> los pasos 2 a 4 usan la colección <b>fulltext</b>, filtrada al paper activo, con umbral 0.55. Indexar un paper nuevo tarda entre 34 y 55 s; después queda en caché.",
      "stack.title": "Todo con planes gratuitos",
      "stack.lede": "La tarea pedía integrar una plataforma de automatización, un LLM, una base de datos u hoja de cálculo y una red social.",
      "stack.req": "Requisito", "stack.tool": "Herramienta", "stack.r1": "Automatización", "stack.r2": "LLM",
      "stack.r3": "Base de datos / hoja", "stack.r4": "Red social", "stack.r5": "Extras", "stack.docker": "en Docker",
      "stack.lib": "papers en la biblioteca: <b>810</b> recientes de arXiv (cs.CL, cs.AI, cs.IR sobre RAG o agentes) y <b>400</b> muy citados desde 2020, de Semantic Scholar y OpenAlex.",
      "stack.w2": "El workflow del bot (W2) en n8n.",
      "stack.log": "Cada consulta queda registrada en Google Sheets (los chat_id están difuminados).",
      "obs.title": "Observaciones",
      "obs.1": "El conjunto de prueba es pequeño (26 preguntas) y lo escribió el autor: muestra el comportamiento, no el rendimiento general.",
      "obs.2": "Los fallos de Hit@1 vienen de nombres ambiguos o con varias versiones (GraphRAG, WebArena).",
      "obs.3": "La URL del túnel cambia con cada reinicio; hay que volver a ejecutar el script del túnel.",
      "obs.4": "Las cuotas gratuitas (15 peticiones por minuto) limitan el uso simultáneo.",
      "close.title": "El código, los workflows y la evaluación están en el repositorio.",
      "close.note": "Incluye las instrucciones para montarlo con Docker. Licencia MIT.",
      foot: "Radar RAG · Proyecto final de Inteligencia Artificial · Facultad de Ingeniería, UNAM · 2027-1",
      tabs: { 3: "Self-RAG", 2: "Reflexion", 18: "Mundial 2022", 19: "Tamales" },
      reason: {
        respondida: (s) => `Mejor similitud ${s} ≥ 0.52: el modelo recibe los 5 papers y responde citándolos.`,
        byName: " El nombre del paper también aparece en la pregunta.",
        rechazo_modelo: (s) => `Mejor similitud ${s} ≥ 0.52, así que pasa al modelo; pero ningún paper trata el tema y el modelo rechaza.`,
        rechazo_umbral: (s) => `Mejor similitud ${s} < 0.52: rechaza sin llamar al modelo.`,
      },
      cat: { clasico: "clásico", tematica: "temática", comparacion: "comparación", reciente: "reciente", fuera_de_tema: "fuera de tema", profundizar: "/profundizar" },
      res: { respondida: "respondida", rechazo_umbral: "rechazada por umbral", rechazo_modelo: "rechazada por el modelo", paper_respondida: "respondida con el texto completo", paper_rechazo_umbral: "rechazada (texto completo)" },
      pos: (p) => `paper esperado en ${p}.º lugar`,
      sim: "similitud",
      rowAria: (n, r, s) => `Pregunta ${n}: ${r}, similitud ${s}`,
      paperAria: (n, s) => `Paper ${n}, similitud ${s}`,
    },
    en: {
      "doc.title": "Radar RAG · A bot that answers with citations, or not at all",
      skip: "Skip to the demo",
      "f.project": "Project", "f.course": "Course", "f.courseV": "Artificial Intelligence · FI UNAM · 2027-1",
      "f.sections": "Sections", "f.lang": "Language", "f.repo": "Repository",
      "nav.demo": "Demo", "nav.eval": "Evaluation", "nav.annex": "Telegram", "nav.how": "How it works", "nav.stack": "Stack",
      "hero.title": "It answers with citations. If it doesn’t know, it says so.",
      "hero.lede": "A Telegram bot that answers questions about <b>RAG and AI agents research</b> in Spanish. Every claim cites one of the <b>1,210 papers</b> in its library, with a link to arXiv.",
      "cta.repo": "View the code on GitHub", "cta.how": "How it works",
      "hero.legend": "The demo uses <b>real</b> questions and results from the evaluation. Each row marks how similar the paper is to the question; the line is the <b>0.52</b> threshold.",
      "exam.title": "Question", "exam.demoTitle": "Demo with evaluation questions", "exam.papers": "Retrieved papers", "exam.sim": "Similarity",
      "exam.decision": "Decision", "exam.answer": "Answers", "exam.refuse": "Refuses", "exam.reply": "Bot reply (original, in Spanish)",
      "exam.thr": "threshold 0.52",
      "exam.web": "Offers a web search (answer marked as not verified)", "exam.more": "Read the full reply",
      "eval.title": "How it answered the 26 evaluation questions",
      "eval.lede": "Spanish questions about classic papers, topics, comparisons, off-topic questions and full-text questions. Each row is one question; hover or tap it to read it.",
      "eval.colRoute": "Answers · Refuses", "eval.colPos": "Paper rank", "eval.colSim": "Sim.",
      "eval.reading": "Reading", "eval.tally": "Score sheet",
      "m.route": "Correct routing (answer / refuse)", "m.hit1": "Expected paper ranked first (Hit@1)",
      "m.hit5": "Expected paper in the top 5 (Hit@5)", "m.mrr": "Mean reciprocal rank (MRR)",
      "m.cites": "Cites the expected paper", "m.facts": "Specific facts in /profundizar", "m.lat": "Median latency in real use",
      "eval.note": "An LLM judge gave 5/5 faithfulness to everything, including an answer that missed the question, so its scores are treated as optimistic and were checked by hand. The set is small and was written by the author.",
      "eval.link": "Full results",
      "annex.title": "What you see in Telegram",
      "annex.lede": "Real screenshots of the bot. It is private and only answers allow-listed chats, so there is no live demo here.",
      "annex.a": `Cited answer: every claim carries its <b>[n]</b>, followed by the sources and one ${MAG} button per paper.`,
      "annex.b": "<b>/profundizar</b> downloads the PDF and answers from its chunks, cited as <b>[F#]</b>.",
      "annex.c": "<b>/fuentes on</b> shows the retrieved papers and their similarity.",
      "annex.d": "Off-topic: it refuses and offers a web search, marking the answer as <b>not verified</b>.",
      "how.title": "How a question is answered",
      "how.lede": "The order matters: refusal happens before the model is called.",
      "how.1": "Telegram delivers the message to <b>n8n</b> through a cloudflared HTTPS tunnel. Chats outside the allow-list only get their chat ID back.",
      "how.2": "The question is embedded with <b>gemini-embedding-2</b> and the 5 most similar papers are retrieved from <b>Qdrant</b>.",
      "how.3": "If the best similarity is below <b>0.52</b> (and no paper name matches), it refuses right away and offers a web search. <b>The model is never called.</b>",
      "how.4": "Otherwise, the titles, years, venues and abstracts of the 5 papers go to <b>gemini-3.5-flash-lite</b>, which must cite them as <b>[P#]</b> or refuse.",
      "how.5": `Citations become arXiv links, a source list and one ${MAG} button per cited paper.`,
      "how.6": "The query, scores, result and latency are logged to <b>Google Sheets</b>.",
      "how.aside": "In <b>/profundizar</b> mode, steps 2–4 run against the <b>fulltext</b> collection, filtered to the active paper, with a 0.55 threshold. Indexing a new paper takes 34–55 s; after that it is cached.",
      "stack.title": "All on free tiers",
      "stack.lede": "The assignment required integrating an automation platform, an LLM, a database or spreadsheet, and a social network.",
      "stack.req": "Requirement", "stack.tool": "Tool", "stack.r1": "Automation", "stack.r2": "LLM",
      "stack.r3": "Database / spreadsheet", "stack.r4": "Social network", "stack.r5": "Extras", "stack.docker": "in Docker",
      "stack.lib": "papers in the library: <b>810</b> recent arXiv papers (cs.CL, cs.AI, cs.IR on RAG or agents) and <b>400</b> highly cited works since 2020 from Semantic Scholar and OpenAlex.",
      "stack.w2": "The bot workflow (W2) in n8n.",
      "stack.log": "Every query is logged in Google Sheets (chat IDs are blurred).",
      "obs.title": "Remarks",
      "obs.1": "The test set is small (26 questions) and written by the author: it shows behaviour, not general performance.",
      "obs.2": "Hit@1 misses come from ambiguous or versioned names (GraphRAG, WebArena).",
      "obs.3": "The tunnel URL changes on every restart, so the tunnel script has to be run again.",
      "obs.4": "Free quotas (15 requests per minute) limit concurrent use.",
      "close.title": "The code, the workflows and the evaluation are in the repository.",
      "close.note": "Includes instructions to run it with Docker. MIT license.",
      foot: "Radar RAG · Final project, Artificial Intelligence · Facultad de Ingeniería, UNAM · 2027-1",
      tabs: { 3: "Self-RAG", 2: "Reflexion", 18: "World Cup 2022", 19: "Tamales" },
      reason: {
        respondida: (s) => `Best similarity ${s} ≥ 0.52: the model gets the 5 papers and answers citing them.`,
        byName: " The paper’s name also appears in the question.",
        rechazo_modelo: (s) => `Best similarity ${s} ≥ 0.52, so it reaches the model; but no paper covers the topic and the model refuses.`,
        rechazo_umbral: (s) => `Best similarity ${s} < 0.52: it refuses without calling the model.`,
      },
      cat: { clasico: "classic", tematica: "topic", comparacion: "comparison", reciente: "recent", fuera_de_tema: "off-topic", profundizar: "/profundizar" },
      res: { respondida: "answered", rechazo_umbral: "refused (threshold)", rechazo_modelo: "refused by the model", paper_respondida: "answered from the full text", paper_rechazo_umbral: "refused (full text)" },
      pos: (p) => `expected paper ranked #${p}`,
      sim: "similarity",
      rowAria: (n, r, s) => `Question ${n}: ${r}, similarity ${s}`,
      paperAria: (n, s) => `Paper ${n}, similarity ${s}`,
    },
  };

  let lang = "es";
  let current = 0;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => n.toFixed(3);
  const pad = (n) => String(n).padStart(2, "0");
  const t = () => T[lang];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Ola con huecos decrecientes (no uniforme): la fila más parecida llega primero
  // y la decisión cae justo antes de que termine la última, como causa → efecto.
  const DELAYS = reduced ? [0, 0, 0, 0, 0] : [0, 60, 105, 140, 165];
  const DECISION_AT = reduced ? 0 : 230;

  /* ---- Escala ---- */
  const scale = $(".scale");
  for (let i = 0; i < NCELLS; i++) {
    const s = document.createElement("span");
    s.textContent = "." + Math.round((LO + i * STEP) * 100);
    scale.append(s);
  }
  const thr = document.createElement("span");
  thr.className = "thr";
  scale.append(thr);

  const cellOf = (s) => Math.max(0, Math.min(NCELLS - 1, Math.floor((s - LO + 1e-9) / STEP)));
  const density = (s) => (0.55 + Math.max(0, Math.min(1, (s - LO) / 0.42)) * 0.45).toFixed(2);

  /* ---- Pestañas ---- */
  const tabs = $(".tabs");
  D.demo.forEach((q, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.setAttribute("role", "tab");
    b.id = "tab-" + q.id;
    b.setAttribute("aria-controls", "exam-panel");
    b.innerHTML = `<span class="o" aria-hidden="true"></span><span class="tab-t"></span>`;
    b.addEventListener("click", () => select(i, true));
    tabs.append(b);
  });
  tabs.addEventListener("keydown", (e) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const n = D.demo.length;
    const i = e.key === "Home" ? 0 : e.key === "End" ? n - 1 : (current + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    select(i, true);
    tabs.children[i].focus();
  });

  /* ---- Render de una pregunta ---- */
  function render(animate) {
    const q = D.demo[current];
    $$(".tab").forEach((b, i) => {
      b.setAttribute("aria-selected", String(i === current));
      b.tabIndex = i === current ? 0 : -1;
    });
    $("#exam-panel").setAttribute("aria-labelledby", "tab-" + q.id);
    $("#q-text").textContent = q.q;
    $("#q-num").textContent = pad(q.id);

    const rows = $("#rows");
    rows.innerHTML = "";
    q.papers.forEach((p, i) => {
      const li = document.createElement("li");
      li.className = "row" + (p.s < THR ? " is-below" : "");
      li.dataset.n = p.n;
      li.setAttribute("aria-label", t().paperAria(p.n, fmt(p.s)));
      const c = cellOf(p.s);
      let cells = "";
      for (let k = 0; k < NCELLS; k++) {
        cells += k === c
          ? `<span class="o" data-mark style="--density:${density(p.s)};--d:${animate ? DELAYS[i] ?? 165 : 0}ms"></span>`
          : `<span class="o"></span>`;
      }
      const title = p.a ? `<a href="https://arxiv.org/abs/${p.a}" target="_blank" rel="noopener">${esc(p.t)}</a>` : esc(p.t);
      li.innerHTML = `<span class="row-t"><span class="row-n">[${p.n}]</span><span class="row-title" lang="en" title="${esc(p.t)}">${title}</span></span><span class="cells" aria-hidden="true">${cells}</span><span class="row-s">${fmt(p.s)}</span>`;
      rows.append(li);
    });

    const answered = q.res === "respondida";
    const decision = $(".decision");
    decision.classList.add("is-reset");
    $$(".dec").forEach((d) => {
      const on = (d.dataset.dec === "answer") === answered;
      d.classList.remove("is-on");
      d.style.setProperty("--d", animate ? DECISION_AT + "ms" : "0ms");
      d.querySelector(".o").style.setProperty("--d", animate ? DECISION_AT + "ms" : "0ms");
      d.dataset.on = on ? "1" : "";
    });
    void decision.offsetWidth;
    decision.classList.remove("is-reset");

    renderReason();

    const reply = $("#reply");
    reply.innerHTML = q.msg;
    // respuestas largas: 4 líneas en móvil, con opción de leer el resto
    reply.classList.toggle("is-clamped", q.msg.length > 320);
    $("#reply-more").setAttribute("aria-expanded", "false");
    $$("a", reply).forEach((a) => {
      a.target = "_blank";
      a.rel = "noopener";
      const m = a.textContent.match(/^\[(\d+)\]$/);
      if (m) a.dataset.n = m[1];
    });
    if (!answered) {
      const w = document.createElement("span");
      w.className = "reply-web";
      w.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2"/><path d="M1.8 8h12.4M8 1.8c1.8 1.7 2.7 3.8 2.7 6.2S9.8 12.5 8 14.2C6.2 12.5 5.3 10.4 5.3 8S6.2 3.5 8 1.8Z"/></svg><span>${t()["exam.web"]}</span>`;
      reply.append(document.createElement("br"), w);
    }

    const on = () => {
      $$("[data-mark]", rows).forEach((o) => o.classList.add("is-on"));
      $$(".dec").forEach((d) => d.dataset.on && d.classList.add("is-on"));
    };
    if (animate && !reduced) requestAnimationFrame(() => requestAnimationFrame(on));
    else on();
  }

  function renderReason() {
    const q = D.demo[current];
    const r = t().reason;
    let s = q.res === "respondida" ? r.respondida(fmt(q.best)) : q.res === "rechazo_modelo" ? r.rechazo_modelo(fmt(q.best)) : r.rechazo_umbral(fmt(q.best));
    if (q.res === "respondida" && q.byName) s += r.byName;
    $("#reason").textContent = s;
  }

  function select(i, animate) {
    current = i;
    render(animate);
  }

  $("#reply-more").addEventListener("click", (e) => {
    $("#reply").classList.remove("is-clamped");
    e.currentTarget.setAttribute("aria-expanded", "true");
  });

  /* Linaje: cita [n] ↔ fila del paper */
  const reply = $("#reply");
  const hl = (n, on) => {
    $$(`.row[data-n="${n}"]`).forEach((r) => r.classList.toggle("is-hl", on));
    $$(`#reply a[data-n="${n}"]`).forEach((a) => a.classList.toggle("is-hl", on));
  };
  ["mouseover", "focusin"].forEach((ev) => reply.addEventListener(ev, (e) => { const a = e.target.closest("a[data-n]"); if (a) hl(a.dataset.n, true); }));
  ["mouseout", "focusout"].forEach((ev) => reply.addEventListener(ev, (e) => { const a = e.target.closest("a[data-n]"); if (a) hl(a.dataset.n, false); }));
  const rowsEl = $("#rows");
  rowsEl.addEventListener("mouseover", (e) => { const r = e.target.closest(".row"); if (r) hl(r.dataset.n, true); });
  rowsEl.addEventListener("mouseout", (e) => { const r = e.target.closest(".row"); if (r) hl(r.dataset.n, false); });

  /* ---- Hoja de respuestas (26) ---- */
  const sheet = $("#sheet-rows");
  let selRow = null;
  D.rows.forEach((r) => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "srow";
    b.dataset.id = r.id;
    const ans = r.res === "respondida" || r.res === "paper_respondida";
    const p = parseInt(r.pos, 10);
    let pos = "";
    for (let k = 1; k <= 5; k++) pos += `<span class="o${p === k ? " is-on" : ""}"></span>`;
    b.innerHTML = `<span class="srow-n">${pad(r.id)}</span><span class="grp"><span class="o${ans ? " is-on" : ""}"></span><span class="o${ans ? "" : " is-on"}"></span></span><span class="grp pos${isNaN(p) ? " is-na" : ""}">${pos}</span><span class="srow-s">${r.s.toFixed(2)}</span>`;
    const show = () => read(r, b);
    b.addEventListener("mouseenter", show);
    b.addEventListener("focus", show);
    b.addEventListener("click", show);
    li.append(b);
    sheet.append(li);
  });

  function read(r, b) {
    if (selRow) selRow.classList.remove("is-sel");
    selRow = b;
    if (b) b.classList.add("is-sel");
    const x = t();
    const p = parseInt(r.pos, 10);
    const bits = [`#${pad(r.id)} · ${x.cat[r.cat] || r.cat}`, `«${r.q}»`, x.res[r.res] || r.res];
    if (!isNaN(p)) bits.push(x.pos(p));
    bits.push(`${x.sim} ${r.s.toFixed(3)}`);
    $("#reading-text").textContent = bits.join(" · ");
  }
  function ariaRows() {
    $$(".srow").forEach((b) => {
      const r = D.rows.find((x) => x.id == b.dataset.id);
      b.setAttribute("aria-label", t().rowAria(r.id, t().res[r.res] || r.res, r.s.toFixed(3)) + ". " + r.q);
    });
  }

  /* ---- Idioma ---- */
  function applyLang(l, save) {
    lang = l;
    document.documentElement.lang = l;
    document.title = t()["doc.title"];
    $$("[data-i18n]").forEach((el) => { const v = t()[el.dataset.i18n]; if (typeof v === "string") el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = t()[el.dataset.i18nHtml]; if (typeof v === "string") el.innerHTML = v; });
    $$(".oval-btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    $$(".tab").forEach((b, i) => { b.querySelector(".tab-t").textContent = t().tabs[D.demo[i].id]; });
    thr.textContent = t()["exam.thr"];
    renderReason();
    const web = $(".reply-web span");
    if (web) web.textContent = t()["exam.web"];
    $$(".row").forEach((li) => { const p = D.demo[current].papers.find((x) => x.n == li.dataset.n); li.setAttribute("aria-label", t().paperAria(p.n, fmt(p.s))); });
    ariaRows();
    if (selRow) read(D.rows.find((x) => x.id == selRow.dataset.id), selRow);
    if (save) try { localStorage.setItem("radar-lang", l); } catch (_) {}
  }
  $$(".oval-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang, true)));

  function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

  /* ---- Inicio ---- */
  let saved = null;
  try { saved = localStorage.getItem("radar-lang"); } catch (_) {}
  const initial = saved || ((navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en");
  select(0, true);
  applyLang(initial, false);
  { const b3 = $('.srow[data-id="3"]'); if (b3) read(D.rows.find((x) => x.id === 3), b3); }
})();
