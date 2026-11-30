# Radar RAG

[![n8n](https://img.shields.io/badge/n8n-automation-EA4B71?logo=n8n&logoColor=white)](https://n8n.io)
[![Gemini](https://img.shields.io/badge/Gemini-LLM%20%2B%20embeddings-4285F4?logo=googlegemini&logoColor=white)](https://ai.google.dev)
[![Qdrant](https://img.shields.io/badge/Qdrant-vector%20DB-DC244C?logo=qdrant&logoColor=white)](https://qdrant.tech)
[![Telegram](https://img.shields.io/badge/Telegram-bot-26A5E4?logo=telegram&logoColor=white)](https://core.telegram.org/bots)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**A Telegram bot that answers questions about RAG and AI agents research, citing real papers.**

**Project website** (two versions of the same brief, built with different design skills):
- [radar-rag.pages.dev](https://radar-rag.pages.dev/): designed with Impeccable (source in [`site/`](site/))
- [radar-rag-taste.pages.dev](https://radar-rag-taste.pages.dev/): designed with taste-skill (source in [`site-taste/`](site-taste/))

It answers in Spanish and grounds every claim in papers from its own library of 1,210 papers, with links to arXiv. When the library has nothing relevant, it says so instead of guessing.

<p align="center">
  <img src="docs/img/answer.png" alt="The bot answering “Que es reflexion?” with numbered citations, a source list linking to arXiv, and one deep-dive button per cited paper" width="600">
</p>

Final project for the *Inteligencia Artificial* course (Facultad de Ingeniería, UNAM, 2027-1). The assignment required integrating an automation platform, an LLM, a database or spreadsheet, and a social network. Everything runs on free tiers.

> The bot, its prompts, the code comments and the evaluation report are in Spanish; this README is in English.

## Features

- **Cited answers:** each claim cites one of the 5 retrieved papers; citations link to arXiv and a source list is appended, including the venue when the paper was published.
- **Refuses what it does not know:** two-level check. Below 0.52 cosine similarity the question is rejected without calling the LLM; above it, the LLM decides and may still refuse. Short name questions ("¿Qué es Reflexion?") are rescued when the paper's name matches a retrieved title.
- **Full text on demand:** `/profundizar` (or the 🔍 button) downloads the paper PDF, strips the bibliography, splits it into ~1,000-character chunks and indexes them. Follow-up questions in the next 30 minutes are answered from those chunks and cite them as `[F#]`.
- **Transparent mode:** `/fuentes on` shows the retrieved papers and their similarity scores.
- **Web fallback:** rejected questions can be searched on the web (Tavily), clearly marked as *not verified*.
- **Logging:** every query is logged to Google Sheets with scores, result and latency.
- **Daily limits** to protect free quotas (5 new papers and 30 web searches per day) and an allow-list of chats.

| Full text (`/profundizar`) | Transparent mode (`/fuentes on`) | Web fallback |
|---|---|---|
| ![Answer from the full text of Reflexion citing chunks F2, F7, F8, F31 and F34](docs/img/deep-dive.png) | ![Answer followed by the five retrieved papers and their similarity scores](docs/img/transparent-mode.png) | ![Off-topic question rejected, then answered from the web with a “not verified” warning](docs/img/web-fallback.png) |

<details>
<summary>Query log in Google Sheets</summary>

![The consultas sheet: date, blurred chat ID, question, result, best score, retrieved papers, cited papers, answer and latency](docs/img/queries-log.png)

</details>

## How a question is answered

1. Telegram delivers the message to n8n through a cloudflared HTTPS tunnel. Chats outside the allow-list only get a message with their chat ID.
2. The question is embedded with `gemini-embedding-2` and the top 5 papers are retrieved from Qdrant.
3. If the best similarity is below **0.52** (and no paper name matches), the bot refuses right away and offers a web search. No LLM call is made.
4. Otherwise, the titles, years, venues and abstracts of the 5 papers go to `gemini-3.5-flash-lite`, which must cite them as `[P#]` or refuse.
5. The citations become arXiv links, a source list and one 🔍 button per cited paper.
6. The query, scores, result and latency are appended to the `consultas` sheet.

In `/profundizar` mode, steps 2–4 run against the `fulltext` collection, filtered to the active paper, with a 0.55 threshold.

## Architecture

```mermaid
flowchart LR
    subgraph Sources
        A[arXiv]
        S[Semantic Scholar]
        O[OpenAlex]
    end
    Sources -->|W1 ingestion| N1[n8n]
    N1 --> E[Gemini embeddings]
    E --> Q[(Qdrant Cloud<br/>papers · fulltext)]
    N1 --> G[(Google Sheets<br/>papers · consultas · evaluacion)]

    T[Telegram] <--> C[cloudflared tunnel] <--> N2[n8n · W2 bot]
    N2 -->|top-5| Q
    N2 --> L[Gemini Flash Lite]
    N2 -.->|web fallback| V[Tavily]
    N2 -->|log| G
```

| Requirement | Tool |
|---|---|
| Automation | [n8n](https://n8n.io) in Docker |
| LLM | Gemini API: `gemini-3.5-flash-lite` (text), `gemini-embedding-2` (3072-dim embeddings) |
| Database / spreadsheet | Qdrant Cloud (vector search) + Google Sheets (readable copy and logs) |
| Social network | Telegram |
| Extras | cloudflared (HTTPS tunnel for the webhook), Tavily (web search) |

The library holds **1,210 papers**: 810 recent arXiv papers (cs.CL, cs.AI, cs.IR mentioning RAG or agents) and 400 highly cited works since 2020 from Semantic Scholar and OpenAlex.

<details>
<summary>The W2 bot workflow in n8n</summary>

![The full W2 workflow canvas in n8n: message routing, retrieval, LLM answer, full-text indexing and web search branches](docs/img/w2-workflow.png)

</details>

## Evaluation

26 questions in Spanish (classic papers, topics, comparisons, off-topic and full-text questions). Details in [`eval/RESULTADOS.md`](eval/RESULTADOS.md).

| Metric | Result |
|---|---|
| Correct routing (answer / refuse) | 26/26 |
| Hit@1 / Hit@5 | 14/17 / 17/17 |
| MRR | 0.88 |
| Cites the expected paper | 17/17 |
| Specific facts in full-text mode | 2/3 |
| Median latency (real use) | 2.6 s |

### Reproducing it

With n8n running and the credentials set up (see [Running it](#running-it)), from the repository root:

```bash
python3 eval/evaluar.py ejecutar   # runs the 26 questions through a copy of W2 with simulated Telegram messages
python3 eval/evaluar.py juez       # optional: LLM judge for faithfulness and relevance → eval/juez.json
python3 eval/evaluar.py metricas   # computes the metrics → eval/RESULTADOS.md
python3 eval/evaluar.py hoja       # optional: writes the results to the evaluacion sheet
```

Questions are sent in batches with a 70-second pause between them to stay under Flash Lite's 15 requests per minute. The script has the n8n credential IDs of the original setup hard-coded (`googlePalmApi`, `googleApi`); replace them with yours.

## Limitations

- **Small, self-written test set:** 26 questions show the behaviour, not general performance.
- **Optimistic LLM judge:** it gave 5/5 faithfulness to every answer, including one that missed the question, so its scores are complemented with manual review.
- **Retrieval misses:** Hit@1 misses come from ambiguous or versioned names (GraphRAG, WebArena). In full-text mode, one question failed because the dataset names were not in the retrieved chunks.
- **Temporary tunnel:** the cloudflared URL changes on every restart, so `iniciar_tunel.sh` has to be run again each time.
- **Free quotas:** 15 LLM requests per minute limit concurrent use. Indexing a new paper takes 34–55 s.
- **Unpinned images:** `docker-compose.yml` uses `n8n:latest` and `cloudflared:latest`.

## Repository layout

| Path | Contents |
|---|---|
| `workflows/` | n8n workflows (see below) |
| `eval/` | Evaluation questions, script and results |
| `scripts/iniciar_tunel.sh` | Starts the tunnel, updates `WEBHOOK_URL` and restarts n8n |
| `docker-compose.yml` | n8n + cloudflared |
| `docs/img/` | Screenshots used in this README |

### Workflows

| Workflow | Purpose | When |
|---|---|---|
| `W1 · Ingesta arXiv` | Fetches new arXiv papers, embeds them and stores them in Qdrant and Sheets | Daily at 8:00, or manually for the initial load |
| `W2 · Bot de Telegram` | The bot | Always on |
| `P3 · Preparar Qdrant y Sheets` | Creates the `papers` collection and the sheet tabs | Once |
| `P4 · Preparar colección fulltext` | Creates the `fulltext` collection | Once |
| `P3 · Cargar clásicos` | Loads highly cited papers from Semantic Scholar and OpenAlex | Once |
| `P3 · Completar journal_ref y comment` | Backfills venue metadata | Once, if needed |
| `P3 · Estado de la base` | Counts and checks data in Qdrant and Sheets | Diagnostics |
| `P3 · Verificar y consultar` | Runs a test top-5 query | Diagnostics |
| `P2 · *` | Gemini quota check, model list, LLM and `/profundizar` simulations | Diagnostics |

## Running it

Requirements: Docker with Compose, a Google AI Studio API key, a free Qdrant Cloud cluster, a Google service account with access to a spreadsheet, a Telegram bot from BotFather and, optionally, a Tavily API key.

1. Copy `.env.example` to `.env` and fill in the timezone, Qdrant URL and allowed Telegram chat IDs. You can leave `WEBHOOK_URL` as it is: the tunnel script fills it in.
2. Replace `YOUR_GOOGLE_SHEET_ID` with your spreadsheet ID:
   ```bash
   grep -rl YOUR_GOOGLE_SHEET_ID workflows eval | xargs sed -i 's/YOUR_GOOGLE_SHEET_ID/<your-sheet-id>/g'
   ```
3. Start n8n and open `http://localhost:5678`:
   ```bash
   docker compose up -d n8n
   ```
4. Create the credentials in n8n and import the workflows:
   ```bash
   docker compose exec -T n8n n8n import:workflow --separate --input=/workflows
   ```
   Then assign your credentials to the imported nodes. The workflows expect these credentials:

   | Credential name | n8n type |
   |---|---|
   | `Gemini · Radar` | Google Gemini (PaLM) API |
   | `Qdrant · Radar` | Qdrant API |
   | `Sheets · Radar` | Google Service Account |
   | `Telegram · Radar` | Telegram API |
   | `Tavily · Radar` | Header Auth |

5. Run `P3 · Preparar Qdrant y Sheets` and `P4 · Preparar colección fulltext`, then load the library with `W1` (initial load) and `P3 · Cargar clásicos`.
6. Start the tunnel and publish the bot:
   ```bash
   ./scripts/iniciar_tunel.sh
   docker compose exec -T n8n n8n publish:workflow --id=radarW2Telegram1
   ```

Secrets never live in this repository: API keys are stored in n8n's encrypted credential store and `.env` is git-ignored.

### Troubleshooting

- **The bot does not reply:** check that the tunnel is running (`docker compose logs tunnel`) and that `WEBHOOK_URL` in `.env` matches its URL. Run `./scripts/iniciar_tunel.sh` again after any restart.
- **The bot says your chat is not authorized:** add the chat ID it reports to `TELEGRAM_CHAT_IDS` and restart n8n.
- **HTTP 429 from Gemini:** you hit the free quota. Run `P2 · Diagnóstico de cuota Gemini` to see which model is limited.

## Bot commands

| Input | Result |
|---|---|
| Free question | Cited answer, or refusal with a web search option |
| `/semana` | Most recent papers with a short summary of recurring topics |
| `/fuentes on\|off` | Toggle transparent mode |
| `/profundizar <arXiv id or name>` | Answer from the paper's full text; `/profundizar fin` to exit |
| `/ayuda` | Help |

## License

[MIT](LICENSE)
