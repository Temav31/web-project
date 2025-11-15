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

interface DynamicTableProps {
  data: number[][];
}

// Тип для строки данных
type TableRow = {
  rowNumber: number;
  values: number[];
};

const DynamicTable = ({ data }: DynamicTableProps) => {
  // Преобразуем данные в формат для TanStack Table (мемоизируем)
  const tableData: TableRow[] = useMemo(() => {
    return data.map((row, index) => ({
      rowNumber: index + 1,
      values: row,
    }));
  }, [data]);

  // Создаем колонки динамически (мемоизируем)
  const columns: ColumnDef<TableRow>[] = useMemo(() => {
    return [
      // Колонка с номером строки (sticky слева)
      {
        id: 'rowNumber',
        header: 'Строка',
        cell: ({ row }: { row: Row<TableRow> }) => row.original.rowNumber,
        size: 60,
        minSize: 60,
        maxSize: 60,
      },
      // Динамические колонки с данными
      ...(data[0]?.map((_, colIndex) => ({
        id: `col-${colIndex}`,
        header: `Колонка ${colIndex + 1}`,
        accessorFn: (row: TableRow) => row.values[colIndex],
        cell: ({ row }: { row: Row<TableRow> }) => row.original.values[colIndex],
      })) || []),
    ];
  }, [data]);

  const table = useReactTable({
    data: tableData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    columnResizeMode: 'onChange',
  });

  if (data.length === 0) return null;

  return (
    <div className="bg-white  shadow-md overflow-hidden">
      <div className="overflow-auto max-h-[600px]">
        <table className="min-w-full border-collapse" style={{ width: table.getCenterTotalSize() }}>
          <thead className="sticky top-0 z-20">
            {table.getHeaderGroups().map((headerGroup: HeaderGroup<TableRow>) => (
              <tr key={headerGroup.id} className="bg-gray-100">
                {headerGroup.headers.map((header: Header<TableRow, unknown>) => {
                  const isRowNumberCol = header.id === 'rowNumber';
                  return (
                    <th
                      key={header.id}
                      className={`px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border border-gray-300 bg-gray-100 ${
                        isRowNumberCol
                          ? 'sticky left-0 z-30 min-w-[60px] border-r-2 border-r-gray-400 shadow-[2px_0_4px_rgba(0,0,0,0.1)]'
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
            {table.getRowModel().rows.map((row: Row<TableRow>, rowIndex: number) => {
              const rowBg = rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50';
              return (
                <tr key={row.id} className={rowBg}>
                  {row.getVisibleCells().map((cell: Cell<TableRow, unknown>) => {
                    const isRowNumberCol = cell.column.id === 'rowNumber';
                    return (
                      <td
                        key={cell.id}
                        className={`px-4 py-3 text-sm border border-gray-300 ${
                          isRowNumberCol
                            ? `sticky left-0 z-10 font-semibold text-gray-700 min-w-[60px] ${rowBg} shadow-[2px_0_2px_rgba(0,0,0,0.05)]`
                            : 'text-gray-900'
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

export default DynamicTable;
