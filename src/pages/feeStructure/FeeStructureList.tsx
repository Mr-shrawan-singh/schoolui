import { useEffect, useState } from "react";
import DataTable from "../../components/NewTable";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";

import FeeStructureForm from "./FeeStructureForm";

import {
  getFeeStructures,
  getFeeStructureById,
  deleteFeeStructure,
} from "../../api/feeStructureApi";

import toast from "react-hot-toast";

const FeeStructureList = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState<"ASC" | "DESC">("DESC");

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create",
    open: false,
  });

  const fetchData = async () => {
    const res = await getFeeStructures(
      page,
      limit,
      search,
      sortBy,
      order
    );

    const response = res.data;
  
    setData(response.data.map((item: any) => ({
      ...item,
      className: item.Class?.name || "N/A",
    }))
     || []);
    setTotalPages(response.pagination?.totalPages || 1);
    setTotalCount(response.pagination?.total || 0);
  };

  useEffect(() => {
    fetchData();
  }, [page, limit, search, sortBy, order]);

  // ✅ Actions
  const handleNew = () =>
    setFormInfo({ data: null, mode: "create", open: true });

  const handleEdit = async (row: any) => {
    const res = await getFeeStructureById(row.id);
     const data1 = {id: res.data.data.id,
       classId:{  value: res.data.data.classId, label: res.data.data.Class?.name || "N/A"},
        className: res.data.data.Class?.name || "N/A",
         academicYear: res.data.data.academicYear};
    setFormInfo({ data: data1, mode: "edit", open: true });
  };

  const handleView = async (row: any) => {
    const res = await getFeeStructureById(row.id);
    const data1 = {id: res.data.data.id,
       classId:{  value: res.data.data.classId, label: res.data.data.Class?.name || "N/A"},
        className: res.data.data.Class?.name || "N/A",
         academicYear: res.data.data.academicYear};
    setFormInfo({ data: data1, mode: "view", open: true });
  };

  const handleDelete = async (row: any) => {
    if (!confirm("Delete this record?")) return;

    await deleteFeeStructure(row.id);
    toast.success("Deleted");
    fetchData();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Class", accessor: "className" }, // ✅ show name
    { header: "Academic Year", accessor: "academicYear" },
  ];

  

  return (
    <div>
      <div className="flex justify-between mb-4">
        <button onClick={()=>{setOrder(order === "ASC" ? "DESC" : "ASC")}}>Sort</button>
        <h2 className="text-xl font-bold">Fee Structure</h2>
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
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        onSortChange={(field) => setSortBy(field)}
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
          <FeeStructureForm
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

export default FeeStructureList;