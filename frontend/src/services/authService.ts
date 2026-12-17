import api from "./api";

let accessToken = "";

export const registerUser = async (
    name: string,
    email: string,
    password: string
) => {
    const response = await api.post("/register", {
        name,
        email,
        password
    });

    return response.data;
};

export const loginUser = async (
    email: string,
    password: string
) => {
    const response = await api.post("/login", {
        email,
        password
    });

    accessToken = response.data.access_token;

    return response.data;
};

export const getProfile = async () => {
    const response = await api.get("/me", {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });

    return response.data;
};

export const logoutUser = () => {
    accessToken = "";
};