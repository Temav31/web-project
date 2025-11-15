import { ChartPoint } from '../types';

/**
 * Вычисляет значение функции для заданного x
 * Поддерживает простые математические функции
 */
export const evaluateFunction = (expression: string, x: number): number => {
  try {
    // Заменяем x в выражении на значение
    const expr = expression.replace(/x/g, `(${x})`);
    // Используем Function для безопасного вычисления
    // Внимание: в продакшене нужна более строгая валидация
    const func = new Function('return ' + expr);
    const result = func();
    return typeof result === 'number' && !isNaN(result) ? result : 0;
  } catch (error) {
    console.error('Ошибка вычисления функции:', error);
    return 0;
  }
};

/**
 * Генерирует точки графика по функции
 */
export const generateFunctionPoints = (
  expression: string,
  xValues: number[]
): ChartPoint[] => {
  return xValues.map(x => ({
    x,
    y: evaluateFunction(expression, x),
  }));
};

/**
 * Валидирует математическое выражение
 */
export const validateFunctionExpression = (expression: string): boolean => {
  if (!expression.trim()) return false;
  
  // Простая проверка на наличие x и допустимых символов
  const validPattern = /^[0-9x+\-*/().\s]+$/;
  if (!validPattern.test(expression)) return false;

  // Проверяем, что выражение содержит x
  if (!expression.includes('x')) return false;

  return true;
};

/**
 * Форматирует значение для отображения
 */
export const formatChartValue = (value: number): string => {
  return value.toFixed(2);
};

