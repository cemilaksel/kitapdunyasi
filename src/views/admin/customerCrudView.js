/**
 * customerCrudView.js - Müşteri CRUD Görünümü
 */
import { el } from '../../utils/dom.js';
import { getAllCustomers } from '../../models/customerModel.js';
import { renderAdminTabs } from './adminTabsView.js';
import { router } from '../../controllers/router.js';

export const renderCustomerCrud = () => {
    const customers = getAllCustomers();
    
    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN_CUSTOMERS),
        el('div', { className: 'admin-toolbar' },
            el('div', { className: 'search-bar', style: { margin: 0, maxWidth: '300px' } },
                el('input', { 
                    type: 'text', 
                    placeholder: 'Müşteri ara...',
                    onInput: (e) => {
                        const val = e.target.value.toLowerCase();
                        const rows = document.querySelectorAll('.crud-table tbody tr');
                        rows.forEach(row => {
                            const text = row.innerText.toLowerCase();
                            row.style.display = text.includes(val) ? '' : 'none';
                        });
                    }
                 })
            ),
            el('button', { 
                className: 'add-cart-btn',
                onClick: () => document.dispatchEvent(new CustomEvent('open-customer-modal', { detail: { mode: 'create' } }))
            }, '+ Yeni Müşteri Ekle')
        ),
        el('div', { className: 'crud-table-container' },
            el('table', { className: 'crud-table' },
                el('thead', {},
                    el('tr', {},
                        el('th', {}, 'ID'),
                        el('th', {}, 'Ad Soyad'),
                        el('th', {}, 'Telefon'),
                        el('th', {}, 'İşlemler')
                    )
                ),
                el('tbody', {},
                    ...customers.map(customer => el('tr', {},
                        el('td', {}, customer.id),
                        el('td', { style: { fontWeight: '600' } }, customer.name),
                        el('td', {}, customer.phone),
                        el('td', { className: 'actions-cell' },
                            el('button', { 
                                className: 'btn-edit',
                                onClick: () => document.dispatchEvent(new CustomEvent('open-customer-modal', { detail: { mode: 'edit', customer } }))
                            }, '✏️'),
                            el('button', { 
                                className: 'btn-delete',
                                onClick: () => document.dispatchEvent(new CustomEvent('delete-customer-confirm', { detail: { id: customer.id, name: customer.name } }))
                            }, '🗑️')
                        )
                    ))
                )
            )
        )
    );

    return container;
};
