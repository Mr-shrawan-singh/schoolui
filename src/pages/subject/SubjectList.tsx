import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import SubjectForm from "./SubjectForm";

import {
  getSubjects,
  getSubjectById,
  deleteSubject,
} from "../../api/subjectApi";

import toast from "react-hot-toast";

type Subject = {
  id: number;
  name: string;
  code?: string;
};

type Mode = "create" | "edit" | "view";

const SubjectList = () => {
  const [data, setData] = useState<Subject[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create" as Mode,
  });

  const fetchSubjects = async () => {
    const res = await getSubjects(page);
    setData(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchSubjects();
  }, [page]);

  const handleNew = () => {
    setFormInfo({ data: null, mode: "create", open: true });
  };

  const handleEdit = async (row: Subject) => {
    const res = await getSubjectById(row.id);
    setFormInfo({ data: res.data.data, mode: "edit", open: true });
  };

  const handleView = async (row: Subject) => {
    const res = await getSubjectById(row.id);
    setFormInfo({ data: res.data.data, mode: "view", open: true });
  };

  const handleDelete = async (row: Subject) => {
    await deleteSubject(row.id);
    toast.success("Subject deleted");
    fetchSubjects();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Code", accessor: "code" },
  ] as any;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Subjects</h2>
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
          <SubjectForm
            mode={formInfo.mode}
            subjectData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchSubjects();
              toast.success(
                formInfo.mode === "edit"
                  ? "Subject updated"
                  : "Subject created"
              );
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default SubjectList;