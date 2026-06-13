# Coleta Pet 🐾

Aplicativo web mobile-first para divulgar pontos de coleta de ração e acessórios para pets (cães e gatos), campanhas de vacinação, dicas de cuidados e engajamento da comunidade local.

## Estrutura

```
app-coleta/
├── api/        # Backend NestJS + TypeORM
├── web/        # Frontend React + Vite
└── docker-compose.yml
```

## Pré-requisitos

- Node.js >= 18
- npm >= 9
- Docker e Docker Compose

## Início rápido

### 1. Subir o banco de dados

```bash
docker compose up -d
```

### 2. Iniciar o backend

```bash
cd api
cp .env.example .env
npm install
npm run seed       # popula dados iniciais
npm run start:dev
```

API disponível em: http://localhost:3000  
Swagger: http://localhost:3000/api

### 3. Iniciar o frontend

```bash
cd web
npm install
npm run dev
```

Frontend disponível em: http://localhost:5173

## Credenciais de teste

| Email | Senha | Perfil |
|---|---|---|
| admin@coletapet.org | Admin@2026! | Administrador |
| maria@email.com | Senha123! | Voluntária |
| joao@email.com | Senha123! | Voluntário |

## Documentação

- [Arquitetura da API](api/ARCHITECTURE.md)
- [Arquitetura do Frontend](web/ARCHITECTURE.md)
