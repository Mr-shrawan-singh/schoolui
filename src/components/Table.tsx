import { FaEdit, FaEye, FaTrash, FaLink} from "react-icons/fa";

export type Column<T> = {
  header: string;
  accessor: keyof T;
};

type Props<T> = {
  columns: Column<T>[];
  data: T[];

  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;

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
  onPageChange,
  showActions = false,
  onEdit,
  onView,
  onDelete,
  onAssign,
}: Props<T>) {
  return (
    <div className="bg-white shadow rounded p-4">
      {/* ✅ Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((col, i) => (
                <th key={i} className="p-2 border text-left">
                  {col.header}
                </th>
              ))}
              {showActions && (
                <th className="p-2 border text-center">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (showActions ? 1 : 0)}
                  className="text-center p-4"
                >
                  No data found
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {columns.map((col, i) => (
                    <td key={i} className="p-2 border">
                      {String(row[col.accessor])}
                    </td>
                  ))}

                  {showActions && (
                    <td className="p-2 border text-center space-x-3">
                      {onView && (
                        <button
                          onClick={() => onView(row)}
                          className="text-blue-500"
                        >
                          <FaEye />
                        </button>
                      )}
                      {onEdit && (
                        <button
                          onClick={() => onEdit(row)}
                          className="text-yellow-500"
                        >
                          <FaEdit />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(row)}
                          className="text-red-500"
                        >
                          <FaTrash />
                        </button>
                      )}

                      {onAssign && (
                        <button
                          onClick={() => onAssign(row)}
                          className="text-green-500"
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

      {/* ✅ Mobile Card View */}
      <div className="md:hidden space-y-3">
        {data.length === 0 ? (
          <div className="text-center p-4">No data found</div>
        ) : (
          data.map((row) => (
            <div
              key={row.id}
              className="border rounded p-3 shadow-sm bg-gray-50"
            >
              {columns.map((col, i) => (
                <div key={i} className="flex justify-between py-1">
                  <span className="font-medium text-gray-600">
                    {col.header}
                  </span>
                  <span>{String(row[col.accessor])}</span>
                </div>
              ))}

              {/* Actions */}
              {showActions && (
                <div className="flex justify-end gap-4 mt-2">
                  {onView && (
                    <button
                      onClick={() => onView(row)}
                      className="text-blue-500"
                    >
                      <FaEye />
                    </button>
                  )}
                  {onEdit && (
                    <button
                      onClick={() => onEdit(row)}
                      className="text-yellow-500"
                    >
                      <FaEdit />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row)}
                      className="text-red-500"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* ✅ Pagination */}
      <div className="flex flex-col md:flex-row justify-between items-center mt-4 gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-full md:w-auto px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm md:text-base">
          Page {currentPage} of {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-full md:w-auto px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default DataTable;