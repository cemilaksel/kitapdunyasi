/**
 * publisherCrudController.js - Yayınevi CRUD Denetçisi
 */
import { createPublisher, updatePublisher, deletePublisher, canDeletePublisher } from '../../models/publisherModel.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { renderConfirmModal } from '../../views/admin/confirmModalView.js';
import { handleCRUDSuccess } from './crudController.js';
import { renderToast } from '../../views/components.js';

export const initPublisherCrudController = () => {
    document.addEventListener('open-publisher-modal', (e) => {
        const { mode, pub } = e.detail;
        
        renderFormModal({
            title: mode === 'create' ? 'Yeni Yayınevi Ekle' : 'Yayınevi Düzenle',
            submitLabel: mode === 'create' ? 'Ekle' : 'Güncelle',
            fields: [
                { name: 'name', label: 'Yayınevi Adı', value: pub?.name, required: true }
            ],
            onSubmit: (data) => {
                if (mode === 'create') {
                    createPublisher(data);
                    handleCRUDSuccess('Yayınevi başarıyla eklendi.');
                } else {
                    updatePublisher(pub.id, data);
                    handleCRUDSuccess('Yayınevi güncellendi.');
                }
            }
        });
    });

    document.addEventListener('delete-publisher-confirm', (e) => {
        const { id, name } = e.detail;
        
        if (!canDeletePublisher(id)) {
            return renderToast('Bu yayınevinin sistemde kitabı var.', 'error');
        }

        renderConfirmModal({
            title: 'Yayınevini Sil',
            message: `"${name}" yayınevini silmek istediğinize emin misiniz?`,
            onConfirm: () => {
                deletePublisher(id);
                handleCRUDSuccess('Yayınevi silindi.', 'error');
            }
        });
    });
};
