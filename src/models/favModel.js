/**
 * favModel.js - Favori Mantığı
 * SRP: LocalStorage ile favorilenen kitapları yönetir.
 */
import { storage } from '../utils/storage.js';

const FAV_KEY = 'kd_favs';

export const getFavs = () => storage.safeGet(FAV_KEY, []);

export const toggleFav = (bookId) => {
    let favs = getFavs();
    const index = favs.indexOf(bookId);
    
    if (index === -1) {
        favs.push(bookId);
    } else {
        favs.splice(index, 1);
    }
    
    storage.safeSet(FAV_KEY, favs);
    return favs;
};
