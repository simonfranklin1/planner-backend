# Planner Backend - MVP

Backend do MVP para projeção de investimentos, usando **Node.js + TypeScript + Fastify + Prisma + Postgres**.

## Configuração inicial

1. Copie o arquivo de exemplo de variáveis de ambiente:

cp .env.example .env

2. Ajuste DATABASE_URL se necessário.

3. Gere o cliente Prisma e rode a migração inicial (apenas local):

npx prisma generate
npx prisma migrate dev --name init

## Rodando o backend

npm run dev

## Usando Docker

docker compose up --build

## Endpoint Principal

POST api/projection

Body: {
  "simulationId": 1,
  "status": "Vivo",
  "rate": 0.04
}

## Observações

- Algoritmo de projeção é um MVP: cálculo simples de compounding por ativo.
- Regras adicionais (movimentações encadeadas, despesas, financiamento, status "Morto"/"Inválido") devem ser implementadas conforme o spec.

## Tecnologias usadas

- Node.js + TypeScript
- Fastify
- Prisma + Postgres (Docker)
- Zod (validação de dados)
- ts-node-dev (auto-reload)