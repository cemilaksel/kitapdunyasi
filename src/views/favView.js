/**
 * favView.js - Favoriler Görünümü
 */
import { el } from '../utils/dom.js';
import { getFavs } from '../models/favModel.js';
import { getAllBooks } from '../models/bookModel.js';
import { renderBookCard } from './components.js';
import { router } from '../controllers/router.js';

export const renderFavs = () => {
    const favIds = getFavs();
    const allBooks = getAllBooks();
    const favBooks = allBooks.filter(b => favIds.includes(b.id));

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Favori Kitaplarım')
    );

    if (favBooks.length === 0) {
        container.appendChild(el('div', { style: { textAlign: 'center', padding: '4rem 0' } },
            el('p', { style: { fontSize: '1.2rem', color: 'var(--color-gray)' } }, 'Henüz favori eklemediniz.'),
            el('button', { 
                className: 'add-cart-btn', 
                style: { marginTop: '1rem', padding: '0.8rem 2rem' },
                onClick: () => router.navigate(router.routes.HOME)
            }, 'Kitapları Keşfet')
        ));
    } else {
        const grid = el('div', { className: 'book-grid' },
            ...favBooks.map(book => renderBookCard(book, true))
        );
        container.appendChild(grid);
    }

    return container;
};
