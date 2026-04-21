/**
 * data.js - SAP ABAP Mock Veritabanı
 * SRP: Uygulamanın ham verilerini tutar. 11 tablo içerir.
 */
export const countries = [
    { id: 'TR', name: 'Türkiye' }
];

export const states = [
    { id: 26, name: 'Eskişehir' },
    { id: 34, name: 'İstanbul' },
    { id: 6, name: 'Ankara' },
    { id: 35, name: 'İzmir' },
    { id: 7, name: 'Antalya' },
    { id: 16, name: 'Bursa' }
];

export const cities = [
    { id: 1, stateId: 26, name: 'Tepebaşı' },
    { id: 2, stateId: 26, name: 'Odunpazarı' },
    { id: 3, stateId: 34, name: 'Kadıköy' },
    { id: 4, stateId: 34, name: 'Beşiktaş' },
    { id: 5, stateId: 6, name: 'Çankaya' },
    { id: 6, stateId: 35, name: 'Konak' },
    { id: 7, stateId: 7, name: 'Finike' },
    { id: 8, stateId: 16, name: 'Nilüfer' }
];

export const streets = [
    { id: 1, cityId: 1, name: 'Atatürk Bulv.' },
    { id: 2, cityId: 3, name: 'Cumhuriyet Cad.' },
    { id: 3, cityId: 3, name: 'Bağdat Cad.' },
    { id: 4, cityId: 4, name: 'Barbaros Bulv.' },
    { id: 5, cityId: 5, name: 'Tunalı Hilmi' },
    { id: 6, cityId: 6, name: 'Kordon' },
    { id: 7, cityId: 7, name: 'Sahil Yolu' },
    { id: 8, cityId: 8, name: 'Fethiye Cad.' }
];

export const addresses = [
    { id: 1, streetId: 1, building: '12A', floor: 3, zip: '26000' },
    { id: 2, streetId: 2, building: '4', floor: 1, zip: '34710' },
    { id: 3, streetId: 3, building: '45', floor: 5, zip: '34712' },
    { id: 4, streetId: 4, building: '99', floor: 2, zip: '34353' },
    { id: 5, streetId: 5, building: '10', floor: 8, zip: '06680' },
    { id: 6, streetId: 6, building: '1', floor: 0, zip: '35220' },
    { id: 7, streetId: 7, building: '55', floor: 1, zip: '07740' },
    { id: 8, streetId: 8, building: '7', floor: 4, zip: '16130' }
];

export const authors = [
    { id: 1, name: 'Orhan Pamuk', bio: 'Nobel ödüllü yazar.', rating: 4.8 },
    { id: 2, name: 'Elif Şafak', bio: 'Uluslararası bestseller yazarı.', rating: 4.5 },
    { id: 3, name: 'Sabahattin Ali', bio: 'Türk edebiyatının unutulmaz ismi.', rating: 4.9 },
    { id: 4, name: 'Doğan Cüceloğlu', bio: 'Psikolog ve yazar.', rating: 4.9 },
    { id: 5, name: 'Aziz Nesin', bio: 'Mizah ustası.', rating: 4.7 },
    { id: 6, name: 'İlber Ortaylı', bio: 'Tarihçi ve yazar.', rating: 4.9 },
    { id: 7, name: 'Ahmet Ümit', bio: 'Polisiye kralı.', rating: 4.6 },
    { id: 8, name: 'Paulo Coelho', bio: 'Simyacı ile tanınan yazar.', rating: 4.4 },
    { id: 9, name: 'Fyodor Dostoyevski', bio: 'Rus edebiyatı devi.', rating: 5.0 },
    { id: 10, name: 'Antoine de Saint-Exupéry', bio: 'Küçük Prens\'in yazarı.', rating: 5.0 }
];

export const publishers = [
    { id: 1, name: 'Yapı Kredi Yayınları' },
    { id: 2, name: 'Can Yayınları' },
    { id: 3, name: 'İş Bankası Kültür' },
    { id: 4, name: 'Kronik Kitap' },
    { id: 5, name: 'Kırmızı Kedi' },
    { id: 6, name: 'Doğan Kitap' },
    { id: 7, name: 'Epsilon' },
    { id: 8, name: 'Remzi Kitabevi' }
];

