"""Evaluación del bot Radar RAG sin Telegram.

Uso (desde la raíz del repositorio):
    python3 eval/evaluar.py ejecutar   # corre las preguntas por el bot y guarda eval/resultados_crudos.json
    python3 eval/evaluar.py metricas   # calcula métricas y escribe eval/RESULTADOS.md

Usa una copia del flujo W2 en la que Telegram se sustituye por mensajes simulados: cada pregunta va en
un chat distinto ("eval<N>") para que el paper activo de /profundizar no se mezcle entre preguntas.
"""
import copy
import json
import re
import subprocess
import sys
import time
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
EVAL = RAIZ / "eval"
W2 = RAIZ / "workflows" / "W2_bot_telegram.json"
LOTES = [range(1, 10), range(10, 18), range(18, 27)]
PAUSA_ENTRE_LOTES = 70  # segundos: Flash Lite admite 15 peticiones por minuto
ENVIOS = {"Enviar (sin botones)", "Enviar (1 botón)", "Enviar (2 botones)", "Enviar (3 botones)", "Escribiendo…",
          "Escribiendo… (paper)", "Aviso procesando", "Registrar consulta", "Responder al botón"}


def variante(preguntas, ident):
    wf = copy.deepcopy(json.loads(W2.read_text(encoding="utf-8")))
    wf.update(id=ident, name=f"(evaluación) {ident}", active=False)
    mensajes = [{"message": {"chat": {"id": f"eval{p['id']}"}, "from": {"first_name": "Eval"}, "text": p["pregunta"]},
                 **({"simular_activo": p["paper_activo"]} if p.get("paper_activo") else {})} for p in preguntas]
    for n in wf["nodes"]:
        if n["name"] == "Mensaje de Telegram":
            n.clear()
            n.update(id="eval-msg", name="Mensaje de Telegram", type="n8n-nodes-base.code", typeVersion=2,
                     position=[0, 300], parameters={"mode": "runOnceForAllItems",
                                                    "jsCode": "return %s.map((json) => ({ json }));\n" % json.dumps(mensajes, ensure_ascii=False)})
        elif n["name"] == "Interpretar mensaje":
            js = n["parameters"]["jsCode"]
            js = js.replace(".filter(Boolean);", ".filter(Boolean).concat(Array.from({ length: 60 }, (_, i) => 'eval' + i));")
            js = js.replace("// [prueba]", "if (json.simular_activo) estado.activo[chat_id] = { ...json.simular_activo, hasta: Date.now() + MIN30 };")
            n["parameters"]["jsCode"] = js
        elif n["name"] in ENVIOS:
            keep = {k: n[k] for k in ("id", "name", "position")}
            n.clear()
            n.update(keep, type="n8n-nodes-base.noOp", typeVersion=1, parameters={})
    wf["nodes"].append({"id": "eval-manual", "name": "Ejecución manual", "type": "n8n-nodes-base.manualTrigger",
                        "typeVersion": 1, "position": [-220, 300], "parameters": {}})
    wf["connections"]["Ejecución manual"] = {"main": [[{"node": "Mensaje de Telegram", "type": "main", "index": 0}]]}
    return wf


def docker(*args, **kw):
    return subprocess.run(["docker", "compose", *args], cwd=RAIZ, capture_output=True, text=True, **kw)


def correr(wf):
    tmp = EVAL / f".{wf['id']}.json"
    tmp.write_text(json.dumps(wf, ensure_ascii=False), encoding="utf-8")
    docker("cp", str(tmp), f"n8n:/tmp/{tmp.name}")
    docker("exec", "-T", "n8n", "n8n", "import:workflow", f"--input=/tmp/{tmp.name}")
    tmp.unlink()
    r = docker("exec", "-T", "-e", "N8N_RUNNERS_BROKER_PORT=5690", "n8n", "n8n", "execute", f"--id={wf['id']}",
               "--rawOutput", timeout=900)
    i = r.stdout.find("{\n")
    return json.JSONDecoder().raw_decode(r.stdout[i:])[0]["data"]["resultData"]


