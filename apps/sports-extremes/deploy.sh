#!/usr/bin/env bash
# Déploiement du site pilote sur Vercel (via la CLI, qui utilise l'API Vercel).
# Prérequis : VERCEL_TOKEN dans l'environnement ou dans /workspaces/Hs/.env
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
APP_DIR="$ROOT/apps/sports-extremes"
ENV_FILE="$ROOT/.env"

# 1) Charger le token depuis .env si présent
if [ -z "${VERCEL_TOKEN:-}" ] && [ -f "$ENV_FILE" ]; then
  set -a; # shellcheck disable=SC1090
  . "$ENV_FILE"; set +a
fi

if [ -z "${VERCEL_TOKEN:-}" ]; then
  echo "❌ VERCEL_TOKEN manquant. Ajoute-le dans $ENV_FILE :"
  echo "   echo 'VERCEL_TOKEN=xxx' >> $ENV_FILE"
  exit 1
fi

# 2) Pré-vol : avertir si des TODO légaux/domaine subsistent (n'empêche pas un déploiement de test)
if grep -q '"TODO' "$APP_DIR/config.json" || grep -q 'extremeguide.example' "$APP_DIR/config.json"; then
  echo "⚠️  Placeholders détectés dans config.json (domaine / amazon_tag / éditeur)."
  echo "    OK pour un déploiement de TEST (URL *.vercel.app), à compléter avant la prod."
fi

MODE="${1:-preview}"   # 'preview' (défaut) ou 'prod'
ARGS=(deploy --yes --cwd "$APP_DIR" --token="$VERCEL_TOKEN")
[ "$MODE" = "prod" ] && ARGS+=(--prod)

echo "🚀 Déploiement ($MODE)..."
npx --yes vercel "${ARGS[@]}"
