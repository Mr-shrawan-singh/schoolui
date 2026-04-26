import { FaEdit, FaEye, FaTrash, FaLink } from "react-icons/fa";

export type Column<T> = {
  header: string;
  accessor: keyof T;
  sortable?: boolean;
};

type Props<T> = {
  columns: Column<T>[];
  data: T[];

  currentPage: number;
  totalPages: number;
  totalCount: number;

  onPageChange: (page: number) => void;

  limit: number;
  onLimitChange: (limit: number) => void;

  onSearchChange?: (value: string) => void;
  onSortChange?: (field: string) => void;

  showActions?: boolean;
  onEdit?: (row: T) => void;
  onView?: (row: T) => void;
  onDelete?: (row: T) => void;
  onAssign?: (row: T) => void;
};

function DataTable<T extends { id: number | string }>({
  columns,
  data,
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  limit,
  onLimitChange,
  onSearchChange,
  onSortChange,
  showActions = false,
  onEdit,
  onView,
  onDelete,
  onAssign,
}: Props<T>) {
  const safeData = Array.isArray(data) ? data : [];

  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, totalCount);

  return (
    <div className="bg-white shadow rounded p-4">

      {/* 🔍 Search + Limit */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <span>Rows:</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="border px-2 py-1 rounded"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="border px-2 py-1 rounded"
        />
      </div>

      {/* ✅ Table */}
      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="p-2 border cursor-pointer"
                  onClick={() =>
                    col.sortable && onSortChange?.(col.accessor as string)
                  }
                >
                  {col.header}
                </th>
              ))}
              {showActions && <th className="p-2 border">Actions</th>}
            </tr>
          </thead>

          <tbody>
            {safeData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="text-center p-4">
                  No data found
                </td>
              </tr>
            ) : (
              safeData.map((row) => (
                <tr key={row.id}>
                  {columns.map((col, i) => (
                    <td key={i} className="p-2 border">
                      {String(row[col.accessor])}
                    </td>
                  ))}

                  {showActions && (
                    <td className="p-2 border text-center space-x-2">
                      {onView && (
                        <button
                          onClick={() => onView(row)}
                          className="bg-blue-100 text-blue-600 hover:bg-blue-200 p-2 rounded"
                        >
                          <FaEye />
                        </button>
                      )}

                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="bg-amber-100 text-amber-600 hover:bg-amber-200 p-2 rounded"
                        >
                          <FaEdit />
                        </button>
                      )}

                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="bg-red-100 text-red-600 hover:bg-red-200 p-2 rounded"
                        >
                          <FaTrash />
                        </button>
                      )}

                      {onAssign && (
                        <button
                          onClick={() => onAssign(row)}
                          className="bg-indigo-100 text-indigo-600 hover:bg-indigo-200 p-2 rounded"
                        >
                          <FaLink />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination + Range */}
      <div className="flex justify-between items-center mt-4">
        <span>
          Showing {start} to {end} of {totalCount}
        </span>

        <div className="space-x-2">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Prev
          </button>

          <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataTable;