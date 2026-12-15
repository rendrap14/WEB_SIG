# SIG KENDAL - Sistem Informasi Geografis Kabupaten Kendal

## Tentang Project

SIG KENDAL adalah sebuah Sistem Informasi Geografis terpadu untuk Kabupaten Kendal, Jawa Tengah. Platform ini menyediakan data spasial dan peta tematik yang dapat diakses secara online untuk mendukung pengambilan keputusan, perencanaan wilayah, dan pembangunan daerah.

## Halaman Utama

- **Beranda** (`index.html`) - Halaman utama dengan carousel, statistik, dan pratinjau peta
- **Peta** (`maps.html`) - Halaman overview dengan pratinjau semua peta tematik
- **Kepadatan** (`kepadatan.html`) - Peta kepadatan penduduk Kabupaten Kendal
- **Luas Wilayah** (`luas-wilayah.html`) - Peta administrasi dan batas wilayah
- **Penduduk** (`penduduk.html`) - Peta distribusi demografis penduduk
- **Industri** (`industri.html`) - Peta industri manufaktur dan distribusi
- **Tentang** (`tentang.html`) - Informasi tentang SIG KENDAL

## Fitur Utama

### Peta Tematik yang Tersedia
1. **Peta Kepadatan Penduduk** - Visualisasi kepadatan penduduk berdasarkan klasifikasi wilayah
2. **Peta Luas Wilayah** - Peta administrasi dan luas wilayah Kabupaten Kendal
3. **Peta Penduduk** - Distribusi dan demografi penduduk
4. **Peta Industri Manufaktur** - Lokasi dan konsentrasi unit industri

### Fitur SIG KENDAL
- Visualisasi interaktif melalui iframe
- Update rutin data spasial
- Akses publik yang mudah
- Download data dalam format CSV dan Shapefile
- Desain responsif dan modern

## Teknologi

### Front-end
- HTML5 dengan semantic markup
- CSS3 dengan responsive design
- Bootstrap 5 untuk grid system
- jQuery untuk interaksi
- Owl Carousel untuk carousel
- WOW.js untuk animasi

### Maps Integration
- iframe untuk semua peta GIS
- HTML5 embedded maps dari `D:\SIG KENDAL\maps web`
- Leaflet.js dan qgis2web di peta backend

### Desain
- Gradien kustom (ungu-biru)
- Kartifikasi animasi hover
- Responsif untuk mobile dan desktop
- Font yang dioptimalkan (Inter, Edu TAS Beginner, Jost)

## Struktur Direktori

```
/
├── index.html              # Halaman utama
├── maps.html              # Halaman overview peta
├── kepadatan.html         # Peta kepadatan penduduk
├── luas-wilayah.html       # Peta luas wilayah
├── penduduk.html          # Peta penduduk
├── industri.html          # Peta industri manufaktur
├── tentang.html           # Halaman tentang
├── css/
│   ├── bootstrap.min.css # Bootstrap
│   └── style.css         # Custom styles
├── js/
│   └── main.js           # Custom JavaScript
├── img/                   # Gambar dan assets
│   ├── about-1.jpg
│   ├── about-2.jpg
│   └── [other images...]
└── README.md              # Dokumentasi ini
```

## Integrasi Peta

Semua peta menggunakan iframe untuk mengakses direktori `D:\SIG KENDAL\maps web` yang berisi:

- `kepadatan/index.html` - Peta kepadatan penduduk
- `luas wilayah/index.html` - Peta luas wilayah
- `penduduk/index.html` - Peta penduduk
- `map industri/index.html` - Peta industri manufaktur

Setiap peta memiliki:
- Desain responsif
- Animasi hover
- Efek transisi
- Navigasi yang mudah

## Dashboard Statistik

Halaman beranda menampilkan statistik penting:
- Total penduduk: 395,000
- Desa/Kecamatan: 1,847
- Unit industri: 850
- Luas wilayah: 580 km²

## Konten

### Kepadatan Penduduk
- Klasifikasi 5 tingkat kepadatan
- Data terbaru tahun 2024
- Akurat hingga tingkat desa

### Luas Wilayah
- Total luas 580 km²
- 85% daratan, 15% perairan
- Akurat hingga batas administrasi

### Penduduk
- Distribusi berdasarkan umur dan jenis kelamin
- Statistik demografis lengkap
- Data terbaru

### Industri Manufaktur
- 850 unit industri terdaftar
- 5 klasifikasi industri utama
- Lokasi yang terstruktur

## Contact

- Email: carendraaldi@gmail.com
- Telepon: +62 812-9024-9319
- Website: https://sigkendal.kendal.go.id
- Alamat: Jl. Raya Kendal No. 1, Kabupaten Kendal, Jawa Tengah

## Pengembangan

Proyek ini dikembangkan dengan mengikuti prinsip-prinsip anti-slop:
- Desain yang bersih dan profesional
- Komposisi yang terstruktur
- Animasi yang bertujuan
- Transisi yang halus
- Font dan warna yang konsisten

## Catatan Teknis

1. Semua peta menggunakan iframe untuk keamanan dan kinerja
2. CSS yang dioptimalkan untuk pemuatan cepat
3. JavaScript untuk interaksi pengguna dan animasi
4. Responsive design untuk semua perangkat
5. Aksesibilitas dengan ARIA dan fokus keyboard

## Update di Masa Depan

- Tambah peta tematik baru
- Implementasi filter dan pencarian
- Tambah fitur geolocation
- Integrasi dengan OpenStreetMap
- Tambah layanan web GIS

---

*Project ini dibuat sebagai Sistem Informasi Geografis untuk Kabupaten Kendal, menyediakan data spasial yang dapat diakses publik untuk mendukung perencanaan wilayah dan pembangunan daerah.*