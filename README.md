# HAEBAH POS & ERP — Sistem Kasir & Manajemen Toko

Aplikasi kasir berbasis web (POS) & ERP ringan untuk **Haebah Official Store** (*Wear Your Dignity*) dengan standar akuntansi **PSAK EMKM** dan kontrol akses berbasis peran (**Owner** & **Karyawan/Kasir**).

## Fitur Utama (v2.1 Pro UI/UX)

- **Tampilan Premium Khas Haebah + Dark/Light Mode**: Tema *Cream Boutique* (terang) & *Espresso Gold* (gelap), tipografi *Plus Jakarta Sans* & *Playfair Display*, serta grafik yang otomatis menyesuaikan tema.
- **Foto Produk & Visual Kategori Butik**: Mendukung upload foto produk langsung dari HP/laptop (otomatis terkompres ringan), URL foto, atau ilustrasi SVG kategori butik otomatis.
- **Optimal di HP/Tablet & Laptop/PC**: Navigasi bawah khusus HP (*Mobile Bottom Navigation*), *Floating Cart Bar* + *Bottom Sheet Drawer Keranjang* di HP/tablet, split-screen kasir di desktop, toggle katalog Kartu Foto vs List Kompak, serta pintasan keyboard `/` untuk cari produk.
- **Kasir POS & Hitung Cepat**: Mendukung 3 tier harga (**Eceran**, **Reseller**, **Grosir/Kodian**), tombol tambah cepat (`+1`, `+5`, `+1 Kodi`), metode pembayaran (Tunai, QRIS, Transfer Bank, COD Marketplace), hitung kembalian otomatis, dan cetak/salin struk.
- **Rekap Per Harga (Price-Bucket Recap)**: Mengelompokkan penjualan secara otomatis berdasarkan kategori & harga satuan (misal Peci 25k, 30k, dst.), plus kalkulator hitung cepat input kilat & ekspor CSV.
- **Riwayat Transaksi & Shift Kasir**: Memantau setoran tunai vs non-tunai, cetak ulang struk, dan ekspor riwayat CSV.
- **Stok & Buku Barang Keluar/Masuk**: Pemantauan stok real-time, peringatan batas minimum stok (*Reorder Point / ROP*), serta log mutasi barang masuk/keluar.
- **Dashboard Eksekutif (Khusus Owner)**: Ringkasan Omzet, Laba Kotor, Laba Bersih, estimasi PPh Final UMKM 0,5% (PP 55/2022), serta grafik interaktif (Chart.js).
- **Master Produk & 3 Tier Harga (Khusus Owner)**: Kelola SKU, HPP (Modal), Harga Eceran, Reseller, dan Grosir.
- **Akuntansi ERP PSAK EMKM (Khusus Owner)**: Jurnal Umum *Double-Entry* otomatis setiap transaksi & restock, catat beban operasional, Laporan Laba Rugi, Neraca Ringkas, dan ekspor Jurnal CSV.
- **Penyimpanan Lokal**: Data tersimpan otomatis di `localStorage` perangkat dan dapat dipasang ke layar utama HP (*Add to Home Screen* / PWA).

## PIN Akses Demo

| Peran | PIN Demo | Hak Akses |
| --- | --- | --- |
| **Owner / Pemilik** | `1234` | Akses penuh (POS, HPP, Master Produk, Dashboard, Akuntansi ERP) |
| **Karyawan / Kasir** | `0000` | Operasional toko (Kasir POS, Rekap Harga, Riwayat Struk, Cek Stok tanpa HPP) |

## Menjalankan Secara Lokal

Cukup buka `index.html` di browser atau jalankan server statis lokal:

```bash
npx serve .
```

## Deploy ke Vercel

Proyek ini sudah dilengkapi `vercel.json` dan `manifest.json` sehingga siap langsung di-deploy melalui GitHub + Vercel atau lewat Vercel CLI:

```bash
vercel --prod
```
