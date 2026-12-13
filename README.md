# GETE. · Quiet Intelligence V5

Situs personal Gt. Muhammad Luthfi Kamil dengan React, Vite, React Bits, GSAP, ScrollTrigger dan Motion. Tidak memerlukan kunci API, server AI, atau layanan pelacakan.

## Menjalankan situs

Gunakan Node 22.23 atau versi kompatibel dengan Vite 8. Jalankan dari direktori proyek.

```sh
npm ci
npm run dev
```

Untuk pemeriksaan produksi jalankan perintah berikut. Gunakan terminal terpisah untuk dua perintah terakhir ketika server preview sudah berjalan. Pengujian peramban membutuhkan Chrome dan ImageMagick 7.

```sh
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4185
npm run check:browser
npm run check:layout
```

BASE dapat menunjuk ke alamat preview lain. Hasil build ada di dist dan mengasumsikan akses dari root domain. Gunakan HTTPS atau localhost agar WebGPU tersedia di peramban yang mendukungnya. Jika cache Vite masih berisi dependensi lama, hentikan server dev lalu jalankan `npm run dev -- --force`. Jangan publikasikan folder review sebagai bagian dari situs.

## Konten dan navigasi

- `src/data.js` menyimpan data pribadi, tautan sosial, daftar bab, foto, teknologi dan repositori. Usia dan tahun mengikuti zona waktu Asia/Makassar.
- `src/locales/en.json` dan `src/locales/id.json` menyimpan teks berpasangan. Pertahankan urutan larik saat mengedit. Parameter `?lang=id` atau `?lang=en` mengalahkan preferensi lokal. Tautan lama #top, #about dan #work tetap berlaku.
- `src/Opening.jsx` mengelola navigasi, potret dan renderer. `src/Story.jsx` berisi profil, minat, lini masa, galeri dan penutup. `src/Studio.jsx` berisi teknologi, karya dan eksperimen. `src/shared.jsx` menyediakan dialog, tombol serta filter. `src/useStory.js` mengelola animasi gulir.
- `public/photos` memuat salinan 13 foto. Nomor foto mengacu ke urutan lampiran. Alt dan keterangan mengikuti posisi di larik captions. Gunakan `public/licenses` untuk meninjau atribusi ikon dan lisensi font. Cocokkan ID pada marks.svg dengan src/marks.json.
- Daftar bab dan dialog bisa digunakan dengan keyboard. Tab untuk berpindah, Enter untuk memilih, panah untuk filter serta isi dialog dan Escape untuk menutup. Galeri mendukung geser mendatar.

## Dasar pemilihan proyek

Pemeriksaan repositori publik dilakukan dengan membaca kode, manifes dependensi, README yang tersedia, dan jalur aset. Aplikasi eksternal tidak dijalankan. Proyek yang ditampilkan mewakili tujuan dan alat berbeda. Tidak ada klaim hasil uji pengguna, kepemilikan tunggal atau status produksi.

| Proyek | Bukti |
|---|---|
| QuickBite | [Laporan Streamlit](https://github.com/getee11/quickbite-dashboard-uas/tree/main/pages), requirements.txt, README dan docker-compose.yml |
| Maxim UI | [Layar Android](https://github.com/getee11/MAXIM_NEW_UI/tree/main/app/src/main/java/com/example/maxim_project/ui/screens) dan app/build.gradle.kts |
| Helpdesk IT Campus | [Rute tiket](https://github.com/getee11/helpdesk-it-campus/blob/main/routes/web.php), TicketController, composer.json dan package.json |
| UAS-INSIS | [Kalender dan persetujuan](https://github.com/Fadhil1123/UAS-INSIS/blob/main/routes/web.php), composer.json dan package.json. Proyek tim |
| Nusantara Carbon | [Komponen dasbor](https://github.com/getee11/Dashboard_Nusantara_Carbon/blob/main/src/App.tsx), src/data.ts dan package.json. Data ilustratif |

Revisi yang diperiksa pada cabang main adalah dd7bab0a, ba631de, c7ba5de, cdd9926 dan ec328a3 sesuai urutan tabel. Tautan di situs mengarah ke cabang aktif sehingga isinya dapat berubah.

## Catatan teknis

Versi vgpu 0.3.1 menggunakan shader WGSL bawaan komponen. Override npm untuk @modelcontextprotocol/server 2.5.0 mengatasi temuan audit pada dependensi transitif alat pengembang. Situs tidak menjalankan server MCP. Tinjau kembali override saat menaikkan versi vgpu.

Lihat [desain](DESIGN.md), [inventaris](COMPONENTS.md), [materi](CONTENT_REQUIRED.md) dan [hasil uji](TESTING.md).
