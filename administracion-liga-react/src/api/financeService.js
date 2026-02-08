import apiClient from './apiClient';

/**
 * Obtiene el listado de todas las multas registradas.
 */
export const getFines = async () => {
    const response = await apiClient.get('/fines');
    return response.data;
};

/**
 * Crea una nueva multa.
 */
export const createFine = async (fineData) => {
    const response = await apiClient.post('/fines', fineData);
    return response.data;
};

/**
 * Actualiza una multa.
 */
export const updateFine = async (id, fineData) => {
    const response = await apiClient.put(`/fines/${id}`, fineData);
    return response.data;
};

/**
 * Elimina una multa.
 */
export const deleteFine = async (id) => {
    const response = await apiClient.delete(`/fines/${id}`);
    return response.data;
};

/**
 * Obtiene el listado de todos los pagos registrados.
 */
export const getPayments = async () => {
    const response = await apiClient.get('/payments');
    return response.data;
};

/**
 * Crea un nuevo pago.
 */
export const createPayment = async (paymentData) => {
    const response = await apiClient.post('/payments', paymentData);
    return response.data;
};

/**
 * Actualiza un pago.
 */
export const updatePayment = async (id, paymentData) => {
    const response = await apiClient.put(`/payments/${id}`, paymentData);
    return response.data;
};

/**
 * Elimina un pago.
 */
export const deletePayment = async (id) => {
    const response = await apiClient.delete(`/payments/${id}`);
    return response.data;
};
