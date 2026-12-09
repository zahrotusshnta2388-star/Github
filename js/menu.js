(() => {
/* =========================================
   1. DATA MENU ASLI E-CAFE
========================================= */

const RAW_MENU = {
    "Ramen|Ramen": [
        ["Spicy Ramen", 18, 24],
        ["Shoyu Ramen", 18, 22],
        ["Shio Ramen", 18, 20],
        ["Creamy Paitan Ramen", 22, 6],
        ["Spicy Chicken Feet", 12]
    ],

    "Yakitori|Yakitori": [
        ["Tare Tori", 13, 30],
        ["Spicy Tori", 13],
        ["Nori Tori", 13]
    ],

    "Makanan|Main Course": [
        ["Curry Katsu", 20],
        ["Katsu Volcano", 16],
        ["Katsu Garlic Spicy", 16],
        ["Karage Original", 16],
        ["Karage Volcano", 16],
        ["Karage Garlic Spicy", 16],
        ["Karage Barbeque", 16],
        ["Ayam Bakar Pedas", 14],
        ["Nasi Nori", 5],
        ["Chicken Saus Katsudon", 18],
        ["Katsu Original", 16]
    ],

    "Paket Hemat|Paket Hemat": [
        ["Paket 1", 22, 0, "Ramen Shio / Shoyu / Spicy + Squash"],
        ["Paket 2", 18, 0, "Nasi Ayam Bakar + Squash"],
        ["Paket 3", 14, 0, "Nasi Ayam Serundeng + Es Teh"],
        ["Paket Combo", 70, 0, "2 Porsi Ramen + 2 Ice Coffee + 2 Ice Cream"]
    ],

    "Makanan|Snack": [
        ["Cireng", 12],
        ["Mix Platter", 12],
        ["Tempe Selimut", 12],
        ["French Fries", 12]
    ],

    "Makanan|Lainnya": [
        ["Milky Pudding", 15],
        ["Choco Pudding", 15],
        ["Skin Karage", 13]
    ],

    "Coffee Menu|Coffee Menu": [
        ["Espresso", 18],
        ["Lungo", 18],
        ["Cafe Latte", 18, 42],
        ["Americano", 18],
        ["Cappuccino", 18],
        ["Macchiato", 18]
    ],

    "Coffee Menu|Oriental Menu Filter": [
        ["Arabika + Honey", 18],
        ["Arabika + Pine + Brown Sugar", 18],
        ["Arabika + Caramel", 18],
        ["Arabika + Vanilla", 18],
        ["Arabika + Hazelnut", 18],
        ["Arabika", 20]
    ],

    "Coffee Menu|Ice Coffee": [
        ["Matcha Coffee", 13],
        ["Vanilla Coffee", 13],
        ["Vanila Mocha", 13],
        ["Caramel Coffee", 13],
        ["Hazelnut Coffee", 13],
        ["Taro Coffee", 13],
        ["Avocado Coffee", 13]
    ],

    "Drink Menu|Squash": [
        ["Lychee Squash", 8],
        ["Pine Squash", 8],
        ["Strawberry Squash", 8],
        ["Passion Fruit Squash", 8]
    ],

    "Drink Menu|Mojito": [
        ["Lychee Mojito", 15],
        ["Strawberry Mojito", 15]
    ],

    "Drink Menu|Choco Based": [
        ["Choco Macaroon", 15],
        ["Choco Caramel", 15],
        ["Choco Vanilla", 15],
        ["Choco Hazelnut", 15]
    ],

    "Drink Menu|Matcha Based": [
        ["Matcha Original", 15],
        ["Matcha Milk", 15],
        ["Matcha Strawberry", 15]
    ]
};

const navToggle = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.navigation');

if (!document.body.classList.contains('one-page') && navToggle && navigation) {
    navToggle.addEventListener('click', () => {
        const opened = navigation.classList.toggle('open');

        navToggle.setAttribute('aria-expanded', String(opened));
        navToggle.textContent = opened ? '×' : '☰';
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.textContent = '☰';
        });
    });
}

if (!document.body.classList.contains('one-page')) {
    document.querySelectorAll('[data-year]').forEach(item => {
        item.textContent = new Date().getFullYear();
    });
}


/* =========================================
   2. FUNGSI NAMA FOTO OTOMATIS
   FORMAT: nama_menu.jpg
========================================= */

const MENU_IMAGE_OVERRIDES = {
    'Avocado Coffee': 'matcha_coffee.jpg',
    'Choco Pudding': 'milky_pudding.jpg',
    'Karage Volcano': 'karage_garlic_spicy.jpg',
    'Karage Barbeque': 'karage_original.jpg',
    'Mix Platter': 'skin_karage.jpg',
    'Nasi Nori': 'katsu_original.jpg',
    'Tempe Selimut': 'cireng.jpg',
    'Shio Ramen': 'Shio_Ramen.jpg',
    'Tare Tori': 'Tare_Tori.jpg'
};

