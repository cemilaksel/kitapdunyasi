/**
 * bookCrudController.js - Kitap CRUD Denetçisi
 */
import { createBook, updateBook, deleteBook, getCategories } from '../../models/bookModel.js';
import { getAllAuthors } from '../../models/authorModel.js';
import { getAllPublishers } from '../../models/publisherModel.js';
import { renderFormModal } from '../../views/admin/formModalView.js';
import { renderConfirmModal } from '../../views/admin/confirmModalView.js';
import { handleCRUDSuccess } from './crudController.js';
import { validator } from '../../utils/validator.js';

export const initBookCrudController = () => {
    document.addEventListener('open-book-modal', (e) => {
        const { mode, book } = e.detail;
        const authors = getAllAuthors();
        const publishers = getAllPublishers();
        const categories = getCategories();

        renderFormModal({
            title: mode === 'create' ? 'Yeni Kitap Ekle' : 'Kitabı Düzenle',
            submitLabel: mode === 'create' ? 'Ekle' : 'Güncelle',
            fields: [
                { name: 'title', label: 'Kitap Başlığı', value: book?.title, required: true },
                { 
                    name: 'authorId', label: 'Yazar', type: 'select', value: book?.authorId, required: true,
                    options: authors.map(a => ({ value: a.id, label: a.name }))
                },
                { 
                    name: 'publisherId', label: 'Yayınevi', type: 'select', value: book?.publisherId, required: true,
                    options: publishers.map(p => ({ value: p.id, label: p.name }))
                },
                { 
                    name: 'category', label: 'Kategori', type: 'select', value: book?.category, required: true,
                    options: categories.map(c => ({ value: c, label: c }))
                },
                { name: 'price', label: 'Fiyat (TL)', type: 'number', value: book?.price, required: true },
                { name: 'pages', label: 'Sayfa Sayısı', type: 'number', value: book?.pages, required: true },
                { name: 'date', label: 'Yayın Tarihi (YYYYMMDD)', type: 'number', value: book?.date, required: true },
                { name: 'stock', label: 'Stok Miktarı', type: 'number', value: book?.stock, required: true },
                { name: 'emoji', label: 'Emoji', value: book?.emoji || '📖', required: false },
                { name: 'desc', label: 'Açıklama', type: 'textarea', value: book?.desc, required: true }
            ],
            onSubmit: (data) => {
                // Validation
                if (!validator.isMinLength(data.title, 3)) return alert('Başlık en az 3 karakter olmalı.');
                if (!validator.isPositiveNumber(data.price)) return alert('Geçerli bir fiyat girin.');
                
                // Tip dönüşümleri
                data.authorId = parseInt(data.authorId);
                data.publisherId = parseInt(data.publisherId);
                data.price = parseFloat(data.price);
                data.pages = parseInt(data.pages);
                data.stock = parseInt(data.stock);
                data.date = parseInt(data.date);

                if (mode === 'create') {
                    createBook(data);
                    handleCRUDSuccess('Kitap başarıyla eklendi.');
                } else {
                    updateBook(book.id, data);
                    handleCRUDSuccess('Kitap güncellendi.');
                }
            }
        });
    });

    document.addEventListener('delete-book-confirm', (e) => {
        const { id, title } = e.detail;
        renderConfirmModal({
            title: 'Kitabı Sil',
            message: `"${title}" kitabını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`,
            onConfirm: () => {
                deleteBook(id);
                handleCRUDSuccess('Kitap silindi.', 'error');
            }
        });
    });
};
