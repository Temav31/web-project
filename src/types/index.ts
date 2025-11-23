export type TableCell = {
  value: number;
  rowIndex: number;
  colIndex: number;
}

export type TableConfig = {
  rows: number;
  cols: number;
}

export type SortDirection = 'asc' | 'desc' | 'none';
export type FilterTarget = 'all' | 'row' | 'column';

export type TableFilter = {
  direction: SortDirection;
  target: FilterTarget;
  targetIndex?: number;
}

export type ChartPoint = {
  x: number;
  y: number;
}

export type ChartConfig = {
  mode: 'manual' | 'function';
  points?: ChartPoint[];
  functionExpression?: string;
  xValues?: number[];
}

