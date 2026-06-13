# Coleta Pet — Arquitetura do Sistema

## 1. Visão Geral — Stack e Comunicação

```mermaid
graph TD
    subgraph Cliente["📱 Cliente (Browser / Mobile)"]
        W[React + Vite\nlocalhost:5174]
    end

    subgraph Backend["🖥️ Backend (NestJS)"]
        API[REST API\nlocalhost:3000]
        SW[Swagger UI\n/api]
    end

    subgraph Banco["🗄️ Banco de Dados"]
        PG[(PostgreSQL 16\nDocker · porta 5433)]
    end

    W -- "HTTP/JSON\nAxios + JWT Bearer" --> API
    API -- "TypeORM\nSQL" --> PG
    SW -. "Documentação\ninterativa" .-> API

    style Cliente fill:#FFFBEB,stroke:#F59E0B
    style Backend fill:#F0FDFA,stroke:#0D9488
    style Banco fill:#EFF6FF,stroke:#3B82F6
```

---

## 2. Diagrama de Entidade-Relacionamento (ER)

```mermaid
erDiagram
    USERS {
        uuid id PK
        varchar name
        varchar email UK
        varchar password_hash
        enum role "admin | volunteer"
        boolean is_active
        timestamptz created_at
        timestamptz updated_at
    }

    CAMPAIGNS {
        uuid id PK
        varchar title
        text description
        enum type "vaccination | collection | care_tip | awareness"
        date start_date
        date end_date
        varchar location
        varchar image_url
        boolean is_active
        uuid created_by FK
        timestamptz created_at
        timestamptz updated_at
    }

    COLLECTION_POINTS {
        uuid id PK
        varchar name
        text description
        varchar address
        varchar neighborhood
        varchar city
        varchar phone
        jsonb opening_hours
        text[] accepted_items
        boolean is_active
        decimal latitude
        decimal longitude
        timestamptz created_at
        timestamptz updated_at
    }

    AWARENESS_ARTICLES {
        uuid id PK
        varchar title
        text content
        enum category "dog | cat | general"
        varchar breed_specific
        text[] tags
        timestamptz created_at
    }

    USERS ||--o{ CAMPAIGNS : "cria (created_by)"
```

---

## 3. Arquitetura de Módulos — NestJS (API)

```mermaid
graph TD
    subgraph AppModule["AppModule"]
        direction TB
        CF[ConfigModule\nglobal]
        TR[TypeOrmModule\nPostgreSQL]
        TH[ThrottlerModule\nrate limit]

        subgraph Modules["Feature Modules"]
            AM[AuthModule]
            UM[UsersModule]
            CM[CampaignsModule]
            PM[PointsModule]
            AWM[AwarenessModule]
        end
    end

    subgraph AuthModule_detail["AuthModule (detalhe)"]
        AC[AuthController\nPOST /auth/login\nPOST /auth/register\nGET /auth/me]
        AS[AuthService\nlogin · register]
        JS[JwtStrategy\nvalidate Bearer token]
        JG[JwtAuthGuard]
        RG[RolesGuard]
        RD["@Roles decorator"]
    end

    subgraph UsersModule_detail["UsersModule"]
        UC[UsersController\nGET /users\nPOST /users]
        US[UsersService\nfindByEmail · findById\ncreate · findAll]
        UE[(User Entity)]
    end

    AM --> UM
    AM --> JS
    AS --> US
    JG --> JS
    RG --> RD
    US --> UE

    style AppModule fill:#F0FDFA,stroke:#0D9488
    style AuthModule_detail fill:#FFFBEB,stroke:#F59E0B
    style UsersModule_detail fill:#EFF6FF,stroke:#3B82F6
```

---

## 4. Fluxo de Autenticação JWT

```mermaid
sequenceDiagram
    actor U as Usuário
    participant W as Frontend (React)
    participant A as API (NestJS)
    participant DB as PostgreSQL

    U->>W: Preenche email + senha
    W->>A: POST /auth/login { email, password }
    A->>DB: SELECT * FROM users WHERE email = ?
    DB-->>A: User row (com password_hash)
    A->>A: bcrypt.compare(password, hash)
    A-->>W: { access_token, user: { id, name, role } }
    W->>W: Zustand.login(token, user)\nlocalStorage.persist

    Note over W,A: Requisições autenticadas
    W->>A: GET /campaigns\nAuthorization: Bearer <token>
    A->>A: JwtAuthGuard valida token
    A->>DB: SELECT campaigns...
    DB-->>A: []Campaign
    A-->>W: JSON response

    Note over W,A: Rota protegida (admin)
    W->>A: POST /campaigns\nAuthorization: Bearer <token>
    A->>A: JwtAuthGuard → RolesGuard\nverifica role === "admin"
    A->>DB: INSERT INTO campaigns...
    DB-->>A: nova campanha
    A-->>W: 201 Created
```

---

## 5. Árvore de Componentes — Frontend (React)

