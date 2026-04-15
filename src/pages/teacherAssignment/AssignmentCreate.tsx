import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useSearchParams, useNavigate } from "react-router-dom";

import AssignmentRow from "./AssignmentRaw";

import { getTeachers } from "../../api/teacherApi";
import { getClasses } from "../../api/classApi";
import { assignTeacherApi } from "../../api/teacherAssignmentApi";

import { type ClassType, type Teacher } from "../../types/teacherAssignment";

type FormData = {
  teacherId: string | number;
  startDate: string;
  assignments: Array<{
    classId: string;
    subjectId: string;
    dayOfWeek: string;
    startTime: string;
    endTime: string;
  }>;
};

const AssignmentCreate = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [classes, setClasses] = useState<ClassType[]>([]);

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const teacherIdFromURL = searchParams.get("teacherId");

  const { register, control, handleSubmit, watch, setValue } = useForm<FormData>({
    defaultValues: {
      teacherId: "",
      startDate: "",
      assignments: [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "assignments",
  });

  // LOAD DATA
  useEffect(() => {
    const fetch = async () => {
      const t = await getTeachers(1);
      const c = await getClasses(1);

      setTeachers(t.data.data);
      setClasses(c.data.data);
    };

    fetch();
  }, []);

  // AUTO SELECT TEACHER
  useEffect(() => {
    if (teacherIdFromURL) {
      setValue("teacherId", Number(teacherIdFromURL));
    }
  }, [teacherIdFromURL]);

  // SUBMIT
  const onSubmit = async (data: any) => {
    try {
      await assignTeacherApi(data);
      alert("Assigned successfully");
      navigate("/assignments/report");
    } catch (err: any) {
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto bg-white shadow rounded-lg">

      <h2 className="text-2xl font-bold mb-6">
        Create Teacher Timetable
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        <div className="grid grid-cols-2 gap-4">

          <select
            {...register("teacherId")}
            disabled={!!teacherIdFromURL}
            className="border p-2 rounded"
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>

          <input
            type="date"
            {...register("startDate")}
            className="border p-2 rounded"
          />
        </div>

        {/* ROWS */}
        <div className="space-y-3">
          {fields.map((field, index) => (
            <AssignmentRow
              key={field.id}
              index={index}
              register={register}
              remove={remove}
              classes={classes}
              watch={watch}
            />
          ))}
        </div>

        {/* ADD */}
        <button
          type="button"
          onClick={() =>
            append({
              classId: "",
              subjectId: "",
              dayOfWeek: "Mon",
              startTime: "",
              endTime: "",
            })
          }
          className="bg-gray-200 px-4 py-2 rounded"
        >
          ➕ Add Period
        </button>

        {/* SUBMIT */}
        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Save Timetable
        </button>
      </form>
    </div>
  );
};

export default AssignmentCreate;