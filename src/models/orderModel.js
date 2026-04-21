/**
 * orderModel.js - Sipariş Mantığı
 */
import { orders as initialOrders, orderItems as initialItems } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';

const KEY = 'kd_orders';

export const getOrders = () => safeGet(KEY) || initialOrders;
export const getAllOrders = getOrders; // Backward compatibility

export const updateOrderStatus = (id, status) => {
    const orders = getOrders();
    const updated = orders.map(o => o.id === id ? { ...o, status } : o);
    safeSet(KEY, updated);
};

export const getOrderItems = (orderId) => initialItems.filter(oi => oi.orderId === Number(orderId));

export const getOrdersByBook = (bookId) => {
    const items = initialItems.filter(oi => oi.bookId === Number(bookId));
    const orderIds = [...new Set(items.map(i => i.orderId))];
    return getOrders().filter(o => orderIds.includes(o.id));
};
