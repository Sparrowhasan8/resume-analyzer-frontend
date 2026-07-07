import heroImg from "../assets/hero.png";

const HeroSection = () => {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-b from-blue-900 to-blue-700 text-white flex-col items-center justify-center p-12">

      <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-8">
        <span className="text-3xl">📄</span>
      </div>

      <h1 className="text-5xl font-bold mb-2">
        Resume
      </h1>

      <h2 className="text-5xl font-bold text-blue-300 mb-6">
        Analyzer
      </h2>

      <p className="text-lg text-blue-100 text-center max-w-sm mb-10">
        Analyze your resume with AI.
        Improve your future.
      </p>

      <img
        src={heroImg}
        alt="Resume Analyzer"
        className="w-80"
      />

    </div>
  );
};

export default HeroSection;