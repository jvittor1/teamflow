FROM node:24-alpine3.25

RUN corepack enable \
    && corepack prepare pnpm@10.24.0 --activate

WORKDIR /app

COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY app/api/package.json app/api/package.json
COPY app/web/package.json app/web/package.json

RUN pnpm install --frozen-lockfile

COPY . .

WORKDIR /app/app/web

CMD ["pnpm", "dev", "--hostname", "0.0.0.0"]