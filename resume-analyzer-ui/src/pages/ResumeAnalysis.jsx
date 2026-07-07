import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAnalysis } from "../api/analysisApi";

const ResumeAnalysis = () => {

  const { id } = useParams();

  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {

    const loadAnalysis = async () => {

      try {

        const data = await getAnalysis(id);

        setAnalysis(data);

      } catch (error) {

        console.error(error);

      }

    };

    loadAnalysis();

  }, [id]);

  if (!analysis) {
    return (
      <div className="p-10">
        <h2>Loading Analysis...</h2>
      </div>
    );
  }

  return (

    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Resume Analysis
      </h1>

      <div className="bg-white shadow rounded-xl p-8 space-y-6">

        <div>

          <h2 className="text-2xl font-bold text-blue-600">
            Resume Score
          </h2>

          <p className="text-5xl font-bold mt-3">
            {analysis.resumeScore}%
          </p>

        </div>

        <div>

          <h2 className="text-xl font-semibold">
            Matched Skills
          </h2>

          <p className="mt-2 text-green-600">
            {analysis.matchedSkills}
          </p>

        </div>

        <div>

          <h2 className="text-xl font-semibold">
            Missing Skills
          </h2>

          <p className="mt-2 text-red-600">
            {analysis.missingSkills}
          </p>

        </div>

        <div>

          <h2 className="text-xl font-semibold">
            Suggestions
          </h2>

          <p className="mt-2">
            {analysis.suggestions}
          </p>

        </div>

      </div>

    </div>

  );

};

export default ResumeAnalysis;