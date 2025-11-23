import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartPoint } from '../../types';

/**
 * Компонент для отображения линейного графика
*/

type DiagramBuilderChartProps = {
  data: ChartPoint[];
};

const DiagramBuilderChart = ({ data }: DiagramBuilderChartProps) => {
  // Сортируем данные по x для корректного отображения линии
  const sortedDiagramData = [...data].sort((a, b) => a.x - b.x);

  // Вычисляем min и max для добавления отступов
  const xValues = sortedDiagramData.map(d => d.x);
  const yValues = sortedDiagramData.map(d => d.y);
  const xMin = Math.min(...xValues);
  const xMax = Math.max(...xValues);
  const yMin = Math.min(...yValues);
  const yMax = Math.max(...yValues);

  // Вычисляем отступы (5% от диапазона для оси X, 10% для оси Y)
  const xRange = xMax - xMin;
  const yRange = yMax - yMin;
  const xPadding = xRange * 0.05 || 1;
  const yPadding = yRange * 0.10 || 1;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">
        График
      </h3>
      <div className="w-full h-64 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={sortedDiagramData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="x"
              type="number"
              scale="linear"
              domain={[xMin - xPadding, xMax + xPadding]}
              label={{ value: 'X', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              type="number"
              domain={[yMin - yPadding, yMax + yPadding]}
              label={{ value: 'Y', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              formatter={(value: number) => [value.toFixed(2), 'Y']}
              labelFormatter={(label) => `X: ${label}`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="y"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Функция"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DiagramBuilderChart;