function getMenuImage(nama) {
    const imageOverride = MENU_IMAGE_OVERRIDES[nama];

    if (imageOverride) {
        return `images/menu/${imageOverride}`;
    }

    const namaFile = nama
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '');

    return `images/menu/${namaFile}.jpg`;

}


/* =========================================
   3. MENGUBAH RAW_MENU MENJADI DATA MENU
========================================= */

const menuData = [];
let revealObserver = null;

Object.entries(RAW_MENU).forEach(([key, items]) => {

    const [kategori, subkategori] = key.split('|');

    items.forEach(item => {

        const nama = item[0];
        const harga = item[1];
        const stok = item[2] ?? 0;
        const deskripsi = item[3] ?? '';

        const kategoriUtama =
            kategori === 'Ramen' ||
            kategori === 'Yakitori' ||
            kategori === 'Makanan' ||
            kategori === 'Paket Hemat'
                ? 'makanan'
                : 'minuman';

        menuData.push({
            nama,
            harga,
            stok,
            deskripsi,
            kategori: kategoriUtama,
            subkategori,
            gambar: getMenuImage(nama)
        });

    });

});


/* =========================================
   4. MEMBUAT KARTU MENU OTOMATIS
========================================= */

function tampilkanMenu(data) {

    const menuGrid = document.querySelector('#menuGrid');

    if (!menuGrid) return;

    if (revealObserver) {
        menuGrid.querySelectorAll('.food-card').forEach(card => {
            revealObserver.unobserve(card);
        });
    }

    menuGrid.innerHTML = '';

    if (data.length === 0) {

        const kataKunci = menuSearch
            ? menuSearch.value.trim()
            : '';

        const notice = document.createElement('p');
        notice.className = 'notice menu-no-results';
        notice.textContent = kataKunci
            ? `Menu "${kataKunci}" tidak ditemukan.`
            : 'Menu belum tersedia.';

        menuGrid.appendChild(notice);

        return;

    }

    data.forEach(menu => {

        const card = document.createElement('article');

        card.className = 'food-card';

        card.dataset.category = menu.kategori;


        // Foto menu
        const img = document.createElement('img');

        img.src = menu.gambar;

        img.alt = menu.nama;

        img.loading = 'lazy';
        img.decoding = 'async';

        img.onerror = function () {

            this.onerror = null;

            this.src = menu.kategori === 'makanan'
                ? 'images/menu/paket_combo.jpg'
                : 'images/menu/matcha_strawberry.jpg';

        };


        // Isi kartu
        const content = document.createElement('div');

        const category = document.createElement('span');

        category.textContent = menu.subkategori;


        const title = document.createElement('h3');

        title.textContent = menu.nama;

        const price = document.createElement('strong');

        price.className = 'food-price';

        price.textContent = `Rp ${menu.harga}.000`;


        const description = document.createElement('p');

        description.textContent = menu.deskripsi ||
            `Pilihan ${menu.subkategori} dari E-Cafe Engineering.`;


        // Menggabungkan elemen
        content.append(category, title, price, description);

        card.append(img, content);

        menuGrid.appendChild(card);

        if (revealObserver) {
            card.classList.add('scroll-reveal');
            revealObserver.observe(card);
        }

    });

}


/* =========================================
   5. FILTER KATEGORI MENU
========================================= */

const filterButtons = document.querySelectorAll('[data-filter]');
const menuSearch = document.querySelector('#menuSearch');
let kategoriAktif = 'all';

function filterMenu() {

    const kataKunci = menuSearch
        ? menuSearch.value.trim().toLowerCase()
        : '';

    const hasil = menuData.filter(menu => {

        const sesuaiKategori =
            kategoriAktif === 'all' ||
            menu.kategori === kategoriAktif;

        const teksMenu = [
            menu.nama,
            menu.subkategori,
            menu.deskripsi,
            menu.kategori
        ].join(' ').toLowerCase();

        const sesuaiPencarian =
            kataKunci === '' ||
            teksMenu.includes(kataKunci);

        return sesuaiKategori && sesuaiPencarian;

    });

    tampilkanMenu(hasil);

}

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        kategoriAktif = button.dataset.filter;

        filterButtons.forEach(item => {

            item.classList.toggle('active', item === button);

        });

        filterMenu();

    });

});

if (menuSearch) {

    menuSearch.addEventListener('input', filterMenu);

}


/* =========================================
   6. TAMPILKAN SEMUA MENU SAAT HALAMAN DIBUKA
========================================= */

tampilkanMenu(menuData);

const menuRevealElements = document.querySelectorAll(
    '.page-heading-copy, .menu-category-note, .section-heading, .menu-controls, ' +
    '.section > .notice'
);

if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            } else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.15
    });

    menuRevealElements.forEach(element => element.classList.add('scroll-reveal'));
    menuRevealElements.forEach(element => revealObserver.observe(element));
    document.querySelectorAll('#menuGrid .food-card').forEach(card => {
        card.classList.add('scroll-reveal');
        revealObserver.observe(card);
    });
} else {
    menuRevealElements.forEach(element => element.classList.add('is-visible'));
}
})();