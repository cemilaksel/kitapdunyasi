/**
 * authorModel.js - Yazar Mantığı
 */
import { authors as initialAuthors, books as initialBooks } from './data.js';
import { safeGet, safeSet } from '../utils/storage.js';
import { idGenerator } from '../utils/idGenerator.js';

const KEY = 'kd_authors';

export const getAuthors = () => safeGet(KEY) || initialAuthors;
export const getAllAuthors = getAuthors; // Backward compatibility

export const getAuthorById = (id) => getAuthors().find(a => a.id === id);

export const getBooksByAuthor = (authorId) => {
    const books = safeGet('kd_books') || initialBooks;
    return books.filter(b => b.authorId === authorId);
};

export const createAuthor = (authorData) => {
    const authors = getAuthors();
    const newId = idGenerator.generate('YZ', authors.map(a => a.id));
    const newAuthor = { ...authorData, id: newId };
    safeSet(KEY, [...authors, newAuthor]);
    return newAuthor;
};

export const updateAuthor = (id, authorData) => {
    const authors = getAuthors();
    const updated = authors.map(a => a.id === id ? { ...a, ...authorData } : a);
    safeSet(KEY, updated);
};

export const deleteAuthor = (id) => {
    const authors = getAuthors();
    const updated = authors.filter(a => a.id !== id);
    safeSet(KEY, updated);
    return true;
};

export const canDeleteAuthor = (id) => {
    return getBooksByAuthor(id).length === 0;
};
