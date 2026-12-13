# Inventaris komponen V5

## React Bits

Dua implementasi lokal ditemukan di src/components. Sumber upstream menggunakan varian TypeScript dan CSS standar.

| Sumber lokal dan asal | Bab dan fungsi | Penyesuaian desktop | Alternatif seluler | Biaya dan siklus hidup |
|---|---|---|---|---|
| src/components/AeroShards.tsx dan AeroShards.css, [React Bits](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default/Backgrounds/AeroShards) | 01, cahaya dan ruang di sekitar potret. 11 memakai frame yang direkam | WebGPU vgpu, glass, kanan, 940 serpihan, ukuran 1,6, biru es dan elektrik, DPR maks. 0,95 | 360 serpihan, ukuran 1,85, DPR maks. 1 | Impor dinamis. Satu kanvas. Observer menghentikan loop di luar layar. Resolusi menurun setelah beberapa frame lambat, dapat beralih ke WebM. GPU, RAF dan listener dibersihkan saat pelepasan |
| src/components/TextPressure.tsx, [React Bits](https://github.com/DavidHDev/react-bits/tree/main/src/ts-default/TextAnimations/TextPressure) | 01, nama LUTHFI | Roboto Flex, lebar dan bobot dibatasi, smoothing 0,19, satu judul utama tetap semantik | Sentuhan, riak dan gelombang lambat | Mengukur enam huruf. Loop berhenti di luar layar. Teks statis pada mode jeda |

Tidak ditemukan salinan lokal Split Text, Blur Text, Scroll Reveal, Scroll Float, Scroll Velocity, Variable Proximity, Gradual Blur, Magnet, Animated Content, Circular Text, Image Trail, Pixel Transition, Scroll Stack, Chroma Grid, Flowing Menu, Decrypted Text dan Shiny Text. Pencarian gratis 21st CLI mengembalikan HTTP 401. Tidak ada impor dari layanan itu.

## Implementasi proyek

| Sumber | Bab dan fungsi | Desktop | Seluler | Kinerja |
|---|---|---|---|---|
| src/Opening.jsx dan src/style.css | 00–01, indeks dan pembuka | Navigasi tetap, parallax dan potret terpotong memakai klip SVG | Indeks dialog, potret di atas teks | Monogram per sesi. Video VP9 bisu sepuluh detik dirender dari 100 frame asli maju dan mundur. Berhenti di luar layar |
| src/Story.jsx dan src/useStory.js | 02–04, profil dan pengalaman | Bidang minat meluas dan tahun melekat | Panel vertikal dan jalur tahun horizontal | Foto dimuat malas, GSAP context dibersihkan |
| src/Studio.jsx dan public/marks.svg | 05–07, teknologi, karya dan eksperimen | Kategori, diagram SVG, pengaturan huruf dan simulasi tinjauan | Kontrol bertumpuk, dialog dapat digulir | Simulasi deterministik tanpa inferensi. Satu sprite Simple Icons dan label teks untuk konsep tanpa ikon |
| src/shared.jsx | Tombol magnet, filter, dialog | Pointer, fokus, tombol panah dan Escape | Ketuk dan usap pada dialog | Dialog native mengunci fokus, pemicu menerima fokus kembali |
| src/Story.jsx dan src/style.css | 08–11, galeri, briket, catatan dan kontak | Galeri asimetris, transformasi 3D, animasi kata | Komposisi foto satu atau dua kolom, ilustrasi di bawah teks | Foto asli WebP, balok CSS, tanpa kanvas kedua |

Ikon navigasi berasal dari lucide-react. Berkas public/licenses/logos.txt mencatat sumber setiap tanda teknologi dan lisensi atau panduan merek yang tersedia melalui Simple Icons. Hak merek tetap pada masing-masing pemilik.

Lisensi upstream React Bits disertakan di public/licenses/react-bits.md dan lisensi Lucide di public/licenses/lucide-react.txt.
