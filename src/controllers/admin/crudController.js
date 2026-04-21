/**
 * crudController.js - Ortak CRUD Denetçisi
 * SRP: Ortak CRUD eventlerini koordine eder.
 */
import { router } from '../router.js';
import { renderToast } from '../../views/components.js';

export const initCrudController = () => {
    // Arama debounce ve pagination logic buraya taşınabilir
};

export const handleCRUDSuccess = (message, type = 'success') => {
    // Modalı kapat
    const modalContainer = document.getElementById('modal-container');
    if (modalContainer) modalContainer.innerHTML = '';
    
    renderToast(message, type);
    const state = router.getState();
    router.navigate(state.currentPage, state.params);
};
