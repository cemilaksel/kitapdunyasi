/**
 * headerView.js - Üst Menü Görünümü
 * SRP: Logo, arama ve ikon menüsünü render eder.
 */
import { el } from '../utils/dom.js';
import { router } from '../controllers/router.js';
import { getCart } from '../models/cartModel.js';
import { storage } from '../utils/storage.js';

export const renderHeader = () => {
    const cart = getCart();
    const cartCount = cart.reduce((total, item) => total + item.qty, 0);
    const isDark = document.body.dataset.theme === 'dark';

    return el('header', {},
        el('div', { className: 'container header-inner' },
            el('a', { 
                className: 'logo', 
                href: '#',
                onClick: (e) => { e.preventDefault(); router.navigate(router.routes.HOME); }
            }, '📖 KitapDünyası'),
            
            el('div', { className: 'search-bar' },
                el('input', { 
                    type: 'text', 
                    placeholder: 'Kitap veya kategori ara...',
                    onInput: (e) => {
                        const event = new CustomEvent('search-input', { detail: { query: e.target.value } });
                        document.dispatchEvent(event);
                    }
                }),
                el('span', {}, '🔍')
            ),
            
            el('div', { className: 'header-actions' },
                el('button', { 
                    className: 'action-btn',
                    onClick: () => {
                        const newTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
                        document.body.dataset.theme = newTheme;
                        storage.safeSet('kd_theme', newTheme);
                        router.navigate(router.getState().currentPage, router.getState().params);
                    }
                }, isDark ? '☀️' : '🌙', el('span', {}, 'Tema')),
                
                el('button', { 
                    className: 'action-btn',
                    onClick: () => router.navigate(router.routes.FAVS)
                }, '❤️', el('span', {}, 'Favoriler')),
                
                el('button', { 
                    className: 'action-btn',
                    onClick: () => router.navigate(router.routes.CART)
                }, 
                    '🛒',
                    cartCount > 0 ? el('span', { className: 'badge-count' }, cartCount) : '',
                    el('span', {}, 'Sepetim')
                )
            )
        )
    );
};

export const renderSubNav = () => {
    return el('nav', { className: 'sub-nav' },
        el('div', { className: 'container' },
            el('ul', {},
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.HOME); } }, 'Kitaplar')),
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.AUTHORS); } }, 'Yazarlar')),
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.PUBLISHERS); } }, 'Yayınevleri')),
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.ORDERS); } }, 'Siparişler')),
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.CUSTOMERS); } }, 'Müşteriler')),
                el('li', {}, el('a', { href: '#', onClick: (e) => { e.preventDefault(); router.navigate(router.routes.ADMIN_LOGIN); } }, 'Admin'))
            )
        )
    );
};
