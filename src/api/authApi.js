import axiosClient from './axiosClient';

export const registerUser = async (registerData) => {
    const response = await axiosClient.post('/auth/register', registerData);
    return response.data;
};

export const loginUser = async (loginData) => {
    const response = await axiosClient.post('/auth/login', loginData);
    return response.data;
};