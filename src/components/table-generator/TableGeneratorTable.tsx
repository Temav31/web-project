import { useMemo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
  type HeaderGroup,
  type Header,
  type Row,
  type Cell,
} from '@tanstack/react-table';

type TableGeneratorTableProps = {
  data: number[][];
};

type TableGeneratorTableRow = {
  rowNumber: number;
  values: number[];
};

// Константы для стилей таблицы
const TABLE_STICKY_COLUMN_CLASSES = 'sticky left-0 z-30 min-w-[60px] border-r-2 border-r-gray-900 shadow-[2px_0_4px_rgba(0,0,0,0.1)]';
const TABLE_HEADER_BASE_CLASSES = 'px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider border border-gray-900 bg-gray-300';
const TABLE_HEADER_ROW_NUMBER_CLASSES = 'px-4 py-3 text-center text-xs font-medium text-gray-700 uppercase tracking-wider border border-gray-900 bg-gray-300';
const TABLE_CELL_BASE_CLASSES = 'px-4 py-3 text-sm border border-gray-900';
const TABLE_ROW_NUMBER_CELL_CLASSES = 'font-semibold text-gray-700 min-w-[60px] shadow-[2px_0_2px_rgba(0,0,0,0.05)] bg-gray-300 text-center';

/**
 * Компонент для отображения динамической таблицы с данными
 */
const TableGeneratorTable = ({ data }: TableGeneratorTableProps) => {

  const tableGeneratorTableData: TableGeneratorTableRow[] = useMemo(() => {
    return data.map((row, index) => ({
      rowNumber: index + 1,
      values: row,
    }));
  }, [data]);


  const tableGeneratorTableColumns: ColumnDef<TableGeneratorTableRow>[] = useMemo(() => {
    return [
      {
        id: 'rowNumber',
        header: 'Строка',
        cell: ({ row }: { row: Row<TableGeneratorTableRow> }) => row.original.rowNumber,
        size: 60,
        minSize: 60,
        maxSize: 60,
      },
      ...(data[0]?.map((_, colIndex) => ({
        id: `col-${colIndex}`,
        header: `Колонка ${colIndex + 1}`,
        accessorFn: (row: TableGeneratorTableRow) => row.values[colIndex],
        cell: ({ row }: { row: Row<TableGeneratorTableRow> }) => row.original.values[colIndex],
      })) || []),
    ];
  }, [data]);

  const tableGeneratorTable = useReactTable({
    data: tableGeneratorTableData,
    columns: tableGeneratorTableColumns,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange',
  });

  if (data.length === 0) return null;

  return (
    <div className="bg-white shadow-md overflow-hidden">
      <div className="overflow-auto max-h-[600px]">
        <table className="min-w-full border-separate border-spacing-0" style={{ width: tableGeneratorTable.getCenterTotalSize() }}>
          <thead className="sticky top-0 z-20">
            {tableGeneratorTable.getHeaderGroups().map((headerGroup: HeaderGroup<TableGeneratorTableRow>) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header: Header<TableGeneratorTableRow, unknown>) => {
                  const isRowNumberCol = header.id === 'rowNumber';
                  return (
                    <th
                      key={header.id}
                      className={`${
                        isRowNumberCol
                          ? TABLE_HEADER_ROW_NUMBER_CLASSES
                          : TABLE_HEADER_BASE_CLASSES
                      } ${
                        isRowNumberCol
                          ? TABLE_STICKY_COLUMN_CLASSES
                          : 'shadow-[0_2px_4px_rgba(0,0,0,0.1)]'
                      }`}
                      style={{
                        width: header.getSize(),
                        position: isRowNumberCol ? 'sticky' : 'relative',
                        left: isRowNumberCol ? 0 : undefined,
                      }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {tableGeneratorTable.getRowModel().rows.map((row: Row<TableGeneratorTableRow>, rowIndex: number) => {
              const rowBg = rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50';
              return (
                <tr key={row.id} className={rowBg}>
                  {row.getVisibleCells().map((cell: Cell<TableGeneratorTableRow, unknown>) => {
                    const isRowNumberCol = cell.column.id === 'rowNumber';
                    return (
                      <td
                        key={cell.id}
                        className={`${TABLE_CELL_BASE_CLASSES} ${
                          isRowNumberCol
                            ? `sticky left-0 z-10 ${TABLE_ROW_NUMBER_CELL_CLASSES}`
                            : `text-gray-900 ${rowBg}`
                        }`}
                        style={{
                          width: cell.column.getSize(),
                          position: isRowNumberCol ? 'sticky' : 'relative',
                          left: isRowNumberCol ? 0 : undefined,
                        }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableGeneratorTable;
