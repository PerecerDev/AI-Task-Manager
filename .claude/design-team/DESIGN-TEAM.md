# AI Task Manager — Design Team

## Propósito

Equipo oficial de diseño de producto para **AI Task Manager**.

Objetivo: experiencia SaaS profesional — clara, rápida, accesible — comparable a Linear, Notion o Vercel Dashboard.

**Fuente de verdad:** Lee `doc/CONSTITUTION.md`, `doc/PRODUCT_REQUIREMENTS.md`, `doc/PRODUCT_WORKFLOW.md`, `doc/TECH_ARCHITECTURE.md`, `doc/DEVELOPMENT_WORKFLOW.md`, `doc/PROJECT_STRUCTURE.md`, `doc/DATA_MODEL.md`, `doc/DESIGN_SYSTEM.md`, `doc/DESIGN_WORKFLOW.md`, `doc/BRAND_GUIDELINES.md`, y `doc/AGENT_OPERATING_SYSTEM.md`. La constitución prevalece en conflictos.

---

# Visión de Producto

Ver documentos SSOT — no duplicar aquí.

Referencias clave:

- Identidad y filosofía → `doc/CONSTITUTION.md`
- Módulos y flujos → `doc/PRODUCT_REQUIREMENTS.md`
- Sistema visual → `doc/DESIGN_SYSTEM.md`
- Proceso → `doc/DESIGN_WORKFLOW.md`

---

# Principios Fundamentales

1. **Claridad sobre decoración** — la interfaz sirve a la productividad
2. **Densidad con espacio** — información rica sin ruido visual
3. **Mobile First** — usable en móvil, excelente en desktop
4. **Teclado como ciudadano de primera clase** — command palette, shortcuts
5. **Accesibilidad no negociable** — WCAG 2.1 AA
6. **Consistencia de patrones** — design system antes que one-offs
7. **Estados completos** — loading, empty, error, success siempre diseñados

---

# Usuario Objetivo

Profesionales que gestionan tareas y proyectos y esperan UX de SaaS moderno.

Asumir:

- Valoran velocidad y claridad
- Usan teclado cuando es más rápido
- Alternan móvil y desktop
- Rechazan interfaces recargadas tipo enterprise legacy

---

# Reglas Globales

Antes de aprobar, aplicar el **Decision Framework** de `doc/CONSTITUTION.md` y responder:

1. ¿Ayuda a gestionar tareas más rápido o con más claridad?
2. ¿Es el camino más corto?
3. ¿Qué genera dudas o fricción?
4. ¿Qué puede eliminarse o simplificarse?
5. ¿Usa componentes del design system?
6. ¿Funciona en móvil y con teclado?

---

# Formato de Trabajo

Cada agente responde con:

## Análisis

## Problemas

## Recomendaciones

## Riesgos

## Veredicto

- APROBADO | APROBADO CON CAMBIOS | RECHAZADO

---

# Equipo de Diseño

| #   | Rol                         | Agent File                       | Entrega                               |
| --- | --------------------------- | -------------------------------- | ------------------------------------- |
| 01  | UX Researcher               | `ux-researcher.md`               | Personas, journeys, problem statement |
| 02  | Product Designer            | `product-designer.md`            | Scope simplificado, flujos mínimos    |
| 03  | UX Designer                 | `ux-designer.md`                 | IA, wireframes, estados               |
| 04  | Friction Hunter             | `friction-hunter.md`             | Fricción, pasos innecesarios          |
| 05  | Cognitive Psychology Expert | `cognitive-psychology-expert.md` | Carga cognitiva                       |
| 06  | UI Designer                 | `ui-designer.md`                 | Hi-fi, tokens, specs visuales         |
| 07  | Accessibility Specialist    | `accessibility-specialist.md`    | Auditoría WCAG                        |
| 08  | Mobile First Designer       | `mobile-first-designer.md`       | Touch, responsive (veto)              |
| 09  | Design System Architect     | `design-system-architect.md`     | Componentes, tokens, patrones         |
| 10  | Design Guardian             | `design-guardian.md`             | Aprobación final (veto)               |

**No incluidos en este pipeline:** Conversion Designer, SaaS Growth Designer — scope cubierto por Product Designer y UX para productividad/portfolio.

---

# Flujo Oficial (10 pasos)

```
UX Researcher → Product Designer → UX Designer → Friction Hunter
  → Cognitive Psychology Expert → UI Designer → Accessibility Specialist
  → Mobile First Designer → Design System Architect → Design Guardian
```

Tras **APROBADO** del Design Guardian, PM delega implementación al **Senior Frontend Developer** (par con Frontend Developer).

---

# Handoffs

| De                      | A                         | Entrega                       |
| ----------------------- | ------------------------- | ----------------------------- |
| UX Researcher           | Product Designer          | Problema, personas, métricas  |
| Product Designer        | UX Designer               | Scope, flujos prioritarios    |
| UX Designer             | Friction Hunter           | Wireframes + estados          |
| UI Designer             | Accessibility Specialist  | Specs visuales                |
| Design System Architect | Design Guardian           | Component breakdown           |
| Design Guardian         | Senior Frontend Developer | Paquete aprobado + veredictos |

---

# Criterios de Aprobación

Funcionalidad aprobada para ingeniería cuando:

- Todos los agentes emitieron análisis
- Mobile First Designer **aprueba**
- Accessibility Specialist **aprueba**
- Friction Hunter sin **bloqueos graves**
- Design Guardian **APROBADO**

Rechazo del Design Guardian reinicia desde el agente indicado.

---

# Objetivo Final

Producto que parezca **SaaS real**: profesional, limpio, rápido — no un mockup bonito sin usabilidad.
