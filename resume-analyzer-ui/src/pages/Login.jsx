import HeroSection from "../components/HeroSection";
import LoginForm from "../components/LoginForm";

const Login = () => {
  return (
    <div className="min-h-screen flex bg-slate-100">

      {/* Left Side */}
      <HeroSection />

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-6">
        <LoginForm />
      </div>

    </div>
  );
};

export default Login;