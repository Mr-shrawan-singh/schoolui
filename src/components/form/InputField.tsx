import { Controller, type Control, type FieldValues, type Path } from "react-hook-form";

type Props<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean; // ✅ allow disabling input
};

const InputField = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  type = "text",
  disabled = false, // ✅ default false
}: Props<T>) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field, fieldState }) => (
          <>
            <input
              {...field}
              placeholder={placeholder}
              type={type}
              disabled={disabled}
              onChange={(e) => {
                const value = e.target.value;

                field.onChange(
                  type === "number"
                    ? value === ""
                      ? "" // allow empty
                      : Number(value) // ✅ convert to number
                    : value
                );
              }}

              className="w-full border p-2 rounded"
            />
            {fieldState.error && (
              <p className="text-red-500 text-sm">
                {fieldState.error.message}
              </p>
            )}
          </>
        )}
      />
    </div>
  );
};

export default InputField;