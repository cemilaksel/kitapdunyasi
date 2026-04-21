/**
 * customerModel.js - Müşteri ve Adres Mantığı
 * SRP: Müşteri verilerini ve karmaşık adres zincirini (SAP JOIN) çözer.
 */
import { 
    customers as initialCustomers, 
    addresses, 
    streets, 
    cities, 
    states, 
    countries 
} from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { idGenerator } from '../utils/idGenerator.js';

const KEY = 'kd_customers';

export const getCustomers = () => safeGet(KEY) || initialCustomers;
export const getAllCustomers = getCustomers; // Backward compatibility

export const getCustomerById = (id) => getCustomers().find(c => c.id === id);

/**
 * resolveAddressChain - 5 tabloyu JOIN ederek tam adresi döndürür.
 * SAP Benzeri: Address -> Street -> City -> State -> Country
 */
export const resolveAddressChain = (addressId) => {
    const addr = addresses.find(a => a.id === addressId);
    if (!addr) return null;

    const street = streets.find(s => s.id === addr.streetId);
    const city = cities.find(c => c.id === street.cityId);
    const state = states.find(s => s.id === city.stateId);
    const country = countries[0]; // Hepsi TR

    return {
        ...addr,
        streetName: street.name,
        cityName: city.name,
        stateName: state.name,
        countryName: country.name,
        fullAddress: `${street.name} No:${addr.building} Kat:${addr.floor}, ${city.name}/${state.name}, ${country.name} (${addr.zip})`
    };
};

export const createCustomer = (custData) => {
    const customers = getCustomers();
    const newId = idGenerator.generate('MU', customers.map(c => c.id));
    const newCust = { ...custData, id: newId };
    safeSet(KEY, [...customers, newCust]);
    return newCust;
};

export const updateCustomer = (id, custData) => {
    const customers = getCustomers();
    const updated = customers.map(c => c.id === id ? { ...c, ...custData } : c);
    safeSet(KEY, updated);
};

export const deleteCustomer = (id) => {
    const customers = getCustomers();
    const updated = customers.filter(c => c.id !== id);
    safeSet(KEY, updated);
    return true;
};
