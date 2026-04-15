import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import TeacherForm from "./TeacherForm";
import {
  getTeachers,
  getTeacherById,
  deleteTeacher,
} from "../../api/teacherApi";
import toast from "react-hot-toast";
// import TeacherAssignmentForm from "./TeacherAssignemt";

type Teacher = {
  id: number;
  name: string;
  email: string;
};

type Mode = "create" | "edit" | "view" | "assign"; // 🔥 NEW

const TeacherList = () => {
  const [data, setData] = useState<Teacher[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create" as Mode,
  });

  const fetchTeachers = async () => {
    const res = await getTeachers(page);
    setData(res.data.data);
    setTotalPages(res.data.totalPages);
  };

  const handleAssign = async (row: Teacher) => {
  const res = await getTeacherById(row.id);

  setFormInfo({
    data: res.data.data,
    mode: "assign",
    open: true,
  });
};

  useEffect(() => {
    fetchTeachers();
  }, [page]);

  const handleNew = () => {
    setFormInfo({ data: null, mode: "create", open: true });
  };

  const handleEdit = async (row: Teacher) => {
    const res = await getTeacherById(row.id);
    setFormInfo({ data: res.data.data, mode: "edit", open: true });
  };

  const handleView = async (row: Teacher) => {
    const res = await getTeacherById(row.id);
    setFormInfo({ data: res.data.data, mode: "view", open: true });
  };

  const handleDelete = async (row: Teacher) => {
    await deleteTeacher(row.id);
    toast.success("Teacher deleted");
    fetchTeachers();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ] as any;

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Teachers</h2>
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
          onAssign={handleAssign} // 🔥 NEW

      />

      {/* {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() => setFormInfo({ ...formInfo, open: false })}
        >
          <TeacherForm
            mode={formInfo.mode}
            teacherData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchTeachers();
              toast.success(
                formInfo.mode === "edit"
                  ? "Teacher updated"
                  : "Teacher created"
              );
            }}
          />
        </Drawer>
      )} */}

      {formInfo.open && (
  <Drawer
    open={formInfo.open}
    onClose={() => setFormInfo({ ...formInfo, open: false })}
  >
    {/* {formInfo.mode === "assign" ? (
      <TeacherAssignmentForm
        teacherData={formInfo.data} // ✅ pass teacher
        onSuccess={() => {
          setFormInfo({ ...formInfo, open: false });
          toast.success("Assigned successfully");
        }}
      />
    ) : ( */}
      <TeacherForm
        mode={formInfo.mode}
        teacherData={formInfo.data}
        onSuccess={() => {
          setFormInfo({ ...formInfo, open: false });
          fetchTeachers();
          toast.success(
            formInfo.mode === "edit"
              ? "Teacher updated"
              : "Teacher created"
          );
        }}
      />
    {/* )} */}
  </Drawer>
)}
    </div>
  );
};

export default TeacherList;