/**
 * favController.js - Favori Denetçisi
 */
import { toggleFav } from '../models/favModel.js';
import { renderToast } from '../views/components.js';
import { router } from './router.js';

export const initFavController = () => {
    document.addEventListener('toggle-fav', (e) => {
        const { bookId } = e.detail;
        toggleFav(bookId);
        
        const current = router.getState();
        router.navigate(current.currentPage, current.params);
    });
};
