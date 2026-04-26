import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import { feeTypeSchema,type FeeTypeFormData } from "../../schemas/feeTypeSchema";
import InputField from "../../components/form/InputField";

import {
  createFeeType,
  updateFeeType,
} from "../../api/feeTypeApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  feeTypeData?: any;
  onSuccess: () => void;
};

const FeeTypeForm = ({ mode, feeTypeData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<FeeTypeFormData>({
    resolver: zodResolver(feeTypeSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });

  useEffect(() => {
    if (mode === "create") {
      reset({ name: "", description: "" });
    }

    if ((mode === "edit" || mode === "view") && feeTypeData) {
      reset({
        name: feeTypeData.name || "",
        description: feeTypeData.description || "",
      });
    }
  }, [mode, feeTypeData, reset]);

  const isView = mode === "view";

  const onSubmit = async (data: FeeTypeFormData) => {
    try {
      if (mode === "edit" && feeTypeData?.id) {
        await updateFeeType(feeTypeData.id, data);
      } else {
        await createFeeType(data);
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
          ? "Edit Fee Type"
          : mode === "view"
          ? "View Fee Type"
          : "Create Fee Type"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="name" control={control} label="Name" />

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

export default React.memo(FeeTypeForm);