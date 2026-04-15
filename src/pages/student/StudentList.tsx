import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";

import StudentForm from "./StudentForm";
import {
  getStudents,
  getStudentById,
  deleteStudent,
} from "../../api/studentApi";

import toast from "react-hot-toast";

const StudentList = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [formInfo, setFormInfo] = useState<any>({
    data: null,
    mode: "create",
  });

  const fetchStudents = async () => {
    const res = await getStudents(page);
    setData(res.data.data);
    setTotalPages(res.data.pagination?.totalPages || 1);
  };

  useEffect(() => {
    fetchStudents();
  }, [page]);

  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Phone", accessor: "phone" },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Students</h2>
        <Button label="New" onClick={() => setFormInfo({ open: true, mode: "create" })} />
      </div>

      <DataTable
        columns={columns}
        data={data}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        showActions
        onEdit={async (row: any) => {
          const res = await getStudentById(row.id);
          setFormInfo({ data: res.data.data, mode: "edit", open: true });
        }}
        onView={async (row: any) => {
          const res = await getStudentById(row.id);
          setFormInfo({ data: res.data.data, mode: "view", open: true });
        }}
        onDelete={async (row: any) => {
          await deleteStudent(row.id);
          toast.success("Deleted");
          fetchStudents();
        }}
      />

      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() => setFormInfo({ ...formInfo, open: false })}
        >
          <StudentForm
            mode={formInfo.mode}
            studentData={formInfo.data}
            onSuccess={() => {
              setFormInfo({ ...formInfo, open: false });
              fetchStudents();
              toast.success("Success");
            }}
          />
        </Drawer>
      )}
    </div>
  );
};

export default StudentList;