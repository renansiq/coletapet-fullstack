# API — Coleta Pet

Backend NestJS com TypeORM e PostgreSQL. Fornece endpoints REST para o aplicativo web.

## Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| NestJS | ^10 | Framework principal |
| TypeORM | ^0.3 | ORM para PostgreSQL |
| PostgreSQL | 16 | Banco de dados |
| JWT (passport-jwt) | ^4 | Autenticação |
| bcrypt | ^5 | Hash de senhas |
| class-validator | ^0.14 | Validação de DTOs |
| Swagger (@nestjs/swagger) | ^7 | Documentação interativa |

## Estrutura de Módulos

```
src/
├── main.ts              # Bootstrap + CORS + Swagger + ValidationPipe
├── app.module.ts        # Root module: importa ConfigModule, TypeORM, ThrottlerModule e todos os módulos de feature
├── config/
│   └── (database e jwt configs via ConfigService)
├── database/
│   └── seed.ts          # Script idempotente de seed (npm run seed)
└── modules/
    ├── auth/            # Login, registro, JWT strategy, guards, decorators de roles
    ├── users/           # Entidade User, UsersService (findByEmail, findById, create)
    ├── campaigns/       # CRUD completo de campanhas
    ├── points/          # CRUD completo de pontos de coleta
    └── awareness/       # Leitura de artigos de conscientização
```

## Banco de Dados — Relacionamentos

```
users (1) ──────< campaigns (many)
                  created_by FK → users.id
```

As demais tabelas (`collection_points`, `awareness_articles`) não possuem FK externas.

## Tabelas

### users
| Coluna | Tipo | Restrições |
|---|---|---|
| id | UUID PK | gen_random_uuid() |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | UNIQUE NOT NULL |
| password_hash | VARCHAR(255) | NOT NULL, select: false |
| role | ENUM('admin','volunteer') | DEFAULT 'volunteer' |
| is_active | BOOLEAN | DEFAULT true |
| created_at | TIMESTAMPTZ | DEFAULT NOW() |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() |

### campaigns
| Coluna | Tipo | Restrições |
|---|---|---|
| id | UUID PK | |
| title | VARCHAR(200) | NOT NULL |
| description | TEXT | NOT NULL |
| type | ENUM('vaccination','collection','care_tip','awareness') | NOT NULL |
| start_date | DATE | NOT NULL |
| end_date | DATE | nullable |
| location | VARCHAR(255) | nullable |
| image_url | VARCHAR(500) | nullable |
| is_active | BOOLEAN | DEFAULT true |
| created_by | FK → users.id | NOT NULL |
| created_at / updated_at | TIMESTAMPTZ | |

### collection_points
| Coluna | Tipo | Restrições |
|---|---|---|
| id | UUID PK | |
| name | VARCHAR(150) | NOT NULL |
| description | TEXT | nullable |
| address | VARCHAR(255) | NOT NULL |
| neighborhood | VARCHAR(100) | nullable |
| city | VARCHAR(100) | NOT NULL |
| phone | VARCHAR(20) | nullable |
| opening_hours | JSONB | NOT NULL (schedule por dia) |
| accepted_items | TEXT[] | NOT NULL |
| is_active | BOOLEAN | DEFAULT true |
| latitude / longitude | DECIMAL | nullable |
| created_at / updated_at | TIMESTAMPTZ | |

### awareness_articles
| Coluna | Tipo | Restrições |
|---|---|---|
| id | UUID PK | |
| title | VARCHAR(200) | NOT NULL |
| content | TEXT | NOT NULL |
| category | ENUM('dog','cat','general') | NOT NULL |
| breed_specific | VARCHAR(100) | nullable |
| tags | TEXT[] | DEFAULT [] |
| created_at | TIMESTAMPTZ | |

## Endpoints

### Auth
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| POST | `/auth/login` | Public | Retorna JWT access_token + dados do usuário |
| POST | `/auth/register` | Public | Cria voluntário, retorna JWT |
| GET | `/auth/me` | JWT Bearer | Retorna usuário autenticado |

### Pontos de Coleta
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/points` | Public | Lista todos ativos |
| GET | `/points/:id` | Public | Detalhe |
| POST | `/points` | Admin | Criar |
| PATCH | `/points/:id` | Admin | Atualizar |
| DELETE | `/points/:id` | Admin | Soft-delete (is_active=false) |

### Campanhas
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/campaigns` | Public | Lista ativas. Query: `?type=vaccination\|collection\|care_tip\|awareness` |
| GET | `/campaigns/:id` | Public | Detalhe |
| POST | `/campaigns` | Admin | Criar — injeta `created_by` do JWT |
| PATCH | `/campaigns/:id` | Admin | Atualizar |
| DELETE | `/campaigns/:id` | Admin | Soft-delete |

### Conscientização
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/awareness` | Public | Lista. Query: `?category=dog\|cat\|general` |
| GET | `/awareness/:id` | Public | Detalhe |

### Usuários (admin)
| Método | Rota | Auth | Descrição |
|---|---|---|---|
| GET | `/users` | Admin | Lista todos |
| POST | `/users` | Admin | Criar usuário |

## Autenticação e Autorização

- **JWT Bearer Token** em todas as rotas protegidas
- `JwtAuthGuard` — valida o token e injeta `req.user`
- `RolesGuard` + `@Roles('admin')` — verifica `user.role`
- Senhas hasheadas com `bcrypt` (rounds=10)
- Token expira em 7 dias (configurável via `JWT_EXPIRES_IN`)

## Variáveis de Ambiente

Copie `.env.example` → `.env`:

```
DATABASE_URL=postgresql://coleta_admin:coleta_pass@localhost:5432/coleta_pet
JWT_SECRET=change_me_in_production
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
```

## Comandos

```bash
npm install          # instalar dependências
npm run start:dev    # modo desenvolvimento (hot-reload)
npm run seed         # popular banco com dados iniciais
npm run build        # build para produção
npm run start:prod   # rodar build de produção
```

## Swagger

Disponível em `http://localhost:3000/api` com autenticação Bearer configurada.

## Seed — Dados Iniciais

O seed (`npm run seed`) é idempotente: só insere se as tabelas estiverem vazias.

**Usuários criados:**
- `admin@coletapet.org` / `Admin@2026!` — role: admin
- `maria@email.com` / `Senha123!` — role: volunteer
- `joao@email.com` / `Senha123!` — role: volunteer

**Ponto de coleta:** Paróquia Santo Antônio (endereço placeholder)

**Campanhas:**
1. Vacinação Antirrábica 2026 (vaccination)
2. Inverno Solidário: Arrecadação de Ração (collection)
3. Dica: Hidratação no Verão (care_tip)

**Artigos de conscientização:** 5 artigos sobre alimentação, gatos domésticos, emergências veterinárias, raças braquicefálicas e vacinação.
