import axiosClient from './axiosClient';

export const getAllServiceOfferings = async (providerId) => {
    const params = providerId ? { providerId } : {};
    const response = await axiosClient.get('/service-offerings', { params });
    return response.data;
};

export const getServiceOfferingById = async (id) => {
    const response = await axiosClient.get(`/service-offerings/${id}`);
    return response.data;
};

export const createServiceOffering = async (data) => {
    const response = await axiosClient.post('/service-offerings', data);
    return response.data;
};

export const updateServiceOffering = async (id, data) => {
    const response = await axiosClient.put(`/service-offerings/${id}`, data);
    return response.data;
};

export const deleteServiceOffering = async (id) => {
    await axiosClient.delete(`/service-offerings/${id}`);
};