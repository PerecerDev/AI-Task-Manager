#!/usr/bin/env node
/**
 * Keeps README.md metadata in sync with the repository.
 * Run: npm run readme:sync
 * CI validates that README is up to date after this script runs.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const readmePath = join(root, 'README.md');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

const FEATURE_LABELS = {
  auth: 'Autenticación (mock) y rutas protegidas',
  dashboard: 'Dashboard con resumen y acciones rápidas',
  projects: 'Gestión de proyectos (listado y detalle)',
  tasks: 'Tareas — CRUD, prioridades, estados y fechas',
  kanban: 'Vista Kanban con drag & drop',
  calendar: 'Vista calendario',
  labels: 'Etiquetas y filtrado por labels',
  search: 'Búsqueda y filtros avanzados de tareas',
  'command-palette': 'Command palette (navegación por teclado)',
  settings: 'Ajustes — tema claro/oscuro y preferencias',
  statistics: 'Estadísticas y gráficos de progreso',
  ai: 'Asistente IA (mock) — descripciones, subtareas y análisis',
};

function listFeatureModules() {
  const featuresDir = join(root, 'src', 'features');
  if (!existsSync(featuresDir)) return [];
  return readdirSync(featuresDir)
    .filter((name) => statSync(join(featuresDir, name)).isDirectory())
    .sort();
}

function countTestFiles(dir = join(root, 'src')) {
  if (!existsSync(dir)) return 0;
  let count = 0;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      count += countTestFiles(full);
    } else if (/\.test\.(ts|tsx)$/.test(entry)) {
      count += 1;
    }
  }
  return count;
}

function replaceBlock(content, name, body) {
  const start = `<!-- SYNC:${name}_START -->`;
  const end = `<!-- SYNC:${name}_END -->`;
  const pattern = new RegExp(`${start}[\\s\\S]*?${end}`, 'm');
  if (!pattern.test(content)) {
    console.warn(`Warning: SYNC block "${name}" not found in README.md`);
    return content;
  }
  return content.replace(pattern, `${start}\n${body}\n${end}`);
}

const features = listFeatureModules();
const testCount = countTestFiles();
const syncDate = new Date().toISOString().slice(0, 10);

const versionBadges = `![Version](https://img.shields.io/badge/version-${pkg.version}-2563eb?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)
![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646cff?style=flat-square&logo=vite&logoColor=white)
![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)`;

const implementedFeatures = features
  .map((f) => `- ✅ **${f}** — ${FEATURE_LABELS[f] ?? 'Módulo de dominio implementado'}`)
  .join('\n');

const statsBlock = `| Métrica | Valor |
| ------- | ----- |
| Versión | \`${pkg.version}\` |
| Módulos en \`src/features/\` | ${features.length} |
| Archivos de test | ${testCount} |
| Última sincronización | ${syncDate} |`;

let readme = readFileSync(readmePath, 'utf8');
readme = replaceBlock(readme, 'VERSION_BADGES', versionBadges);
readme = replaceBlock(readme, 'IMPLEMENTED_FEATURES', implementedFeatures);
readme = replaceBlock(readme, 'PROJECT_STATS', statsBlock);

writeFileSync(readmePath, readme, 'utf8');
console.log(`README.md synced (v${pkg.version}, ${features.length} features, ${testCount} tests)`);
