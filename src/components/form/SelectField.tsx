import Select from "react-select";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type Option = {
  label: string;
  value: string | number;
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
          <Select<Option>
            {...field}
            options={options}
            isSearchable
            onChange={(val) => field.onChange(val)}
            isDisabled={disabled}
          />
        )}
      />
    </div>
  );
};

export default SelectField;