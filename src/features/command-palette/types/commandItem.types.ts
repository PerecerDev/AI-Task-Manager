export type CommandItemGroup = 'navigation' | 'projects' | 'tasks' | 'actions';

export interface CommandItem {
  id: string;
  label: string;
  group: CommandItemGroup;
  keywords?: string[];
  icon?: React.ReactNode;
  onSelect: () => void;
}

export const COMMAND_GROUP_LABELS: Record<CommandItemGroup, string> = {
  navigation: 'Navigation',
  projects: 'Projects',
  tasks: 'Tasks',
  actions: 'Actions',
};

export const COMMAND_GROUP_ORDER: CommandItemGroup[] = [
  'navigation',
  'projects',
  'tasks',
  'actions',
];
