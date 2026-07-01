# Desafio Angular — Dashboard FORD (Sprint 07)

Projeto completo: back-end (Express + SQLite) e front-end (Angular + TypeScript + RxJS + Bootstrap).

## ⚠️ Observação importante sobre o back-end

O arquivo ZIP fornecido pela SENAI continha apenas `server.js`, `package.json` e o banco
`data2.db` — as pastas `config/`, `app/api`, `app/routes` e `app/infra` vieram **vazias**, ou
seja, o back-end não rodava (faltava todo o código-fonte do Express). Esse projeto já vem com
esses arquivos completados, lendo os dados reais que já estavam no `data2.db` (usuários,
veículos e dados de telemetria).

## Estrutura

```
projeto-final/
├── backend/      → API REST (Express + SQLite), porta 3000
└── frontend/      → Aplicação Angular, porta 4200
```

## Como rodar

### 1. Back-end

```bash
cd backend
npm install
npm start
```

A API sobe em `http://localhost:3000` com as rotas:
- `POST /login` — body `{ "nome": "admin", "senha": "123456" }`
- `GET /user`
- `GET /vehicle`
- `GET /vehicleData`

### 2. Front-end

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

Acesse `http://localhost:4200`.

> Requer Node.js 18+ (recomendado para Angular 16).

### Login

| Usuário | Senha  |
|---------|--------|
| admin   | 123456 |
| diogo   | 1234   |

## Onde cada requisito do desafio foi implementado

| Ação / Passo | Onde está |
|---|---|
| Ação 1 — Login (form, botão, autenticação no back-end) | `frontend/src/app/login/` + `AuthService` (`POST /login`) |
| Ação 2 — Passo 4 (card de boas-vindas) | `home.component.html` |
| Ação 2 — Passo 5 (logout) | `home.component.ts` → `logout()` |
| Ação 2 — Passo 6 (imagem de fundo) | `home.component.css` |
| Ação 2 — Passo 7 (link para dashboard) | `home.component.html` |
| Ação 3 — Passo 8 (busca por modelo, dados do back-end) | `dashboard/components/vehicle-search/` (`GET /vehicle`) |
| Ação 3 — Passo 9 (3 cards reativos ao modelo selecionado) | `dashboard/components/stats-cards/` |
| Ação 3 — Passo 10 (imagem central do veículo) | dentro de `vehicle-search.component.html` |
| Ação 3 — Passo 11 (tabela + busca por VIN) | `dashboard/components/vehicle-table/` (`GET /vehicleData`) |

## Modules / Components / Services (Angular)

- **Modules**: `AppModule`, `LoginModule`, `HomeModule`, `DashboardModule` (lazy-loaded via rotas)
- **Components**: `LoginComponent`, `HomeComponent`, `DashboardComponent`, `VehicleSearchComponent`,
  `StatsCardsComponent`, `VehicleTableComponent`
- **Services**: `AuthService`, `VehicleService`
- **Guard**: `AuthGuard` (protege `/home` e `/dashboard`)

## Diretivas usadas

`*ngIf`, `*ngFor`, `[(ngModel)]`, `[ngClass]`, `[formControl]` / `formControlName` (Reactive Forms)

## Operadores RxJS usados (e onde)

| Operador | Onde |
|---|---|
| `map` | `AuthService.login()`, filtro de busca em `vehicle-search` e `vehicle-table` |
| `pluck` | `vehicle-search.component.ts` — extrai o nome do modelo do veículo selecionado |
| `debounceTime` | campo de busca de modelo (`vehicle-search`) e campo de busca por VIN (`vehicle-table`) |
| `filter` | `vehicle-search.component.ts` e `stats-cards.component.ts` |
| `distinctUntilChanged` | ambos os campos de busca (evita refiltrar com o mesmo termo) |

## Por que não usei o ZIP do back-end "como veio"

O `npm install && npm start` indicado no enunciado pressupõe que o código do Express já existisse.
Como ele não veio no pacote, reconstruí os arquivos faltantes (`config/express.js`,
`app/infra/database.js`, `app/api/*Controller.js`, `app/routes/index.js`) lendo diretamente as
tabelas do `data2.db` (`user`, `VEHICLE`, `VEHICLEDATA`) e expondo exatamente os campos que os
modelos TypeScript fornecidos (`Veiculo`, `Usuario`) esperam.
