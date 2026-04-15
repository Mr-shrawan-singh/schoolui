import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import ClassForm from "./ClassForm";

import {
  getClasses,
  getClassById,
  deleteClass,
} from "../../api/classApi";

import toast from "react-hot-toast";

type ClassType = {
  id: number;
  name: string;
  section?: string;
};

type Mode = "create" | "edit" | "view";

const ClassList = () => {
  const [data, setData] = useState<ClassType[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create" as Mode,
  });

  const fetchClasses = async () => {
    const res = await getClasses(page);
    setData(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchClasses();
  }, [page]);

  const handleNew = () => {
    setFormInfo({ data: null, mode: "create", open: true });
  };

  const handleEdit = async (row: ClassType) => {
    const res = await getClassById(row.id);
    setFormInfo({ data: res.data.data, mode: "edit", open: true });
  };

  const handleView = async (row: ClassType) => {
    const res = await getClassById(row.id);
    setFormInfo({ data: res.data.data, mode: "view", open: true });
  };

  const handleDelete = async (row: ClassType) => {
    await deleteClass(row.id);
    toast.success("Class deleted");
    fetchClasses();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Section", accessor: "section" },
  ] as any;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Classes</h2>
        <Button label="New" onClick={handleNew} />
      </div>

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

      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() =>
            setFormInfo({ ...formInfo, open: false })
          }
        >
          <ClassForm
            mode={formInfo.mode}
            classData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchClasses();
              toast.success(
                formInfo.mode === "edit"
                  ? "Class updated"
                  : "Class created"
              );
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default ClassList;