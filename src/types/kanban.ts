export type ColumnId = 'todo' | 'inProgress' | 'done';

export interface Card {
  id: string;
  title: string;
  columnId: ColumnId;
}

export interface ColumnConfig {
  id: ColumnId;
  title: string;
  headerColor: string;
  accentColor: string; // left bar on cards in this column
}

export const COLUMN_IDS: ColumnId[] = ['todo', 'inProgress', 'done'];

export const COLUMNS: ColumnConfig[] = [
  { id: 'todo', title: 'Todo', headerColor: '#3b82f6', accentColor: '#eab308' },
  {
    id: 'inProgress',
    title: 'In Progress',
    headerColor: '#f97316',
    accentColor: 'transparent',
  },
  { id: 'done', title: 'Done', headerColor: '#22c55e', accentColor: '#22c55e' },
];

export function getColumnConfig(id: ColumnId): ColumnConfig {
  const found = COLUMNS.find((c) => c.id === id);
  return found ?? COLUMNS[0];
}
