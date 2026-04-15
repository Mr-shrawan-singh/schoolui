import { useEffect, useState } from "react";
import DataTable from "../../components/Table";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import toast from "react-hot-toast";

import StudentAcademicForm from "./StudentAcademicForm";
import PromoteModal from "./PromoteModal";

import { getAcademic, deleteAcademic } from "../../api/studentAcademicApi";

const StudentAcademicList = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerType, setDrawerType] = useState<"form" | "promote" | null>(null);

  const [mode, setMode] = useState<any>("create");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [promoteRow, setPromoteRow] = useState<any>(null);

  const fetchData = async () => {
    const res = await getAcademic(page);
    setData(res.data.data);
    setTotalPages(res.data.pagination?.totalPages || 1);
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  const handleNew = () => {
    setDrawerType("form");
    setMode("create");
    setSelectedId(null);
    setDrawerOpen(true);
  };

  const handleEdit = (row: any) => {
    if (row.endDate) {
      toast.error("Cannot edit closed record");
      return;
    }
    setDrawerType("form");
    setMode("edit");
    setSelectedId(row.id);
    setDrawerOpen(true);
  };

  const handleView = (row: any) => {
    setDrawerType("form");
    setMode("view");
    setSelectedId(row.id);
    setDrawerOpen(true);
  };

  const handlePromote = (row: any) => {
    setDrawerType("promote");
    setPromoteRow(row);
    setDrawerOpen(true);
  };

  const formattedData = data.map((item) => ({
    ...item,
    studentName: item.Student?.name,
    className: item.Class?.name,
    section: item.Class?.section,
    subjects: item.Subjects?.map((s: any) => s.name).join(", "),
  }));

  const columns = [
    { header: "Student", accessor: "studentName" },
    { header: "Class", accessor: "className" },
    { header: "Section", accessor: "section" },
    { header: "Subjects", accessor: "subjects" },
    { header: "Year", accessor: "academicYear" },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Academic Records</h2>
        <Button label="Assign Class" onClick={handleNew} />
      </div>

      <DataTable
        columns={columns}
        data={formattedData}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        showActions
        onEdit={handleEdit}
        onView={handleView}
        onDelete={async (row: any) => {
          await deleteAcademic(row.id);
          toast.success("Deleted");
          fetchData();
        }}
        onAssign={handlePromote}
      />

      <Drawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setDrawerType(null);
        }}
      >
        {drawerType === "form" && (
          <StudentAcademicForm
            mode={mode}
            selectedId={selectedId}
            onSuccess={() => {
              setDrawerOpen(false);
              fetchData();
            }}
          />
        )}

        {drawerType === "promote" && promoteRow && (
          <PromoteModal
            data={promoteRow}
            onClose={() => setDrawerOpen(false)}
            onSuccess={() => {
              setDrawerOpen(false);
              fetchData();
              toast.success("Promoted successfully");
            }}
          />
        )}
      </Drawer>
    </div>
  );
};

export default StudentAcademicList;