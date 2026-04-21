/**
 * cartModel.js - Sepet Mantığı
 * SRP: LocalStorage kullanarak sepet işlemlerini yönetir.
 */
import { storage } from '../utils/storage.js';

const CART_KEY = 'kd_cart';

export const getCart = () => storage.safeGet(CART_KEY, []);

export const addToCart = (book) => {
    const cart = getCart();
    const existing = cart.find(item => item.id === book.id);
    
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...book, qty: 1 });
    }
    
    storage.safeSet(CART_KEY, cart);
    return cart;
};

export const removeFromCart = (bookId) => {
    let cart = getCart();
    cart = cart.filter(item => item.id !== Number(bookId));
    storage.safeSet(CART_KEY, cart);
    return cart;
};

export const updateQty = (bookId, qty) => {
    const cart = getCart();
    const item = cart.find(item => item.id === Number(bookId));
    if (item) {
        item.qty = Math.max(1, Number(qty));
        storage.safeSet(CART_KEY, cart);
    }
    return cart;
};

export const clearCart = () => {
    storage.remove(CART_KEY);
    return [];
};

export const getCartTotal = () => {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.qty), 0);
};
