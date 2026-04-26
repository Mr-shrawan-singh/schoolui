import { useEffect, useState } from "react";
import DataTable from "../../components/NewTable";
import Drawer from "../../components/Drawer";
import Button from "../../components/Button";
import {
  getStudentFees,
  deleteStudentFee,
  
} from "../../api/feeManagementApi";
import { getFeeStructures } from "../../api/feeStructureApi";
import {getAcademic} from "../../api/studentAcademicApi";

import StudentFeeForm from "./StudentFeeForm";
import PaymentForm from "./PaymentForm";
import toast from "react-hot-toast";

interface IOption {
  value: number;
  label: string;
}

const FeeManagementList = () => {
  const [data, setData] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [studentAcademicOptions, setStudentAcademicOptions] = useState<IOption[] >([]);
  const [feeStructures, setFeeStructures] = useState<IOption[]>([]);



  const [formInfo, setFormInfo] = useState<any>({
    open: false,
    type: "",
    data: null,
  });

   const fetchStudents = async () => {
    const res = await getAcademic(1);
    const options = res.data.data.map((academic: any) => ({
      value: academic.id,
      label: academic.Class.name+" - "+academic.Student.name+" - "+academic.academicYear,
    }));
    setStudentAcademicOptions(options);
  };

  const fetchFeeStructures = async () => {
    const res = await getFeeStructures(1, 100, "", "id", "asc");
    const options = res.data.data.map((structure: any) => ({
      value: structure.id,
      label: structure.Class.name + " - " + structure.academicYear,
    }));
    console.log("Fee Structures:", options);
    setFeeStructures(options);
  };


useEffect(()=>{
  // Fetch students for dropdown
    fetchStudents();
    fetchFeeStructures();
},[])

  const fetchData = async () => {
    const res = await getStudentFees(page, limit);
 
    setData(res.data.data || []);

  };

  useEffect(() => {
    fetchData();
  }, [page, limit]);

  const handleNew = () =>
    setFormInfo({ open: true, type: "create" });

 const handlePayment = (row: any) => {
  setFormInfo({
    open: true,
    type: "payment",
    data: row.id,
  });
};

  const handleDelete = async (row: any) => {
    if (!confirm("Delete?")) return;
    await deleteStudentFee(row.id);
    toast.success("Deleted");
    fetchData();
  };

  const columns = [
    { header: "ID", accessor: "id" },
    {header: "Student Name", accessor: "studentName" },
    { header: "Class Name", accessor: "className" },
    { header: "Total", accessor: "totalFee" },
    { header: "Paid", accessor: "paidAmount" },
    { header: "Due", accessor: "dueAmount" },
    { header: "Status", accessor: "status" },
  ];

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Fee Management</h2>
        <Button label="Assign Fee" onClick={handleNew} />
      </div>

      <DataTable
        columns={columns as any}
        data={data}
        currentPage={page}
        totalPages={1}
        totalCount={data.length}
        onPageChange={setPage}
        limit={limit}
        onLimitChange={setLimit}
        showActions
        onDelete={handleDelete}
        onEdit={handlePayment} // 👉 use edit as "Pay"
      />

      {formInfo.open && (
        <Drawer
          open={formInfo.open}
          onClose={() => setFormInfo({ open: false })}
        >
          {formInfo.type === "create" && (
            <StudentFeeForm
              students={studentAcademicOptions || []} // load from API
              structures={feeStructures || []} // load from API
              onSuccess={() => {
                setFormInfo({ open: false });
                fetchData();
                toast.success("Created");
              }}
            />
          )}

        {formInfo.type === "payment" && formInfo.data && (
  <PaymentForm
    studentFeeId={formInfo.data}
    onSuccess={() => {
      setFormInfo({ open: false });
      fetchData();
      toast.success("Payment done");
    }}
  />
)}
        </Drawer>
      )}
    </div>
  );
};

export default FeeManagementList;