import axiosClient from './axiosClient';

export const getAllProviders = async (category) => {
    const params = category ? { category } : {};
    const response = await axiosClient.get('/providers', { params });
    return response.data;
};

export const getProviderById = async (id) => {
    const response = await axiosClient.get(`/providers/${id}`);
    return response.data;
};

export const getMyProviderProfile = async () => {
    const response = await axiosClient.get('/providers/me');
    return response.data;
};

export const updateMyProviderProfile = async (fullName, bio, phone) => {
    const params = {};
    if (fullName) params.fullName = fullName;
    if (bio !== undefined) params.bio = bio;
    if (phone !== undefined) params.phone = phone;

    const response = await axiosClient.put('/providers/me', null, { params });
    return response.data;
};