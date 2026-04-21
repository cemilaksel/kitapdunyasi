/**
 * authorCrudView.js - Yazar CRUD Görünümü
 */
import { el } from '../../utils/dom.js';
import { getAllAuthors } from '../../models/authorModel.js';
import { renderAdminTabs } from './adminTabsView.js';
import { router } from '../../controllers/router.js';

export const renderAuthorCrud = () => {
    const authors = getAllAuthors();
    
    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN_AUTHORS),
        el('div', { className: 'admin-toolbar' },
            el('div', { className: 'search-bar', style: { margin: 0, maxWidth: '300px' } },
                el('input', { 
                    type: 'text', 
                    placeholder: 'Yazar ara...',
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
                onClick: () => document.dispatchEvent(new CustomEvent('open-author-modal', { detail: { mode: 'create' } }))
            }, '+ Yeni Yazar Ekle')
        ),
        el('div', { className: 'crud-table-container' },
            el('table', { className: 'crud-table' },
                el('thead', {},
                    el('tr', {},
                        el('th', {}, 'ID'),
                        el('th', {}, 'Ad'),
                        el('th', {}, 'Puan'),
                        el('th', {}, 'Biyografi'),
                        el('th', {}, 'İşlemler')
                    )
                ),
                el('tbody', {},
                    ...authors.map(author => el('tr', {},
                        el('td', {}, author.id),
                        el('td', { style: { fontWeight: '600' } }, author.name),
                        el('td', {}, author.rating || '-'),
                        el('td', { style: { maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, author.bio),
                        el('td', { className: 'actions-cell' },
                            el('button', { 
                                className: 'btn-edit',
                                onClick: () => document.dispatchEvent(new CustomEvent('open-author-modal', { detail: { mode: 'edit', author } }))
                            }, '✏️'),
                            el('button', { 
                                className: 'btn-delete',
                                onClick: () => document.dispatchEvent(new CustomEvent('delete-author-confirm', { detail: { id: author.id, name: author.name } }))
                            }, '🗑️')
                        )
                    ))
                )
            )
        )
    );

    return container;
};
