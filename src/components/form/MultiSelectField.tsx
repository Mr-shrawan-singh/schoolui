import { useState, useMemo } from "react";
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
  disabled?: boolean; // ✅ already defined
};

const MultiSelectField = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  disabled = false, // ✅ default false
}: Props<T>) => {
  const [search, setSearch] = useState("");

  const filteredOptions = useMemo(() => {
    return options.filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, options]);

  return (
    <div className="mb-4">
      <label className="block mb-2 font-medium">{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const selected: number[] = field.value || [];

          const toggle = (value: number) => {
            if (disabled) return; // ✅ prevent change when disabled

            const current: number[] = field.value || [];

            if (current.includes(value)) {
              field.onChange(current.filter((v) => v !== value));
            } else {
              field.onChange([...current, value]);
            }
          };

          const selectedLabels = options.filter((o) =>
            selected.includes(o.value)
          );

          return (
            <div
              className={`border rounded p-3 space-y-3 ${
                disabled ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              {/* TOP SELECTED */}
              <div className="flex flex-wrap gap-2">
                {selectedLabels.length === 0 ? (
                  <span className="text-gray-400 text-sm">
                    {disabled
                      ? "Select class first"
                      : "No subjects selected"}
                  </span>
                ) : (
                  selectedLabels.map((item) => (
                    <span
                      key={item.value}
                      className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm"
                    >
                      {item.label}
                    </span>
                  ))
                )}
              </div>

              {/* SEARCH */}
              <input
                type="text"
                placeholder="Search subjects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                disabled={disabled} // ✅ disable input
                className="w-full border px-3 py-2 rounded outline-none"
              />

              {/* CHECKBOX LIST */}
              <div className="max-h-52 overflow-y-auto space-y-2">
                {filteredOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selected.includes(opt.value)}
                      onChange={() => toggle(opt.value)}
                      disabled={disabled} // ✅ disable checkbox
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          );
        }}
      />
    </div>
  );
};

export default MultiSelectField;