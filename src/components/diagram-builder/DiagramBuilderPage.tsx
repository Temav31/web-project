import { useState } from 'react';
import { ChartConfig, ChartPoint } from '../../types';
import { generateFunctionPoints, validateFunctionExpression } from '../../utils/chartUtils';
import DiagramBuilderForm from './DiagramBuilderForm';
import DiagramBuilderChart from './DiagramBuilderChart';

/**
 * Страница для построения линейных графиков
 */

const DiagramBuilderPage = () => {
  const [diagramConfig, setDiagramConfig] = useState<ChartConfig>({
    mode: 'manual',
    points: [],
  });
  const [diagramData, setDiagramData] = useState<ChartPoint[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleApplyDiagram = (config: ChartConfig) => {
    setError(null);
    
    if (config.mode === 'manual') {
      if (config.points && config.points.length > 0) {
        setDiagramData([...config.points]);
      }
    } else if (config.mode === 'function') {
      if (
        config.functionExpression &&
        config.xValues &&
        config.xValues.length > 0
      ) {
        if (validateFunctionExpression(config.functionExpression)) {
          const points = generateFunctionPoints(
            config.functionExpression,
            config.xValues
          );
          setDiagramData(points);
        } else {
          setError('Неверное выражение функции. Используйте только x, числа и операции +, -, *, /, ()');
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Построитель линейных графиков
      </h2>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="ml-auto flex-shrink-0 text-red-500 hover:text-red-700"
            >
              <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}

      <DiagramBuilderForm
        config={diagramConfig}
        onConfigChange={setDiagramConfig}
        onApply={handleApplyDiagram}
      />

      {diagramData.length > 0 && (
        <div className="mt-6">
          <DiagramBuilderChart data={diagramData} />
        </div>
      )}
    </div>
  );
};

export default DiagramBuilderPage;

