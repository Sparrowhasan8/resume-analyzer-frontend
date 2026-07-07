import api from "./axiosConfig";

export const getDashboardData = async () => {
    const response = await api.get("/dashboard");
    return response.data;
};