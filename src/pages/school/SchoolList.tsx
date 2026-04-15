import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import SchoolForm from "./SchoolForm";

import {
  getSchools,
  getSchoolById,
  deleteSchool,
} from "../../api/schoolApi";

import toast from "react-hot-toast";

type School = {
  id: number;
  name: string;
  email: string;
};

type Mode = "create" | "edit" | "view";

const SchoolList = () => {
  const [data, setData] = useState<School[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // ✅ same structure as UserList
  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create" as Mode,
  });

  // fetch list
  const fetchSchools = async () => {
    const res = await getSchools(page);
    setData(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchSchools();
  }, [page]);

  // NEW
  const handleNew = () => {
    setFormInfo({ data: null, mode: "create", open: true });
  };

  // EDIT
  const handleEdit = async (row: School) => {
    const res = await getSchoolById(row.id);
    setFormInfo({ data: res.data.data, mode: "edit", open: true });
  };

  // VIEW
  const handleView = async (row: School) => {
    const res = await getSchoolById(row.id);
    setFormInfo({ data: res.data.data, mode: "view", open: true });
  };

  // DELETE
  const handleDelete = async (row: School) => {
    await deleteSchool(row.id);
    toast.success("School deleted"); // ✅ better message
    fetchSchools();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ] as any; // ✅ match UserList

  return (
    <div>
      {/* Top bar */}
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Schools</h2>
        <Button label="New" onClick={handleNew} />
      </div>

      {/* Table */}
      <DataTable
        columns={columns}
        data={data}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        showActions
        onEdit={handleEdit}
        onView={handleView}
        onDelete={handleDelete}
      />

      {/* Drawer */}
      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() =>
            setFormInfo({ ...formInfo, open: false })
          }
        >
          <SchoolForm
            mode={formInfo.mode}
            schoolData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchSchools();
              toast.success(
                formInfo.mode === "edit"
                  ? "School updated"
                  : "School created"
              );
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default SchoolList;