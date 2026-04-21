/**
 * adminTabsView.js - Admin Sekme Çubuğu
 */
import { el } from '../../utils/dom.js';
import { router } from '../../controllers/router.js';

export const renderAdminTabs = (activeRoute) => {
    const tabs = [
        { label: '📊 Dashboard', route: router.routes.ADMIN },
        { label: '📚 Kitaplar', route: router.routes.ADMIN_BOOKS },
        { label: '✍️ Yazarlar', route: router.routes.ADMIN_AUTHORS },
        { label: '🏢 Yayınevleri', route: router.routes.ADMIN_PUBLISHERS },
        { label: '👤 Müşteriler', route: router.routes.ADMIN_CUSTOMERS },
        { label: '🛒 Siparişler', route: router.routes.ADMIN_ORDERS }
    ];

    return el('div', { className: 'admin-tabs' },
        ...tabs.map(tab => el('button', {
            className: `admin-tab ${activeRoute === tab.route ? 'active' : ''}`,
            onClick: () => router.navigate(tab.route)
        }, tab.label))
    );
};
