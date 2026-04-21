/**
 * homeView.js - Ana Sayfa Görünümü
 * SRP: Kitap listesini ve filtreleri render eder.
 */
import { el } from '../utils/dom.js';
import { getAllBooks, getCategories } from '../models/bookModel.js';
import { getFavs } from '../models/favModel.js';
import { renderBookCard } from './components.js';

export const renderHome = (filteredBooks = null) => {
    const books = filteredBooks || getAllBooks();
    const favs = getFavs();
    const categories = getCategories();

    const container = el('div', { className: 'container' },
        el('div', { className: 'home-header', style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' } },
            el('h2', {}, filteredBooks ? 'Arama Sonuçları' : 'Tüm Kitaplar'),
            el('div', { style: { display: 'flex', gap: '1rem' } },
                el('select', { 
                    className: 'filter-select',
                    onChange: (e) => {
                        const event = new CustomEvent('filter-change', { detail: { category: e.target.value } });
                        document.dispatchEvent(event);
                    }
                },
                    el('option', { value: '' }, 'Tüm Kategoriler'),
                    ...categories.map(cat => el('option', { value: cat }, cat))
                ),
                el('select', {
                    className: 'sort-select',
                    onChange: (e) => {
                        const event = new CustomEvent('sort-change', { detail: { type: e.target.value } });
                        document.dispatchEvent(event);
                    }
                },
                    el('option', { value: 'newest' }, 'En Yeniler'),
                    el('option', { value: 'price-asc' }, 'Fiyat: Düşükten Yükseğe'),
                    el('option', { value: 'price-desc' }, 'Fiyat: Yüksekten Düşüğe'),
                    el('option', { value: 'title' }, 'A-Z')
                )
            )
        ),
        el('div', { className: 'book-grid' },
            ...books.map(book => renderBookCard(book, favs.includes(book.id)))
        )
    );

    if (books.length === 0) {
        container.appendChild(el('div', { style: { textAlign: 'center', padding: '4rem' } }, 'Kitap bulunamadı.'));
    }

    return container;
};
