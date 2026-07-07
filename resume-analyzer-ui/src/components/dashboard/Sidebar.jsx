import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  History,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();
  const { logout } = useAuth();
const navigate = useNavigate();

const handleLogout = () => {
    logout();
    navigate("/login");
};

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Upload Resume",
      path: "/upload",
      icon: <Upload size={20} />,
    },
    {
      name: "History",
      path: "/history",
      icon: <History size={20} />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <User size={20} />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={20} />,
    },
  ];

  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">

      <div className="text-3xl font-bold p-6">
        Resume
        <br />
        Analyzer
      </div>

      <div className="flex-1 px-3">

        {menus.map((menu) => (

          <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-3 p-3 rounded-lg mb-2 transition ${
              location.pathname === menu.path
                ? "bg-blue-600"
                : "hover:bg-slate-700"
            }`}
          >
            {menu.icon}

            <span>{menu.name}</span>

          </Link>

        ))}

      </div>

      <button className="flex items-center gap-3 p-4 hover:bg-red-600 transition">

        <LogOut size={20} />

        Logout

      </button>

    </div>
  );
};

export default Sidebar;