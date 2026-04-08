import React, { useMemo, memo } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
} from '@tanstack/react-table';
import type {
  ColumnDef,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { DataRow } from '../../types';
import './VirtualizedTable.css';

interface VirtualizedTableProps {
  data: DataRow[];
  onRowClick?: (row: DataRow) => void;
}

const VirtualizedTable: React.FC<VirtualizedTableProps> = memo(({ data, onRowClick }) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);

  const columns = useMemo<ColumnDef<DataRow>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'ID',
        size: 80,
      },
      {
        accessorKey: 'name',
        header: 'Name',
        size: 200,
        cell: info => <strong>{info.getValue() as string}</strong>,
      },
      {
        accessorKey: 'category',
        header: 'Category',
        size: 120,
      },
      {
        accessorKey: 'value',
        header: 'Value',
        size: 100,
        cell: info => `$${(info.getValue() as number).toLocaleString()}`,
      },
      {
        accessorKey: 'revenue',
        header: 'Revenue',
        size: 120,
        cell: info => `$${(info.getValue() as number).toLocaleString()}`,
      },
      {
        accessorKey: 'growth',
        header: 'Growth %',
        size: 100,
        cell: info => {
          const value = info.getValue() as number;
          return (
            <span style={{ color: value >= 0 ? '#4caf50' : '#f44336' }}>
              {value >= 0 ? '+' : ''}{value}%
            </span>
          );
        },
      },
      {
        accessorKey: 'date',
        header: 'Date',
        size: 120,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        size: 100,
        cell: info => {
          const status = info.getValue() as string;
          const statusClass = `statusBadge ${
            status === 'active' ? 'statusActive' : 
            status === 'inactive' ? 'statusInactive' : 
            status === 'pending' ? 'statusPending' : 
            'statusDefault'
          }`;
          return (
            <span className={statusClass}>
              {status.toUpperCase()}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const { rows } = table.getRowModel();
  const parentRef = React.useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 52,
    overscan: 5,
    measureElement: typeof window !== 'undefined' && navigator.userAgent.indexOf('Firefox') === -1
      ? element => element?.getBoundingClientRect().height
      : undefined,
  });

  const virtualItems = virtualizer.getVirtualItems();
  const totalSize = virtualizer.getTotalSize();

  return (
    <div className="tableContainer" ref={parentRef}>
      <table className="table" style={{ height: `${totalSize}px` }}>
        <thead className="tableHeader">
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  className="tableHeaderCell"
                  onClick={header.column.getToggleSortingHandler()}
                  style={{ width: header.getSize() }}
                >
                  <div>
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                    <span className={`sortIndicator ${header.column.getIsSorted() ? 'sortIndicatorActive' : 'sortIndicatorInactive'}`}>
                      {header.column.getIsSorted() === 'asc' ? '▲' : 
                       header.column.getIsSorted() === 'desc' ? '▼' : '⬍'}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="tableBody">
          {virtualItems.map((virtualRow) => {
            const row = rows[virtualRow.index];
            const rowClass = `tableRow ${virtualRow.index % 2 === 0 ? 'tableRowEven' : 'tableRowOdd'}`;
            return (
              <tr
                key={row.id}
                className={rowClass}
                onClick={() => onRowClick?.(row.original)}
                style={{
                  height: `${virtualRow.size}px`,
                  top: 0,
                  left: 0,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              >
                {row.getVisibleCells().map(cell => (
                  <td key={cell.id} className="tableCell">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
});

VirtualizedTable.displayName = 'VirtualizedTable';

export default VirtualizedTable;
