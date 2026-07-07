import api from "./axiosConfig";

export const deleteAccount = async () => {

    const response = await api.delete("/users/delete");

    return response.data;

};