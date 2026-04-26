import { useEffect, useState } from "react";
import DataTable from "../../components/NewTable";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";

import FeeStructureDetailForm from "./FeeStructureDetailForm";

import {
  getFeeStructureDetails,
  getFeeStructureDetailById,
  deleteFeeStructureDetail,
} from "../../api/feeStructureDetailApi";

import toast from "react-hot-toast";

const FeeStructureDetailList = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create",
    open: false,
  });

  const fetchData = async () => {
    const res = await getFeeStructureDetails(
      page,
      limit,
      "",
      "createdAt",
      "DESC"
    );

    const response = res.data;

    setData(response.data || []);
    setTotalPages(response.pagination?.totalPages || 1);
    setTotalCount(response.pagination?.total || 0);
  };

  useEffect(() => {
    fetchData();
  }, [page, limit]);

  // ✅ Map backend → form structure
  const mapToFormData = (d: any) => ({
    id: d.id,
    feeStructureId: {
      label: d.feeStructureName,
      value: d.feeStructureId,
    },
    feeTypeId: {
      label: d.feeTypeName,
      value: d.feeTypeId,
    },
    amount: Number(d.amount), // ✅ important
    label: d.label,
  });

  const handleNew = () =>
    setFormInfo({ data: null, mode: "create", open: true });

  const handleEdit = async (row: any) => {
    const res = await getFeeStructureDetailById(row.id);
    setFormInfo({
      data: mapToFormData(res.data.data),
      mode: "edit",
      open: true,
    });
  };

  const handleView = async (row: any) => {
    const res = await getFeeStructureDetailById(row.id);
    setFormInfo({
      data: mapToFormData(res.data.data),
      mode: "view",
      open: true,
    });
  };

  const handleDelete = async (row: any) => {
    if (!confirm("Delete this record?")) return;

    await deleteFeeStructureDetail(row.id);
    toast.success("Deleted");
    fetchData();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Structure", accessor: "feeStructureName" },
    { header: "Fee Type", accessor: "feeTypeName" },
    { header: "Amount", accessor: "amount" },
    { header: "Label", accessor: "label" },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Fee Structure Details</h2>
        <Button label="New" onClick={handleNew} />
      </div>

      <DataTable
        columns={columns as any}
        data={data}
        currentPage={page}
        totalPages={totalPages}
        totalCount={totalCount}
        onPageChange={setPage}
        limit={limit}
        onLimitChange={(val) => {
          setLimit(val);
          setPage(1);
        }}
        showActions
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() => setFormInfo({ ...formInfo, open: false })}
        >
          <FeeStructureDetailForm
            mode={formInfo.mode}
            data={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchData();
              toast.success("Saved");
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default FeeStructureDetailList;