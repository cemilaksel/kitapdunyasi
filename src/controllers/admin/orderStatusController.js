/**
 * orderStatusController.js - Sipariş Durum Denetçisi
 */
import { updateOrderStatus } from '../../models/orderModel.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { handleCRUDSuccess } from './crudController.js';

export const initOrderStatusController = () => {
    document.addEventListener('open-order-status-modal', (e) => {
        const { order } = e.detail;

        renderFormModal({
            title: 'Sipariş Durumu Güncelle',
            submitLabel: 'Güncelle',
            fields: [
                { 
                    name: 'status', label: 'Durum Seçin', type: 'select', value: order.status, required: true,
                    options: [
                        { value: 'H', label: 'Hazırlanıyor' },
                        { value: 'K', label: 'Kargoda' },
                        { value: 'T', label: 'Teslim Edildi' }
                    ]
                }
            ],
            onSubmit: (data) => {
                updateOrderStatus(order.id, data.status);
                handleCRUDSuccess('Sipariş durumu güncellendi.');
            }
        });
    });
};
