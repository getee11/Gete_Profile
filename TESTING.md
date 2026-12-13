# Hasil pemeriksaan GETE. V5

Pengujian lokal pada 13 Desember 2026 menggunakan Chrome headless melalui Playwright dan build produksi. Perintah ada di README. Pratinjau untuk sesi ini berjalan di http://127.0.0.1:4185/. Tidak ada publikasi eksternal.

## Perbaikan visual

1. Chrome semula memiliki adapter WebGPU dan kanvas yang benar ukurannya. Renderer dari cache Vite meminta ShaderSource v2 dan menolak WGSL. Setelah optimasi ulang dependensi, komponen lokal vgpu 0.3.1 menghasilkan serpihan. Frame dari komponen tersimpan di [shards.png](review/shards.png). Teks diam diberi batas bawah dan sumbu variabel yang sesuai. Foto memakai kontur dari foto pertama.
2. Pemeriksaan awal menemukan titik judul terpisah, ikon proyek di luar tombol, kontras label profil kurang, dan alt galeri yang berulang. Selektor CSS, kontras, label dan pengaturan gerak diperbaiki. Indeks navigasi kini menyertakan nomor yang tampak dalam nama aksesibelnya. Teks pada tablet dipersempit agar tidak menutupi wajah.
3. Pengujian perangkat lunak menunjukkan penurunan respons saat WebGPU berjalan. Resolusi adaptif dan rekaman offline dari shader yang sama ditambahkan. Berkas ikon dipindahkan ke sprite agar ukuran JavaScript awal berkurang.

## Tata letak dan interaksi

| Lebar CSS | Bahasa | Hasil |
|---|---|---|
| 390 | ID dan EN | Tidak ada luapan horizontal. [Tampilan seluler](review/id-390.jpg), [halaman lengkap](review/full-390.jpg), [detail](review/mobile-project.png), [galeri](review/mobile-gallery.jpg) |
| 768 | ID dan EN | Tidak ada luapan horizontal. [Tablet](review/id-768.jpg) |
| 1024 | ID dan EN | Tidak ada luapan horizontal. [Laptop](review/id-1024.jpg) |
| 1440 | ID dan EN | Tidak ada luapan horizontal. [Pembuka](review/desktop.png), [halaman lengkap](review/full-1440.jpg) |
| 1920 | ID dan EN | Tidak ada luapan horizontal |

Tangkapan panjang pertama dari Chrome mengulang bagian atas. Berkas full-1440 dan full-390 disusun dari tangkapan berurutan dengan pengurangan gerak, header hanya pada bagian pertama dan tahun melekat dinonaktifkan saat perekaman. Keadaan interaktif diperiksa secara terpisah.

- npm test lulus untuk batas hari ulang tahun dan tahun baru di Asia/Makassar, kesesuaian struktur locale, serta keberadaan 13 aset foto.
- Menu bab, tautan profil, panel minat, tahun aktif PKKMB, filter teknologi dengan panah, tautan teknologi ke proyek, dialog karya, Escape, perubahan teks dan bobot, revisi agen, filter perjalanan, perpindahan gambar dengan panah, persistensi bahasa, jeda dan kembali ke atas diuji di Chrome. Tidak ada pageerror pada jalur tersebut.
- Axe tidak melaporkan pelanggaran di halaman EN 1440 dan ID 390 dengan pengurangan gerak, serta menu, detail dan galeri pada lebar 390. Pemeriksaan otomatis tidak mencakup semua keadaan. Pembaca layar, perangkat sentuh fisik, Safari dan Firefox belum diuji.
- npm run build berhasil. Peringatan bundler tentang direktif use client dari pustaka UI masih ada. npm audit --omit=dev melaporkan nol kerentanan saat diuji.

## Pengukuran

JS utama sekitar 169 kB gzip. Modul Aero Shards dimuat terpisah sekitar 63 kB gzip. Foto bersama sekitar 3,9 MB dengan pemuatan malas setelah potret pembuka. Font Signature 326.404 byte sama persis dengan Latin Full dari paket Roboto Flex berdasarkan checksum. Pada pengujian pointer, huruf pertama berubah dari wght 540 dan wdth 65 menjadi wght 916 dan wdth 127.

Sampel awal SwiftShader 1440 × 900 menghasilkan median selang requestAnimationFrame sekitar 450 ms dari lima pengamatan selama sekitar 1,8 detik. Hasil ini menunjukkan biaya rendering perangkat lunak. Batas resolusi diturunkan dalam dua tahap ketika frame lambat berturut-turut. Pada batas terendah, episode yang terus melampaui 75 ms dapat mengalihkan efek ke video. Pada uji terakhir, Chrome berpindah ke rekaman. Dari 107 pengamatan dalam sekitar 1,8 detik, selang callback median 16,7 ms dan persentil ke-95 16,8 ms. Ini mengukur respons halaman setelah perpindahan, bukan kecepatan shader atau jumlah frame video.

Tanpa WebGPU, rekaman VP9 960 × 600 berdurasi 10 detik (sekitar 1,8 MB) terpantau berjalan tanpa suara lalu berhenti ketika di luar layar. Dalam mode pengurangan gerak tidak ada video atau kanvas aktif. Poster WebP berasal dari render asli dan juga dipakai di bagian kontak. Lihat [tampilan cadangan](review/fallback.jpg). Pengujian ulang jalur ini menggunakan node tests/fallback.mjs.

Hasil ini khusus lingkungan uji, tanpa jaminan frame rate atau skor perangkat pengguna. Belum ada data penggunaan nyata. Akses 21st.dev ditolak dengan HTTP 401. Materi yang belum tersedia tercatat dalam [CONTENT_REQUIRED.md](CONTENT_REQUIRED.md).
