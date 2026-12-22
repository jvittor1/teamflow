# Teamflow

## Desenvolvimento

Pré-requisitos: Node.js, pnpm e Docker.

```bash
cp .env.example .env
```

Crie os symlinks de ambiente para os apps (uma vez):

```bash
ln -s ../../.env app/api/.env
ln -s ../../.env app/web/.env
```

Instale as dependências e inicie o Postgres:

```bash
pnpm install
pnpm db:up
```

Rode as migrations e inicie contracts, API e web:

```bash
pnpm --filter api db:migrate
pnpm dev
```
