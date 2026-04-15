import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import { subjectSchema,type SubjectFormData } from "../../schemas/subjectSchema";
import InputField from "../../components/form/InputField";

import {
  createSubject,
  updateSubject,
} from "../../api/subjectApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  subjectData?: any;
  onSuccess: () => void;
};

const SubjectForm = ({ mode, subjectData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<SubjectFormData>({
    resolver: zodResolver(subjectSchema),
    defaultValues: {
      name: "",
      code: "",
      description: "",
    },
  });

  useEffect(() => {
    if (mode === "create") {
      reset({
        name: "",
        code: "",
        description: "",
      });
    }

    if ((mode === "edit" || mode === "view") && subjectData) {
      reset({
        name: subjectData.name || "",
        code: subjectData.code || "",
        description: subjectData.description || "",
      });
    }
  }, [mode, subjectData, reset]);

  const isView = mode === "view";

  const onSubmit = async (data: SubjectFormData) => {
    try {
      if (mode === "edit" && subjectData?.id) {
        await updateSubject(subjectData.id, data);
      } else {
        await createSubject(data);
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
          ? "Edit Subject"
          : mode === "view"
          ? "View Subject"
          : "Create Subject"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="name" control={control} label="Name" />

        <InputField name="code" control={control} label="Code" />

        <InputField
          name="description"
          control={control}
          label="Description"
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

export default React.memo(SubjectForm);