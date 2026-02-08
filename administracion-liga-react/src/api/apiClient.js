import axios from 'axios';

// URL base del API Gateway que centraliza el acceso a todos los microservicios
const API_BASE_URL = 'http://localhost:8080/api';

/**
 * Cliente Axios configurado para realizar peticiones HTTP.
 * Se define la URL base y se establece el tipo de contenido como JSON.
 */
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default apiClient;
