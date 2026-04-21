/**
 * customersView.js - Müşteriler ve SAP Adres Zinciri Görünümü
 */
import { el } from '../utils/dom.js';
import { getAllCustomers, resolveAddressChain } from '../models/customerModel.js';

export const renderCustomers = () => {
    const customers = getAllCustomers();

    const container = el('div', { className: 'container', style: { padding: '2rem 1rem' } },
        el('h2', { style: { marginBottom: '2rem' } }, 'Müşteri Kayıtları & SAP Adres Çözümleme'),
        el('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' } },
            ...customers.map(customer => renderCustomerCard(customer))
        )
    );

    return container;
};

const renderCustomerCard = (customer) => {
    const address = resolveAddressChain(customer.addressId);

    return el('div', { className: 'customer-card', style: { background: 'var(--color-white)', padding: '1.5rem', borderRadius: '12px', boxShadow: 'var(--shadow-sm)' } },
        el('div', { style: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' } },
            el('div', { style: { width: '50px', height: '50px', borderRadius: '50%', background: 'var(--color-light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' } }, '👤'),
            el('div', {},
                el('h3', {}, customer.name),
                el('p', { style: { color: 'var(--color-gray)', fontSize: '0.8rem' } }, customer.phone)
            )
        ),
        el('div', { style: { borderTop: '1px solid var(--color-light-gray)', paddingTop: '1rem' } },
            el('p', { style: { fontSize: '0.7rem', color: 'var(--color-primary)', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '0.5rem' } }, 'SAP Adres Bilgisi (JOIN)'),
            el('p', { style: { fontSize: '0.9rem', marginBottom: '0.3rem' } }, el('strong', {}, 'Ülke: '), address.countryName),
            el('p', { style: { fontSize: '0.9rem', marginBottom: '0.3rem' } }, el('strong', {}, 'İl: '), address.stateName),
            el('p', { style: { fontSize: '0.9rem', marginBottom: '0.3rem' } }, el('strong', {}, 'İlçe: '), address.cityName),
            el('p', { style: { fontSize: '0.9rem', marginBottom: '0.3rem' } }, el('strong', {}, 'Cadde: '), address.streetName),
            el('p', { style: { fontSize: '0.9rem', color: 'var(--color-gray)', marginTop: '0.5rem', fontStyle: 'italic' } }, address.fullAddress)
        )
    );
};
