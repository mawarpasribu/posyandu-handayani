# SIM Posyandu Handayani

Sistem Informasi Manajemen Posyandu Handayani (web, HTML + CSS + JavaScript murni, tanpa instalasi).

## Cara menjalankan
Ekstrak zip, lalu buka `index.html` di browser (Chrome/Edge/Firefox).

## Struktur
- `index.html` : kerangka halaman
- `css/style.css` : tampilan (responsif + mode gelap)
- `js/app.js` : data contoh, logika peran, CRUD, status gizi, laporan

## Akun contoh (kata sandi = nama pengguna + 123)
| Peran | Pengguna | Kata sandi |
|---|---|---|
| Admin | admin | admin123 |
| Kader | kader | kader123 |
| Kepala Lingkungan | kepling | kepling123 |
| Orang Tua | siti, rina, budi, sari, lestari | siti123, rina123, ... |

## Hak akses
- Admin: tambah, edit, hapus (balita, jadwal, catatan, akun)
- Kader: tambah dan edit (tanpa hapus)
- Kepala Lingkungan: dashboard, jadwal, laporan (hanya lihat)
- Orang Tua: hanya data anaknya sendiri (fungsi `kids()` di js/app.js)

## Pembaruan
- Pencatatan memakai tanggal (bukan bulan); kalender bisa memilih tahun mendatang, laporan menampilkan bulan sampai 2 tahun ke depan
- Status gizi ditambah Obesitas
- Tombol Edit pada Catatan terbaru berfungsi (mengisi ulang form, lalu Simpan perubahan)
- Imunisasi: hanya satu pilihan per bulan
- Tambah akun Orang Tua bisa sekaligus mengisi nama anak (otomatis masuk data balita)

- Perbaikan imunisasi: pilihan yang sudah diberikan tampil redup dengan keterangan "(sudah diberikan)", kolom Imunisasi di tabel terisi, dan vaksin pada data lama otomatis dihubungkan ke catatan penimbangan
- Admin: menu Akun punya tombol "Reset ke data contoh" untuk memulihkan data contoh terbaru
- Tombol Edit pada Catatan terbaru sekarang membuka pop up "Edit catatan" (tanggal, berat, tinggi, imunisasi), tidak lagi mengarahkan ke form di atas
- Kolom Orang tua pada form balita kini berupa daftar pilihan (dropdown), bukan kolom ketik
- Daftar tombol "Akun contoh" di halaman masuk dihapus (login tetap memakai akun pada tabel di atas)

## Catatan
- Data disimpan di localStorage browser (belum memakai database/server).
- Perhitungan status gizi masih pendekatan sederhana; ganti dengan tabel z-score WHO/Kemenkes untuk penggunaan nyata.
- Ekspor laporan berupa CSV yang bisa dibuka di Excel.
