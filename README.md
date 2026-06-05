<div align="center">

# AI Task Manager

**Aplicación web de productividad con calidad SaaS — portfolio de ingeniería frontend avanzada.**

Gestiona proyectos, tareas y flujos de trabajo con una experiencia inspirada en Linear, Notion y Vercel Dashboard.

<br />

<!-- SYNC:VERSION_BADGES_START -->

![Version](https://img.shields.io/badge/version-0.1.0-2563eb?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)
<!-- SYNC:VERSION_BADGES_END -->

<br />

![Vista previa del dashboard de AI Task Manager](./docs/assets/dashboard-preview.png)

<br />

[**Demo en vivo**](#demo) · [**Instalación**](#instalación) · [**Documentación**](./doc/README.md) · [**Contribuir**](#contribución)

</div>

---

## Descripción

### El problema

Gestionar proyectos y tareas en herramientas genéricas suele implicar interfaces lentas, flujos confusos y poca claridad sobre el estado real del trabajo. Para un equipo de una persona —o para demostrar competencia técnica en un portfolio— hace falta una aplicación que combine **velocidad**, **claridad visual** y **disciplina de ingeniería**.

### Por qué existe

**AI Task Manager** nace como proyecto portfolio de referencia: demostrar que es posible construir una SPA de productividad con estándares de producción — arquitectura por features, TypeScript estricto, testing, accesibilidad, rendimiento y un design system coherente — sin depender de un backend real en la primera fase.

### Enfoque

| Principio              | Aplicación                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------- |
| **Frontend-first**     | SPA con capa de servicios mock API-ready; el backend se integra sin reescribir la UI                |
| **Feature-based**      | Código organizado por dominio (`tasks`, `projects`, `auth`…), no por tipo técnico                   |
| **Calidad invisible**  | Estados loading/empty/error en cada vista; WCAG 2.1 AA; mobile-first                                |
| **IA como acelerador** | Agentes y copilotos aceleran el desarrollo; arquitectura y revisión siguen siendo ingeniería humana |
| **Documento vivo**     | SSOT en `doc/`; este README se sincroniza con `npm run readme:sync`                                 |

---

## Características principales

### Implementadas

<!-- SYNC:IMPLEMENTED_FEATURES_START -->

- ✅ **ai** — Asistente IA (mock) — descripciones, subtareas y análisis
- ✅ **auth** — Autenticación (mock) y rutas protegidas
- ✅ **calendar** — Vista calendario
- ✅ **command-palette** — Command palette (navegación por teclado)
- ✅ **dashboard** — Dashboard con resumen y acciones rápidas
- ✅ **kanban** — Vista Kanban con drag & drop
- ✅ **labels** — Etiquetas y filtrado por labels
- ✅ **projects** — Gestión de proyectos (listado y detalle)
- ✅ **search** — Búsqueda y filtros avanzados de tareas
- ✅ **settings** — Ajustes — tema claro/oscuro y preferencias
- ✅ **statistics** — Estadísticas y gráficos de progreso
- ✅ **tasks** — Tareas — CRUD, prioridades, estados y fechas

<!-- SYNC:IMPLEMENTED_FEATURES_END -->

### Próximamente

- 🔲 Backend real y persistencia (PostgreSQL / API REST)
- 🔲 Autenticación con proveedor real (OAuth, JWT)
- 🔲 Integración LLM real para el asistente IA
- 🔲 Centro de notificaciones in-app
- 🔲 Modo invitado / trial
- 🔲 Colaboración en tiempo real
- 🔲 Importación desde Jira, Asana, etc.

---

## Demo

| Recurso                   | Enlace                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------- |
| **Aplicación desplegada** | _Próximamente — [Vercel](https://vercel.com)_                                          |
| **Repositorio**           | [github.com/PerecerDev/AI-Task-Manager](https://github.com/PerecerDev/AI-Task-Manager) |

**Credenciales de demo (entorno local):**

```
Email:    demo@aitaskmanager.dev
Password: demo1234
```

---

## Tecnologías

<table>
<tr><th>Categoría</th><th>Stack</th></tr>
<tr><td><strong>Frontend</strong></td><td>React 19, TypeScript 5.8, Vite 6, Tailwind CSS 3</td></tr>
<tr><td><strong>Estado</strong></td><td>TanStack Query 5 (server/async), Zustand 5 (UI global)</td></tr>
<tr><td><strong>Routing</strong></td><td>React Router 7 — lazy loading y rutas protegidas</td></tr>
<tr><td><strong>Formularios</strong></td><td>React Hook Form + Zod + @hookform/resolvers</td></tr>
<tr><td><strong>UI / UX</strong></td><td>Lucide React, cmdk, @dnd-kit, date-fns, clsx, tailwind-merge</td></tr>
<tr><td><strong>Testing</strong></td><td>Vitest 3, React Testing Library, jsdom, coverage v8</td></tr>
<tr><td><strong>Calidad</strong></td><td>ESLint 9, Prettier 3, Husky 9, lint-staged 15</td></tr>
<tr><td><strong>IA (desarrollo)</strong></td><td>Cursor, Claude Code, agentes especializados, MCP, GitHub Copilot</td></tr>
<tr><td><strong>Deployment</strong></td><td>Vercel (SPA), GitHub Actions (CI)</td></tr>
</table>

---

## Arquitectura

La aplicación sigue una **arquitectura por features** con separación clara de responsabilidades:

```
UI → hooks → TanStack Query → services → mock API (futuro: HTTP)
         ↓
   invalidación de caché → actualización de UI
```

Los formularios fluyen por **React Hook Form → Zod → service → mutation**. El estado global se reserva para datos de UI (tema, sidebar, command palette); los datos de dominio viven en TanStack Query.

```mermaid
flowchart TB
  subgraph Client["Browser (SPA)"]
    Router["React Router"]
    Layout["App Layout"]
    Features["Feature Modules"]
    DS["Design System"]
    Router --> Layout --> Features
    Features --> DS
  end

  subgraph State["State Layer"]
    RQ["TanStack Query"]
    ZS["Zustand"]
    RHF["React Hook Form"]
  end

  subgraph Data["Data Layer"]
    Services["Feature Services"]
    Mock["Mock API / Seed Data"]
    Future["Future REST API"]
  end

  Features --> RQ & ZS & RHF
  RQ --> Services
  Services --> Mock
  Services -.-> Future
```

**Reglas clave:**

- Las features no importan internals de otras features; la comunicación pasa por `shared/` o APIs públicas (`index.ts`).
- Los servicios mock comparten interfaz con la API futura — cambiar mock → backend no requiere reescribir componentes.
- Code splitting por ruta con `React.lazy` y chunks manuales para vendor y query.

Documentación detallada: [`doc/TECH_ARCHITECTURE.md`](./doc/TECH_ARCHITECTURE.md) · [`doc/PROJECT_STRUCTURE.md`](./doc/PROJECT_STRUCTURE.md)

---

## Estructura de carpetas

```
ai-task-manager/
├── .claude/                 # Red de agentes IA, planes y reportes
├── .github/workflows/       # CI (typecheck, lint, test, build)
├── doc/                     # Documentación SSOT del proyecto
├── docs/assets/             # Capturas, GIFs y assets del README
├── public/                  # Assets estáticos de Vite
├── scripts/                 # Utilidades (sync README, etc.)
├── src/
│   ├── app/                 # Router, providers, layout (shell)
│   ├── features/            # Módulos de dominio
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── tasks/
│   │   ├── kanban/
│   │   ├── calendar/
│   │   ├── search/
│   │   ├── command-palette/
│   │   ├── labels/
│   │   ├── settings/
│   │   ├── statistics/
│   │   └── ai/
│   ├── shared/              # Design system, hooks, stores, mocks
│   ├── styles/              # CSS global y tokens Tailwind
│   └── test/                # Setup de Vitest
├── LICENSE
├── README.md
├── package.json
├── vite.config.ts
├── tailwind.config.ts
└── vercel.json
```

| Directorio                  | Propósito                                             |
| --------------------------- | ----------------------------------------------------- |
| `src/app/`                  | Bootstrap, router, providers y layout principal       |
| `src/features/<name>/`      | UI, hooks, services, types y tests del dominio        |
| `src/shared/components/ui/` | Primitivos del design system (Button, Input, Modal…)  |
| `src/shared/stores/`        | Estado global de UI (tema, sidebar)                   |
| `src/shared/mocks/`         | Datos semilla y utilidades mock                       |
| `doc/`                      | Constitución, requisitos, arquitectura, design system |
| `.claude/`                  | Orquestación de agentes y planes de features          |

---

## Instalación

### Requisitos previos

- **Node.js** 22 LTS (recomendado; coincide con CI)
- **npm** 10+

### Pasos

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/PerecerDev/AI-Task-Manager.git
   cd AI-Task-Manager
   ```

2. **Instala dependencias**

   ```bash
   npm install
   ```

   El hook `prepare` configura Husky automáticamente para los pre-commits.

3. **Configura variables de entorno** (opcional)

   ```bash
   cp .env.example .env
   ```

4. **Arranca el servidor de desarrollo**

   ```bash
   npm run dev
   ```

5. Abre [http://localhost:5173](http://localhost:5173) e inicia sesión con las [credenciales de demo](#demo).

Para validar que todo el toolchain funciona antes de contribuir:

```bash
npm run typecheck && npm run lint && npm run test && npm run build
```

---

## Scripts disponibles

| Script            | Comando                        | Descripción                                                         |
| ----------------- | ------------------------------ | ------------------------------------------------------------------- |
| Desarrollo        | `npm run dev`                  | Servidor Vite en `localhost:5173` con HMR                           |
| Build             | `npm run build`                | Typecheck (`tsc -b`) + bundle de producción en `dist/`              |
| Preview           | `npm run preview`              | Sirve el build local para validar antes de desplegar                |
| Tests             | `npm run test`                 | Ejecuta Vitest una vez (modo CI)                                    |
| Tests watch       | `npm run test:watch`           | Vitest en modo interactivo                                          |
| Coverage          | `npm run test:coverage`        | Informe de cobertura HTML en `coverage/`                            |
| Lint              | `npm run lint`                 | ESLint sobre todo el proyecto                                       |
| Lint fix          | `npm run lint:fix`             | ESLint con corrección automática                                    |
| Format            | `npm run format`               | Prettier — formatea archivos TS/TSX/CSS/JSON/MD                     |
| Format check      | `npm run format:check`         | Verifica formato sin modificar (usado en CI)                        |
| Typecheck         | `npm run typecheck`            | `tsc -b --noEmit` — validación estricta de tipos                    |
| Sync README       | `npm run readme:sync`          | Actualiza badges, features y métricas en este README                |
| Captura dashboard | `npm run screenshot:dashboard` | Genera `docs/assets/dashboard-preview.png` (requiere `npm run dev`) |

---

## Variables de entorno

Copia `.env.example` a `.env`. Todas las variables usan el prefijo `VITE_` (expuestas al cliente de forma segura).

| Variable        | Requerida | Descripción                      | Valor por defecto |
| --------------- | --------- | -------------------------------- | ----------------- |
| `VITE_APP_NAME` | No        | Nombre mostrado en la aplicación | `AI Task Manager` |

> **Nota de seguridad:** No incluyas secretos, API keys ni credenciales en variables `VITE_*`. El bundle del cliente es público. Cuando se integre un backend real, los secretos vivirán en el servidor.

---

## Flujo de desarrollo

### Ramas

- **Trunk-based:** ramas de feature cortas desde `main`
- Nombre sugerido: `feat/nombre-corto`, `fix/descripcion`, `docs/actualizacion`

### Commits — Conventional Commits

Se recomienda el formato [Conventional Commits](https://www.conventionalcommits.org/):

```
feat(tasks): add due date filter to task list
fix(auth): redirect to login on expired session
docs: update README installation steps
test(kanban): cover column reorder edge cases
refactor(shared): extract cn utility tests
```

Prefijos habituales: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`.

### Pull Requests

Cada PR debe incluir:

- [ ] Resumen del cambio y enlace al plan en `.claude/plans/` (si aplica)
- [ ] Capturas o video para cambios de UI (modo claro y oscuro)
- [ ] Tests para comportamiento nuevo
- [ ] Sin violaciones de ESLint/Prettier
- [ ] `npm run readme:sync` si se añadió un módulo en `src/features/`
- [ ] CI en verde (typecheck, lint, format, test, build)

Flujo completo: [`doc/DEVELOPMENT_WORKFLOW.md`](./doc/DEVELOPMENT_WORKFLOW.md)

---

## Testing

**Filosofía:** probar comportamiento observable, no detalles de implementación.

| Nivel       | Herramienta             | Alcance                                                               |
| ----------- | ----------------------- | --------------------------------------------------------------------- |
| Unitario    | Vitest                  | Utilidades puras (`kanbanHelpers`, `fuzzyMatch`, `applyTaskFilters`…) |
| Componente  | RTL + Vitest            | Design system y componentes con interacción                           |
| Integración | RTL + mocks de services | Flujos críticos de features                                           |

**Convenciones:**

- Tests colocados en `__tests__/` o junto al archivo (`*.test.ts(x)`)
- Mock de services, no de `fetch` global
- Setup compartido en `src/test/setup.ts`
- Cobertura orientada a features críticas, no al 100 % por vanidad

```bash
npm run test          # CI — una ejecución
npm run test:watch    # desarrollo
npm run test:coverage # informe HTML
```

---

## Calidad del código

| Herramienta     | Rol                                                                                |
| --------------- | ---------------------------------------------------------------------------------- |
| **ESLint 9**    | Reglas TypeScript + React Hooks + React Refresh; config flat en `eslint.config.js` |
| **Prettier 3**  | Formato consistente; plugin Tailwind para ordenar clases                           |
| **Husky**       | Git hooks — ejecuta checks antes de commit                                         |
| **lint-staged** | Solo archivos staged: ESLint --fix + Prettier en TS/TSX; Prettier en CSS/JSON/MD   |

**Pre-commit** (`.husky/pre-commit`):

```bash
npx lint-staged
```

**CI** (`.github/workflows/ci.yml`) ejecuta en cada push/PR a `main`:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run format:check`
4. `npm run test`
5. `npm run build`
6. `npm run readme:sync` + verificación de que README no quedó desactualizado

---

## IA en el desarrollo

Este proyecto utiliza IA como **acelerador de ingeniería**, no como sustituto de criterio técnico.

### Herramientas

| Herramienta                | Uso                                                                         |
| -------------------------- | --------------------------------------------------------------------------- |
| **Cursor / Claude Code**   | IDE agentico; orquestación del Project Manager ([`CLAUDE.md`](./CLAUDE.md)) |
| **Agentes especializados** | 30+ roles en `.claude/agents/` — UX, arquitectura, frontend, QA, seguridad… |
| **MCP**                    | Integración con Neon, Render, Vercel y herramientas externas                |
| **GitHub Copilot**         | Autocompletado y sugerencias en el editor                                   |

### Cómo funciona

```
Cliente → PM (CLAUDE.md) → Business Analyst → Plan aprobado
         → Pipeline de diseño (10 pasos) → Pipeline de ingeniería (14 pasos) → QA → Entrega
```

- Los agentes leen la documentación SSOT en `doc/` antes de actuar.
- Las decisiones de **arquitectura**, **scope** y **calidad** requieren aprobación humana.
- Los reportes de sesión viven en `.claude/reports/`.
- La feature **AI Assist** en la app usa servicios mock (`aiService.ts`) — plantillas inteligentes que simulan latencia de LLM; la integración real es roadmap.

> La IA acelera la escritura de código y la exploración. La revisión, los gates de diseño/ingeniería y el sign-off final siguen siendo responsabilidad del equipo de ingeniería.

---

## Roadmap

| Fase     | Objetivo                                                                 | Estado         |
| -------- | ------------------------------------------------------------------------ | -------------- |
| **MVP**  | Shell, auth mock, dashboard, proyectos, tareas, dark mode, design system | ✅ Completado  |
| **v0.2** | Kanban, calendario, filtros, command palette, estadísticas, IA mock      | ✅ Completado  |
| **v0.3** | Despliegue producción, capturas README, pulido a11y/performance          | 🔄 En curso    |
| **v1.0** | Backend real, auth OAuth, persistencia                                   | 📋 Planificado |
| **v1.x** | LLM real, notificaciones, colaboración                                   | 📋 Planificado |

Consulta [`doc/PRODUCT_REQUIREMENTS.md`](./doc/PRODUCT_REQUIREMENTS.md) para el alcance completo de módulos.

---

## Decisiones técnicas

| Decisión      | Elección                                   | Motivo                                               |
| ------------- | ------------------------------------------ | ---------------------------------------------------- |
| Arquitectura  | Feature-based modules                      | Escalabilidad, ownership claro, portfolio legible    |
| Server state  | TanStack Query                             | Caché, mutations, invalidación — listo para API real |
| Client state  | Zustand (solo UI)                          | Mínimo boilerplate; no duplicar datos de servidor    |
| Mock layer    | Services con misma interfaz que API futura | Swap mock → backend sin tocar UI                     |
| Styling       | Tailwind + design system propio            | Velocidad + consistencia sin lock-in de librería UI  |
| Routing       | React Router 7 + lazy routes               | Code splitting por vista                             |
| Validación    | Zod en forms y DTOs                        | Un solo source of truth para tipos runtime           |
| Deploy        | Vercel static SPA                          | Zero-config para Vite; previews en PR                |
| Documentación | SSOT en `doc/` + README sincronizado       | Evitar drift entre código y docs                     |

ADRs y planes de features: [`.claude/plans/`](./.claude/plans/) · [`.claude/decisions/`](./.claude/decisions/)

---

## Mantener el README actualizado

Este README es un **documento vivo**. Las secciones entre marcadores `<!-- SYNC:... -->` se actualizan automáticamente:

```bash
npm run readme:sync
```

El script `scripts/sync-readme.mjs` sincroniza:

- Badges de versión
- Lista de módulos en `src/features/`
- Métricas del proyecto (tests, fecha de sync)

**Cuándo ejecutarlo:** al añadir un feature module, cambiar versión en `package.json`, o antes de abrir un PR que afecte la estructura del proyecto.

<!-- SYNC:PROJECT_STATS_START -->

| Métrica                    | Valor      |
| -------------------------- | ---------- |
| Versión                    | `0.1.0`    |
| Módulos en `src/features/` | 12         |
| Archivos de test           | 9          |
| Última sincronización      | 2026-07-03 |

<!-- SYNC:PROJECT_STATS_END -->

---

## Contribución

Las contribuciones son bienvenidas. Para mantener la calidad del portfolio:

1. Abre un **issue** describiendo el problema o la mejora
2. Espera alineación en scope (especialmente para backend o cambios arquitectónicos)
3. Crea una rama desde `main`
4. Sigue [`doc/DEVELOPMENT_WORKFLOW.md`](./doc/DEVELOPMENT_WORKFLOW.md)
5. Asegura que CI pasa localmente
6. Abre un **Pull Request** con descripción clara y evidencia visual si hay cambios de UI

Para cambios mayores, revisa primero [`doc/CONSTITUTION.md`](./doc/CONSTITUTION.md) — define los límites no negociables del proyecto.

---

## Documentación

| Documento                                                      | Contenido                                   |
| -------------------------------------------------------------- | ------------------------------------------- |
| [`doc/README.md`](./doc/README.md)                             | Índice de documentación                     |
| [`doc/CONSTITUTION.md`](./doc/CONSTITUTION.md)                 | Identidad, filosofía y límites del producto |
| [`doc/PRODUCT_REQUIREMENTS.md`](./doc/PRODUCT_REQUIREMENTS.md) | Módulos, flujos y criterios de éxito        |
| [`doc/TECH_ARCHITECTURE.md`](./doc/TECH_ARCHITECTURE.md)       | Stack, patrones y principios técnicos       |
| [`doc/DESIGN_SYSTEM.md`](./doc/DESIGN_SYSTEM.md)               | Tokens, componentes y anti-patterns         |
| [`CLAUDE.md`](./CLAUDE.md)                                     | Orquestación del equipo de agentes IA       |

---

## Licencia

Distribuido bajo la licencia **MIT**. Ver [LICENSE](./LICENSE) para más información.

---

<div align="center">

Construido con disciplina de ingeniería frontend y un equipo de agentes IA orquestados.

**[⬆ Volver arriba](#ai-task-manager)**

</div>
