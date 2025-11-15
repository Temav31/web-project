import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ChartConfig, ChartPoint } from '../../types';

interface ChartControlsProps {
  config: ChartConfig;
  onConfigChange: (config: ChartConfig) => void;
  onApply: () => void;
}

type FormValues = {
  mode: 'manual' | 'function';
  gridX: number;
  gridY: number;
  points: ChartPoint[];
  functionExpression: string;
  xValuesInput: string;
};

const ChartControls = ({ config, onConfigChange, onApply }: ChartControlsProps) => {
  const formik = useFormik<FormValues>({
    initialValues: {
      mode: config.mode,
      gridX: config.gridX,
      gridY: config.gridY,
      points: config.points || [],
      functionExpression: config.functionExpression || '',
      xValuesInput: config.xValues?.join(', ') || '',
    },
    enableReinitialize: true,
    validateOnChange: true,
    validateOnBlur: true,
    validationSchema: Yup.object({
      mode: Yup.string().oneOf(['manual', 'function']).required('Обязательное поле'),
      gridX: Yup.number()
        .typeError('Должно быть числом')
        .min(1, 'Должно быть не менее 1')
        .max(50, 'Должно быть не более 50')
        .required('Обязательное поле'),
      gridY: Yup.number()
        .typeError('Должно быть числом')
        .min(1, 'Должно быть не менее 1')
        .max(50, 'Должно быть не более 50')
        .required('Обязательное поле'),
      points: Yup.array().when('mode', {
        is: 'manual',
        then: (schema) => schema.min(1, 'Добавьте хотя бы одну точку'),
        otherwise: (schema) => schema.notRequired(),
      }),
      functionExpression: Yup.string().when('mode', {
        is: 'function',
        then: (schema) => schema.required('Введите функцию'),
        otherwise: (schema) => schema.notRequired(),
      }),
      xValuesInput: Yup.string().when('mode', {
        is: 'function',
        then: (schema) =>
          schema
            .required('Введите значения X')
            .test('has-values', 'Введите хотя бы одно значение X', (value) => {
              if (!value) return false;
              const values = value
                .split(',')
                .map(v => parseFloat(v.trim()))
                .filter(v => !isNaN(v));
              return values.length > 0;
            }),
        otherwise: (schema) => schema.notRequired(),
      }),
    }),
    onSubmit: (values) => {
      const newConfig: ChartConfig = {
        mode: values.mode,
        gridX: values.gridX,
        gridY: values.gridY,
        points: values.mode === 'manual' ? values.points : undefined,
        functionExpression: values.mode === 'function' ? values.functionExpression : undefined,
        xValues:
          values.mode === 'function'
            ? values.xValuesInput
                .split(',')
                .map(v => parseFloat(v.trim()))
                .filter(v => !isNaN(v))
            : undefined,
      };
      onConfigChange(newConfig);
      onApply();
    },
  });

  const addManualPoint = () => {
    const newPoints = [...formik.values.points, { x: 0, y: 0 }];
    formik.setFieldValue('points', newPoints);
  };

  const removeManualPoint = (index: number) => {
    const newPoints = formik.values.points.filter((_, i) => i !== index);
    formik.setFieldValue('points', newPoints);
  };

  const handlePointChange = (index: number, field: 'x' | 'y', value: number) => {
    const newPoints = [...formik.values.points];
    newPoints[index] = { ...newPoints[index], [field]: value };
    formik.setFieldValue('points', newPoints);
  };

  const handleModeChange = (mode: 'manual' | 'function') => {
    formik.setFieldValue('mode', mode);
    if (mode === 'manual') {
      formik.setFieldValue('points', []);
      formik.setFieldValue('functionExpression', '');
      formik.setFieldValue('xValuesInput', '');
    } else {
      formik.setFieldValue('points', []);
      formik.setFieldValue('functionExpression', 'x');
      formik.setFieldValue('xValuesInput', '');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 space-y-4">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-4">
        Настройки графика
      </h3>

      <form onSubmit={formik.handleSubmit}>
        {/* Выбор режима */}
        <div>
          <label
            htmlFor="mode"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Режим ввода данных
          </label>
          <select
            id="mode"
            name="mode"
            value={formik.values.mode}
            onChange={(e) => {
              formik.handleChange(e);
              handleModeChange(e.target.value as 'manual' | 'function');
            }}
            onBlur={formik.handleBlur}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
              formik.errors.mode && formik.touched.mode
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 focus:ring-blue-500'
            }`}
          >
            <option value="manual">Ручной ввод точек</option>
            <option value="function">Построение по функции</option>
          </select>
          {formik.errors.mode && formik.touched.mode && (
            <div className="mt-1 text-sm text-red-600">{formik.errors.mode}</div>
          )}
        </div>

        {/* Настройки сетки */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="gridX"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Количество ячеек по OX (1-50)
            </label>
            <input
              id="gridX"
              name="gridX"
              type="number"
              min="1"
              max="50"
              value={formik.values.gridX}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.gridX && formik.touched.gridX
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {formik.errors.gridX && formik.touched.gridX && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.gridX}</div>
            )}
          </div>

          <div>
            <label
              htmlFor="gridY"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Количество ячеек по OY (1-50)
            </label>
            <input
              id="gridY"
              name="gridY"
              type="number"
              min="1"
              max="50"
              value={formik.values.gridY}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.gridY && formik.touched.gridY
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {formik.errors.gridY && formik.touched.gridY && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.gridY}</div>
            )}
          </div>
        </div>

        {/* Ручной ввод точек */}
        {formik.values.mode === 'manual' && (
          <div className="border-t pt-4 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-md font-semibold text-gray-700">
                Точки графика
              </h4>
              <button
                type="button"
                onClick={addManualPoint}
                className="px-4 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm"
              >
                + Добавить точку
              </button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto">
              {formik.values.points.map((point, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row gap-2 items-start sm:items-center p-2 bg-gray-50 rounded"
                >
                  <span className="text-sm font-medium text-gray-600 min-w-[80px]">
                    Точка {index + 1}:
                  </span>
                  <input
                    type="number"
                    placeholder="X"
                    value={point.x}
                    onChange={(e) =>
                      handlePointChange(index, 'x', parseFloat(e.target.value) || 0)
                    }
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Y"
                    value={point.y}
                    onChange={(e) =>
                      handlePointChange(index, 'y', parseFloat(e.target.value) || 0)
                    }
                    className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeManualPoint(index)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm"
                  >
                    Удалить
                  </button>
                </div>
              ))}
              {formik.values.points.length === 0 && (
                <p className="text-sm text-gray-500 italic">
                  Добавьте точки для построения графика
                </p>
              )}
            </div>
            {formik.errors.points && formik.touched.points && (
              <div className="text-sm text-red-600">
                {typeof formik.errors.points === 'string' ? formik.errors.points : 'Ошибка валидации точек'}
              </div>
            )}
          </div>
        )}

        {/* Ввод функции */}
        {formik.values.mode === 'function' && (
          <div className="border-t pt-4 space-y-3">
            <div>
              <label
                htmlFor="functionExpression"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Функция (используйте x как переменную)
              </label>
              <input
                id="functionExpression"
                name="functionExpression"
                type="text"
                value={formik.values.functionExpression}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Например: x * 2, x + 5, x * x"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  formik.errors.functionExpression && formik.touched.functionExpression
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              {formik.errors.functionExpression && formik.touched.functionExpression && (
                <div className="mt-1 text-sm text-red-600">
                  {formik.errors.functionExpression}
                </div>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Примеры: x * 2, x + 5, x * x, (x + 1) * 2
              </p>
            </div>

            <div>
              <label
                htmlFor="xValuesInput"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Значения X (через запятую)
              </label>
              <input
                id="xValuesInput"
                name="xValuesInput"
                type="text"
                value={formik.values.xValuesInput}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                placeholder="Например: 1, 2, 3, 4, 5"
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  formik.errors.xValuesInput && formik.touched.xValuesInput
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-gray-300 focus:ring-blue-500'
                }`}
              />
              {formik.errors.xValuesInput && formik.touched.xValuesInput && (
                <div className="mt-1 text-sm text-red-600">
                  {formik.errors.xValuesInput}
                </div>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Введите значения x через запятую
              </p>
            </div>
          </div>
        )}

        {/* Кнопка Применить */}
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium mt-4"
        >
          Применить
        </button>
      </form>
    </div>
  );
};

export default ChartControls;

