import { delay } from '@/shared/lib';
import type { Project, CreateProjectDto, UpdateProjectDto } from '@/shared/types';

const STORAGE_KEY = 'atm_projects';

function loadProjects(): Project[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as Project[];
}

function saveProjects(projects: Project[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export const projectService = {
  async getAll(): Promise<Project[]> {
    await delay();
    return loadProjects();
  },

  async getById(id: string): Promise<Project | null> {
    await delay();
    return loadProjects().find((p) => p.id === id) ?? null;
  },

  async create(dto: CreateProjectDto, ownerId: string): Promise<Project> {
    await delay();
    const projects = loadProjects();
    const now = new Date().toISOString();
    const project: Project = {
      id: `proj-${crypto.randomUUID()}`,
      name: dto.name,
      description: dto.description,
      color: dto.color ?? '#3B82F6',
      ownerId,
      memberIds: [ownerId],
      createdAt: now,
      updatedAt: now,
    };
    projects.push(project);
    saveProjects(projects);
    return project;
  },

  async update(id: string, dto: UpdateProjectDto): Promise<Project> {
    await delay();
    const projects = loadProjects();
    const index = projects.findIndex((p) => p.id === id);
    if (index === -1) throw new Error('Project not found');

    const updated: Project = {
      ...projects[index],
      ...dto,
      updatedAt: new Date().toISOString(),
    };
    projects[index] = updated;
    saveProjects(projects);
    return updated;
  },

  async delete(id: string): Promise<void> {
    await delay();
    const projects = loadProjects().filter((p) => p.id !== id);
    saveProjects(projects);
  },
};