def salidas(rd, nodo):
    out = []
    for run in rd["runData"].get(nodo, []):
        for rama in (run.get("data") or {}).get("main") or []:
            out += [x["json"] for x in rama or []]
    return out


def ejecutar():
    preguntas = json.loads((EVAL / "preguntas.json").read_text(encoding="utf-8"))
    resultados = {}
    for k, lote in enumerate(LOTES):
        if k:
            print(f"  pausa de {PAUSA_ENTRE_LOTES} s…", flush=True)
            time.sleep(PAUSA_ENTRE_LOTES)
        ps = [p for p in preguntas if p["id"] in lote]
        t0 = time.time()
        rd = correr(variante(ps, f"radarEvalLote{k + 1}"))
        print(f"lote {k + 1}: {len(ps)} preguntas en {time.time() - t0:.0f} s; error: {(rd.get('error') or {}).get('message')}")
        por_pregunta = {p["pregunta"]: {"id": p["id"]} for p in ps}
        for c in salidas(rd, "Preparar contexto"):
            por_pregunta[c["pregunta"]].update(modo="biblioteca", mejor=c["mejor"], por_nombre=c.get("por_nombre"),
                                               pasa_umbral=c["suficiente"], contexto=c["contexto"],
                                               recuperados=[{"n": r["n"], "titulo": r["titulo"], "arxiv_id": r["arxiv_id"],
                                                             "score": r["score"]} for r in c["refs"]])
        for c in salidas(rd, "Contexto del paper"):
            por_pregunta[c["pregunta"]].update(modo="paper", mejor=c["mejor"], pasa_umbral=c["suficiente"],
                                               contexto=c["contexto"],
                                               recuperados=[{"f": r["f"], "score": r["score"]} for r in c["refs"]])
        for nodo in ("Formatear respuesta", "Respuesta sin papers", "Formatear (paper)", "Sin fragmentos"):
            for c in salidas(rd, nodo):
                reg = c["registro"]
                por_pregunta[reg["pregunta"]].update(resultado=reg["resultado"], respuesta=reg["respuesta"],
                                                     citados=reg["citados"], mensaje=c["respuesta"])
        for p in ps:
            resultados[p["id"]] = {**p, **por_pregunta[p["pregunta"]]}
    (EVAL / "resultados_crudos.json").write_text(json.dumps(list(resultados.values()), ensure_ascii=False, indent=1),
                                                 encoding="utf-8")
    print("guardado eval/resultados_crudos.json")


JUEZ_PROMPT = """Eres un evaluador estricto de un asistente RAG. Recibes una pregunta, el contexto que recibió el asistente \
(resúmenes o fragmentos de papers) y su respuesta.
Califica de 1 a 5:
- fidelidad: ¿cada afirmación de la respuesta está respaldada por el contexto? 5 = todo respaldado; 1 = inventa mucho.
- relevancia: ¿la respuesta contesta la pregunta? 5 = completamente; 1 = nada.
Lista en sin_respaldo las afirmaciones que NO estén en el contexto (vacío si no hay). Ignora el estilo y el idioma.
Devuelve solo JSON: {"fidelidad": n, "relevancia": n, "sin_respaldo": ["..."]}

PREGUNTA: %s

CONTEXTO:
%s

RESPUESTA:
%s"""


