/**
 * dom.js - DOM Manipülasyon Yardımcıları
 * SRP: Element yaratma ve event bağlama işlemlerini kolaylaştırır.
 */
export const el = (tagName, props = {}, ...children) => {
    const element = document.createElement(tagName);
    
    Object.entries(props).forEach(([key, value]) => {
        if (key === 'className') {
            element.className = value;
        } else if (key === 'style' && typeof value === 'object') {
            Object.assign(element.style, value);
        } else if (key === 'dataset' && typeof value === 'object') {
            Object.assign(element.dataset, value);
        } else if (key.startsWith('on') && typeof value === 'function') {
            element.addEventListener(key.toLowerCase().substring(2), value);
        } else {
            element.setAttribute(key, value);
        }
    });

    children.forEach(child => {
        if (typeof child === 'string' || typeof child === 'number') {
            element.appendChild(document.createTextNode(child));
        } else if (child instanceof HTMLElement) {
            element.appendChild(child);
        }
    });

    return element;
};

export const on = (selector, event, handler) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => el.addEventListener(event, handler));
};

export const off = (selector, event, handler) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => el.removeEventListener(event, handler));
};
