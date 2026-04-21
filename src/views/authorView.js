/**
 * authorView.js - Yazar Listesi Görünümü
 */
import { el } from '../utils/dom.js';
import { getAllAuthors } from '../models/authorModel.js';
import { router } from '../controllers/router.js';

export const renderAuthors = () => {
    const authors = getAllAuthors();

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Değerli Yazarlarımız'),
        el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' } },
            ...authors.map(author => el('div', { 
                className: 'author-card', 
                style: { background: 'var(--color-white)', padding: '1.5rem', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' },
                onClick: () => {
                    // Yazar özel sayfası istenirse buraya eklenebilir, şimdilik ana sayfada yazar araması tetikleyebiliriz
                    const event = new CustomEvent('search-input', { detail: { query: author.name } });
                    document.dispatchEvent(event);
                }
            },
                el('div', { style: { fontSize: '3rem', marginBottom: '1rem' } }, '✍️'),
                el('h3', {}, author.name),
                el('p', { style: { fontSize: '0.8rem', color: 'var(--color-gray)', marginTop: '0.5rem' } }, author.bio),
                el('div', { style: { marginTop: '1rem', color: '#f59e0b', fontWeight: 'bold' } }, `Puan: ${author.rating} / 5.0`)
            ))
        )
    );

    return container;
};
