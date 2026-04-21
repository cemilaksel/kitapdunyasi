/**
 * adminLoginView.js - Admin Giriş Görünümü
 */
import { el } from '../utils/dom.js';
import { router } from '../controllers/router.js';
import { renderModal, renderToast } from './components.js';

export const renderAdminLogin = () => {
    const container = el('div', { className: 'container', style: { display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5rem 0' } },
        el('h2', {}, 'Yönetici Girişi'),
        el('p', { style: { color: 'var(--color-gray)', marginBottom: '2rem' } }, 'Lütfen admin şifresini giriniz.'),
        el('button', { 
            className: 'add-cart-btn',
            style: { padding: '1rem 3rem' },
            onClick: () => {
                const passwordInput = el('input', { 
                    type: 'password', 
                    placeholder: 'Şifre',
                    style: { width: '100%', padding: '0.6rem', marginTop: '1rem' }
                });
                
                renderModal(
                    'Admin Şifresi', 
                    passwordInput,
                    () => {
                        if (passwordInput.value === 'admin') {
                            router.navigate(router.routes.ADMIN);
                        } else {
                            renderToast('Yanlış şifre!', 'error');
                        }
                    }
                );
            }
        }, 'Giriş Modalı Aç')
    );

    return container;
};
