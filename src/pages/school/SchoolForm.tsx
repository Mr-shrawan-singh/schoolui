import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import { schoolSchema,type SchoolFormData } from "../../schemas/schoolSchema";
import InputField from "../../components/form/InputField";
import FileField from "../../components/form/FileField";
import { createSchool, updateSchool } from "../../api/schoolApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  schoolData?: any;
  onSuccess: () => void;
};

const SchoolForm = ({ mode, schoolData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<SchoolFormData>({
    resolver: zodResolver(schoolSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      principalName: "",
      establishedYear: "",
      board: "",
      website: "",
      image: undefined,
    },
  });

  useEffect(() => {
    if (mode === "create") {
      reset({});
    }

    if ((mode === "edit" || mode === "view") && schoolData) {
      reset({
        ...schoolData,
        image: undefined,
      });
    }
  }, [mode, schoolData, reset]);

  const isView = mode === "view";

  const onSubmit = async (data: SchoolFormData) => {
    try {
      const formData = new FormData();

      Object.entries(data).forEach(([key, value]) => {
        if (value) formData.append(key, value as any);
      });

      if (mode === "edit" && schoolData?.id) {
        await updateSchool(schoolData.id, formData);
      } else {
        await createSchool(formData);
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
          ? "Edit School"
          : mode === "view"
          ? "View School"
          : "Create School"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="name" control={control} label="Name" />
        <InputField name="email" control={control} label="Email" />
        <InputField name="phone" control={control} label="Phone" />
        <InputField name="address" control={control} label="Address" />

        <InputField name="principalName" control={control} label="Principal" />
        <InputField name="establishedYear" control={control} label="Year" />
        <InputField name="board" control={control} label="Board" />
        <InputField name="website" control={control} label="Website" />

        {!isView && (
          <FileField name="image" control={control} label="Image" />
        )}

        {!isView && (
          <button className="bg-blue-600 text-white w-full p-2 rounded">
            {mode === "edit" ? "Update" : "Create"}
          </button>
        )}
      </form>
    </div>
  );
};

export default React.memo(SchoolForm);