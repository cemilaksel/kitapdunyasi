/**
 * customerCrudController.js - Müşteri CRUD Denetçisi
 */
import { createCustomer, updateCustomer, deleteCustomer } from '../../models/customerModel.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { renderConfirmModal } from '../../views/admin/confirmModalView.js';
import { handleCRUDSuccess } from './crudController.js';
import { validator } from '../../utils/validator.js';

export const initCustomerCrudController = () => {
    document.addEventListener('open-customer-modal', (e) => {
        const { mode, customer } = e.detail;
        
        renderFormModal({
            title: mode === 'create' ? 'Yeni Müşteri Ekle' : 'Müşteriyi Düzenle',
            submitLabel: mode === 'create' ? 'Ekle' : 'Güncelle',
            fields: [
                { name: 'name', label: 'Ad Soyad', value: customer?.name, required: true },
                { name: 'phone', label: 'Telefon (0532 000 0000)', value: customer?.phone, required: true },
                { name: 'addressId', label: 'Adres ID (1-8)', type: 'number', value: customer?.addressId || 1, required: true }
            ],
            onSubmit: (data) => {
                if (!validator.isPhone(data.phone)) return alert('Geçerli bir telefon girin.');
                
                data.addressId = parseInt(data.addressId);
                if (mode === 'create') {
                    createCustomer(data);
                    handleCRUDSuccess('Müşteri başarıyla eklendi.');
                } else {
                    updateCustomer(customer.id, data);
                    handleCRUDSuccess('Müşteri güncellendi.');
                }
            }
        });
    });

    document.addEventListener('delete-customer-confirm', (e) => {
        const { id, name } = e.detail;
        renderConfirmModal({
            title: 'Müşteriyi Sil',
            message: `"${name}" müşterisini silmek istediğinize emin misiniz?`,
            onConfirm: () => {
                deleteCustomer(id);
                handleCRUDSuccess('Müşteri silindi.', 'error');
            }
        });
    });
};
