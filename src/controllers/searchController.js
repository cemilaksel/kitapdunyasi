/**
 * searchController.js - Arama ve Filtreleme Denetçisi
 */
import { searchBooks, filterByCategory, sortBooks, getAllBooks } from '../models/bookModel.js';
import { router } from './router.js';

export const initSearchController = () => {
    document.addEventListener('search-input', (e) => {
        const { query } = e.detail;
        if (query.length > 2) {
            const filtered = searchBooks(query);
            router.navigate(router.routes.HOME, { filteredBooks: filtered });
        } else if (query.length === 0) {
            router.navigate(router.routes.HOME);
        }
    });

    document.addEventListener('filter-change', (e) => {
        const { category } = e.detail;
        const filtered = category ? filterByCategory(category) : getAllBooks();
        router.navigate(router.routes.HOME, { filteredBooks: filtered });
    });

    document.addEventListener('sort-change', (e) => {
        const { type } = e.detail;
        const currentBooks = router.getState().params.filteredBooks || getAllBooks();
        const sorted = sortBooks(currentBooks, type);
        router.navigate(router.routes.HOME, { filteredBooks: sorted });
    });
};
