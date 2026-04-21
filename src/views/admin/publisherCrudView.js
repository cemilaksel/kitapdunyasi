/**
 * publisherCrudView.js - Yayınevi CRUD Görünümü
 */
import { el } from '../../utils/dom.js';
import { getAllPublishers } from '../../models/publisherModel.js';
import { renderAdminTabs } from './adminTabsView.js';
import { router } from '../../controllers/router.js';

export const renderPublisherCrud = () => {
    const pubs = getAllPublishers();
    
    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN_PUBLISHERS),
        el('div', { className: 'admin-toolbar' },
            el('div', { className: 'search-bar', style: { margin: 0, maxWidth: '300px' } },
                el('input', { 
                    type: 'text', 
                    placeholder: 'Yayınevi ara...',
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
                onClick: () => document.dispatchEvent(new CustomEvent('open-publisher-modal', { detail: { mode: 'create' } }))
            }, '+ Yeni Yayınevi Ekle')
        ),
        el('div', { className: 'crud-table-container' },
            el('table', { className: 'crud-table' },
                el('thead', {},
                    el('tr', {},
                        el('th', {}, 'ID'),
                        el('th', {}, 'Yayınevi İsmi'),
                        el('th', {}, 'İşlemler')
                    )
                ),
                el('tbody', {},
                    ...pubs.map(pub => el('tr', {},
                        el('td', {}, pub.id),
                        el('td', { style: { fontWeight: '600' } }, pub.name),
                        el('td', { className: 'actions-cell' },
                            el('button', { 
                                className: 'btn-edit',
                                onClick: () => document.dispatchEvent(new CustomEvent('open-publisher-modal', { detail: { mode: 'edit', pub } }))
                            }, '✏️'),
                            el('button', { 
                                className: 'btn-delete',
                                onClick: () => document.dispatchEvent(new CustomEvent('delete-publisher-confirm', { detail: { id: pub.id, name: pub.name } }))
                            }, '🗑️')
                        )
                    ))
                )
            )
        )
    );

    return container;
};
