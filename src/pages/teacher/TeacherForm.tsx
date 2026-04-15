import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import {
  teacherSchema,
  type TeacherFormData,
} from "../../schemas/teacherSchema";

import InputField from "../../components/form/InputField";

import {
  createTeacher,
  updateTeacher, // ✅ FIXED (removed `type`)
} from "../../api/teacherApi";
// import { da } from "zod/v4/locales";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  teacherData?: any;
  onSuccess: () => void;
};

const TeacherForm = ({ mode, teacherData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<TeacherFormData>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      qualification: "",
      experience: '',
    },
  });

  useEffect(() => {
    if (mode === "create") {
      reset({
        name: "",
        email: "",
        phone: "",
        qualification: "",
        experience: '',
      });
    }

    if ((mode === "edit" || mode === "view") && teacherData) {
      reset({
        name: teacherData.name || "",
        email: teacherData.email || "",
        phone: teacherData.phone || "",
        qualification: teacherData.qualification || "",
        experience: teacherData.experience ?? '',
      });
    }
  }, [mode, teacherData, reset]);

  const isView = mode === "view";

  const onSubmit = async (data: TeacherFormData) => {
    try {
      if (mode === "edit" && teacherData?.id) {
        await updateTeacher(teacherData.id, data);
      } else {
        await createTeacher(data);
      }

      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        {mode === "edit"
          ? "Edit Teacher"
          : mode === "view"
          ? "View Teacher"
          : "Create Teacher"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="name" control={control} label="Name" />
        <InputField name="email" control={control} label="Email" />
        <InputField name="phone" control={control} label="Phone" />
        <InputField name="qualification" control={control} label="Qualification" />
        <InputField name="experience" control={control} label="Experience" type="number" />

        {!isView && (
          <button className="bg-blue-600 text-white w-full p-2 rounded">
            {mode === "edit" ? "Update" : "Create"}
          </button>
        )}
      </form>
    </div>
  );
};

export default React.memo(TeacherForm);