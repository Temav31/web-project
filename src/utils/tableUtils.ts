import { Random, MersenneTwister19937 } from 'random-js';
import { TableCell, SortDirection } from '../types';

// Создаем экземпляр Random с Mersenne Twister engine
// Это обеспечивает высокое качество случайных чисел
const random = new Random(MersenneTwister19937.autoSeed());

/**
 * Генерирует случайное число от -100 до 100
 * Использует RandomJS с Mersenne Twister алгоритмом для высокого качества случайности
 */
export const generateRandomValue = (): number => {
  // integer(min, max) генерирует целое число в диапазоне [min, max] включительно
  return random.integer(-100, 100);
};

/**
 * Создает двумерный массив ячеек таблицы
 * Каждая ячейка получает уникальное случайное значение с использованием RandomJS
 */
export const generateTableData = (rows: number, cols: number): TableCell[][] => {
  // RandomJS гарантирует высокое качество случайных чисел
  // Каждый вызов integer() дает независимое случайное значение
  return Array.from({ length: rows }, (_, rowIndex) =>
    Array.from({ length: cols }, (_, colIndex) => ({
      value: random.integer(-100, 100),
      rowIndex,
      colIndex,
    }))
  );
};

/**
 * Преобразует двумерный массив в одномерный для сортировки
 */
const flattenTable = (table: TableCell[][]): TableCell[] => {
  return table.flat();
};

/**
 * Сортирует таблицу по возрастанию или убыванию
 */
const sortTable = (table: TableCell[][], direction: SortDirection): TableCell[][] => {
  if (direction === 'none') return table;

  const flattened = flattenTable(table);
  const sorted = [...flattened].sort((a, b) => {
    return direction === 'asc' ? a.value - b.value : b.value - a.value;
  });

  // Восстанавливаем структуру таблицы
  const result: TableCell[][] = [];
  for (let i = 0; i < table.length; i++) {
    result.push([]);
    for (let j = 0; j < table[i].length; j++) {
      const index = i * table[i].length + j;
      result[i].push(sorted[index]);
    }
  }

  return result;
};

/**
 * Сортирует конкретную строку
 */
const sortRow = (table: TableCell[][], rowIndex: number, direction: SortDirection): TableCell[][] => {
  if (direction === 'none' || rowIndex < 0 || rowIndex >= table.length) return table;

  const sortedRow = [...table[rowIndex]].sort((a, b) => {
    return direction === 'asc' ? a.value - b.value : b.value - a.value;
  });

  const result = table.map((row, idx) => (idx === rowIndex ? sortedRow : row));
  return result;
};

/**
 * Сортирует конкретную колонку
 */
const sortColumn = (table: TableCell[][], colIndex: number, direction: SortDirection): TableCell[][] => {
  if (direction === 'none' || colIndex < 0 || !table[0] || colIndex >= table[0].length) return table;

  // Извлекаем колонку
  const column = table.map(row => row[colIndex]);
  const sortedColumn = [...column].sort((a, b) => {
    return direction === 'asc' ? a.value - b.value : b.value - a.value;
  });

  // Восстанавливаем таблицу с отсортированной колонкой
  return table.map((row, rowIdx) => {
    const newRow = [...row];
    newRow[colIndex] = sortedColumn[rowIdx];
    return newRow;
  });
};

/**
 * Применяет фильтрацию к таблице
 */
export const applyTableFilter = (
  table: TableCell[][],
  direction: SortDirection,
  target: 'all' | 'row' | 'column',
  targetIndex?: number
): TableCell[][] => {
  if (direction === 'none') return table;

  switch (target) {
    case 'all':
      return sortTable(table, direction);
    case 'row':
      if (targetIndex !== undefined) {
        return sortRow(table, targetIndex, direction);
      }
      return table;
    case 'column':
      if (targetIndex !== undefined) {
        return sortColumn(table, targetIndex, direction);
      }
      return table;
    default:
      return table;
  }
};

