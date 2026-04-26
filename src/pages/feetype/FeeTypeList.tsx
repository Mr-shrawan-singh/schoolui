import { useEffect, useState } from "react";
import DataTable from "../../components/NewTable";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import FeeTypeForm from "./FeeTypeForm";
import type { IFeeTypes, FeeType } from "../../types/IFeeType";
import {
  getFeeTypes,
  getFeeTypeById,
  deleteFeeType,
} from "../../api/feeTypeApi";

import toast from "react-hot-toast";
import type { ApiResponse } from "../../types/apiResponce";

type Mode = "create" | "edit" | "view";

const FeeTypeList = () => {
  const [data, setData] = useState<FeeType[]>([]);
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0); // ✅ NEW

  const [search, setSearch] = useState(""); // ✅ NEW
  const [sortBy, setSortBy] = useState("createdAt"); // ✅ NEW
  const [order, setOrder] = useState<"ASC" | "DESC">("DESC"); // ✅ NEW

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create" as Mode,
  });

  // ✅ Date format
  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  // ✅ Fetch API
  const fetchFeeTypes = async () => {
    const res = await getFeeTypes(
      page,
      limit,
      search,
      sortBy,
      order
    );

    const response:ApiResponse<IFeeTypes[]> = res.data;

    setData(
      response.data?.map((item: IFeeTypes) => ({
        id: item.id,
        name: item.name,
        description: item.description,
        createdAt: formatDate(item.createdAt),
        updatedAt: formatDate(item.updatedAt),
      }))
    );

    setTotalPages(response.pagination?.totalPages || 1);
    setTotalCount(response.pagination?.total || 0); // ✅ 
  };

  useEffect(() => {
    fetchFeeTypes();
  }, [page, limit, search, sortBy, order]); // ✅ UPDATED

  // ✅ Actions
  const handleNew = () => {
    setFormInfo({ data: null, mode: "create", open: true });
  };

  const handleEdit = async (row: FeeType) => {
    const res = await getFeeTypeById(row.id);
    setFormInfo({ data: res.data.data, mode: "edit", open: true });
  };

  const handleView = async (row: FeeType) => {
    const res = await getFeeTypeById(row.id);
    setFormInfo({ data: res.data.data, mode: "view", open: true });
  };

  const handleDelete = async (row: FeeType) => {
    await deleteFeeType(row.id);
    toast.success("Fee Type deleted");
    fetchFeeTypes();
  };

  // ✅ Limit change
  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  // ✅ Sorting
  const handleSort = (field: string) => {
    if (sortBy === field) {
      setOrder(order === "ASC" ? "DESC" : "ASC");
    } else {
      setSortBy(field);
      setOrder("ASC");
    }
  };

  const columns = [
    { header: "ID", accessor: "id", sortable: true },
    { header: "Name", accessor: "name", sortable: true },
    { header: "Description", accessor: "description" },
    { header: "Created At", accessor: "createdAt", sortable: true },
    { header: "Updated At", accessor: "updatedAt", sortable: true },
  ] as any;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Fee Types</h2>
        <Button label="New" onClick={handleNew} />
      </div>

      <DataTable
        columns={columns}
        data={data}
        currentPage={page}
        totalPages={totalPages}
        totalCount={totalCount} // ✅ NEW
        onPageChange={setPage}

        limit={limit}
        onLimitChange={handleLimitChange}

        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}

        onSortChange={handleSort}

        showActions
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() =>
            setFormInfo({ ...formInfo, open: false })
          }
        >
          <FeeTypeForm
            mode={formInfo.mode}
            feeTypeData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchFeeTypes();
              toast.success(
                formInfo.mode === "edit"
                  ? "Fee Type updated"
                  : "Fee Type created"
              );
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default FeeTypeList;