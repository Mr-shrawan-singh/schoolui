import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import SelectField from "../../components/form/SelectField";
import { studentFeeSchema } from "../../schemas/feeManagement.validation";
import { createStudentFee } from "../../api/feeManagementApi";

type Props = {
  onSuccess: () => void;
  students: any[];
  structures: any[];
};

const StudentFeeForm = ({ onSuccess, students, structures }: Props) => {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(studentFeeSchema),
  });

  const onSubmit = async (form: any) => {
    await createStudentFee({
      studentAcademicId: form.studentAcademicId.value,
      feeStructureId: form.feeStructureId.value,
    });

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <SelectField
        name="studentAcademicId"
        control={control}
        label="Student"
        options={students}
      />

      <SelectField
        name="feeStructureId"
        control={control}
        label="Fee Structure"
        options={structures}
      />

      <button className="bg-blue-600 text-white w-full p-2 rounded">
        Create Fee
      </button>
    </form>
  );
};

export default React.memo(StudentFeeForm);