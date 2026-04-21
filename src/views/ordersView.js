/**
 * ordersView.js - Sipariş Geçmişi Görünümü
 */
import { el } from '../utils/dom.js';
import { getAllOrders, getOrderItems } from '../models/orderModel.js';
import { getCustomerById } from '../models/customerModel.js';
import { getBookById } from '../models/bookModel.js';
import { formatDate, formatPrice } from '../utils/format.js';

export const renderOrders = () => {
    const orders = getAllOrders();

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Sipariş Geçmişi'),
        el('div', { className: 'orders-list', style: { display: 'flex', flexDirection: 'column', gap: '1.5rem' } },
            ...orders.sort((a,b) => b.date - a.date).map(order => renderOrderCard(order))
        )
    );

    return container;
};

const renderOrderCard = (order) => {
    const customer = getCustomerById(order.customerId);
    const items = getOrderItems(order.id);
    const total = items.reduce((acc, current) => acc + (current.price * current.qty), 0);
    
    const statusMap = {
        'H': { label: 'Hazırlanıyor', color: '#f59e0b' },
        'K': { label: 'Kargoda', color: '#3b82f6' },
        'T': { label: 'Teslim Edildi', color: '#10b981' }
    };
    
    const status = statusMap[order.status];

    return el('div', { className: 'order-card', style: { background: 'var(--color-white)', borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' } },
        el('div', { style: { background: 'var(--color-light-gray)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
            el('div', { style: { display: 'flex', gap: '2rem' } },
                el('div', {},
                    el('p', { style: { fontSize: '0.7rem', color: 'var(--color-gray)', textTransform: 'uppercase' } }, 'Sipariş Tarihi'),
                    el('p', { style: { fontWeight: '600' } }, formatDate(order.date))
                ),
                el('div', {},
                    el('p', { style: { fontSize: '0.7rem', color: 'var(--color-gray)', textTransform: 'uppercase' } }, 'Toplam'),
                    el('p', { style: { fontWeight: '600' } }, formatPrice(total))
                ),
                el('div', {},
                    el('p', { style: { fontSize: '0.7rem', color: 'var(--color-gray)', textTransform: 'uppercase' } }, 'Alıcı'),
                    el('p', { style: { fontWeight: '600' } }, customer?.name)
                )
            ),
            el('div', {},
                el('p', { style: { fontSize: '0.8rem', fontWeight: 'bold', color: status.color } }, status.label),
                el('p', { style: { fontSize: '0.7rem', color: 'var(--color-gray)' } }, '#' + order.id)
            )
        ),
        el('div', { style: { padding: '1rem' } },
            ...items.map(item => {
                const book = getBookById(item.bookId);
                return el('div', { style: { display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' } },
                    el('span', { style: { fontSize: '1.5rem' } }, book.emoji),
                    el('div', { style: { flex: 1 } },
                        el('p', { style: { fontWeight: '500', fontSize: '0.9rem' } }, book.title),
                        el('p', { style: { fontSize: '0.8rem', color: 'var(--color-gray)' } }, `${item.qty} adet x ${formatPrice(item.price)}`)
                    )
                );
            })
        )
    );
};
