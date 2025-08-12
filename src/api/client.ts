import axios from 'axios';
import { API_CONFIG } from '../config/api';

const client = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message || error?.message || 'Error de red';
    return Promise.reject(new Error(message));
  }
);

export default client;
