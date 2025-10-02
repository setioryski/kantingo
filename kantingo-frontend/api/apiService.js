import axios from 'axios';

// IMPORTANT: Replace with your computer's local IP address.
// On Windows, run `ipconfig`. On Mac/Linux, run `ifconfig`.
// Look for an address like 192.168.x.x
const API_URL = 'http://YOUR_COMPUTER_IP:5001/api'; 

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchMenu = () => api.get('/menu');
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getMyOrders = () => api.get('/orders/my-orders');