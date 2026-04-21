/**
 * adminController.js - Admin Paneli İşlemleri
 */
import { router } from './router.js';
import { getAllBooks } from '../models/bookModel.js';
import { getAllAuthors } from '../models/authorModel.js';
import { getAllPublishers } from '../models/publisherModel.js';
import { getAllOrders } from '../models/orderModel.js';
import { storage } from '../utils/storage.js';

export const initAdminController = () => {
    document.addEventListener('admin-export-json', () => {
        const data = {
            books: getAllBooks(),
            authors: getAllAuthors(),
            publishers: getAllPublishers(),
            orders: getAllOrders(),
            reviews: storage.safeGet('kd_reviews', []),
            favs: storage.safeGet('kd_favs', [])
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `kitap-dunyasi-export-${new Date().getTime()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    });
};
