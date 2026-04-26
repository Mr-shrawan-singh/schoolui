import { Routes, Route } from "react-router-dom";
// layout
import AdminLayout from "./layout/AdminLayout";
// pages
import Dashboard from "./pages/Dashboard";
import UserList from "./pages/user/UserList";
import Login from "./pages/auth/Login";

// auth
import ProtectedRoute from "./routes/ProtectedRoute";
import SchoolList from "./pages/school/SchoolList";
import SubjectList from "./pages/subject/SubjectList";
import ClassList from "./pages/class/ClassList";
import TeacherList from "./pages/teacher/TeacherList";
import AssignmentReport from "./pages/teacherAssignment/AssignmentReport";
import AssignmentCreate from "./pages/teacherAssignment/AssignmentCreate";
import StudentList from "./pages/student/StudentList";
import StudentAcademicList from "./pages/studentAcademic/StudentAcademicList";
import FeeTypeList from "./pages/feetype/FeeTypeList";
import FeeStructureList from "./pages/feeStructure/FeeStructureList";
import FeeStructureDetailList from "./pages/feeStructureDetails/FeeStructureDetailList";
import FeeManagementList from "./pages/studentFeeManagement/FeeManagementList";

const AppRoutes = () => {
  return (
    <Routes>
      {/* 🔐 Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route index element={<Dashboard />} />
        {/* School */}
        <Route path="school">
          <Route index element={<SchoolList />} />
        </Route>
        {/* User */}
        <Route path="user">
          <Route index element={<UserList />} />

        </Route>


        <Route path="/class" element={<ClassList />} />
        <Route path="/teacher" element={<TeacherList />} />
        <Route path="/teacherAssignment" element={<AssignmentCreate />} />
        <Route path="/assignments/report" element={<AssignmentReport />} />
              <Route path="/student" element={<StudentList />} />
        <Route path="/student/academic" element={<StudentAcademicList />} />
         <Route path="/feeType" element={<FeeTypeList />} />
                  <Route path="/feeStructure" element={<FeeStructureList />} />

                  <Route path="/feeStructureDetails" element={<FeeStructureDetailList />} />

                  <Route path="/feeStudent" element={<FeeManagementList />} />

        {/* Subject */}
        <Route path="subject">
          <Route index element={<SubjectList />} />
        </Route>

      </Route>

      {/* 🔓 Public Route */}
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AppRoutes;