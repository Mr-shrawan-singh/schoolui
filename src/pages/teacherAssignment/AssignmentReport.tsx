import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { getTeacherReportApi } from "../../api/teacherAssignmentApi";
import { getTeachers } from "../../api/teacherApi";

type Teacher = {
  id: number;
  name: string;
};

const AssignmentReport = () => {
  const [searchParams] = useSearchParams();

  const teacherIdFromURL = searchParams.get("teacherId");

  const [teacherId, setTeacherId] = useState<string>("");
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [data, setData] = useState<any[]>([]);

  // =========================
  // LOAD TEACHERS (only if needed)
  // =========================
  useEffect(() => {
    if (!teacherIdFromURL) {
      getTeachers(1).then((res) => {
        setTeachers(res.data.data);
      });
    }
  }, []);

  // =========================
  // AUTO SET TEACHER (from URL)
  // =========================
  useEffect(() => {
    if (teacherIdFromURL) {
      setTeacherId(teacherIdFromURL);
    }
  }, [teacherIdFromURL]);

  // =========================
  // FETCH REPORT
  // =========================
  const fetch = async () => {
    if (!teacherId) {
      alert("Select teacher");
      return;
    }

    const res = await getTeacherReportApi(
      Number(teacherId),
      from,
      to
    );

    setData(res.data);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">

      <h2 className="text-xl font-bold mb-4">
        Teacher Assignment Report
      </h2>

      {/* FILTER */}
      <div className="grid grid-cols-4 gap-3 mb-4">

        {/* ✅ Teacher Dropdown OR Fixed */}
        {teacherIdFromURL ? (
          <input
            value={`Teacher ID: ${teacherId}`}
            disabled
            className="border p-2 bg-gray-100"
          />
        ) : (
          <select
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            className="border p-2"
          >
            <option value="">Select Teacher</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        )}

        <input
          type="date"
          value={from}
          onChange={(e) => setFrom(e.target.value)}
          className="border p-2"
        />

        <input
          type="date"
          value={to}
          onChange={(e) => setTo(e.target.value)}
          className="border p-2"
        />

        <button
          onClick={fetch}
          className="bg-blue-600 text-white rounded"
        >
          Search
        </button>
      </div>

      {/* DATA */}
      <div className="space-y-2">
        {data.map((d) => (
          <div
            key={d.id}
            className="border p-3 rounded shadow-sm"
          >
            <div className="font-semibold">
              {d.dayOfWeek} | {d.startTime} - {d.endTime}
            </div>

            <div>
              Class: {d.classId} | Subject: {d.subjectId}
            </div>

            <div className="text-sm text-gray-500">
              {new Date(d.startDate).toDateString()} →{" "}
              {d.endDate
                ? new Date(d.endDate).toDateString()
                : "Present"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssignmentReport;