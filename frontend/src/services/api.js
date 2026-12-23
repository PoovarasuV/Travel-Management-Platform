import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/travel-requests';

export const getTravelRequests = async () => {
    const response = await axios.get(API_BASE_URL);
    return response.data;
};

export const createTravelRequest = async (requestData) => {
    const response = await axios.post(API_BASE_URL, requestData);
    return response.data;
};

export const updateRequestStatus = async (id, status, comments = '') => {
    const response = await axios.patch(`${API_BASE_URL}/${id}/status?status=${status}&comments=${encodeURIComponent(comments)}`);
    return response.data;
};

export const submitExpenseClaim = async (id, actualExpense, files, employeeComments) => {
    const formData = new FormData();
    formData.append('actualExpense', actualExpense);
    formData.append('employeeComments', employeeComments);
    if (files && files.length > 0) {
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }
    }
    const response = await axios.patch(`${API_BASE_URL}/${id}/expense`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
};

export const updateFinanceStatus = async (id, expenseStatus, reimbursementStatus) => {
    const response = await axios.patch(`${API_BASE_URL}/${id}/finance?expenseStatus=${expenseStatus}&reimbursementStatus=${reimbursementStatus}`);
    return response.data;
};