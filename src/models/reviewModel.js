/**
 * reviewModel.js - Yorum Mantığı
 */
import { storage } from '../utils/storage.js';

const REVIEWS_KEY = 'kd_reviews';

export const getReviewsByBook = (bookId) => {
    const all = storage.safeGet(REVIEWS_KEY, []);
    return all.filter(r => r.bookId === Number(bookId));
};

export const addReview = (review) => {
    const all = storage.safeGet(REVIEWS_KEY, []);
    all.push({ ...review, date: new Date().toISOString() });
    storage.safeSet(REVIEWS_KEY, all);
    return all;
};

export const getAvgRating = (bookId) => {
    const reviews = getReviewsByBook(bookId);
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, curr) => acc + curr.rating, 0);
    return (sum / reviews.length).toFixed(1);
};
