/**
 * confirmModalView.js - Onay Modalı
 * SRP: Silme gibi işlemler için kullanıcı onayı alır.
 */
import { el } from '../../utils/dom.js';

export const renderConfirmModal = ({ title, message, onConfirm, onCancel }) => {
    const container = document.getElementById('modal-container');
    container.innerHTML = '';

    const overlay = el('div', { 
        className: 'modal-overlay',
        onClick: (e) => {
            if (e.target.className === 'modal-overlay') {
                container.innerHTML = '';
            }
        }
    },
        el('div', { className: 'modal-content modal-confirm', style: { padding: '2rem' } },
            el('div', { className: 'confirm-icon' }, '⚠️'),
            el('h3', { style: { marginBottom: '0.5rem' } }, title),
            el('p', { style: { color: 'var(--color-gray)', marginBottom: '2rem' } }, message),
            el('div', { style: { display: 'flex', gap: '1rem', justifyContent: 'center' } },
                el('button', { 
                    className: 'pagination-btn', 
                    onClick: () => container.innerHTML = '' 
                }, 'İptal'),
                el('button', { 
                    className: 'add-cart-btn',
                    style: { background: '#ef4444' },
                    onClick: () => {
                        container.innerHTML = '';
                        onConfirm();
                    }
                }, 'Evet, Sil')
            )
        )
    );

    container.appendChild(overlay);
};
