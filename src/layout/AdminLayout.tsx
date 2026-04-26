import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { removeToken } from "../utils/auth";
import { FiMenu, FiHome, FiUsers, FiUser, FiBook, FiLayers } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

type User = {
  name: string;
  image: string;
};

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile
  const [collapsed, setCollapsed] = useState(false); // desktop

  const user: User =
    JSON.parse(localStorage.getItem("user") || "null") || {
      name: "Admin",
      image: "https://i.pravatar.cc/40",
    };

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  const MenuItem = ({ to, icon, label }: any) => {
    const active = location.pathname === to;

    return (
      <Link
        to={to}
        title={collapsed ? label : ""}
        className={`flex items-center gap-3 p-2 rounded transition
        ${active ? "bg-slate-700" : "hover:bg-slate-700"}`}
        onClick={() => setSidebarOpen(false)}
      >
        <span className="text-lg">{icon}</span>
        {!collapsed && <span>{label}</span>}
      </Link>
    );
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
        className={`
          fixed md:static top-0 left-0 h-full bg-slate-800 text-white z-50
          transition-all duration-300
          ${collapsed ? "md:w-20" : "md:w-64"}
          w-64
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-4">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            {!collapsed && <h2 className="text-xl font-bold">Menu</h2>}

            {/* Desktop toggle */}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden md:block"
            >
              <FiMenu size={20} />
            </button>

            {/* Mobile close */}
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden"
            >
              <IoClose size={22} />
            </button>
          </div>

          {/* Menu */}
          <nav className="flex flex-col gap-2">

            {/* Dashboard */}
            <MenuItem to="/" icon={<FiHome />} label="Dashboard" />

            {/* Student */}
            {!collapsed && (
              <p className="text-xs text-gray-400 mt-3">STUDENT</p>
            )}
            <MenuItem to="/student" icon={<FiUsers />} label="Student" />
            <MenuItem to="/student/academic" icon={<FiBook />} label="Academic" />
            <MenuItem to="/feeStudent" icon={<FiLayers />} label="Fees" />

            {/* Teacher */}
            {!collapsed && (
              <p className="text-xs text-gray-400 mt-3">TEACHER</p>
            )}
            <MenuItem to="/teacher" icon={<FiUser />} label="Teacher" />
            <MenuItem
              to="/teacherAssignment"
              icon={<FiLayers />}
              label="Assignment"
            />

            {/* Master */}
            {!collapsed && (
              <p className="text-xs text-gray-400 mt-3">MASTER</p>
            )}
            <MenuItem to="/class" icon={<FiLayers />} label="Class" />
            <MenuItem to="/subject" icon={<FiBook />} label="Subject" />
            <MenuItem to="/feeType" icon={<FiLayers />} label="Fee Type" />
          </nav>
        </div>
      </aside>

      {/* Main Section */}
      <div className="flex flex-col flex-1">
        {/* Topbar */}
        <header className="h-16 bg-white shadow flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <FiMenu size={22} />
            </button>

            <div className="text-lg font-bold">MyCompany</div>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <img
              src={user.image}
              alt="user"
              className="w-8 h-8 md:w-10 md:h-10 rounded-full"
            />

            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded"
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