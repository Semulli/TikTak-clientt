import { BasketItemProps } from '@/interface/basket';
import api from './api';

// Get basket items from API
export const getBasketItems = async (): Promise<BasketItemProps[]> => {
  try {
    const response = await api.get('/basket');
    return response.data.data || response.data; // Handle different response structures
  } catch (error) {
    console.error('Error fetching basket items:', error);
    throw error;
  }
};

// Add item to basket
export const addToBasket = async (item: Omit<BasketItemProps, 'quantity'>): Promise<BasketItemProps> => {
  try {
    const response = await api.post('/basket/add', {
      product_id: item.id,
      quantity: 1
    });
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error adding item to basket:', error);
    throw error;
  }
};

// Remove item from basket
export const removeFromBasket = async (id: number): Promise<void> => {
  try {
    await api.delete(`/basket/remove/${id}`);
  } catch (error) {
    console.error('Error removing item from basket:', error);
    throw error;
  }
};

// Update item quantity
export const updateBasketQuantity = async (id: number, quantity: number): Promise<BasketItemProps> => {
  try {
    const response = await api.put(`/basket/update/${id}`, { 
      quantity 
    });
    return response.data.data || response.data;
  } catch (error) {
    console.error('Error updating basket quantity:', error);
    throw error;
  }
};

// Clear basket
export const clearBasket = async (): Promise<void> => {
  try {
    await api.delete('/basket/clear');
  } catch (error) {
    console.error('Error clearing basket:', error);
    throw error;
  }
}; 