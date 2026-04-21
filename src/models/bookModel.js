/**
 * bookModel.js - Kitap Veri Mantığı
 * SRP: Sadece kitap verilerini filtreleme ve arama işini yapar.
 */
import { books as initialBooks } from './data.js';
import { safeGet, safeSet, storage } from '../utils/storage.js';
import { idGenerator } from '../utils/idGenerator.js';

const KEY = 'kd_books';

export const getBooks = () => safeGet(KEY) || initialBooks;
export const getAllBooks = getBooks; // Backward compatibility

export const getBookById = (id) => getBooks().find(b => b.id === (typeof id === 'string' ? id : Number(id)));

export const searchBooks = (query) => {
    const q = query.toLowerCase();
    return getBooks().filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.category.toLowerCase().includes(q)
    );
};

export const filterByCategory = (category) => {
    return getBooks().filter(b => b.category === category);
};

export const sortBooks = (booksList, type) => {
    const list = [...booksList];
    switch (type) {
        case 'price-asc': return list.sort((a, b) => a.price - b.price);
        case 'price-desc': return list.sort((a, b) => b.price - a.price);
        case 'title': return list.sort((a, b) => a.title.localeCompare(b.title, 'tr'));
        case 'newest': return list.sort((a, b) => b.date - a.date);
        default: return list;
    }
};

export const getCategories = () => {
    return [...new Set(getBooks().map(b => b.category))];
};

/**
 * CRUD Operations
 */
export const createBook = (bookData) => {
    const books = getBooks();
    const newId = idGenerator.generate('KT', books.map(b => b.id));
    const newBook = { ...bookData, id: newId };
    const updated = [...books, newBook];
    safeSet(KEY, updated);
    return newBook;
};

export const updateBook = (id, bookData) => {
    const books = getBooks();
    const updated = books.map(b => b.id === id ? { ...b, ...bookData } : b);
    safeSet(KEY, updated);
};

export const deleteBook = (id) => {
    const books = getBooks();
    const updated = books.filter(b => b.id !== id);
    safeSet(KEY, updated);
    
    // Temizlik: Favoriler ve sepetten de sil
    cleanRelatedData(id);
    return true;
};

const cleanRelatedData = (bookId) => {
    // favs
    const favs = storage.safeGet('kd_favs', []);
    storage.safeSet('kd_favs', favs.filter(id => id !== bookId));
    
    // cart
    const cart = storage.safeGet('kd_cart', []);
    storage.safeSet('kd_cart', cart.filter(item => item.id !== bookId));
    
    // reviews
    const reviews = storage.safeGet('kd_reviews', []);
    storage.safeSet('kd_reviews', reviews.filter(r => r.bookId !== bookId));
};

export const resetBooks = () => {
    storage.remove(KEY);
};