```mermaid
graph TD
    APP[App.tsx\nBrowserRouter + Routes]

    APP --> HEADER[Header.tsx\nlogo · nav · login/logout]
    APP --> MAIN[main / Routes]
    APP --> FOOTER[Footer.tsx\nendereço · links]

    MAIN --> HOME[HomePage]
    MAIN --> PONTOS[PointsPage]
    MAIN --> CAMPANHAS[CampaignsPage]
    MAIN --> CUIDADOS[AwarenessPage]
    MAIN --> LOGIN[LoginPage]
    MAIN --> CADASTRO[RegisterPage]
    MAIN --> PROTECTED[ProtectedRoute\nrole: admin]

    PROTECTED --> ADMIN[AdminDashboard]
    PROTECTED --> MANAGE[CampaignManagePage]
    PROTECTED --> FORM[CampaignForm\ncreate · edit]

    HOME --> CC[CampaignCard]
    HOME --> PC[PointCard]
    CAMPANHAS --> CC
    PONTOS --> PC
    CUIDADOS --> ACCORDION[Accordion articles]
    MANAGE --> MODAL[Modal\nconfirmação delete]

    subgraph UI["Componentes UI"]
        BTN[Button\nprimary·secondary\nghost·danger]
        BADGE[Badge]
        SPIN[Spinner]
        MOD[Modal]
    end

    style APP fill:#FFFBEB,stroke:#F59E0B
    style PROTECTED fill:#FEF2F2,stroke:#EF4444
    style UI fill:#F0FDF4,stroke:#22C55E
```

---

## 6. Fluxo de Estado — Zustand + React Query

```mermaid
flowchart LR
    subgraph Store["authStore (Zustand + persist)"]
        ST["{ token, user, isAuthenticated }"]
        LC[localStorage\ncoleta-pet-auth]
        ST <--> LC
    end

    subgraph Axios["api.ts (Axios instance)"]
        REQ[Request interceptor\ninjeta Bearer token]
        RES[Response interceptor\n401 → logout + /login]
    end

    subgraph ReactQuery["React Query (QueryClient)"]
        Q1["useQuery\n['campaigns', filter]"]
        Q2["useQuery\n['points']"]
        Q3["useQuery\n['awareness', tab]"]
        MUT["useMutation\ncreate · update · delete"]
    end

    ST -- "getState().token" --> REQ
    RES -- "logout()" --> ST
    Q1 & Q2 & Q3 & MUT --> Axios
    MUT -- "invalidateQueries" --> Q1

    style Store fill:#FFFBEB,stroke:#F59E0B
    style Axios fill:#F0FDFA,stroke:#0D9488
    style ReactQuery fill:#EFF6FF,stroke:#3B82F6
```

---

## 7. Endpoints REST — Tabela Completa

```mermaid
graph LR
    subgraph PUBLIC["🌐 Público (sem auth)"]
        P1["GET /campaigns\n?type=vaccination|collection|care_tip|awareness"]
        P2["GET /campaigns/:id"]
        P3["GET /points"]
        P4["GET /points/:id"]
        P5["GET /awareness\n?category=dog|cat|general"]
        P6["GET /awareness/:id"]
        P7["POST /auth/login"]
        P8["POST /auth/register"]
    end

    subgraph JWT["🔐 JWT (qualquer usuário logado)"]
        J1["GET /auth/me"]
    end

    subgraph ADMIN["👑 Admin apenas"]
        A1["POST /campaigns"]
        A2["PATCH /campaigns/:id"]
        A3["DELETE /campaigns/:id"]
        A4["POST /points"]
        A5["PATCH /points/:id"]
        A6["DELETE /points/:id"]
        A7["GET /users"]
        A8["POST /users"]
    end

    style PUBLIC fill:#F0FDF4,stroke:#22C55E
    style JWT fill:#FFFBEB,stroke:#F59E0B
    style ADMIN fill:#FEF2F2,stroke:#EF4444
```

---

## 8. Infraestrutura Docker

```mermaid
graph TB
    subgraph Host["💻 Host (macOS)"]
        DEV1["npm run start:dev\nNestJS · :3000"]
        DEV2["npm run dev\nVite · :5174"]
    end

    subgraph Docker["🐳 Docker Compose"]
        PG[("postgres:16-alpine\ncoleta_pet_db\n:5433 → :5432 interno")]
        VOL[("Volume\npostgres_data")]
        PG --- VOL
    end

    DEV1 -- "DATABASE_URL\n:5433" --> PG
    DEV2 -- "VITE_API_URL\nhttp://localhost:3000" --> DEV1

    style Host fill:#FFFBEB,stroke:#F59E0B
    style Docker fill:#EFF6FF,stroke:#3B82F6
```

---

## 9. Rotas do Frontend

```mermaid
flowchart TD
    ROOT["/"] --> HOME[HomePage]

    ROOT --> PONTOS["/pontos\nPointsPage"]
    ROOT --> CAMP["/campanhas\nCampaignsPage"]
    ROOT --> CUID["/cuidados\nAwarenessPage"]
    ROOT --> LOGIN["/login\nLoginPage"]
    ROOT --> CAD["/cadastro\nRegisterPage"]

    ROOT --> GUARD{ProtectedRoute\nrole === admin?}
    GUARD -- "não autenticado" --> LOGIN
    GUARD -- "autenticado, role != admin" --> HOME
    GUARD -- "admin ✅" --> ADMIN["/admin\nAdminDashboard"]
    ADMIN --> MGM["/admin/campanhas\nCampaignManagePage"]
    MGM --> NOVA["/admin/campanhas/nova\nCampaignForm create"]
    MGM --> EDIT["/admin/campanhas/:id/editar\nCampaignForm edit"]

    style GUARD fill:#FEF2F2,stroke:#EF4444
    style HOME fill:#FFFBEB,stroke:#F59E0B
    style ADMIN fill:#F0FDF4,stroke:#22C55E
```
