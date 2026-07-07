import api from "../api/axiosConfig";

// Register User
export const register = async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
};

// Login User
export const login = async (loginData) => {
    const response = await api.post("/auth/login", loginData);
    return response.data;
};
