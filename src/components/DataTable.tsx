import React from "react";

type Column<T> = {
  key: keyof T;
  label: string;
};

type DataTableProps<T> = {
  data: T[];
  columns: Column<T>[];
  onEdit?: (row: T) => void;
};

export function DataTable<T>({
  data,
  columns,
  onEdit
}: DataTableProps<T>) {
  return (
    <table border={1} cellPadding={8}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
          {onEdit && <th>Acciones</th>}
        </tr>
      </thead>

      <tbody>
        {data.map((row, i) => (
          <tr key={i}>
            {columns.map((col) => (
              <td key={String(col.key)}>
                {String(row[col.key])}
              </td>
            ))}

            {onEdit && (
              <td>
                <button onClick={() => onEdit(row)}>
                  Editar
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

