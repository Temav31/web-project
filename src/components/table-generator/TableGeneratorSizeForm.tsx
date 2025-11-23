import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TableConfig } from '../../types';
import { TABLE_SIZE_MIN, TABLE_SIZE_MAX, INPUT_BASE_CLASSES, INPUT_ERROR_CLASSES, INPUT_NORMAL_CLASSES, BUTTON_PRIMARY_CLASSES } from '../../constants';

/**
 * Компонент выбора размера страницы
 */

type TableGeneratorSizeFormProps = {
  onApply: (config: TableConfig) => void;
  initialConfig?: TableConfig;
};

type TableGeneratorSizeFormValues = {
  rows: number;
  cols: number;
};

export const defaultTableGeneratorSize: TableGeneratorSizeFormValues = {
  rows: 5,
  cols: 5,
};

const TableGeneratorSizeForm = ({ onApply, initialConfig }: TableGeneratorSizeFormProps) => {
  const formik = useFormik<TableGeneratorSizeFormValues>({
    initialValues: initialConfig || defaultTableGeneratorSize,
    validateOnChange: true,
    validateOnBlur: true,
    enableReinitialize: true,
    validationSchema: Yup.object({
      rows: Yup.number()
        .typeError('Должно быть числом')
        .min(TABLE_SIZE_MIN, `Должно быть не менее ${TABLE_SIZE_MIN}`)
        .max(TABLE_SIZE_MAX, `Должно быть не более ${TABLE_SIZE_MAX}`)
        .required('Обязательное поле'),
      cols: Yup.number()
        .typeError('Должно быть числом')
        .min(TABLE_SIZE_MIN, `Должно быть не менее ${TABLE_SIZE_MIN}`)
        .max(TABLE_SIZE_MAX, `Должно быть не более ${TABLE_SIZE_MAX}`)
        .required('Обязательное поле'),
    }),
    onSubmit: (values: TableGeneratorSizeFormValues) => {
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
              Количество строк ({TABLE_SIZE_MIN}-{TABLE_SIZE_MAX})
            </label>
            <input
              id="rows"
              name="rows"
              type="number"
              min={TABLE_SIZE_MIN}
              max={TABLE_SIZE_MAX}
              value={formik.values.rows}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`${INPUT_BASE_CLASSES} ${
                formik.errors.rows && formik.touched.rows
                  ? INPUT_ERROR_CLASSES
                  : INPUT_NORMAL_CLASSES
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
              Количество столбцов ({TABLE_SIZE_MIN}-{TABLE_SIZE_MAX})
            </label>
            <input
              id="cols"
              name="cols"
              type="number"
              min={TABLE_SIZE_MIN}
              max={TABLE_SIZE_MAX}
              value={formik.values.cols}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`${INPUT_BASE_CLASSES} ${
                formik.errors.cols && formik.touched.cols
                  ? INPUT_ERROR_CLASSES
                  : INPUT_NORMAL_CLASSES
              }`}
            />
            {formik.errors.cols && formik.touched.cols && (
              <div className="mt-1 text-sm text-red-600">{formik.errors.cols}</div>
            )}
          </div>
        </div>

        <button
          type="submit"
          className={`w-full sm:w-auto ${BUTTON_PRIMARY_CLASSES} mt-4`}
        >
          Применить
        </button>
      </form>
    </div>
  );
};

export default TableGeneratorSizeForm;

