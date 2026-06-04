# Panduan Setup — Website Arvensis

Panduan singkat untuk dua hal yang paling sering diubah:

1. [Mengganti / menambah foto produk](#1-foto-produk)
2. [Menambah produk baru](#2-menambah-produk)

Semua data produk ada di **satu file**: `js/products.js`. Tidak perlu menyentuh
file HTML — halaman katalog, detail, dan menu otomatis ikut berubah.

> Tips: setiap habis mengedit, **refresh browser** (Ctrl/Cmd + Shift + R untuk
> hard refresh) agar perubahan langsung terlihat.

---

## 1. Foto Produk

### Langkah 1 — Siapkan file gambar

- Taruh file gambar di folder **`assets/`**.
- Format yang didukung: `.png`, `.jpg`, `.webp`.
- Saran: **PNG dengan background putih/transparan**, rasio kira-kira persegi
  (mis. 800×800 px). Gambar ditampilkan dengan mode "contain" (utuh, tidak
  terpotong), jadi seluruh alat tetap terlihat.
- Nama file boleh mengandung spasi (mis. `Atlas N7.png`), tapi lebih aman pakai
  tanda hubung: `atlas-n7.png`.

### Langkah 2 — Hubungkan ke produk

Buka `js/products.js`, cari produknya, lalu tambahkan baris **`image:`**.
Contoh (yang sudah terpasang):

```js
{
  id: "acclarix-lx3",
  title: "Acclarix LX3",
  category: "ultrasound",
  image: "assets/AcclarixLX3.png",   // <-- baris foto produk
  short: "...",
  description: "...",
  specs: [ ... ],
},
```

### Mengganti foto

Cukup ganti nilai di `image:` ke nama file yang baru, contoh:

```js
image: "assets/acclarix-lx3-baru.png",
```

### Menghapus foto (kembali ke ikon)

Hapus baris `image:` tersebut (atau beri komentar dengan `//` di depannya).
Jika sebuah produk **tidak punya** `image:`, sistem otomatis menampilkan
**ikon kategori** sebagai gantinya — jadi tidak akan pernah kosong.

> Penting: kalau nama file di `assets/` dan nilai `image:` **tidak sama persis**
> (termasuk huruf besar/kecil), gambar tidak muncul. Samakan ejaannya.

---

## 2. Menambah Produk

### Langkah 1 — Salin satu blok produk

Di `js/products.js`, di dalam daftar `PRODUCTS = [ ... ]`, salin satu blok
`{ ... }` yang sudah ada, lalu tempel dan ubah isinya.

Template kosong:

```js
{
  id: "kode-unik-produk",
  title: "Nama Produk",
  category: "ventilator",
  image: "assets/nama-file.png",        // opsional — boleh dihapus
  short: "Deskripsi singkat 1 kalimat untuk kartu katalog.",
  description: "Deskripsi lengkap untuk halaman detail produk. Boleh 2–4 kalimat menjelaskan fungsi dan keunggulan produk.",
  specs: [
    "Label: nilai",
    "Layar: 15.6\" Touch Screen",
    "Ukuran: 7 Fr",
  ],
  accent: "navy",
},
```

### Penjelasan tiap field

| Field         | Wajib | Keterangan |
|---------------|-------|------------|
| `id`          | Ya    | Kode unik, huruf kecil + tanda hubung. Dipakai di URL detail (`product-detail.html?id=...`). **Tidak boleh sama** dengan produk lain. |
| `title`       | Ya    | Nama produk yang tampil. |
| `category`    | Ya    | Harus salah satu ID kategori (lihat tabel di bawah). |
| `image`       | Tidak | Path ke foto. Jika dikosongkan/dihapus, dipakai ikon kategori. |
| `short`       | Ya    | 1 kalimat singkat untuk kartu di katalog. |
| `description` | Ya    | Penjelasan lengkap untuk halaman detail. |
| `specs`       | Ya    | Daftar spesifikasi. Format **`"Label: nilai"`**. 4 item pertama otomatis jadi kartu "Key Features" di halaman detail. |
| `accent`      | Tidak | `"navy"` atau `"mint"`. Hanya variasi kecil; aman dibiarkan `"navy"`. |

### Daftar ID kategori yang valid

Nilai `category:` **harus** salah satu dari ini:

| ID kategori             | Nama tampil             |
|-------------------------|-------------------------|
| `ultrasound`            | Diagnostic Ultrasound   |
| `ventilator`            | Medical Ventilator      |
| `anesthesia`            | Anesthesia Machine      |
| `monitoring`            | Patient Monitoring      |
| `obgyn`                 | Gynecology & Obstetrics |
| `hemodialysis-machine`  | Hemodialysis Machine    |
| `medical-consumables`   | Medical Consumables     |
| `surgical`              | Surgical Instrument     |
| `imaging`               | Imaging Systems         |

> Filter kategori, jumlah produk, dan menu dropdown "Products" akan menyesuaikan
> otomatis berdasarkan data ini.

### Langkah 2 — Cek koma & tanda kutip

- Pastikan setiap blok `{ ... }` diakhiri **koma** `,`.
- Jika di dalam teks ada tanda kutip ganda `"`, beri garis miring: `\"`.
  Contoh: `"Monitor 15.6\" Touch Screen"`.

### Langkah 3 — Simpan & refresh

Simpan file, lalu hard refresh browser. Produk baru otomatis muncul di katalog,
bisa difilter/dicari, punya halaman detailnya sendiri, dan ikut di menu.

---

## 3. Menambah Kategori Baru (opsional)

Jika butuh kategori yang belum ada:

1. Di `js/products.js`, tambah entri pada `CATEGORIES`:
   ```js
   const CATEGORIES = [
     // ...
     { id: "kategori-baru", name: "Nama Kategori Baru" },
   ];
   ```
2. (Opsional) Tambahkan ikon kategori di `js/icons.js` dengan key yang sama
   (`"kategori-baru"`). Jika tidak, produk tanpa foto akan tampil tanpa ikon.
3. Pakai `category: "kategori-baru"` pada produk.

---

## 4. Menjalankan Website Secara Lokal

Karena data dimuat lewat JavaScript, buka lewat **server lokal** (bukan
double-click file), agar semua fitur jalan:

```bash
# dari dalam folder proyek
python3 -m http.server 5500
```

Lalu buka di browser: `http://localhost:5500/index.html`

---

## Ringkasan Lokasi File

| Kebutuhan                    | File |
|------------------------------|------|
| Data produk (semua)          | `js/products.js` |
| Foto produk                  | folder `assets/` |
| Ikon per kategori            | `js/icons.js` |
| Warna, font, tampilan        | `css/style.css` |
| Info kontak & teks halaman   | `index.html`, `about.html`, `contact.html` |

Selesai. Untuk 90% kebutuhan sehari-hari, cukup edit `js/products.js` dan folder
`assets/`.
