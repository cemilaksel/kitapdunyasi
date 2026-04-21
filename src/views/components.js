/**
 * components.js - Ortak Arayüz Bileşenleri
 * SRP: Küçük ve tekrar eden HTML yapılarını üretir.
 */
import { el } from '../utils/dom.js';
import { formatPrice } from '../utils/format.js';
import { router } from '../controllers/router.js';

export const renderBookCard = (book, isFav = false) => {
    return el('div', { className: 'book-card', dataset: { id: book.id } },
        el('button', { 
            className: `fav-btn ${isFav ? 'active' : ''}`,
            onClick: (e) => {
                e.stopPropagation();
                const event = new CustomEvent('toggle-fav', { detail: { bookId: book.id } });
                document.dispatchEvent(event);
            }
        }, isFav ? '❤️' : '🤍'),
        el('div', { 
            className: 'book-img',
            onClick: () => router.navigate(router.routes.BOOK_DETAIL, { id: book.id })
        }, book.emoji),
        el('div', { className: 'book-info', onClick: () => router.navigate(router.routes.BOOK_DETAIL, { id: book.id }) },
            el('span', { className: `badge cat-${book.category.toLowerCase()}` }, book.category),
            el('h3', { className: 'book-title' }, book.title),
            el('p', { className: 'book-author' }, 'Yazar ID: ' + book.authorId)
        ),
        el('div', { className: 'book-footer' },
            el('span', { className: 'book-price' }, formatPrice(book.price)),
            el('button', { 
                className: 'add-cart-btn',
                onClick: (e) => {
                    e.stopPropagation();
                    const event = new CustomEvent('add-to-cart', { detail: { book } });
                    document.dispatchEvent(event);
                }
            }, 'Sepete Ekle')
        )
    );
};

export const renderToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    const toast = el('div', { 
        className: `toast toast-${type}`,
        style: {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            backgroundColor: type === 'success' ? '#10b981' : '#ef4444',
            color: 'white',
            padding: '12px 24px',
            borderRadius: 'var(--radius)',
            zIndex: 9999,
            animation: 'fadeIn 0.3s',
            border: '1px solid rgba(0,0,0,0.1)'
        }
    }, message);
    
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
};

export const renderModal = (title, content, onConfirm, onCancel) => {
    const container = document.getElementById('modal-container');
    container.innerHTML = '';
    
    const overlay = el('div', {
        className: 'modal-overlay',
        style: {
            position: 'fixed',
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 10000
        }
    },
        el('div', {
            className: 'modal-body',
            style: {
                background: 'var(--color-white)',
                padding: '2rem',
                borderRadius: 'var(--radius)',
                width: '90%', maxWidth: '400px',
                border: '1px solid var(--color-light-gray)'
            }
        },
            el('h2', { style: { marginBottom: '1rem' } }, title),
            content,
            el('div', { 
                style: { display: 'flex', gap: '1rem', marginTop: '2rem', justifyContent: 'flex-end' } 
            },
                el('button', { 
                    style: { padding: '0.5rem 1rem', border: '1px solid var(--color-light-gray)', borderRadius: 'var(--radius)' },
                    onClick: () => {
                        container.innerHTML = '';
                        if (onCancel) onCancel();
                    }
                }, 'İptal'),
                el('button', { 
                    style: { padding: '0.5rem 1rem', background: 'var(--color-primary)', color: 'white', borderRadius: 'var(--radius)' },
                    onClick: () => {
                        container.innerHTML = '';
                        if (onConfirm) onConfirm();
                    }
                }, 'Onayla')
            )
        )
    );
    
    container.appendChild(overlay);
};
