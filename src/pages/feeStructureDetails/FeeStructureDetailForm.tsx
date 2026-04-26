import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import React from "react";

import InputField from "../../components/form/InputField";
import SelectField from "../../components/form/SelectField";

import {
  createFeeStructureDetail,
  updateFeeStructureDetail,
} from "../../api/feeStructureDetailApi";

import { getFeeTypes } from "../../api/feeTypeApi";
import { getFeeStructures } from "../../api/feeStructureApi";

type Mode = "create" | "edit" | "view";

type Props = {
  mode: Mode;
  data?: any;
  onSuccess: () => void;
};

type FormData = {
  feeStructureId: { label: string; value: number };
  feeTypeId: { label: string; value: number };
  amount: number;
  label: string;
};

const FeeStructureDetailForm = ({ mode, data, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<FormData>();

  const [feeTypeOptions, setFeeTypeOptions] = useState<any[]>([]);
  const [structureOptions, setStructureOptions] = useState<any[]>([]);
  const [loaded, setLoaded] = useState(false);

  const isView = mode === "view";

  // ✅ Load dropdowns
  useEffect(() => {
    const load = async () => {
      const feeTypes = await getFeeTypes(1, 100, "", "createdAt", "DESC");
      const structures = await getFeeStructures(1, 100, "", "createdAt", "DESC");

      setFeeTypeOptions(
        feeTypes.data.data.map((f: any) => ({
          label: f.name,
          value: f.id,
        }))
      );

      setStructureOptions(
        structures.data.data.map((s: any) => ({
          label: `${s.Class.name} (${s.academicYear})`,
          value: s.id,
        }))
      );

      setLoaded(true); // ✅ critical
    };

    load();
  }, []);

  // ✅ Reset AFTER options ready
  useEffect(() => {
    if (!loaded) return;

    if (data) {
      reset({
        feeStructureId: data.feeStructureId,
        feeTypeId: data.feeTypeId,
        amount: Number(data.amount),
        label: data.label,
      });
    } else {
      reset({
        feeStructureId: undefined as any,
        feeTypeId: undefined as any,
        amount: 0,
        label: "",
      });
    }
  }, [data, reset, loaded]);

  const onSubmit = async (form: FormData) => {
    const payload = {
      feeStructureId: form.feeStructureId.value,
      feeTypeId: form.feeTypeId.value,
      amount: form.amount,
      label: form.label,
    };

    if (mode === "edit" && data?.id) {
      await updateFeeStructureDetail(data.id, payload);
    } else {
      await createFeeStructureDetail(payload);
    }

    onSuccess();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        {mode === "edit"
          ? "Edit Fee Detail"
          : mode === "view"
          ? "View Fee Detail"
          : "Create Fee Detail"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <SelectField
          name="feeStructureId"
          control={control}
          label="Fee Structure"
          options={structureOptions}
          disabled={isView}
        />

        <SelectField
          name="feeTypeId"
          control={control}
          label="Fee Type"
          options={feeTypeOptions}
          disabled={isView}
        />

        <InputField
          name="amount"
          control={control}
          label="Amount"
          type="number"
          disabled={isView}
        />

        <InputField
          name="label"
          control={control}
          label="Label"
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

export default React.memo(FeeStructureDetailForm);