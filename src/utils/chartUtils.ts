import { ChartPoint } from '../types';

/**
 * Безопасно вычисляет значение математического выражения
 * Использует ограниченный набор операций вместо eval/Function
 */
export const evaluateFunction = (expression: string, x: number): number => {
  try {
    // Санитизация: заменяем x на значение
    let expr = expression.trim().replace(/x/g, String(x));
    
    // Удаляем все пробелы для упрощения парсинга
    expr = expr.replace(/\s+/g, '');
    
    // Проверяем на допустимые символы
    if (!/^[\d+\-*/.()]+$/.test(expr)) {
      throw new Error('Недопустимые символы в выражении');
    }
    
    // Проверяем баланс скобок
    let balance = 0;
    for (const char of expr) {
      if (char === '(') balance++;
      if (char === ')') balance--;
      if (balance < 0) throw new Error('Несбалансированные скобки');
    }
    if (balance !== 0) throw new Error('Несбалансированные скобки');
    
    // Используем безопасное вычисление через парсинг выражения
    const result = safeEvaluate(expr);
    return typeof result === 'number' && !isNaN(result) && isFinite(result) ? result : 0;
  } catch (error) {
    console.error('Ошибка вычисления функции:', error);
    return 0;
  }
};

/**
 * Безопасное вычисление математического выражения
 * Реализует простой рекурсивный парсер
 */
const safeEvaluate = (expr: string): number => {
  // Убираем внешние скобки
  expr = expr.trim();
  while (expr.startsWith('(') && expr.endsWith(')')) {
    if (isMatchingPair(expr, 0, expr.length - 1)) {
      expr = expr.slice(1, -1).trim();
    } else {
      break;
    }
  }
  
  // Обрабатываем операции с учетом приоритета: +, -, *, /
  // Сначала ищем + и - (низкий приоритет)
  let depth = 0;
  for (let i = expr.length - 1; i >= 0; i--) {
    const char = expr[i];
    if (char === ')') depth++;
    if (char === '(') depth--;
    
    if (depth === 0 && (char === '+' || char === '-')) {
      if (i === 0) continue; // Унарный минус в начале
      const left = expr.slice(0, i);
      const right = expr.slice(i + 1);
      if (char === '+') return safeEvaluate(left) + safeEvaluate(right);
      if (char === '-') return safeEvaluate(left) - safeEvaluate(right);
    }
  }
  
  // Затем ищем * и / (высокий приоритет)
  depth = 0;
  for (let i = expr.length - 1; i >= 0; i--) {
    const char = expr[i];
    if (char === ')') depth++;
    if (char === '(') depth--;
    
    if (depth === 0 && (char === '*' || char === '/')) {
      const left = expr.slice(0, i);
      const right = expr.slice(i + 1);
      if (char === '*') return safeEvaluate(left) * safeEvaluate(right);
      if (char === '/') {
        const divisor = safeEvaluate(right);
        if (divisor === 0) throw new Error('Деление на ноль');
        return safeEvaluate(left) / divisor;
      }
    }
  }
  
  // Если это просто число
  const num = parseFloat(expr);
  if (!isNaN(num)) return num;
  
  throw new Error(`Невозможно распарсить выражение: ${expr}`);
};

/**
 * Проверяет, соответствуют ли скобки друг другу
 */
const isMatchingPair = (expr: string, start: number, end: number): boolean => {
  let depth = 0;
  for (let i = start; i <= end; i++) {
    if (expr[i] === '(') depth++;
    if (expr[i] === ')') depth--;
    if (depth === 0 && i !== end) return false;
  }
  return depth === 0;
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
  
  // Проверка на допустимые символы (только цифры, x, операторы и скобки)
  const validPattern = /^[0-9x+\-*/().\s]+$/;
  if (!validPattern.test(expression)) return false;

  // Проверяем, что выражение содержит x
  if (!expression.includes('x')) return false;
  
  // Проверяем баланс скобок
  let balance = 0;
  for (const char of expression) {
    if (char === '(') balance++;
    if (char === ')') balance--;
    if (balance < 0) return false;
  }
  if (balance !== 0) return false;
  
  // Проверяем на последовательные операторы (например, "++", "**")
  if (/[+\-*/]{2,}/.test(expression.replace(/\s/g, ''))) return false;

  return true;
};

/**
 * Форматирует значение для отображения
 */
export const formatChartValue = (value: number): string => {
  return value.toFixed(2);
};

