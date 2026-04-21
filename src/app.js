/**
 * app.js - Uygulama Başlatıcı
 * SRP: Uygulamayı ayağa kaldırır, controller'ları ve router'ı bağlar.
 */
import { router } from './controllers/router.js';
import { renderHeader, renderSubNav } from './views/headerView.js';
import { renderHome } from './views/homeView.js';
import { renderCart } from './views/cartView.js';
import { renderFavs } from './views/favView.js';
import { renderAdminLogin } from './views/adminLoginView.js';
import { renderAdmin } from './views/adminView.js';
import { renderBookCrud } from './views/admin/bookCrudView.js';
import { renderAuthorCrud } from './views/admin/authorCrudView.js';
import { renderPublisherCrud } from './views/admin/publisherCrudView.js';
import { renderCustomerCrud } from './views/admin/customerCrudView.js';
import { renderOrderCrudList } from './views/admin/orderStatusView.js';
import { renderCustomers } from './views/customersView.js';
import { renderOrders } from './views/ordersView.js';
import { renderBookDetail } from './views/bookDetailView.js';
import { renderAuthors } from './views/authorView.js';
import { renderPublishers } from './views/publishersListView.js';
import { storage } from './utils/storage.js';

// Controllers
import { initCartController } from './controllers/cartController.js';
import { initFavController } from './controllers/favController.js';
import { initSearchController } from './controllers/searchController.js';
import { initAdminController } from './controllers/adminController.js';
import { initBookCrudController } from './controllers/admin/bookCrudController.js';
import { initAuthorCrudController } from './controllers/admin/authorCrudController.js';
import { initPublisherCrudController } from './controllers/admin/publisherCrudController.js';
import { initCustomerCrudController } from './controllers/admin/customerCrudController.js';
import { initOrderStatusController } from './controllers/admin/orderStatusController.js';
import { initReviewController } from './controllers/reviewController.js';

const app = document.getElementById('app');

const renderApp = (state) => {
    app.innerHTML = '';
    
    // Header her zaman var
    app.appendChild(renderHeader());
    app.appendChild(renderSubNav());
    
    const mainContent = document.createElement('main');
    
    switch (state.currentPage) {
        case router.routes.HOME:
            mainContent.appendChild(renderHome(state.params.filteredBooks));
            break;
        case router.routes.BOOK_DETAIL:
            mainContent.appendChild(renderBookDetail(state.params.id));
            break;
        case router.routes.CART:
            mainContent.appendChild(renderCart());
            break;
        case router.routes.FAVS:
            mainContent.appendChild(renderFavs());
            break;
        case router.routes.AUTHORS:
            mainContent.appendChild(renderAuthors());
            break;
        case router.routes.PUBLISHERS:
            mainContent.appendChild(renderPublishers());
            break;
        case router.routes.ADMIN_LOGIN:
            mainContent.appendChild(renderAdminLogin());
            break;
        case router.routes.ADMIN:
            mainContent.appendChild(renderAdmin());
            break;
        case router.routes.ADMIN_BOOKS:
            mainContent.appendChild(renderBookCrud());
            break;
        case router.routes.ADMIN_AUTHORS:
            mainContent.appendChild(renderAuthorCrud());
            break;
        case router.routes.ADMIN_PUBLISHERS:
            mainContent.appendChild(renderPublisherCrud());
            break;
        case router.routes.ADMIN_CUSTOMERS:
            mainContent.appendChild(renderCustomerCrud());
            break;
        case router.routes.ADMIN_ORDERS:
            mainContent.appendChild(renderOrderCrudList());
            break;
        case router.routes.CUSTOMERS:
            mainContent.appendChild(renderCustomers());
            break;
        case router.routes.ORDERS:
            mainContent.appendChild(renderOrders());
            break;
        default:
            mainContent.appendChild(renderHome());
    }
    
    app.appendChild(mainContent);
};

// Başlangıç
const init = () => {
    // Tema kontrolü
    const savedTheme = storage.safeGet('kd_theme', 'light');
    document.body.dataset.theme = savedTheme;

    // Controller'ları bağla
    initCartController();
    initFavController();
    initSearchController();
    initAdminController();
    initBookCrudController();
    initAuthorCrudController();
    initPublisherCrudController();
    initCustomerCrudController();
    initOrderStatusController();
    initReviewController();
    
    // Router dinleyicisini bağla
    router.onNavigate(renderApp);
    
    // İlk render
    router.navigate(router.routes.HOME);
};

window.addEventListener('DOMContentLoaded', init);
