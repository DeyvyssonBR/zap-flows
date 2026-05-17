# Zap Flows

Painel privado de organização pessoal via WhatsApp.

## Stack

- Web: Next.js + TypeScript
- API: NestJS + TypeScript
- Banco: PostgreSQL
- Filas/cache: Redis
- IA/parsing: FastAPI + Python

## Rodar local

1. `npm install`
2. `docker compose up -d`
3. `npm run dev:web`
4. Em outro terminal: `npm run dev:api`
5. IA: `cd apps/ai-service && pip install -r requirements.txt && python main.py`

## Verificar

`npm run verify`

## Escopo

Uso pessoal/interno. Sem billing, planos comerciais, white-label, agency mode, scraping ou desktop-first.

## Prévia HTML

Uma prévia visual do blueprint do Zap Flows está em:

`docs/zap-flows-preview.html`

Para visualizar localmente, abra esse arquivo no navegador ou use:

```bash
python -m http.server 8080
```

Depois acesse `http://localhost:8080/docs/zap-flows-preview.html`.



## GitHub Pages

Quando o GitHub Pages estiver ativo usando a pasta `docs`, a prévia abre em:

`https://deyvyssonbr.github.io/zap-flows/`
