import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import InputField from "../../components/form/InputField";
import { studentSchema,type  StudentFormData } from "../../schemas/studentSchema";

import { createStudent, updateStudent } from "../../api/studentApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  studentData?: any;
  onSuccess: () => void;
};

const StudentForm = ({ mode, studentData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
  });

  useEffect(() => {
    if (mode === "create") {
      reset({});
    }

    if ((mode === "edit" || mode === "view") && studentData) {
      reset(studentData);
    }
  }, [mode, studentData]);

  const isView = mode === "view";

  const onSubmit = async (data: StudentFormData) => {
    if (mode === "edit") {
      await updateStudent(studentData.id, data);
    } else {
      await createStudent(data);
    }

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <InputField name="name" control={control} label="Name" />
      <InputField name="email" control={control} label="Email" />
      <InputField name="phone" control={control} label="Phone" />
      <InputField name="address" control={control} label="Address" />
      <InputField name="aadhar" control={control} label="Aadhar" />

      {!isView && (
        <button className="bg-blue-600 text-white w-full p-2 rounded">
          {mode === "edit" ? "Update" : "Create"}
        </button>
      )}
    </form>
  );
};

export default StudentForm;