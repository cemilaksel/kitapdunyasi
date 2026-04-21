/**
 * publisherModel.js - Yayınevi Mantığı
 */
import { publishers as initialPublishers, books as initialBooks } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { idGenerator } from '../utils/idGenerator.js';

const KEY = 'kd_publishers';

export const getPublishers = () => safeGet(KEY) || initialPublishers;
export const getAllPublishers = getPublishers; // Backward compatibility

export const getPublisherById = (id) => getPublishers().find(p => p.id === id);

export const getBooksByPublisher = (pubId) => {
    const books = safeGet('kd_books') || initialBooks;
    return books.filter(b => b.publisherId === pubId);
};

export const createPublisher = (pubData) => {
    const pubs = getPublishers();
    const newId = idGenerator.generate('YY', pubs.map(p => p.id));
    const newPub = { ...pubData, id: newId };
    safeSet(KEY, [...pubs, newPub]);
    return newPub;
};

export const updatePublisher = (id, pubData) => {
    const pubs = getPublishers();
    const updated = pubs.map(p => p.id === id ? { ...p, ...pubData } : p);
    safeSet(KEY, updated);
};

export const deletePublisher = (id) => {
    const pubs = getPublishers();
    const updated = pubs.filter(p => p.id !== id);
    safeSet(KEY, updated);
    return true;
};

export const canDeletePublisher = (id) => {
    return getBooksByPublisher(id).length === 0;
};
