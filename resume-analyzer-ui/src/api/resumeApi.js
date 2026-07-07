import api from "./axiosConfig";

// Upload Resume
export const uploadResume = async (file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
        "/resume/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

// Get All Resumes
export const getMyResumes = async () => {

    const response = await api.get("/resume");

    return response.data;

};
// Delete Resume
export const deleteResume = async (id) => {

    const response = await api.delete(`/resume/${id}`);

    return response.data;

};