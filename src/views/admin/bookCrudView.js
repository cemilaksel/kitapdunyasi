/**
 * bookCrudView.js - Kitap CRUD Görünümü
 */
import { el } from '../../utils/dom.js';
import { getAllBooks, deleteBook, getCategories } from '../../models/bookModel.js';
import { getAllAuthors } from '../../models/authorModel.js';
import { getAllPublishers } from '../../models/publisherModel.js';
import { formatPrice } from '../../utils/format.js';
import { renderAdminTabs } from './adminTabsView.js';
import { router } from '../../controllers/router.js';

export const renderBookCrud = () => {
    const books = getAllBooks();
    const authors = getAllAuthors();
    const publishers = getAllPublishers();
    
    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        renderAdminTabs(router.routes.ADMIN_BOOKS),
        el('div', { className: 'admin-toolbar' },
            el('div', { className: 'search-bar', style: { margin: 0, maxWidth: '300px' } },
                el('input', { 
                    type: 'text', 
                    placeholder: 'Kitap ara...',
                    style: { borderRadius: 'var(--radius)' },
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
                onClick: () => document.dispatchEvent(new CustomEvent('open-book-modal', { detail: { mode: 'create' } }))
            }, '+ Yeni Kitap Ekle')
        ),
        el('div', { className: 'crud-table-container' },
            el('table', { className: 'crud-table' },
                el('thead', {},
                    el('tr', {},
                        el('th', {}, 'ID'),
                        el('th', {}, 'Başlık'),
                        el('th', {}, 'Yazar'),
                        el('th', {}, 'Kategori'),
                        el('th', {}, 'Fiyat'),
                        el('th', {}, 'Stok'),
                        el('th', {}, 'İşlemler')
                    )
                ),
                el('tbody', {},
                    ...books.map(book => {
                        const author = authors.find(a => a.id === book.authorId);
                        return el('tr', { id: `row-${book.id}` },
                            el('td', {}, book.id),
                            el('td', { style: { fontWeight: '600' } }, book.title),
                            el('td', {}, author?.name || 'Bilinmiyor'),
                            el('td', {}, book.category),
                            el('td', {}, formatPrice(book.price)),
                            el('td', {}, book.stock > 0 ? '✅ Var' : '❌ Yok'),
                            el('td', { className: 'actions-cell' },
                                el('button', { 
                                    className: 'btn-edit',
                                    onClick: () => document.dispatchEvent(new CustomEvent('open-book-modal', { detail: { mode: 'edit', book } }))
                                }, '✏️'),
                                el('button', { 
                                    className: 'btn-delete',
                                    onClick: () => document.dispatchEvent(new CustomEvent('delete-book-confirm', { detail: { id: book.id, title: book.title } }))
                                }, '🗑️')
                            )
                        );
                    })
                )
            )
        )
    );

    return container;
};
