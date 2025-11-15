// Типы для таблиц
export interface TableCell {
  value: number;
  rowIndex: number;
  colIndex: number;
}

export interface TableConfig {
  rows: number;
  cols: number;
}

export type SortDirection = 'asc' | 'desc' | 'none';
export type FilterTarget = 'all' | 'row' | 'column';

export interface TableFilter {
  direction: SortDirection;
  target: FilterTarget;
  targetIndex?: number; // индекс строки или колонки
}

// Типы для графиков
export interface ChartPoint {
  x: number;
  y: number;
}

export interface ChartConfig {
  mode: 'manual' | 'function';
  gridX: number;
  gridY: number;
  points?: ChartPoint[];
  functionExpression?: string;
  xValues?: number[];
}

