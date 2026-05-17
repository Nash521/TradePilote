import type { ReactNode } from "react";
import { clsx } from "clsx";

export type DataTableColumn<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
};

type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string | number;
  emptyLabel?: string;
  className?: string;
};

const alignClasses = {
  left: "text-left",
  right: "text-right",
  center: "text-center"
};

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyLabel = "Aucune donnee disponible",
  className
}: DataTableProps<T>) {
  return (
    <div className={clsx("overflow-hidden rounded-lg border border-white/10 bg-panel/55", className)}>
      <div className="overflow-x-auto">
        <table className="table table-sm min-w-full">
          <thead className="bg-white/[0.03] text-violet-100/60">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className={clsx(
                    "border-b border-white/10 px-4 py-3 text-xs font-semibold uppercase tracking-normal",
                    alignClasses[column.align ?? "left"],
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, index) => (
                <tr key={rowKey(row, index)} className="border-b border-white/5 last:border-0">
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={clsx(
                        "px-4 py-3 text-sm text-violet-50",
                        alignClasses[column.align ?? "left"],
                        column.className
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-8 text-center text-sm text-violet-100/60" colSpan={columns.length}>
                  {emptyLabel}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
