import { useState } from "react";
import { uploadResume } from "../api/resumeApi";
import { analyzeResume } from "../api/analysisApi";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";


const UploadResume = () => {
    const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {

    if (!selectedFile) {
        alert("Please select a PDF.");
        return;
    }

    try {

        // Upload Resume
        const resume = await uploadResume(selectedFile);

        // Analyze Resume
        await analyzeResume(resume.id);

        alert("Resume analyzed successfully!");

        navigate(`/analysis/${resume.id}`);

    } catch (error) {

        console.error(error);

        alert("Upload failed.");

    }

};

 return (
  <DashboardLayout>

    <h1 className="text-3xl font-bold mb-8">
      Upload Resume
    </h1>

    <div className="border-2 border-dashed border-gray-400 rounded-xl p-16 text-center">

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="mb-6"
      />

      {selectedFile && (
        <p className="mb-6 text-green-600">
          Selected: {selectedFile.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
      >
        Upload Resume
      </button>

    </div>

  </DashboardLayout>
);
};

export default UploadResume;