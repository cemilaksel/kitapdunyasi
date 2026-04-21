/**
 * orderStatusView.js - Sipariş CRUD Görünümü
 */
import { el } from '../../utils/dom.js';
import { getAllOrders } from '../../models/orderModel.js';
import { getCustomerById } from '../../models/customerModel.js';
import { formatDate } from '../../utils/format.js';
import { renderAdminTabs } from './adminTabsView.js';
import { router } from '../../controllers/router.js';

export const renderOrderCrudList = () => {
    const orders = getAllOrders();
    
    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN_ORDERS),
        el('div', { className: 'crud-table-container' },
            el('table', { className: 'crud-table' },
                el('thead', {},
                    el('tr', {},
                        el('th', {}, 'No'),
                        el('th', {}, 'Müşteri'),
                        el('th', {}, 'Tarih'),
                        el('th', {}, 'Durum'),
                        el('th', {}, 'İşlem')
                    )
                ),
                el('tbody', {},
                    ...orders.map(order => {
                        const customer = getCustomerById(order.customerId);
                        return el('tr', {},
                            el('td', {}, '#' + order.id),
                            el('td', {}, customer?.name || 'Bilinmiyor'),
                            el('td', {}, formatDate(order.date)),
                            el('td', {}, renderStatusBadge(order.status)),
                            el('td', {}, 
                                el('button', { 
                                    className: 'btn-edit',
                                    onClick: () => document.dispatchEvent(new CustomEvent('open-order-status-modal', { detail: { order } }))
                                }, '⚙️ Durum')
                            )
                        );
                    })
                )
            )
        )
    );

    return container;
};

const renderStatusBadge = (status) => {
    const map = { H: 'Hazırlanıyor', K: 'Kargoda', T: 'Teslim Edildi' };
    const color = { H: '#f59e0b', K: '#3b82f6', T: '#10b981' }[status];
    return el('span', { 
        style: { background: color, color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '10px' } 
    }, map[status]);
};
