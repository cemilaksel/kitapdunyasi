/**
 * adminView.js - Admin Dashboard Görünümü
 */
import { el } from '../utils/dom.js';
import { getAllBooks } from '../models/bookModel.js';
import { getAllAuthors } from '../models/authorModel.js';
import { getAllPublishers } from '../models/publisherModel.js';
import { getAllOrders } from '../models/orderModel.js';
import { storage } from '../utils/storage.js';
import { formatPrice } from '../utils/format.js';

import { renderAdminTabs } from './admin/adminTabsView.js';
import { router } from '../controllers/router.js';

export const renderAdmin = () => {
    const books = getAllBooks();
    const authors = getAllAuthors();
    const publishers = getAllPublishers();
    const orders = getAllOrders();
    const reviews = storage.safeGet('kd_reviews', []);
    const favs = storage.safeGet('kd_favs', []);
    
    const totalStock = books.reduce((acc, b) => acc + b.stock, 0);
    const totalPages = books.reduce((acc, b) => acc + b.pages, 0);

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN),
        el('div', { style: { display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' } },
            el('h2', {}, 'Yönetim Paneli'),
            el('button', { 
                className: 'add-cart-btn',
                onClick: () => document.dispatchEvent(new CustomEvent('admin-export-json'))
            }, 'JSON Olarak Dışa Aktar')
        ),
        
        // İstatistik Kartları
        el('div', { className: 'admin-stats', style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '3rem' } },
            renderStatCard('Toplam Kitap', books.length, '📚'),
            renderStatCard('Toplam Yazar', authors.length, '✍️'),
            renderStatCard('Yayınevi Sayısı', publishers.length, '🏢'),
            renderStatCard('Sipariş Sayısı', orders.length, '🛒'),
            renderStatCard('Toplam Stok', totalStock, '📦'),
            renderStatCard('Toplam Yorum', reviews.length, '💬'),
            renderStatCard('Favori Sayısı', favs.length, '❤️'),
            renderStatCard('Ortalama Sayfa', (totalPages / books.length).toFixed(0), '📄')
        ),

        el('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' } },
            el('div', {},
                el('h3', { style: { marginBottom: '1rem' } }, 'SAP Tablo Eşleştirme'),
                el('table', { style: { width: '100%', borderCollapse: 'collapse', background: 'var(--color-white)', borderRadius: '8px', overflow: 'hidden' } },
                    el('thead', {}, 
                        el('tr', { style: { background: 'var(--color-light-gray)' } },
                            el('th', { style: { padding: '10px', textAlign: 'left' } }, 'Tablo Adı'),
                            el('th', { style: { padding: '10px', textAlign: 'left' } }, 'Kayıt Sayısı')
                        )
                    ),
                    el('tbody', {},
                        renderTableRow('ZBOOKS', books.length),
                        renderTableRow('ZAUTHORS', authors.length),
                        renderTableRow('ZPUBLISHERS', publishers.length),
                        renderTableRow('ZCUSTOMERS', 8),
                        renderTableRow('ZADDRESSES', 8),
                        renderTableRow('ZSTREETS', 8),
                        renderTableRow('ZCITY', 8),
                        renderTableRow('ZSTATE', 6),
                        renderTableRow('ZCOUNTRY', 1)
                    )
                )
            ),
            el('div', {},
                el('h3', { style: { marginBottom: '1rem' } }, 'Kategori Dağılımı'),
                el('div', { style: { background: 'var(--color-white)', padding: '1.5rem', borderRadius: '8px' } },
                    ...getCategoryChart(books)
                )
            )
        )
    );

    return container;
};

const renderStatCard = (label, value, icon) => {
    return el('div', { style: { background: 'var(--color-white)', padding: '1.5rem', borderRadius: '8px', boxShadow: 'var(--shadow-sm)', textAlign: 'center' } },
        el('div', { style: { fontSize: '2rem', marginBottom: '0.5rem' } }, icon),
        el('div', { style: { fontSize: '1.5rem', fontWeight: 'bold' } }, value),
        el('div', { style: { color: 'var(--color-gray)', fontSize: '0.8rem' } }, label)
    );
};

const renderTableRow = (name, count) => {
    return el('tr', { style: { borderBottom: '1px solid var(--color-light-gray)' } },
        el('td', { style: { padding: '10px' } }, name),
        el('td', { style: { padding: '10px' } }, count)
    );
};

const getCategoryChart = (books) => {
    const counts = {};
    books.forEach(b => counts[b.category] = (counts[b.category] || 0) + 1);
    
    return Object.entries(counts).map(([cat, count]) => {
        const percent = (count / books.length) * 100;
        return el('div', { style: { marginBottom: '1rem' } },
            el('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' } },
                el('span', {}, cat),
                el('span', {}, count)
            ),
            el('div', { style: { width: '100%', height: '8px', background: 'var(--color-light-gray)', borderRadius: '4px' } },
                el('div', { style: { width: percent + '%', height: '100%', background: 'var(--color-primary)', borderRadius: '4px' } })
            )
        );
    });
};
