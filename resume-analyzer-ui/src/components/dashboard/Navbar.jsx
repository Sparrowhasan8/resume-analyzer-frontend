import { Bell, Search, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {

  const { user } = useAuth();

  return (
    <div className="h-20 bg-white shadow-sm flex items-center justify-between px-8">

      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-slate-500">
          Welcome back, {user?.name || "User"} 👋
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none"
          />
        </div>

        <Bell className="cursor-pointer" />

        <UserCircle size={38} className="text-blue-600" />

      </div>

    </div>
  );
};

export default Navbar;