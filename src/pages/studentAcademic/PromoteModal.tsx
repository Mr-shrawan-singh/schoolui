import { useForm } from "react-hook-form";
import SelectField from "../../components/form/SelectField";
import MultiSelectField from "../../components/form/MultiSelectField";
import InputField from "../../components/form/InputField";
import { promoteStudent } from "../../api/studentAcademicApi";
import { getClasses } from "../../api/classApi";
import { useEffect, useState } from "react";

const PromoteModal = ({ data, onClose, onSuccess }: any) => {
  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      result: "pass",
      nextClassId: null as number | null,
      subjectIds: [],
      academicYear: "",
    },
  });

  const result = watch("result");
  const selectedClassId = watch("nextClassId")as { label: string; value: number } | null;
  const [classes, setClasses] = useState<any[]>([]);
  const [classData, setClassData] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);

  // ✅ LOAD CLASSES
  useEffect(() => {
    const fetch = async () => {
      const res = await getClasses(1);
 
      const mapped = res.data.data.map((c: any) => ({
        label: c.name,
        value: Number(c.id),
      }));

      setClasses(mapped);
      setClassData(res.data.data);
    };

    fetch();
  }, []);

  // ✅ HANDLE RESULT CHANGE
  useEffect(() => {
    if (result === "fail") {
      // stay in same class
      setValue("nextClassId", Number(data.classId));

      // load current class subjects
      const current = classData.find(
        (c: any) => Number(c.id) === Number(data.classId)
      );

      if (current?.Subjects) {
        const mapped = current.Subjects.map((s: any) => ({
          label: s.name,
          value: Number(s.id),
        }));

        setSubjects(mapped);
        setValue("subjectIds", []);
      }
    } else {
      // reset for pass
      setValue("nextClassId", null);
      setSubjects([]);
      setValue("subjectIds", []);
    }
  }, [result, classData, data.classId, setValue]);

  // ✅ LOAD SUBJECTS WHEN CLASS SELECTED (PASS CASE)
  useEffect(() => {
    if (!selectedClassId || !classData.length) return;
   console.log("SELECTED CLASS ID", selectedClassId);
    const selected = classData.find(
      (c: any) => Number(c.id) === selectedClassId?.value
    );

    if (selected?.Subjects) {
      const mapped = selected.Subjects.map((s: any) => ({
        label: s.name,
        value: Number(s.id),
      }));

      setSubjects(mapped);
      setValue("subjectIds", []);
    }
  }, [selectedClassId, classData, setValue]);

  // ✅ SUBMIT
  const onSubmit = async (form: any) => {
    console.log("FORM DATA", form);
    const payload = {
      studentId: Number(data.studentId),
      currentAcademicId: Number(data.id),
      schoolId: Number(data.schoolId),

      nextClassId:
        form.result.value === "pass"
          ? Number(form.nextClassId.value)
          : Number(data.classId),

      academicYear: form.academicYear,
      result: form.result.value,

      subjectIds: (form.subjectIds || []).map((id: any) =>
        Number(id)
      ),
    };

    console.log("FINAL PROMOTE PAYLOAD", payload);

    await promoteStudent(payload);

    onSuccess();
  };

  return (
    <div className="p-4 bg-white rounded shadow w-full">
      <h2 className="text-lg font-bold mb-4">Promote Student</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* RESULT */}
        <SelectField
          name="result"
          control={control}
          label="Result"
          options={[
            { label: "Pass", value: "pass" },
            { label: "Fail", value: "fail" },
          ]}
        />

        {/* CLASS (ALWAYS VISIBLE 🔥) */}
        <SelectField
          name="nextClassId"
          control={control}
          label={result === "pass" ? "Next Class" : "Current Class"}
          options={classes}
          disabled={result === "fail"} // cannot change in fail
        />

        {/* SUBJECTS */}
        <MultiSelectField
          name="subjectIds"
          control={control}
          label="Subjects"
          options={subjects}
          disabled={!selectedClassId}
        />

        {/* YEAR */}
        <InputField
          name="academicYear"
          control={control}
          label="Academic Year"
        />

        {/* BUTTONS */}
        <div className="flex gap-2 mt-4">
          <button className="bg-blue-600 text-white px-3 py-2 rounded w-full">
            Submit
          </button>

          <button
            type="button"
            onClick={onClose}
            className="bg-gray-300 px-3 py-2 rounded w-full"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default PromoteModal;