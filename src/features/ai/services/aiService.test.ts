import { describe, it, expect } from 'vitest';
import { aiService } from './aiService';

describe('aiService', () => {
  it('generates contextual subtasks for design tasks', async () => {
    const result = await aiService.generateSubtasks({
      taskId: 'task-1',
      taskTitle: 'Create wireframes for homepage',
      projectName: 'Website Redesign',
    });
    expect(result.subtasks.length).toBeGreaterThan(0);
    expect(result.reasoning).toBeTruthy();
  });

  it('suggests priority based on due date proximity', async () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const result = await aiService.suggestPriority({
      taskTitle: 'Fix critical bug',
      dueDate: tomorrow.toISOString().split('T')[0],
    });
    expect(['urgent', 'high']).toContain(result.priority);
  });

  it('summarizes project with task counts', async () => {
    const result = await aiService.summarizeProject({
      projectId: 'proj-1',
      projectName: 'Test Project',
      tasks: [
        {
          id: '1',
          projectId: 'proj-1',
          title: 'Task 1',
          status: 'done',
          priority: 'medium',
          labelIds: [],
          order: 0,
          createdAt: '',
          updatedAt: '',
        },
        {
          id: '2',
          projectId: 'proj-1',
          title: 'Task 2',
          status: 'todo',
          priority: 'low',
          labelIds: [],
          order: 1,
          createdAt: '',
          updatedAt: '',
        },
      ],
    });
    expect(result.summary).toContain('Test Project');
    expect(result.highlights.length).toBeGreaterThan(0);
  });

  it('analyzes progress with completion rate', async () => {
    const result = await aiService.analyzeProgress({
      projectId: 'proj-1',
      projectName: 'Test',
      tasks: [
        {
          id: '1',
          projectId: 'proj-1',
          title: 'Done task',
          status: 'done',
          priority: 'none',
          labelIds: [],
          order: 0,
          createdAt: '',
          updatedAt: '',
        },
        {
          id: '2',
          projectId: 'proj-1',
          title: 'Todo task',
          status: 'todo',
          priority: 'none',
          labelIds: [],
          order: 1,
          createdAt: '',
          updatedAt: '',
        },
      ],
    });
    expect(result.completionRate).toBe(50);
    expect(result.recommendations.length).toBeGreaterThan(0);
  });
});
