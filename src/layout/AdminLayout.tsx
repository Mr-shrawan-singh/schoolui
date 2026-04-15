import { Outlet, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { removeToken } from "../utils/auth";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

type User = {
  name: string;
  image: string;
};

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user: User =
    JSON.parse(localStorage.getItem("user") || "null") || {
      name: "Admin",
      image: "https://i.pravatar.cc/40",
    };

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-50 top-0 left-0 h-full w-64 bg-slate-800 text-white p-5 transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Close button (mobile) */}
        <div className="flex justify-between items-center mb-6 md:hidden">
          <h2 className="text-xl font-bold">Menu</h2>
          <button onClick={() => setSidebarOpen(false)}>
            <IoClose size={22} />
          </button>
        </div>

        {/* Desktop title */}
        <h2 className="text-xl font-bold mb-6 hidden md:block">
          Menu
        </h2>

        <nav className="flex flex-col gap-4">
          <Link to="/" onClick={() => setSidebarOpen(false)}>
            Dashboard
          </Link>
          <Link to="/user" onClick={() => setSidebarOpen(false)}>
            User
          </Link>
          <Link to="/school" onClick={() => setSidebarOpen(false)}>
            School
          </Link>

           
          <Link to="/subject" onClick={() => setSidebarOpen(false)}>
            Subject
          </Link>
            <Link to="/class" onClick={() => setSidebarOpen(false)}>
            Class
          </Link>
            <Link to="/teacher" onClick={() => setSidebarOpen(false)}>
            Teacher
          </Link>
            <Link to="/teacherAssignment" onClick={() => setSidebarOpen(false)}>
            Teacher Assignment
          </Link>

          <Link to="/assignments/report" onClick={() => setSidebarOpen(false)}>
            Assignment Report
          </Link>

          <Link to="/student" onClick={() => setSidebarOpen(false)}>
            Student
          </Link>

          <Link to="/student/academic" onClick={() => setSidebarOpen(false)}>
            Student Academic
          </Link> 
          <Link
            to="/create-employee"
            onClick={() => setSidebarOpen(false)}
          >
            Create Employee
          </Link>
        </nav>
      </aside>

      {/* Main Section */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6">
          {/* Left */}
          <div className="flex items-center gap-3">
            {/* Hamburger (mobile only) */}
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu size={22} />
            </button>

            <div className="text-lg font-bold">MyCompany</div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3 md:gap-4">
            <img
              src={user.image}
              alt="user"
              className="w-8 h-8 md:w-10 md:h-10 rounded-full"
            />

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-2 py-1 md:px-3 md:py-1 rounded text-sm md:text-base"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-6 bg-gray-100 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;