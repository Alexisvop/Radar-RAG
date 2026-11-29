# Radar RAG

A Telegram bot that answers questions about **Retrieval-Augmented Generation (RAG) and AI agents research** in Spanish, grounding every claim in real papers from its own library and citing them with links.

Final project for the *Inteligencia Artificial* course (Facultad de Ingeniería, UNAM, 2027-1). The assignment required integrating an automation platform, an LLM, a database or spreadsheet, and a social network. Everything runs on free tiers.

## Features

- **Cited answers:** each claim cites one of the 5 retrieved papers; citations link to arXiv and a source list is appended.
- **Refuses what it does not know:** two-level threshold. Below 0.52 cosine similarity the question is rejected without calling the LLM; above it, the LLM decides and may still refuse.
- **Full text on demand:** `/profundizar` (or the 🔍 button) downloads the paper PDF, strips the bibliography, chunks and indexes it; follow-up questions are answered from its fragments `[F#]`.
- **Transparent mode:** `/fuentes on` shows the retrieved papers and their similarity scores.
- **Web fallback:** rejected questions can be searched on the web (Tavily), clearly marked as *not verified*.
- **Logging:** every query is logged to Google Sheets with scores, result and latency.
- **Daily limits** to protect free quotas (5 new papers and 30 web searches per day) and an allow-list of chats.

## Architecture

```
arXiv · Semantic Scholar · OpenAlex
              │  (W1 ingestion)
              ▼
   n8n ──► Gemini embeddings ──► Qdrant Cloud (papers, fulltext)
    │                       └──► Google Sheets (papers, queries, evaluation)
    │
Telegram ◄──► cloudflared tunnel ◄──► n8n (W2 bot) ──► Qdrant top-5 ──► Gemini Flash Lite ──► cited answer
                                          └──► Tavily (web fallback)
```

| Requirement | Tool |
|---|---|
| Automation | [n8n](https://n8n.io) in Docker |
| LLM | Gemini API: `gemini-3.5-flash-lite` (text), `gemini-embedding-2` (3072-dim embeddings) |
| Database / spreadsheet | Qdrant Cloud (vector search) + Google Sheets (readable copy and logs) |
| Social network | Telegram |
| Extras | cloudflared (HTTPS tunnel for the webhook), Tavily (web search) |

The library holds **1,210 papers**: 810 recent arXiv papers (cs.CL, cs.AI, cs.IR mentioning RAG or agents) and 400 highly cited works since 2020 from Semantic Scholar and OpenAlex.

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

An LLM judge gave 5/5 faithfulness to every answer, including one that missed the question, so its scores are treated as optimistic and complemented with manual review.

## Repository layout

| Path | Contents |
|---|---|
| `workflows/` | n8n workflows: `W1` ingestion, `W2` Telegram bot, `P2`–`P4` setup and test flows |
| `eval/` | Evaluation questions, script and results |
| `scripts/iniciar_tunel.sh` | Starts the tunnel, updates `WEBHOOK_URL` and restarts n8n |
| `docker-compose.yml` | n8n + cloudflared |

## Running it

Requirements: Docker with Compose, a Google AI Studio API key, a free Qdrant Cloud cluster, a Google service account with access to a spreadsheet, a Telegram bot from BotFather and, optionally, a Tavily API key.

1. Copy `.env.example` to `.env` and fill in the timezone, Qdrant URL and allowed Telegram chat IDs.
2. Replace `YOUR_GOOGLE_SHEET_ID` with your spreadsheet ID:
   ```bash
   grep -rl YOUR_GOOGLE_SHEET_ID workflows eval | xargs sed -i 's/YOUR_GOOGLE_SHEET_ID/<your-sheet-id>/g'
   ```
3. Start n8n and open `http://localhost:5678`:
   ```bash
   docker compose up -d n8n
   ```
4. Create the credentials in n8n (Gemini, Qdrant, Google Sheets service account, Telegram, Tavily as Header Auth) and import the workflows:
   ```bash
   docker compose exec -T n8n n8n import:workflow --separate --input=/workflows
   ```
   Then assign your credentials to the imported nodes.
5. Run `P3 · Preparar Qdrant y Sheets` and `P4 · Preparar fulltext`, then load the library with `W1` (initial load) and `P3 · Cargar clásicos`.
6. Start the tunnel and publish the bot:
   ```bash
   ./scripts/iniciar_tunel.sh
   docker compose exec -T n8n n8n publish:workflow --id=radarW2Telegram1
   ```

Secrets never live in this repository: API keys are stored in n8n's encrypted credential store and `.env` is git-ignored.

## Bot commands

| Input | Result |
|---|---|
| Free question | Cited answer, or refusal with a web search option |
| `/semana` | Most recent papers with a short summary of recurring topics |
| `/fuentes on\|off` | Toggle transparent mode |
| `/profundizar <arXiv id or name>` | Answer from the paper's full text; `/profundizar fin` to exit |
| `/ayuda` | Help |

The bot and its prompts are in Spanish.

## License

[MIT](LICENSE)
