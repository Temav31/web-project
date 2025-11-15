import { useState } from 'react';
import { TableConfig, TableFilter } from '../../types';
import { generateTableData, applyTableFilter } from '../../utils/tableUtils';
import DynamicTable from './DynamicTable';
import TableSizeForm from './TableSizeForm';
import TableFilters, { defaultFilterValues, type FilterFormValues } from './TableFilters';
import { defaultSizeTable } from './TableSizeForm';

const TableGeneratorPage = () => {
  const [config, setConfig] = useState<TableConfig>(defaultSizeTable);
  const [tableData, setTableData] = useState<number[][]>([]);
  const [originalTableData, setOriginalTableData] = useState<number[][]>([]);
  const [filter, setFilter] = useState<FilterFormValues>(defaultFilterValues);

  const handleApply = (dataConfig: TableConfig) => {
    
    setConfig(dataConfig);

    const generated = generateTableData(dataConfig.rows, dataConfig.cols);
    const values = generated.map(row => row.map(cell => cell.value));
    
    setTableData(values);
    setOriginalTableData(values);
    
    setFilter(defaultFilterValues);
  };

  const handleFilterChange = (newFilter: TableFilter) => {
    // Преобразуем TableFilter в FilterFormValues для состояния
    setFilter({
      direction: newFilter.direction,
      target: newFilter.target,
      targetIndex: newFilter.targetIndex ?? 0,
    });
  };

  const handleApplyFilter = () => {
    if (originalTableData.length > 0) {
      // Преобразуем исходные данные обратно в формат TableCell для фильтрации
      const tableCells = originalTableData.map((row, rowIdx) =>
        row.map((value, colIdx) => ({
          value,
          rowIndex: rowIdx,
          colIndex: colIdx,
        }))
      );

      const filtered = applyTableFilter(
        tableCells,
        filter.direction,
        filter.target,
        filter.targetIndex
      );

      const filteredValues = filtered.map(row => row.map(cell => cell.value));
      setTableData(filteredValues);
    }
  };

  const handleResetFilter = () => {
    // Сбрасываем фильтр к начальным значениям
    setFilter(defaultFilterValues);
    // Восстанавливаем таблицу к исходному виду
    if (originalTableData.length > 0) {
      setTableData(originalTableData);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Генератор динамических таблиц
      </h2>

      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 space-y-4">
        <TableSizeForm onApply={handleApply} initialConfig={config} />

        {/* Фильтры (показываются только если таблица создана) */}
        {tableData.length > 0 && (
          <TableFilters
            filter={filter}
            onFilterChange={handleFilterChange}
            onApplyFilter={handleApplyFilter}
            onResetFilter={handleResetFilter}
            maxRows={config.rows}
            maxCols={config.cols}
          />
        )}
      </div>

      {tableData.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <DynamicTable data={tableData} />
        </div>
      )}
    </div>
  );
};

export default TableGeneratorPage;

