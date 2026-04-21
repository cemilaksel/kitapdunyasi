/**
 * idGenerator.js - Otomatik ID Üretme
 * SRP: Farklı tablolar için benzersiz ve sıralı ID'ler üretir.
 */
export const idGenerator = {
    generate(prefix, existingIds) {
        if (!existingIds || existingIds.length === 0) {
            return `${prefix}11`;
        }
        
        // ID'lerin sadece sayı kısmını alıp en büyüğünü bul
        const numbers = existingIds.map(id => {
            const numPart = String(id).replace(prefix, '');
            return parseInt(numPart) || 0;
        });
        
        const maxId = Math.max(...numbers);
        return `${prefix}${maxId + 1}`;
    }
};
