import { ArrowUpRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const WelcomeCard = () => {
    const { user } = useAuth();
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">

      <h2 className="text-3xl font-bold">
       Welcome Back, {user?.name} 👋
      </h2>

      <p className="mt-3 text-blue-100">
        Upload your resume and get AI-powered feedback instantly.
      </p>

      <button className="mt-6 flex items-center gap-2 bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:scale-105 transition">

        Upload Resume

        <ArrowUpRight size={18} />

      </button>

    </div>
  );
};

export default WelcomeCard;