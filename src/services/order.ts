import api from './api';

export const createOrder = async (orderData: {
  items: { id: number; quantity: number }[];
  note: string;
  paymentMethod: string; // payment deyil, paymentMethod
  address?: string;
  phone?: string;
  name?: string;
}) => {
  const response = await api.post('/orders/checkout', orderData);
  return response.data;
}; 