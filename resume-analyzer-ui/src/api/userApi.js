import api from "./axiosConfig";

export const getCurrentUser = async () => {
    const response = await api.get("/users/me");
    return response.data;
};

export const updateUser = async (user) => {
    const response = await api.put("/users/update", user);
    return response.data;
};