def juez():
    """Califica fidelidad y relevancia de cada respuesta con Gemini (LLM como juez)."""
    res = json.loads((EVAL / "resultados_crudos.json").read_text(encoding="utf-8"))
    casos = [{"id": r["id"], "prompt": JUEZ_PROMPT % (r["pregunta"], r["contexto"], r["respuesta"])}
             for r in res if r.get("resultado") in ("respondida", "paper_respondida")]
    gem = {"googlePalmApi": {"id": "jgngRK3epsrQnnqY", "name": "Gemini · Radar"}}
    wf = {"id": "radarEvalJuez001", "name": "(evaluación) Juez de fidelidad", "active": False,
          "settings": {"executionOrder": "v1"},
          "nodes": [{"id": "j1", "name": "Ejecución manual", "type": "n8n-nodes-base.manualTrigger", "typeVersion": 1,
                     "position": [0, 0], "parameters": {}},
                    {"id": "j2", "name": "Casos", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [220, 0],
                     "parameters": {"mode": "runOnceForAllItems",
                                    "jsCode": "return %s.map((json) => ({ json }));\n" % json.dumps(casos, ensure_ascii=False)}},
                    {"id": "j3", "name": "Juez", "type": "n8n-nodes-base.httpRequest", "typeVersion": 4.2,
                     "position": [440, 0], "credentials": gem, "retryOnFail": True, "maxTries": 3, "waitBetweenTries": 5000,
                     "parameters": {"method": "POST", "authentication": "predefinedCredentialType",
                                    "nodeCredentialType": "googlePalmApi",
                                    "url": "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
                                    "sendBody": True, "specifyBody": "json",
                                    "jsonBody": "={{ JSON.stringify({ contents: [{ parts: [{ text: $json.prompt }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } }) }}",
                                    "options": {"timeout": 60000, "batching": {"batch": {"batchSize": 1, "batchInterval": 4500}}}}}],
          "connections": {"Ejecución manual": {"main": [[{"node": "Casos", "type": "main", "index": 0}]]},
                          "Casos": {"main": [[{"node": "Juez", "type": "main", "index": 0}]]}}}
    rd = correr(wf)
    notas = []
    for caso, out in zip(casos, salidas(rd, "Juez")):
        texto = "".join(p.get("text", "") for p in out["candidates"][0]["content"]["parts"])
        notas.append({"id": caso["id"], **json.loads(texto)})
    (EVAL / "juez.json").write_text(json.dumps(notas, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"juez: {len(notas)} respuestas calificadas → eval/juez.json")


def metricas():
    res = json.loads((EVAL / "resultados_crudos.json").read_text(encoding="utf-8"))
    juez_por_id = {j["id"]: j for j in json.loads((EVAL / "juez.json").read_text(encoding="utf-8"))} \
        if (EVAL / "juez.json").exists() else {}
    filas = []
    for r in res:
        respondio = r.get("resultado") in ("respondida", "paper_respondida")
        f = {"id": r["id"], "categoria": r["categoria"], "pregunta": r["pregunta"], "esperado": r["esperado"],
             "resultado": r.get("resultado", ""), "enrutamiento_ok": (r["esperado"] == "responder") == respondio,
             "mejor_score": round(r.get("mejor", 0), 3)}
        # Recuperación: posición del primer paper esperado entre los 5 recuperados.
        if r.get("modo") == "biblioteca" and (r.get("papers") or r.get("papers_todos")):
            titulos = [x["titulo"].lower() for x in r["recuperados"]]
            if r.get("papers_todos"):
                pos = [next((i + 1 for i, t in enumerate(titulos) if k.lower() in t), None) for k in r["papers_todos"]]
                f["posicion"] = max(pos) if all(pos) else None
            else:
                f["posicion"] = next((i + 1 for i, t in enumerate(titulos) if any(k.lower() in t for k in r["papers"])), None)
            # ¿Citó el paper esperado?
            citados = {int(c) for c in str(r.get("citados") or "").split(",") if c.strip().isdigit()}
            esperados = r.get("papers") or r.get("papers_todos")
            f["cito_esperado"] = any(any(k.lower() in x["titulo"].lower() for k in esperados)
                                     for x in r["recuperados"] if x["n"] in citados)
        if respondio:
            f["n_citas"] = len([c for c in str(r.get("citados") or "").split(",") if c.strip()])
            f["markdown"] = bool(re.search(r"\*\*|^#|\n#", r.get("respuesta", "")))
        # Las cifras se comparan con punto decimal (el bot puede escribir "0,168").
        texto_resp = re.sub(r"(\d),(\d)", r"\1.\2", r.get("respuesta", "")).lower()
        if r.get("hechos_todos"):
            f["hechos_ok"] = all(h.lower() in texto_resp for h in r["hechos_todos"])
        if r.get("hechos_alguno"):
            f["hechos_ok"] = any(re.search(r"\b" + re.escape(h.lower()), texto_resp) for h in r["hechos_alguno"])
        if r["id"] in juez_por_id:
            j = juez_por_id[r["id"]]
            f.update(fidelidad=j["fidelidad"], relevancia=j["relevancia"], sin_respaldo=j.get("sin_respaldo", []))
        filas.append(f)
    (EVAL / "metricas.json").write_text(json.dumps(filas, ensure_ascii=False, indent=1), encoding="utf-8")

    pct = lambda a, b: f"{a}/{b} ({100 * a / b:.0f}%)" if b else "—"
    enr = [f for f in filas]
    resp = [f for f in filas if f["esperado"] == "responder"]
    rech = [f for f in filas if f["esperado"] == "rechazar"]
    rec = [f for f in filas if "posicion" in f]
    hit1 = sum(1 for f in rec if f["posicion"] == 1)
    hit5 = sum(1 for f in rec if f["posicion"])
    mrr = sum(1 / f["posicion"] for f in rec if f["posicion"]) / len(rec)
    citan = [f for f in filas if "n_citas" in f]
    hechos = [f for f in filas if "hechos_ok" in f]
    jz = [f for f in filas if "fidelidad" in f]
    md = ["# Resultados de la evaluación", "",
          f"Conjunto: {len(filas)} preguntas en español ({len(resp)} que deben responderse y {len(rech)} que deben rechazarse).", "",
          "| Métrica | Resultado |", "|---|---|",
          f"| Enrutamiento correcto (responde / rechaza cuando corresponde) | {pct(sum(f['enrutamiento_ok'] for f in enr), len(enr))} |",
          f"| Preguntas del tema respondidas | {pct(sum(f['enrutamiento_ok'] for f in resp), len(resp))} |",
          f"| Preguntas fuera de tema rechazadas | {pct(sum(f['enrutamiento_ok'] for f in rech), len(rech))} |",
          f"| Recuperación Hit@1 (paper esperado en 1.er lugar) | {pct(hit1, len(rec))} |",
          f"| Recuperación Hit@5 (paper esperado entre los 5) | {pct(hit5, len(rec))} |",
          f"| MRR (rango recíproco medio) | {mrr:.2f} |",
          f"| Cita el paper esperado | {pct(sum(f['cito_esperado'] for f in rec), len(rec))} |",
          f"| Respuestas con al menos una cita | {pct(sum(f['n_citas'] > 0 for f in citan), len(citan))} |",
          f"| Respuestas sin formato Markdown | {pct(sum(not f['markdown'] for f in citan), len(citan))} |",
          f"| Datos concretos correctos en /profundizar | {pct(sum(f['hechos_ok'] for f in hechos), len(hechos))} |"]
    if jz:
        md += [f"| Fidelidad media (juez, 1-5) | {sum(f['fidelidad'] for f in jz) / len(jz):.2f} |",
               f"| Relevancia media (juez, 1-5) | {sum(f['relevancia'] for f in jz) / len(jz):.2f} |",
               f"| Respuestas con fidelidad 5 | {pct(sum(f['fidelidad'] == 5 for f in jz), len(jz))} |"]
    md += ["", "## Detalle por pregunta", "",
           "| # | Categoría | Pregunta | Esperado | Resultado | Similitud | Posición | Cita esperado | Fidelidad | Relevancia |",
           "|---|---|---|---|---|---|---|---|---|---|"]
    for f in filas:
        md.append(f"| {f['id']} | {f['categoria']} | {f['pregunta']} | {f['esperado']} | {f['resultado']} | "
                  f"{f['mejor_score']:.3f} | {f.get('posicion', '—') or 'no'} | "
                  f"{'sí' if f.get('cito_esperado') else ('no' if 'cito_esperado' in f else '—')} | "
                  f"{f.get('fidelidad', '—')} | {f.get('relevancia', '—')} |")
    problemas = [f for f in jz if f.get("sin_respaldo")]
    if problemas:
        md += ["", "## Afirmaciones que el juez marcó como sin respaldo", ""]
        for f in problemas:
            md += [f"- **#{f['id']}** ({f['pregunta']}):"] + [f"  - {a}" for a in f["sin_respaldo"]]
    obs = EVAL / "observaciones.md"
    if obs.exists():
        md += ["", obs.read_text(encoding="utf-8").strip()]
    (EVAL / "RESULTADOS.md").write_text("\n".join(md) + "\n", encoding="utf-8")
    print("\n".join(md[:20]))


def hoja():
    """Escribe el detalle por pregunta en la pestaña "evaluacion" de Google Sheets (la vacía antes)."""
    filas = json.loads((EVAL / "metricas.json").read_text(encoding="utf-8"))
    hoy = time.strftime("%Y-%m-%d")
    datos = [{"fecha": hoy, "id": f["id"], "categoria": f["categoria"], "pregunta": f["pregunta"],
              "esperado": f["esperado"], "resultado": f["resultado"], "enrutamiento_ok": "sí" if f["enrutamiento_ok"] else "no",
              "mejor_score": f["mejor_score"], "posicion": f.get("posicion") or "",
              "cita_esperado": {True: "sí", False: "no"}.get(f.get("cito_esperado"), ""),
              "hechos_ok": {True: "sí", False: "no"}.get(f.get("hechos_ok"), ""),
              "fidelidad": f.get("fidelidad", ""), "relevancia": f.get("relevancia", "")} for f in filas]
    sh = {"googleApi": {"id": "6wHkFv1AhAqZ8iRY", "name": "Sheets · Radar"}}
    base = {"authentication": "serviceAccount", "resource": "sheet",
            "documentId": {"__rl": True, "mode": "id", "value": "YOUR_GOOGLE_SHEET_ID"},
            "sheetName": {"__rl": True, "mode": "name", "value": "evaluacion"}}
    wf = {"id": "radarEvalHoja001", "name": "(evaluación) Escribir hoja", "active": False, "settings": {"executionOrder": "v1"},
          "nodes": [{"id": "h1", "name": "Ejecución manual", "type": "n8n-nodes-base.manualTrigger", "typeVersion": 1,
                     "position": [0, 0], "parameters": {}},
                    {"id": "h2", "name": "Vaciar", "type": "n8n-nodes-base.googleSheets", "typeVersion": 4.7,
                     "position": [220, 0], "credentials": sh, "parameters": {**base, "operation": "clear", "clear": "wholeSheet"}},
                    {"id": "h3", "name": "Filas", "type": "n8n-nodes-base.code", "typeVersion": 2, "position": [440, 0],
                     "parameters": {"mode": "runOnceForAllItems",
                                    "jsCode": "return %s.map((json) => ({ json }));\n" % json.dumps(datos, ensure_ascii=False)}},
                    {"id": "h4", "name": "Escribir", "type": "n8n-nodes-base.googleSheets", "typeVersion": 4.7,
                     "position": [660, 0], "credentials": sh,
                     "parameters": {**base, "operation": "append",
                                    "columns": {"mappingMode": "autoMapInputData", "value": {}, "matchingColumns": [], "schema": []},
                                    "options": {"cellFormat": "RAW"}}}],
          "connections": {"Ejecución manual": {"main": [[{"node": "Vaciar", "type": "main", "index": 0}]]},
                          "Vaciar": {"main": [[{"node": "Filas", "type": "main", "index": 0}]]},
                          "Filas": {"main": [[{"node": "Escribir", "type": "main", "index": 0}]]}}}
    rd = correr(wf)
    print("hoja evaluacion:", len(salidas(rd, "Escribir")), "filas; error:", (rd.get("error") or {}).get("message"))


if __name__ == "__main__":
    {"ejecutar": ejecutar, "juez": juez, "metricas": metricas, "hoja": hoja}[sys.argv[1]]()
