// import { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import MultiSelect from "../../components/form/MultiSelectField";
// import { getClasses } from "../../api/classApi";
// import { getSubjectsByClassIds } from "../../api/subjectApi";
// import { createTeacherAssignment } from "../../api/teacherAssignmentApi";

//   type Assignment = {
//   classId: number;
//   subjectIds: number[];
// };

// type FormType = {
//   teacherId: number;
//   classIds: number[];
//   assignments: Assignment[];
// };

// const TeacherAssignmentForm = ({ teacherData, onSuccess }: any) => {
//   const { control, handleSubmit, watch, setValue } = useForm<FormType>({
//     defaultValues: {
//       teacherId: teacherData.id,
//       classIds: [],
//       assignments: [],
//     },
//   });



//   const [classOptions, setClassOptions] = useState<any[]>([]);
//   const [subjectsMap, setSubjectsMap] = useState<any>({});

//   const selectedClassIds = watch("classIds");

//   // ✅ Load classes
//   useEffect(() => {
//     const fetch = async () => {
//       const res = await getClasses(1);
//       setClassOptions(
//         res.data.data.map((c: any) => ({
//           label: c.name,
//           value: c.id,
//         }))
//       );
//     };
//     fetch();
//   }, []);

//   // 🔥 Load subjects per class
//   useEffect(() => {
//     const fetchSubjects = async () => {
//       const map: any = {};

//       for (const classId of selectedClassIds || []) {
//         const res = await getSubjectsByClassIds([classId]);

//         map[classId] = res.data.data.map((s: any) => ({
//           label: s.name,
//           value: s.id,
//         }));
//       }

//       setSubjectsMap(map);
//     };

//     fetchSubjects();
//   }, [selectedClassIds]);

//   // ✅ handle subject toggle
//   const handleSubjectToggle = (classId: number, subjectId: number) => {
//     const current = watch("assignments") || [];

//     const classEntry = current.find((c: any) => c.classId === classId);

//     let updated;

//     if (classEntry) {
//       if (classEntry.subjectIds.includes(subjectId)) {
//         classEntry.subjectIds = classEntry.subjectIds.filter(
//           (id: number) => id !== subjectId
//         );
//       } else {
//         classEntry.subjectIds.push(subjectId);
//       }
//       updated = [...current];
//     } else {
//       updated = [...current, { classId, subjectIds: [subjectId] }];
//     }

//     setValue("assignments", updated);
//   };

//   // ✅ Submit
//   const onSubmit = async (data: any) => {
//     const finalAssignments: any[] = [];

//     data.assignments.forEach((c: any) => {
//       c.subjectIds.forEach((sid: number) => {
//         finalAssignments.push({
//           classId: c.classId,
//           subjectId: sid,
//         });
//       });
//     });

//     const payload = {
//       teacherId: data.teacherId,
//       assignments: finalAssignments,
//     };

//     console.log("FINAL PAYLOAD", payload);

//     await createTeacherAssignment(payload);
//     onSuccess();
//   };

//   return (
//     <div>
//       {/* Teacher Info */}
//       <div className="mb-4 p-3 bg-gray-100 rounded">
//         <p className="font-semibold">{teacherData.name}</p>
//       </div>

//       <form onSubmit={handleSubmit(onSubmit)}>

//         {/* Classes */}
//         <MultiSelect
//           name="classIds"
//           control={control}
//           label="Classes"
//           options={classOptions}
//         />

//         {/* 🔥 Class-wise subjects */}
//         {selectedClassIds?.map((classId: number) => (
//           <div key={classId} className="mb-4 border p-3 rounded">
//             <p className="font-semibold mb-2">
//               Class {classId}
//             </p>

//             {subjectsMap[classId]?.map((sub: any) => (
//               <label key={sub.value} className="flex gap-2">
//                 <input
//                   type="checkbox"
//                   onChange={() =>
//                     handleSubjectToggle(classId, sub.value)
//                   }
//                 />
//                 {sub.label}
//               </label>
//             ))}
//           </div>
//         ))}

//         <button className="bg-blue-600 text-white w-full p-2 rounded">
//           Assign
//         </button>
//       </form>
//     </div>
//   );
// };
// export default TeacherAssignmentForm;
