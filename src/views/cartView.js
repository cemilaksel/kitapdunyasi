/**
 * cartView.js - Sepet Görünümü
 */
import { el } from '../utils/dom.js';
import { getCart, getCartTotal } from '../models/cartModel.js';
import { formatPrice } from '../utils/format.js';
import { router } from '../controllers/router.js';

export const renderCart = () => {
    const cart = getCart();
    const total = getCartTotal();

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Alışveriş Sepetim')
    );

    if (cart.length === 0) {
        container.appendChild(el('div', { className: 'empty-cart', style: { textAlign: 'center', padding: '4rem 0' } },
            el('p', { style: { fontSize: '1.2rem', color: 'var(--color-gray)' } }, 'Sepetiniz şu an boş.'),
            el('button', { 
                className: 'add-cart-btn', 
                style: { marginTop: '1rem', padding: '0.8rem 2rem' },
                onClick: () => router.navigate(router.routes.HOME)
            }, 'Alışverişe Başla')
        ));
        return container;
    }

    const table = el('div', { className: 'cart-table' },
        el('div', { className: 'cart-header', style: { display: 'grid', gridTemplateColumns: '100px 1fr 120px 120px 80px', fontWeight: 'bold', padding: '1rem', borderBottom: '2px solid var(--color-light-gray)' } },
            el('span', {}, 'Kitap'),
            el('span', {}, 'Başlık'),
            el('span', {}, 'Birim Fiyat'),
            el('span', {}, 'Adet'),
            el('span', {}, 'İşlem')
        ),
        ...cart.map(item => el('div', { className: 'cart-row', style: { display: 'grid', gridTemplateColumns: '100px 1fr 120px 120px 80px', padding: '1rem', borderBottom: '1px solid var(--color-light-gray)', alignItems: 'center' } },
            el('div', { style: { fontSize: '2rem' } }, item.emoji),
            el('div', {},
                el('h4', {}, item.title),
                el('p', { style: { fontSize: '0.8rem', color: 'var(--color-gray)' } }, item.category)
            ),
            el('span', {}, formatPrice(item.price)),
            el('input', { 
                type: 'number', 
                value: item.qty, 
                min: 1,
                style: { width: '50px', padding: '4px' },
                onChange: (e) => {
                    const event = new CustomEvent('update-cart-qty', { detail: { bookId: item.id, qty: e.target.value } });
                    document.dispatchEvent(event);
                }
            }),
            el('button', { 
                style: { color: '#ef4444' },
                onClick: () => {
                    const event = new CustomEvent('remove-from-cart', { detail: { bookId: item.id, bookTitle: item.title } });
                    document.dispatchEvent(event);
                }
            }, '🗑️')
        ))
    );

    const summary = el('div', { className: 'cart-summary', style: { marginTop: '2rem', textAlign: 'right', background: 'var(--color-white)', padding: '2rem', borderRadius: '8px' } },
        el('p', { style: { fontSize: '1.2rem', marginBottom: '1rem' } }, 
            'Toplam Tutar: ', 
            el('strong', { style: { color: 'var(--color-primary-dark)', fontSize: '1.5rem' } }, formatPrice(total))
        ),
        el('button', { 
            className: 'add-cart-btn',
            style: { padding: '1rem 3rem', fontSize: '1.1rem' },
            onClick: () => {
                alert('Ödeme sistemimiz yakında hizmetinizde olacaktır.');
            }
        }, 'Satın Al')
    );

    container.appendChild(table);
    container.appendChild(summary);

    return container;
};
