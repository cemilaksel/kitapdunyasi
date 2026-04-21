/**
 * authorCrudController.js - Yazar CRUD Denetçisi
 */
import { createAuthor, updateAuthor, deleteAuthor, canDeleteAuthor } from '../../models/authorModel.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { renderConfirmModal } from '../../views/admin/confirmModalView.js';
import { handleCRUDSuccess } from './crudController.js';
import { renderToast } from '../../views/components.js';

export const initAuthorCrudController = () => {
    document.addEventListener('open-author-modal', (e) => {
        const { mode, author } = e.detail;
        
        renderFormModal({
            title: mode === 'create' ? 'Yeni Yazar Ekle' : 'Yazarı Düzenle',
            submitLabel: mode === 'create' ? 'Ekle' : 'Güncelle',
            fields: [
                { name: 'name', label: 'Ad Soyad', value: author?.name, required: true },
                { name: 'rating', label: 'Puan', type: 'number', value: author?.rating || 4.0, required: true },
                { name: 'bio', label: 'Biyografi', type: 'textarea', value: author?.bio, required: true }
            ],
            onSubmit: (data) => {
                data.rating = parseFloat(data.rating);
                if (mode === 'create') {
                    createAuthor(data);
                    handleCRUDSuccess('Yazar başarıyla eklendi.');
                } else {
                    updateAuthor(author.id, data);
                    handleCRUDSuccess('Yazar güncellendi.');
                }
            }
        });
    });

    document.addEventListener('delete-author-confirm', (e) => {
        const { id, name } = e.detail;
        
        if (!canDeleteAuthor(id)) {
            return renderToast('Bu yazarın sistemde kitabı var. Önce kitapları silmelisiniz.', 'error');
        }

        renderConfirmModal({
            title: 'Yazarı Sil',
            message: `"${name}" yazarını silmek istediğinize emin misiniz?`,
            onConfirm: () => {
                deleteAuthor(id);
                handleCRUDSuccess('Yazar silindi.', 'error');
            }
        });
    });
};
