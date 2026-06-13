# Frontend — Coleta Pet

Aplicativo web mobile-first construído com React 18 + Vite 5 + TypeScript + TailwindCSS.

## Stack

| Tecnologia | Versão | Uso |
|---|---|---|
| React | ^18 | UI framework |
| Vite | ^5 | Build tool + dev server |
| TypeScript | ^5 | Tipagem estática |
| TailwindCSS | ^3 | Estilização mobile-first |
| React Router v6 | ^6 | Roteamento SPA |
| Axios | ^1 | Chamadas HTTP |
| Zustand | ^4 | Estado global (auth) |
| @tanstack/react-query | ^5 | Cache e estado de servidor |
| React Hook Form | ^7 | Formulários |
| Zod | ^3 | Validação de esquemas |
| react-hot-toast | ^2 | Notificações toast |
| lucide-react | ^0 | Ícones |

## Estrutura

```
src/
├── main.tsx              # Entry point — QueryClientProvider + Toaster
├── App.tsx               # BrowserRouter + Routes + Layout
├── index.css             # Tailwind directives + utilitários globais
├── types/
│   └── index.ts          # Interfaces TypeScript de domínio
├── store/
│   └── authStore.ts      # Zustand store persistido (token + user + role)
├── services/
│   ├── api.ts            # Instância Axios com interceptors de auth e 401
│   ├── auth.service.ts
│   ├── campaigns.service.ts
│   ├── points.service.ts
│   └── awareness.service.ts
├── utils/
│   └── helpers.ts        # formatDate, CAMPAIGN_TYPE_LABELS, WEEK_DAY_LABELS...
├── components/
│   ├── layout/
│   │   ├── Header.tsx    # Sticky, mobile hamburger, links de nav, login/logout
│   │   └── Footer.tsx    # Endereço da Paróquia, links rápidos
│   ├── ui/
│   │   ├── Button.tsx    # Variantes: primary (amber), secondary (teal), ghost, danger
│   │   ├── Badge.tsx     # Pill colorida para tipo de campanha
│   │   ├── Modal.tsx     # Overlay com backdrop blur
│   │   └── Spinner.tsx   # Loading state
│   ├── campaigns/
│   │   └── CampaignCard.tsx
│   ├── points/
│   │   └── PointCard.tsx
│   └── auth/
│       └── ProtectedRoute.tsx  # Redireciona para /login se não autenticado
└── pages/
    ├── HomePage.tsx        # Landing page completa
    ├── PointsPage.tsx      # Lista de pontos de coleta
    ├── CampaignsPage.tsx   # Lista com filtro por tipo
    ├── AwarenessPage.tsx   # Artigos em accordion com tabs por categoria
    ├── LoginPage.tsx       # Formulário de login
    ├── RegisterPage.tsx    # Formulário de cadastro de voluntário
    └── admin/
        ├── AdminDashboard.tsx      # Stats + lista de campanhas
        ├── CampaignManagePage.tsx  # CRUD com confirmação de delete
        └── CampaignForm.tsx        # Criar e editar campanha
```

## Rotas

| Path | Componente | Proteção |
|---|---|---|
| `/` | HomePage | Pública |
| `/pontos` | PointsPage | Pública |
| `/campanhas` | CampaignsPage | Pública |
| `/cuidados` | AwarenessPage | Pública |
| `/login` | LoginPage | Redireciona se autenticado |
| `/cadastro` | RegisterPage | Redireciona se autenticado |
| `/admin` | AdminDashboard | Role: admin |
| `/admin/campanhas` | CampaignManagePage | Role: admin |
| `/admin/campanhas/nova` | CampaignForm | Role: admin |
| `/admin/campanhas/:id/editar` | CampaignForm | Role: admin |

## Design System

### Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `amber-500` | `#F59E0B` | CTA principal, hero, header |
| `amber-600` | `#D97706` | Hover sobre amber |
| `teal-600` | `#0D9488` | Ações secundárias, pontos de coleta |
| `amber-50` | `#FFFBEB` | Background das páginas |
| `slate-800` | `#1E293B` | Texto principal |

### Tipografia

- **Nunito** (Google Fonts) — headings, títulos de seção, botões
- **Inter** (Google Fonts) — corpo do texto, labels, descrições
- Carregadas via `<link>` no `index.html` para performance

### Responsividade

Padrão mobile-first com TailwindCSS:
- Base: layout em coluna única
- `sm:` (≥640px): 2 colunas para cards
- `lg:` (≥1024px): 3 colunas para cards, max-w-6xl centralizado

## Estado Global (Zustand)

`authStore.ts` persiste no `localStorage` via `zustand/middleware/persist`:

```ts
{
  token: string | null,
  user: { id, name, email, role } | null,
  isAuthenticated: boolean,
  login(token, user): void,
  logout(): void
}
```

O interceptor do Axios lê `useAuthStore.getState().token` a cada requisição.
Em resposta 401, chama `logout()` e redireciona para `/login`.

## Fetch de Dados (React Query)

Queries são declaradas com `useQuery` nas páginas, com `queryKey` incluindo filtros:

```ts
useQuery({ queryKey: ['campaigns', filter], queryFn: () => campaignsService.getAll(filter) })
```

Mutations (`useMutation`) invalidam a query correspondente no `onSuccess`:

```ts
onSuccess: () => queryClient.invalidateQueries({ queryKey: ['campaigns'] })
```

## Variáveis de Ambiente

Crie um `.env.local` na pasta `web/`:

```
VITE_API_URL=http://localhost:3000
```

## Comandos

```bash
npm install     # instalar dependências
npm run dev     # dev server em localhost:5173
npm run build   # build de produção
npm run preview # preview do build
```

## Fluxo de Autenticação

1. Usuário preenche `/login` → `authService.login()` → JWT retornado
2. `useAuthStore.login(token, user)` persiste no localStorage
3. Axios interceptor injeta `Authorization: Bearer <token>` em todas as requisições
4. `ProtectedRoute` verifica `isAuthenticated` e `user.role` antes de renderizar rotas admin
5. Logout limpa store e localStorage → Axios para de enviar token

## Seções da HomePage

1. **Hero** — gradient âmbar com paw prints decorativos, headline e 2 CTAs
2. **Como funciona** — 3 cards com ícones e passos numerados
3. **Ponto em destaque** — primeiro ponto ativo da API
4. **Campanhas ativas** — grid com até 3 campanhas
5. **Cuidados** — 2 artigos de conscientização
6. **CTA Banner** — convite para cadastro de voluntário
