#!/usr/bin/env bash
# Arranca el túnel HTTPS de Cloudflare, guarda su URL pública en .env (WEBHOOK_URL)
# y reinicia n8n para que Telegram pueda entregar los mensajes al bot.
# Uso: ./scripts/iniciar_tunel.sh   (desde cualquier carpeta)
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ Iniciando el túnel..."
docker compose up -d --force-recreate tunnel >/dev/null

url=""
for _ in $(seq 1 30); do
  url=$(docker compose logs tunnel 2>/dev/null | grep -oE 'https://[a-z0-9-]+\.trycloudflare\.com' | tail -1 || true)
  [ -n "$url" ] && break
  sleep 2
done
if [ -z "$url" ]; then
  echo "✗ No se obtuvo la URL del túnel. Revisa: docker compose logs tunnel" >&2
  exit 1
fi
echo "→ URL pública: $url"

if grep -q '^WEBHOOK_URL=' .env; then
  sed -i "s#^WEBHOOK_URL=.*#WEBHOOK_URL=$url/#" .env
else
  echo "WEBHOOK_URL=$url/" >> .env
fi

echo "→ Reiniciando n8n con la nueva URL..."
docker compose up -d --force-recreate n8n >/dev/null
for _ in $(seq 1 30); do
  curl -fs http://127.0.0.1:5678/healthz >/dev/null 2>&1 && break
  sleep 2
done
echo "✓ Listo. n8n usa $url/ y los flujos activos con Telegram registran su webhook al arrancar."
