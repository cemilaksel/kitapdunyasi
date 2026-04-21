/**
 * reviewController.js - Yorum İşlemleri Denetçisi
 */
import { addReview } from '../models/reviewModel.js';
import { renderToast } from '../views/components.js';
import { router } from './router.js';

export const initReviewController = () => {
    document.addEventListener('add-review', (e) => {
        const { review } = e.detail;
        addReview(review);
        renderToast('Yorumunuz kaydedildi.');
        
        const current = router.getState();
        router.navigate(current.currentPage, current.params);
    });
};
