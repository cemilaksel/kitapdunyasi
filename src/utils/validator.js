/**
 * validator.js - Form Doğrulama Yardımcıları
 * SRP: Form verilerinin doğruluğunu kontrol eder.
 */
export const validator = {
    isEmpty(value) {
        return !value || String(value).trim().length === 0;
    },
    
    isEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    isPhone(phone) {
        // 0532 000 0000 formatı (boşluklu veya bitişik)
        const clean = String(phone).replace(/\s/g, '');
        return clean.length === 11 && clean.startsWith('0');
    },
    
    isMinLength(value, length) {
        return String(value).trim().length >= length;
    },
    
    isPositiveNumber(value) {
        const num = Number(value);
        return !isNaN(num) && num > 0;
    }
};
