import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TableFilter, SortDirection, FilterTarget } from '../../types';
import { INPUT_BASE_CLASSES, INPUT_ERROR_CLASSES, INPUT_NORMAL_CLASSES, BUTTON_SUCCESS_CLASSES, BUTTON_SECONDARY_CLASSES } from '../../constants';

/**
 * Компонент фильтрации таблицы
 */

type TableGeneratorFiltersProps = {
  filter: TableGeneratorFilterValues;
  onFilterChange: (filter: TableFilter) => void;
  onApplyFilter: (filter: TableGeneratorFilterValues) => void;
  onResetFilter: () => void;
  maxRows: number;
  maxCols: number;
};

export type TableGeneratorFilterValues = {
  direction: SortDirection;
  target: FilterTarget;
  targetIndex: number;
};

export const defaultTableGeneratorFilterValues: TableGeneratorFilterValues = {
  direction: 'none',
  target: 'all',
  targetIndex: 0,
};

const TableGeneratorFilters = ({
  filter,
  onFilterChange,
  onApplyFilter,
  onResetFilter,
  maxRows,
  maxCols,
}: TableGeneratorFiltersProps) => {
  const formik = useFormik<TableGeneratorFilterValues>({
    initialValues: {
      direction: filter.direction,
      target: filter.target,
      targetIndex: filter.targetIndex,
    },
    validateOnChange: true,
    validateOnBlur: true,
    enableReinitialize: true,
    validationSchema: Yup.object({
      direction: Yup.string()
        .oneOf(['asc', 'desc', 'none'], 'Неверное направление сортировки')
        .required('Обязательное поле'),
      target: Yup.string()
        .oneOf(['all', 'row', 'column'], 'Неверная область фильтрации')
        .required('Обязательное поле'),
      targetIndex: Yup.number()
        .min(0, 'Индекс не может быть отрицательным')
        .when('target', {
          is: 'row',
          then: (schema) => schema.max(maxRows - 1, `Индекс должен быть от 0 до ${maxRows - 1}`),
        })
        .when('target', {
          is: 'column',
          then: (schema) => schema.max(maxCols - 1, `Индекс должен быть от 0 до ${maxCols - 1}`),
        }),
    }),
    onSubmit: (values: TableGeneratorFilterValues) => {
      const newTableGeneratorFilter: TableFilter = {
        direction: values.direction,
        target: values.target,
        targetIndex: values.target === 'all' ? undefined : values.targetIndex,
      };
      onFilterChange(newTableGeneratorFilter);
      onApplyFilter(values);
    },
  });

  const handleResetTableGeneratorFilter = () => {
    formik.resetForm({
      values: defaultTableGeneratorFilterValues,
    });
    onResetFilter();
  };

  return (
    <div className="border-t pt-4 mt-4 space-y-4">
      <h4 className="text-md font-semibold text-gray-700">Фильтрация данных</h4>

      <form onSubmit={formik.handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label
              htmlFor="direction"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Направление сортировки
            </label>
            <select
              id="direction"
              name="direction"
              value={formik.values.direction}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full pl-3 pr-10 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.direction && formik.touched.direction
                  ? INPUT_ERROR_CLASSES
                  : INPUT_NORMAL_CLASSES
              }`}
            >
              <option value="none">Без сортировки</option>
              <option value="asc">По возрастанию</option>
              <option value="desc">По убыванию</option>
            </select>
            {formik.errors.direction && formik.touched.direction && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.direction}</div>
            )}
          </div>

          <div>
            <label
              htmlFor="target"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Область фильтрации
            </label>
            <select
              id="target"
              name="target"
              value={formik.values.target}
              onChange={(e) => {
                formik.handleChange(e);
                // Сбрасываем targetIndex при изменении target
                formik.setFieldValue('targetIndex', 0);
              }}
              onBlur={formik.handleBlur}
              className={`w-full pl-3 pr-10 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.target && formik.touched.target
                  ? INPUT_ERROR_CLASSES
                  : INPUT_NORMAL_CLASSES
              }`}
            >
              <option value="all">Вся таблица</option>
              <option value="row">Строка</option>
              <option value="column">Колонка</option>
            </select>
            {formik.errors.target && formik.touched.target && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.target}</div>
            )}
          </div>

          {formik.values.target === 'row' && (
            <div>
              <label
                htmlFor="rowIndex"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Номер строки (1-{maxRows})
              </label>
              <select
                id="rowIndex"
                name="targetIndex"
                value={formik.values.targetIndex}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${INPUT_BASE_CLASSES} ${
                  formik.errors.targetIndex && formik.touched.targetIndex
                    ? INPUT_ERROR_CLASSES
                    : INPUT_NORMAL_CLASSES
                }`}
              >
                {Array.from({ length: maxRows }, (_, i) => (
                  <option key={i} value={i}>
                    {i + 1}
                  </option>
                ))}
              </select>
              {formik.errors.targetIndex && formik.touched.targetIndex && (
                <div className="mt-1 text-sm text-red-600">{formik.errors.targetIndex}</div>
              )}
            </div>
          )}

          {formik.values.target === 'column' && (
            <div>
              <label
                htmlFor="colIndex"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Номер колонки (1-{maxCols})
              </label>
              <select
                id="colIndex"
                name="targetIndex"
                value={formik.values.targetIndex}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${INPUT_BASE_CLASSES} ${
                  formik.errors.targetIndex && formik.touched.targetIndex
                    ? INPUT_ERROR_CLASSES
                    : INPUT_NORMAL_CLASSES
                }`}
              >
                {Array.from({ length: maxCols }, (_, i) => (
                  <option key={i} value={i}>
                    {i + 1}
                  </option>
                ))}
              </select>
              {formik.errors.targetIndex && formik.touched.targetIndex && (
                <div className="mt-1 text-sm text-red-600">{formik.errors.targetIndex}</div>
              )}
            </div>
          )}
        </div>

        {/* Кнопки управления фильтром */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <button
            type="submit"
            className={`flex-1 sm:flex-none ${BUTTON_SUCCESS_CLASSES}`}
          >
            Применить фильтр
          </button>
          <button
            type="button"
            onClick={handleResetTableGeneratorFilter}
            className={`flex-1 sm:flex-none ${BUTTON_SECONDARY_CLASSES}`}
          >
            Сбросить фильтр
          </button>
        </div>
      </form>
    </div>
  );
};

export default TableGeneratorFilters;

