/**
 * bookDetailView.js - Kitap Detay Görünümü
 */
import { el } from '../utils/dom.js';
import { getBookById } from '../models/bookModel.js';
import { getAuthorById } from '../models/authorModel.js';
import { getPublisherById } from '../models/publisherModel.js';
import { getOrdersByBook } from '../models/orderModel.js';
import { getReviewsByBook, getAvgRating } from '../models/reviewModel.js';
import { formatPrice, formatDate } from '../utils/format.js';
import { renderBookCard } from './components.js';

export const renderBookDetail = (id) => {
    const book = getBookById(id);
    if (!book) return el('div', { className: 'container' }, 'Kitap bulunamadı.');

    const author = getAuthorById(book.authorId);
    const publisher = getPublisherById(book.publisherId);
    const orders = getOrdersByBook(id);
    const reviews = getReviewsByBook(id);
    const avgRating = getAvgRating(id);

    const container = el('div', { className: 'container', style: { padding: '3rem 1rem' } },
        el('div', { className: 'detail-grid', style: { display: 'grid', gridTemplateColumns: 'minmax(280px, 30%) 1fr', gap: '3rem' } },
            // Sol Taraf: Görsel ve Butonlar
            el('div', { className: 'detail-left' },
                el('div', { className: 'book-img-large', style: { aspectRatio: '2/3', background: 'var(--color-white)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8rem', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)' } }, book.emoji),
                el('button', { 
                    className: 'add-cart-btn',
                    style: { width: '100%', padding: '1rem', fontSize: '1.2rem' },
                    onClick: () => {
                        const event = new CustomEvent('add-to-cart', { detail: { book } });
                        document.dispatchEvent(event);
                    }
                }, 'Sepete Ekle')
            ),
            
            // Sağ Taraf: Bilgiler
            el('div', { className: 'detail-right' },
                el('span', { className: `badge cat-${book.category.toLowerCase()}` }, book.category),
                el('h1', { style: { fontSize: '2.5rem', margin: '0.5rem 0' } }, book.title),
                el('p', { style: { fontSize: '1.2rem', color: 'var(--color-gray)', marginBottom: '1rem' } }, author?.name),
                
                el('div', { style: { display: 'flex', gap: '1.5rem', marginBottom: '2rem', alignItems: 'center' } },
                    el('span', { style: { fontSize: '2rem', fontWeight: '800', color: 'var(--color-primary-dark)' } }, formatPrice(book.price)),
                    el('div', { style: { display: 'flex', alignItems: 'center', gap: '0.4rem' } },
                        el('span', { style: { color: '#f59e0b' } }, '⭐️'),
                        el('span', { style: { fontWeight: 'bold' } }, avgRating),
                        el('span', { style: { fontSize: '0.8rem', color: 'var(--color-gray)' } }, `(${reviews.length} değerlendirme)`)
                    )
                ),
                
                el('p', { style: { fontSize: '1.1rem', marginBottom: '2rem', color: 'var(--color-gray)' } }, book.desc),
                
                el('div', { className: 'specs-grid', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--color-light-gray)', padding: '1.5rem', borderRadius: '8px' } },
                    el('div', {}, el('strong', {}, 'Yayıncı: '), publisher?.name),
                    el('div', {}, el('strong', {}, 'Sayfa Sayısı: '), book.pages),
                    el('div', {}, el('strong', {}, 'Yayın Tarihi: '), formatDate(book.date)),
                    el('div', {}, el('strong', {}, 'Stok: '), book.stock)
                )
            )
        ),

        // Kimler Aldı? (Sipariş İlişkisi)
        el('div', { style: { marginTop: '4rem' } },
            el('h3', { style: { marginBottom: '1rem', borderBottom: '2px solid var(--color-primary)', display: 'inline-block' } }, 'Bu Kitabı Alanlar Ne Dedi?'),
            reviews.length === 0 
                ? el('p', { style: { margin: '1rem 0' } }, 'Henüz yorum yapılmamış.')
                : el('div', { style: { display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' } },
                    ...reviews.map(r => el('div', { style: { background: 'var(--color-white)', padding: '1rem', borderRadius: '8px' } }, 
                        el('div', { style: { display: 'flex', justifyContent: 'space-between' } },
                            el('strong', {}, r.userName),
                            el('span', { style: { color: '#f59e0b' } }, '★'.repeat(r.rating))
                        ),
                        el('p', { style: { marginTop: '0.5rem' } }, r.comment)
                    ))
                )
        )
    );

    return container;
};
