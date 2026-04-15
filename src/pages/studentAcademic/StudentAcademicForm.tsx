import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import InputField from "../../components/form/InputField";
import SelectField from "./SingleSelect";
import MultiSelectCheckbox from "../../components/form/MultiSelectField";

import { getAcademicById, createAcademic, updateAcademic } from "../../api/studentAcademicApi";
import { getStudents } from "../../api/studentApi";
import { getClasses } from "../../api/classApi";

const StudentAcademicForm = ({ mode = "create", selectedId, onSuccess }: any) => {
  const { control, handleSubmit, watch, reset } = useForm({
    defaultValues: {
      studentId: null,
      classId: null,
      subjectIds: [],
      academicYear: "",
    },
  });

  const selectedClassId = watch("classId");

  const [students, setStudents] = useState<any[]>([]);
  const [classes, setClasses] = useState<any[]>([]);
  const [classData, setClassData] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [currentId, setCurrentId] = useState<number | null>(null);

  const isEdit = mode === "edit";
  const isView = mode === "view";
  const isDisabled = isEdit || isView;

  // LOAD STUDENTS + CLASSES
  useEffect(() => {
    const fetchData = async () => {
      const s = await getStudents(1);
      const c = await getClasses(1);

      setStudents(s.data.data.map((i: any) => ({ label: i.name, value: i.id })));
      setClasses(c.data.data.map((i: any) => ({ label: `${i.name} (${i.section || ""})`, value: i.id })));
      setClassData(c.data.data);
    };
    fetchData();
  }, []);

  // LOAD EDIT DATA
  useEffect(() => {
    if (mode === "edit" || mode === "view") {
      if (selectedId && students.length && classes.length) {
        getAcademicById(selectedId).then((res) => {
          const data = res.data.data;

          setCurrentId(data.id);

          reset({
            studentId: data.studentId,
            classId: data.classId,
            subjectIds: data.Subjects?.map((s: any) => Number(s.id)) || [],
            academicYear: data.academicYear || "",
          });
        });
      }
    }

    if (mode === "create") {
      setCurrentId(null);
      reset({ studentId: null, classId: null, subjectIds: [], academicYear: "" });
    }
  }, [mode, selectedId, students, classes]);

  // LOAD SUBJECTS
  useEffect(() => {
    if (!selectedClassId || !classData.length) {
      setSubjects([]);
      return;
    }

    const selectedClass = classData.find((c: any) => Number(c.id) === Number(selectedClassId));

    if (selectedClass?.Subjects) {
      setSubjects(selectedClass.Subjects.map((s: any) => ({ label: s.name, value: s.id })));
    }
  }, [selectedClassId, classData]);

  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      studentId: Number(data.studentId),
      classId: Number(data.classId),
      subjectIds: data.subjectIds || [],
    };

    if (isEdit && currentId) {
      await updateAcademic(currentId, payload);
    } else {
      await createAcademic(payload);
    }

    reset();
    onSuccess();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">{isEdit ? "Edit Academic" : "Assign Class"}</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <SelectField name="studentId" control={control} label="Student" options={students} disabled={isDisabled} />

        <SelectField name="classId" control={control} label="Class" options={classes} disabled={isDisabled} />

        <MultiSelectCheckbox name="subjectIds" control={control} label="Subjects" options={subjects} disabled={isView || !selectedClassId} />

        <InputField name="academicYear" control={control} label="Academic Year" disabled={isView} />

        {!isView && (
          <button className="bg-blue-600 text-white w-full p-2 rounded mt-4">
            {isEdit ? "Update" : "Assign"}
          </button>
        )}
      </form>
    </div>
  );
};

export default StudentAcademicForm;