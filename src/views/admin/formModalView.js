/**
 * formModalView.js - Yeniden Kullanılabilir Form Modalı
 * SRP: Form içeren bir modal yapısı kurar.
 */
import { el } from '../../utils/dom.js';

export const renderFormModal = ({ title, fields, onSubmit, onCancel, submitLabel = 'Kaydet' }) => {
    const container = document.getElementById('modal-container');
    container.innerHTML = '';

    const form = el('form', { 
        className: 'modal-form',
        onSubmit: (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData.entries());
            onSubmit(data);
        }
    });

    fields.forEach(field => {
        const group = el('div', { className: 'form-group' });
        group.appendChild(el('label', { className: 'form-label' }, field.label));
        
        let input;
        if (field.type === 'select') {
            input = el('select', { name: field.name, className: 'form-select', required: field.required });
            field.options.forEach(opt => {
                input.appendChild(el('option', { value: opt.value, selected: opt.value == field.value }, opt.label));
            });
        } else if (field.type === 'textarea') {
            input = el('textarea', { name: field.name, className: 'form-textarea', required: field.required }, field.value || '');
        } else {
            input = el('input', { 
                type: field.type || 'text', 
                name: field.name, 
                className: 'form-input', 
                required: field.required,
                value: field.value || ''
            });
        }
        
        group.appendChild(input);
        form.appendChild(group);
    });

    const overlay = el('div', { 
        className: 'modal-overlay',
        onClick: (e) => {
            if (e.target.className === 'modal-overlay') {
                container.innerHTML = '';
                if (onCancel) onCancel();
            }
        }
    },
        el('div', { className: 'modal-content' },
            el('div', { className: 'modal-header' },
                el('h3', {}, title),
                el('button', { className: 'modal-close', onClick: () => container.innerHTML = '' }, '×')
            ),
            el('div', { style: { padding: '1.5rem' } }, form),
            el('div', { className: 'modal-footer' },
                el('button', { 
                    type: 'button',
                    className: 'pagination-btn', 
                    onClick: () => {
                        container.innerHTML = '';
                        if (onCancel) onCancel();
                    }
                }, 'İptal'),
                el('button', { 
                    type: 'button',
                    className: 'add-cart-btn',
                    onClick: () => {
                        if (form.reportValidity()) {
                            form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
                        }
                    }
                }, submitLabel)
            )
        )
    );

    container.appendChild(overlay);

    // ESC kapatma
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            container.innerHTML = '';
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
};
