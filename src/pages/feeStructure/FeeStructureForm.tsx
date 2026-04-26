import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import React from "react";

import InputField from "../../components/form/InputField";
import SelectField from "../../components/form/SelectField";


import {
  createFeeStructure,
  updateFeeStructure,
} from "../../api/feeStructureApi";

import { getClasses } from "../../api/classApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  data?: any;
  onSuccess: () => void;
};

type FormData = {
  classId: { label: string; value: number };
  academicYear: string;
};

const FeeStructureForm = ({ mode, data, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<FormData>();

  const [classOptions, setClassOptions] = useState<any[]>([]);

  const isView = mode === "view";

  // ✅ Load classes
  useEffect(() => {
    const fetchClasses = async () => {
      const res = await getClasses(1); // Example: page 1, limit 100

      const options = res.data.data.map((cls: any) => ({
        label: cls.name,
        value: cls.id,
      }));

      setClassOptions(options);
    };

    fetchClasses();
  }, []);

  // ✅ Reset form
  useEffect(() => {
    if (data) {
      reset({
        classId: {
          label: data.className,
          value: data.classId,
        },
        academicYear: data.academicYear,
      });
    } else {
      reset({
        classId: undefined as any,
        academicYear: "",
      });
    }
  }, [data, reset]);

  const onSubmit = async (form: FormData) => {
    const payload = {
      classId: form.classId.value, // ✅ send only ID
      academicYear: form.academicYear,
    };

    if (mode === "edit" && data?.id) {
      await updateFeeStructure(data.id, payload);
    } else {
      await createFeeStructure(payload);
    }

    onSuccess();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        {mode === "edit"
          ? "Edit Fee Structure"
          : mode === "view"
          ? "View Fee Structure"
          : "Create Fee Structure"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* ✅ CLASS DROPDOWN */}
        <SelectField
          name="classId"
          control={control}
          label="Class"
          options={classOptions}
          disabled={isView}
        />

        <InputField
          name="academicYear"
          control={control}
          label="Academic Year"
          disabled={isView}
        />

        {!isView && (
          <button className="bg-blue-600 text-white w-full p-2 rounded">
            {mode === "edit" ? "Update" : "Create"}
          </button>
        )}
      </form>
    </div>
  );
};

export default React.memo(FeeStructureForm);