import axiosClient from './axiosClient';

export const getSlotsByProvider = async (providerId, openOnly = false) => {
    const response = await axiosClient.get('/availability-slots', {
        params: { providerId, openOnly },
    });
    return response.data;
};

export const createSlot = async (data) => {
    const response = await axiosClient.post('/availability-slots', data);
    return response.data;
};

export const deleteSlot = async (id) => {
    await axiosClient.delete(`/availability-slots/${id}`);
};