/**
 * reviewersListView.js - Örnek Yorum Listesi
 */
import { el } from '../utils/dom.js';

export const renderReviews = (reviews) => {
    return el('div', { className: 'reviews-list' },
        ...reviews.map(r => el('div', { className: 'review-item' },
            el('div', { className: 'review-meta' },
                el('span', { className: 'review-user' }, r.userName),
                el('span', { className: 'review-rating' }, '★'.repeat(r.rating))
            ),
            el('p', { className: 'review-text' }, r.comment)
        ))
    );
};
