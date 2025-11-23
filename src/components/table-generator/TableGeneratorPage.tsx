import { useState, useMemo, useCallback } from 'react';
import { TableConfig, TableFilter, TableCell } from '../../types';
import { generateTableData, applyTableSort } from '../../utils/tableUtils';
import TableGeneratorTable from './TableGeneratorTable';
import TableGeneratorSizeForm from './TableGeneratorSizeForm';
import TableGeneratorFilters, { defaultTableGeneratorFilterValues, type TableGeneratorFilterValues } from './TableGeneratorFilters';
import { defaultTableGeneratorSize } from './TableGeneratorSizeForm';

/**
 * Страница для генерации динамических таблиц с возможностью сортировки
 */

const convertTableCellsToNumbers = (cells: TableCell[][]): number[][] => {
  return cells.map(row => row.map(cell => cell.value));
};

const TableGeneratorPage = () => {
  const [tableGeneratorConfig, setTableGeneratorConfig] = useState<TableConfig>(defaultTableGeneratorSize);
  const [originalTableGeneratorCells, setOriginalTableGeneratorCells] = useState<TableCell[][]>([]);
  const [tableGeneratorFilter, setTableGeneratorFilter] = useState<TableGeneratorFilterValues>(defaultTableGeneratorFilterValues);
  const [appliedTableGeneratorFilter, setAppliedTableGeneratorFilter] = useState<TableGeneratorFilterValues>(defaultTableGeneratorFilterValues);


  const displayedTableGeneratorData = useMemo(() => {
    if (originalTableGeneratorCells.length === 0) return [];
    
    const sortedTableGenerator = applyTableSort(
      originalTableGeneratorCells,
      appliedTableGeneratorFilter.direction,
      appliedTableGeneratorFilter.target,
      appliedTableGeneratorFilter.targetIndex
    );
    
    return convertTableCellsToNumbers(sortedTableGenerator);
  }, [originalTableGeneratorCells, appliedTableGeneratorFilter]);

  const handleApplyTableGenerator = useCallback((dataConfig: TableConfig) => {
    setTableGeneratorConfig(dataConfig);
    const generatedTableData = generateTableData(dataConfig.rows, dataConfig.cols);
    setOriginalTableGeneratorCells(generatedTableData);
    setTableGeneratorFilter(defaultTableGeneratorFilterValues);
    setAppliedTableGeneratorFilter(defaultTableGeneratorFilterValues);
  }, []);

  const handleTableGeneratorFilterChange = useCallback((newTableGeneratorFilter: TableFilter) => {
    setTableGeneratorFilter({
      direction: newTableGeneratorFilter.direction,
      target: newTableGeneratorFilter.target,
      targetIndex: newTableGeneratorFilter.targetIndex ?? 0,
    });
  }, []);

  const handleApplyTableGeneratorFilter = useCallback((filterValues: TableGeneratorFilterValues) => {
    setAppliedTableGeneratorFilter(filterValues);
  }, []);

  const handleResetTableGeneratorFilter = useCallback(() => {
    setTableGeneratorFilter(defaultTableGeneratorFilterValues);
    setAppliedTableGeneratorFilter(defaultTableGeneratorFilterValues);
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">
        Генератор динамических таблиц
      </h2>

      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 space-y-4">
        <TableGeneratorSizeForm onApply={handleApplyTableGenerator} initialConfig={tableGeneratorConfig} />

        {displayedTableGeneratorData.length > 0 && (
          <TableGeneratorFilters
            filter={tableGeneratorFilter}
            onFilterChange={handleTableGeneratorFilterChange}
            onApplyFilter={handleApplyTableGeneratorFilter}
            onResetFilter={handleResetTableGeneratorFilter}
            maxRows={tableGeneratorConfig.rows}
            maxCols={tableGeneratorConfig.cols}
          />
        )}
      </div>

      {displayedTableGeneratorData.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <TableGeneratorTable data={displayedTableGeneratorData} />
        </div>
      )}
    </div>
  );
};

export default TableGeneratorPage;

