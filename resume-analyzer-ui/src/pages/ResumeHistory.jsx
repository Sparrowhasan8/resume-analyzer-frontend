
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import { getMyResumes, deleteResume } from "../api/resumeApi";

const ResumeHistory = () => {

  const navigate = useNavigate();
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this resume?"
    );

    if (!confirmDelete) return;

    try {

        await deleteResume(id);

        setResumes(
            resumes.filter(resume => resume.id !== id)
        );

        alert("Resume deleted successfully!");

    } catch (error) {

        console.error(error);

        alert("Failed to delete resume.");

    }

};

  const [resumes, setResumes] = useState([]);

  useEffect(() => {

    const load = async () => {

      try {

        const data = await getMyResumes();

        setResumes(data);

      } catch (err) {

        console.error(err);

      }

    };

    load();

  }, []);

  return (

  <DashboardLayout>

    <h1 className="text-3xl font-bold mb-8">
      Resume History
    </h1>

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="text-left p-4">Resume</th>

            <th className="text-left p-4">Score</th>

            <th className="text-left p-4">Uploaded</th>

            <th className="text-center p-4">Action</th>

          </tr>

        </thead>

        <tbody>

{resumes.length === 0 ? (

<tr>

<td
colSpan="4"
className="text-center py-10 text-gray-500"
>

No resumes uploaded yet.

</td>

</tr>

) : (

resumes.map((resume) => (

<tr
key={resume.id}
className="border-t hover:bg-slate-50"
>

<td className="p-4">
{resume.fileName}
</td>

<td className="p-4 font-semibold text-blue-600">
{resume.resumeScore ?? "--"}%
</td>

<td className="p-4">
{new Date(resume.uploadDate).toLocaleDateString()}
</td>

<td className="p-4">

<div className="flex justify-center gap-2">

<button
onClick={() => navigate(`/analysis/${resume.id}`)}
className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
>

View

</button>

<button
onClick={() => handleDelete(resume.id)}
className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
>

Delete

</button>

</div>

</td>

</tr>

))

)}

</tbody>

      </table>

    </div>

  </DashboardLayout>

);

};

export default ResumeHistory;