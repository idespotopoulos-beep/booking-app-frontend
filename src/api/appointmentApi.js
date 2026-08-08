import axiosClient from './axiosClient';

export const createAppointment = async (data) => {
    const response = await axiosClient.post('/appointments', data);
    return response.data;
};

export const cancelAppointment = async (id) => {
    const response = await axiosClient.put(`/appointments/${id}/cancel`);
    return response.data;
};

export const getMyAppointmentsAsCustomer = async () => {
    const response = await axiosClient.get('/appointments/my');
    return response.data;
};

export const getMyAppointmentsAsProvider = async () => {
    const response = await axiosClient.get('/appointments/provider/my');
    return response.data;
};