export const books = [
    { id: 1, title: 'Masumiyet Müzesi', authorId: 1, publisherId: 1, date: 20080829, price: 95.50, desc: 'Bir aşk hikayesi.', emoji: '📖', category: 'Roman', stock: 12, pages: 592 },
    { id: 2, title: 'İstanbul: Hatıralar ve Şehir', authorId: 1, publisherId: 1, date: 20031001, price: 78.00, desc: 'Anılar.', emoji: '🏙️', category: 'Anı', stock: 5, pages: 448 },
    { id: 3, title: 'Benim Adım Kırmızı', authorId: 1, publisherId: 1, date: 19981215, price: 110.00, desc: 'Osmanlı nakkaşları.', emoji: '🎨', category: 'Roman', stock: 8, pages: 472 },
    { id: 4, title: 'Aşk', authorId: 2, publisherId: 6, date: 20090301, price: 85.00, desc: 'Mevlana ve Şems.', emoji: '🌹', category: 'Roman', stock: 20, pages: 420 },
    { id: 5, title: '10 Minutes 38 Seconds', authorId: 2, publisherId: 6, date: 20190606, price: 120.00, desc: 'Yaşamın son anları.', emoji: '⏱️', category: 'Roman', stock: 15, pages: 312 },
    { id: 6, title: 'Havada Bulut', authorId: 3, publisherId: 3, date: 19430101, price: 38.00, desc: 'Öykü derlemesi.', emoji: '☁️', category: 'Roman', stock: 10, pages: 120 },
    { id: 7, title: 'Kürk Mantolu Madonna', authorId: 3, publisherId: 2, date: 19430101, price: 45.00, desc: 'Unutulmaz bir aşk.', emoji: '👒', category: 'Klasik', stock: 100, pages: 160 },
    { id: 8, title: 'İçimizdeki Çocuk', authorId: 4, publisherId: 8, date: 19920101, price: 65.00, desc: 'Kişisel gelişim.', emoji: '🧸', category: 'Psikoloji', stock: 25, pages: 256 },
    { id: 9, title: 'İnsan İnsana', authorId: 4, publisherId: 8, date: 19910101, price: 60.00, desc: 'İletişim sanatı.', emoji: '🤝', category: 'Psikoloji', stock: 30, pages: 232 },
    { id: 10, title: 'Simyacı', authorId: 8, publisherId: 2, date: 19880101, price: 55.00, desc: 'Hazinesini arayan çoban.', emoji: '⚗️', category: 'Roman', stock: 60, pages: 188 },
    { id: 11, title: 'Türklerin Tarihi', authorId: 6, publisherId: 4, date: 20150101, price: 90.00, desc: 'Orta Asya\'dan Avrupa\'ya.', emoji: '🛡️', category: 'Tarih', stock: 40, pages: 320 },
    { id: 12, title: 'Osmanlı\'yı Yeniden Keşfetmek', authorId: 6, publisherId: 4, date: 20060101, price: 82.00, desc: 'Osmanlı vizyonu.', emoji: '🕌', category: 'Tarih', stock: 35, pages: 280 },
    { id: 13, title: 'Suç ve Ceza', authorId: 9, publisherId: 3, date: 18660101, price: 145.00, desc: 'Raskolnikov\'un vicdanı.', emoji: '⚖️', category: 'Klasik', stock: 45, pages: 680 },
    { id: 14, title: 'Karamazov Kardeşler', authorId: 9, publisherId: 3, date: 18800101, price: 165.00, desc: 'Felsefi derinlik.', emoji: '👨‍👦‍👦', category: 'Klasik', stock: 22, pages: 840 },
    { id: 15, title: 'Yaşar Ne Yaşar Ne Yaşamaz', authorId: 5, publisherId: 5, date: 19770101, price: 52.00, desc: 'Bürokrasi mizahı.', emoji: '🤡', category: 'Mizah', stock: 50, pages: 300 },
    { id: 16, title: 'Beyoğlu Rapsodisi', authorId: 7, publisherId: 1, date: 20030101, price: 98.00, desc: 'Polisiye gerilim.', emoji: '🕵️', category: 'Polisiye', stock: 18, pages: 440 },
    { id: 17, title: 'Sefiller', authorId: 9, publisherId: 3, date: 18620101, price: 155.00, desc: 'Jean Valjean.', emoji: '🥖', category: 'Klasik', stock: 30, pages: 1200 },
    { id: 18, title: 'Küçük Prens', authorId: 10, publisherId: 2, date: 19430101, price: 40.00, desc: 'Büyükler için masal.', emoji: '👑', category: 'Klasik', stock: 200, pages: 96 },
    { id: 19, title: 'Çalıkuşu', authorId: 3, publisherId: 3, date: 19220101, price: 72.00, desc: 'Feride\'nin hikayesi.', emoji: '🐦', category: 'Roman', stock: 25, pages: 400 },
    { id: 20, title: 'Kuyucaklı Yusuf', authorId: 3, publisherId: 2, date: 19370101, price: 58.00, desc: 'Toplumsal bir dram.', emoji: '🚜', category: 'Roman', stock: 15, pages: 220 }
];

