/**
 * router.js - Yönlendirme Denetçisi
 * SRP: URL hashes yerine state-tabanlı sayfa yönetimi yapar.
 */
const routes = {
    HOME: 'home',
    BOOK_DETAIL: 'book_detail',
    AUTHORS: 'authors',
    PUBLISHERS: 'publishers',
    CART: 'cart',
    FAVS: 'favs',
    ORDERS: 'orders',
    CUSTOMERS: 'customers',
    ADMIN_LOGIN: 'admin_login',
    ADMIN: 'admin',
    ADMIN_BOOKS: 'admin_books',
    ADMIN_AUTHORS: 'admin_authors',
    ADMIN_PUBLISHERS: 'admin_publishers',
    ADMIN_CUSTOMERS: 'admin_customers',
    ADMIN_ORDERS: 'admin_orders'
};

const state = {
    currentPage: routes.HOME,
    params: {}
};

const listeners = [];

export const router = {
    routes,
    
    navigate(route, params = {}) {
        state.currentPage = route;
        state.params = params;
        
        // View'ı güncellemek için tetikle
        listeners.forEach(cb => cb(state));
        window.scrollTo(0, 0);
    },
    
    onNavigate(callback) {
        listeners.push(callback);
    },
    
    getState() {
        return { ...state };
    }
};
