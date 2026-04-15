import Select from "react-select";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type Option = {
  label: string;
  value: number;
};

type Props<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: Option[];
    disabled?: boolean; // ✅ allow disabling
};

const SelectField = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  disabled = false,
}: Props<T>) => {
  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">{label}</label>

     <Controller
  name={name}
  control={control}
  render={({ field }) => (
    <Select
      options={options}
      isSearchable
      value={
        options.find(
          (opt) => Number(opt.value) === Number(field.value)
        ) || null
      }
      onChange={(val) =>
        field.onChange(val ? Number(val.value) : null)
      }
      isDisabled={disabled}
    />
  )}
/>
    </div>
  );
};

export default SelectField;