export const customers = [
    { id: 1, name: 'Ayşe Yılmaz', phone: '05321112233', addressId: 1 },
    { id: 2, name: 'Mehmet Demir', phone: '05332223344', addressId: 2 },
    { id: 3, name: 'Fatma Kaya', phone: '05423334455', addressId: 3 },
    { id: 4, name: 'Ali Öztürk', phone: '05554445566', addressId: 4 },
    { id: 5, name: 'Zeynep Arslan', phone: '05305556677', addressId: 5 },
    { id: 6, name: 'Emre Şahin', phone: '05316667788', addressId: 6 },
    { id: 7, name: 'Elif Çelik', phone: '05327778899', addressId: 7 },
    { id: 8, name: 'Burak Aydın', phone: '05338889900', addressId: 8 }
];

export const orders = [
    { id: 1001, customerId: 1, date: 20240401, status: 'T' },
    { id: 1002, customerId: 2, date: 20240405, status: 'K' },
    { id: 1003, customerId: 3, date: 20240410, status: 'H' },
    { id: 1004, customerId: 4, date: 20240412, status: 'T' },
    { id: 1005, customerId: 5, date: 20240415, status: 'K' },
    { id: 1006, customerId: 6, date: 20240418, status: 'H' },
    { id: 1007, customerId: 7, date: 20240420, status: 'T' },
    { id: 1008, customerId: 1, date: 20240421, status: 'H' },
    { id: 1009, customerId: 8, date: 20240422, status: 'K' }
];

export const orderItems = [
    { id: 1, orderId: 1001, bookId: 1, qty: 1, price: 95.50 },
    { id: 2, orderId: 1001, bookId: 18, qty: 2, price: 40.00 },
    { id: 3, orderId: 1002, bookId: 7, qty: 1, price: 45.00 },
    { id: 4, orderId: 1002, bookId: 3, qty: 1, price: 110.00 },
    { id: 5, orderId: 1003, bookId: 10, qty: 1, price: 55.00 },
    { id: 6, orderId: 1004, bookId: 13, qty: 1, price: 145.00 },
    { id: 7, orderId: 1005, bookId: 11, qty: 1, price: 90.00 },
    { id: 8, orderId: 1005, bookId: 12, qty: 1, price: 82.00 },
    { id: 9, orderId: 1006, bookId: 16, qty: 1, price: 98.00 },
    { id: 10, orderId: 1007, bookId: 4, qty: 3, price: 85.00 },
    { id: 11, orderId: 1008, bookId: 14, qty: 1, price: 165.00 },
    { id: 12, orderId: 1009, bookId: 20, qty: 1, price: 58.00 },
    { id: 13, orderId: 1001, bookId: 15, qty: 1, price: 52.00 }
];
