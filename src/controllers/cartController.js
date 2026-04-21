/**
 * cartController.js - Sepet İşlemleri Denetçisi
 * SRP: Sepete ekleme, silme ve miktar güncelleme eventlerini dinler.
 */
import { addToCart, removeFromCart, updateQty } from '../models/cartModel.js';
import { renderToast } from '../views/components.js';
import { router } from './router.js';

export const initCartController = () => {
    document.addEventListener('add-to-cart', (e) => {
        const { book } = e.detail;
        addToCart(book);
        renderToast(`${book.title} sepete eklendi.`);
        
        // Header'daki sepet sayısını güncellemek için router state'i refresh gibi tetikleyebiliriz
        // Ama en basiti router.navigate ile aynı sayfada kalmak (eğer UI buna göre render ediliyorsa)
        // Header her seferinde router navigate'de render edildiği için:
        const current = router.getState();
        router.navigate(current.currentPage, current.params);
    });
    
    document.addEventListener('remove-from-cart', (e) => {
        const { bookId, bookTitle } = e.detail;
        removeFromCart(bookId);
        renderToast(`${bookTitle} sepetten çıkarıldı.`, 'error');
        router.navigate(router.routes.CART);
    });
    
    document.addEventListener('update-cart-qty', (e) => {
        const { bookId, qty } = e.detail;
        updateQty(bookId, qty);
        router.navigate(router.routes.CART);
    });
};
