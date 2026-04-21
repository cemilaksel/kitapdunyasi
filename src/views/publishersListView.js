/**
 * publishersListView.js - Yayınevleri Listesi
 */
import { el } from '../utils/dom.js';
import { getAllPublishers } from '../models/publisherModel.js';

export const renderPublishers = () => {
    const pubs = getAllPublishers();
    return el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Yayınevleri'),
        el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' } },
            ...pubs.map(p => el('div', { 
                style: { background: 'var(--color-white)', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' } 
            }, p.name))
        )
    );
};
