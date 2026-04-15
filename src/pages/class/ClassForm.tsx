import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";

import { classSchema,type ClassFormData } from "../../schemas/classSchema";

import InputField from "../../components/form/InputField";

import { createClass, updateClass } from "../../api/classApi";
import { getSubjects } from "../../api/subjectApi";
import MultiSelectCheckbox from "../../components/form/MultiSelectField";

type Mode = "create" | "edit" | "view";
 
interface Isubject{
id:number;
name:string;
code:string;
description:string;
schoolId:number;
createdAt:string;
updatedAt:string;

}

type Props = {
  mode: Mode;
  classData?: any;
  onSuccess: () => void;
};

const ClassForm = ({ mode, classData, onSuccess }: Props) => {
  const { control, handleSubmit, reset } = useForm<ClassFormData>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      name: "",
      section: "",
      subjectIds: [],
    },
  });

  const [subjectOptions, setSubjectOptions] = useState<any[]>([]);

  // ✅ Fetch subjects for multiselect
  useEffect(() => {
    const fetchSubjects = async () => {
      const res = await getSubjects(1);
      const options = res.data.data.map((s: Isubject) => ({
        label: s.name,
        value: s.id,
      }));
      setSubjectOptions(options);
    };

    fetchSubjects();
  }, []);

  // ✅ Reset form
  useEffect(() => {
    if (mode === "create") {
      reset({
        name: "",
        section: "",
        subjectIds: [],
      });
    }

    if ((mode === "edit" || mode === "view") && classData) {
      reset({
        name: classData.name || "",
        section: classData.section || "",
        subjectIds:classData.Subjects?.map((s: any) => Number(s.id)) || [],
      });
    }
  }, [mode, classData, reset]);

  const isView = mode === "view";

  // ✅ Submit handler
  const onSubmit = async (data: any) => {
    try {
      const payload = {
        ...data,
        subjectIds: data.subjectIds || [],
      };

      if (mode === "edit" && classData?.id) {
        await updateClass(classData.id, payload);
      } else {
        await createClass(payload);
      }

      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">
        {mode === "edit"
          ? "Edit Class"
          : mode === "view"
          ? "View Class"
          : "Create Class"}
      </h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <InputField name="name" control={control} label="Class Name" />

        <InputField name="section" control={control} label="Section" />

        <MultiSelectCheckbox<ClassFormData>
  name="subjectIds"
  control={control}
  label="Subjects"
  options={subjectOptions}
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

export default React.memo(ClassForm);