import { useState } from 'react';
import { ChartConfig, ChartPoint } from '../../types';
import { generateFunctionPoints, validateFunctionExpression } from '../../utils/chartUtils';
import ChartControls from './ChartControls';
import ChartDisplay from './ChartDisplay';

const ChartBuilder = () => {
  const [config, setConfig] = useState<ChartConfig>({
    mode: 'manual',
    gridX: 10,
    gridY: 10,
    points: [],
  });
  const [chartData, setChartData] = useState<ChartPoint[]>([]);

  const handleApply = () => {
    if (config.mode === 'manual') {
      if (config.points && config.points.length > 0) {
        setChartData([...config.points]);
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
          setChartData(points);
        } else {
          alert('Неверное выражение функции. Используйте только x, числа и операции +, -, *, /, ()');
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Построитель линейных графиков
      </h2>

      <ChartControls
        config={config}
        onConfigChange={setConfig}
        onApply={handleApply}
      />

      {chartData.length > 0 && (
        <div className="mt-6">
          <ChartDisplay data={chartData} gridX={config.gridX} gridY={config.gridY} />
        </div>
      )}
    </div>
  );
};

export default ChartBuilder;

