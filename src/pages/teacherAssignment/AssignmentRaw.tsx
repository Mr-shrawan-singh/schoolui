import { type ClassType } from "../../types/teacherAssignment";
import { type UseFormRegister,type UseFormWatch } from "react-hook-form";

type Props = {
  index: number;
  register: UseFormRegister<any>;
  remove: (index: number) => void;
  classes: ClassType[];
  watch: UseFormWatch<any>;
};

const AssignmentRow = ({ index, register, remove, classes, watch }: Props) => {
  const classId = watch(`assignments.${index}.classId`);
  const selectedClass = classes.find((c) => c.id == classId);

  return (
    <div className="grid grid-cols-6 gap-2 bg-gray-50 p-3 rounded-lg shadow-sm">

      <select {...register(`assignments.${index}.classId`)} className="border p-2 rounded">
        <option value="">Class</option>
        {classes.map((c) => (
          <option key={c.id} value={c.id}>{c.name}</option>
        ))}
      </select>

      <select {...register(`assignments.${index}.subjectId`)} className="border p-2 rounded">
        <option value="">Subject</option>
        {selectedClass?.Subjects?.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>

      <select {...register(`assignments.${index}.dayOfWeek`)} className="border p-2 rounded">
        <option>Mon</option>
        <option>Tue</option>
        <option>Wed</option>
        <option>Thu</option>
        <option>Fri</option>
        <option>Sat</option>
      </select>

      <input type="time" {...register(`assignments.${index}.startTime`)} className="border p-2 rounded"/>
      <input type="time" {...register(`assignments.${index}.endTime`)} className="border p-2 rounded"/>

      <button type="button" onClick={() => remove(index)} className="text-red-500">
        ❌
      </button>
    </div>
  );
};

export default AssignmentRow;