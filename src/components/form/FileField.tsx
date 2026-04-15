import { Controller,type Control,type FieldValues,type Path } from "react-hook-form";

type Props<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
};

const FileField = <T extends FieldValues>({
  name,
  control,
  label,
}: Props<T>) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <input
            type="file"
            onChange={(e) => field.onChange(e.target.files?.[0])}
            className="w-full border p-2 rounded"
          />
        )}
      />
    </div>
  );
};

export default FileField;