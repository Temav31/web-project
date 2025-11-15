import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TableConfig } from '../../types';

interface TableSizeFormProps {
  onApply: (config: TableConfig) => void;
  initialConfig?: TableConfig;
}

type FormValues = {
  rows: number;
  cols: number;
};

export const defaultSizeTable: FormValues = {
  rows: 5,
  cols: 5,
};

const TableSizeForm = ({ onApply, initialConfig }: TableSizeFormProps) => {
  // Инициализация Formik для размеров таблицы
  const formik = useFormik<FormValues>({
    initialValues: initialConfig || defaultSizeTable,
    validateOnChange: true,
    validateOnBlur: true,
    enableReinitialize: true,
    validationSchema: Yup.object({
      rows: Yup.number()
        .typeError('Должно быть числом')
        .min(1, 'Должно быть не менее 1')
        .max(50, 'Должно быть не более 50')
        .required('Обязательное поле'),
      cols: Yup.number()
        .typeError('Должно быть числом')
        .min(1, 'Должно быть не менее 1')
        .max(50, 'Должно быть не более 50')
        .required('Обязательное поле'),
    }),
    onSubmit: (values: FormValues) => {
      onApply(values);
    },
  });

  return (
    <div>
      <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-4">
        Настройки таблицы
      </h3>

      <form onSubmit={formik.handleSubmit}>
        {/* Поля ввода для размеров */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="rows"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Количество строк (1-50)
            </label>
            <input
              id="rows"
              name="rows"
              type="number"
              min="1"
              max="50"
              value={formik.values.rows}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.rows && formik.touched.rows
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {formik.errors.rows && formik.touched.rows && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.rows}</div>
            )}
          </div>

          <div>
            <label
              htmlFor="cols"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Количество столбцов (1-50)
            </label>
            <input
              id="cols"
              name="cols"
              type="number"
              min="1"
              max="50"
              value={formik.values.cols}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                formik.errors.cols && formik.touched.cols
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {formik.errors.cols && formik.touched.cols && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.cols}</div>
            )}
          </div>
        </div>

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

export default TableSizeForm;

