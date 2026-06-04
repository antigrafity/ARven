# Panduan Style — Website Arvensis

Semua perubahan tampilan dilakukan di **`css/style.css`**.
Cari nama class-nya (Ctrl/Cmd + F), lalu ubah nilainya.
Setelah simpan, hard refresh browser: **Cmd + Shift + R**.

---

## 1. Teks Hero (Judul Besar Homepage)

> "Teknologi medis *presisi & tepercaya* untuk Indonesia."

```css
/* Cari: .xhero__title */
.xhero__title {
  font-size: clamp(2.7rem, 9vw, 7rem);  /* ganti angka ini */
}
```

`clamp(min, preferred, max)`:
- **min** = ukuran terkecil (di HP)
- **preferred** = ukuran relatif layar (`vw` = % lebar layar)
- **max** = ukuran terbesar (di desktop)

Contoh lebih kecil:
```css
font-size: clamp(2rem, 6vw, 5rem);
```
Contoh lebih besar:
```css
font-size: clamp(3rem, 11vw, 9rem);
```

---

## 2. Teks Deskripsi Singkat Hero

> "Distributor alat kesehatan menyeluruh..."

```css
/* Cari: .xhero__lead */
.xhero__lead {
  font-size: clamp(1rem, 1.4vw, 1.18rem);
}
```

---

## 3. Judul Section (H2 di semua halaman)

> "Lini produk kami", "Tentang produk", dll.

```css
/* Cari: .section-title */
.section-title {
  font-size: clamp(1.8rem, 3.4vw, 2.8rem);
}
```

---

## 4. Judul Halaman Detail Produk (H1)

> "Acclarix LX3", "Holter System SE-2003A", dll.

```css
/* Cari: .detail h1  atau  .pd-hero h1 */
/* Ini diatur lewat: */
h1 {
  font-size: clamp(1.9rem, 3.6vw, 2.9rem);
}
```

Kalau mau ubah HANYA di halaman detail:
```css
/* Cari: .pd-hero__info h1 */
.pd-hero__info h1 {
  font-size: clamp(1.6rem, 3vw, 2.4rem);
}
```

---

## 5. Judul Worklist / Lini Produk

> "Lini produk kami" (di homepage section besar)

```css
/* Cari: .worklist-title */
.worklist-title {
  font-size: clamp(1.6rem, 3vw, 2.4rem);
}
```

---

## 6. Nama Produk di Baris Worklist

> "Diagnostic Ultrasound", "Medical Ventilator", dst.

```css
/* Cari: .wrow__name */
.wrow__name {
  font-size: clamp(1.25rem, 2.4vw, 1.9rem);
}
```

---

## 7. Teks Statement Homepage

> "Sejak 2020, Arvensis Solusi Indonesia hadir..."

```css
/* Cari: .statement__lead */
.statement__lead {
  font-size: clamp(1.5rem, 3.6vw, 2.9rem);
}
```

---

## 8. Teks Body / Deskripsi Umum

Semua paragraf `<p>` di seluruh halaman.

```css
/* Cari: body */
body {
  font-size: 16px;  /* ubah angka ini, misal 15px atau 17px */
}
```

---

## 9. Teks di Kartu Produk (Katalog)

```css
/* Judul kartu */
/* Cari: .p-card__body h3 */
.p-card__body h3 {
  font-size: 1.08rem;
}

/* Deskripsi singkat di kartu */
/* Cari: .p-card__body p */
.p-card__body p {
  font-size: 0.9rem;
}
```

---

## 10. Teks di Halaman About

**Judul Overview:**
```css
/* Cari: .section-title */
/* Sama dengan section title di atas */
```

**Paragraf teks About:**
```css
/* Ubah langsung di about.html, atau via: */
body {
  font-size: 16px;
}
```

---

## 11. Label Eyebrow (teks kecil atas judul)

> "[Health Care Solutions]", "[Our Projects]", dll.

```css
/* Cari: .eyebrow */
.eyebrow {
  font-size: 0.74rem;  /* ubah angka ini */
}
```

---

## 12. Teks Footer

```css
/* Cari: .footer__col a */
.footer__col a {
  font-size: 0.93rem;
}

/* Teks about singkat di footer */
/* Cari: .footer__about */
.footer__about {
  font-size: 0.94rem;
}
```

---

## 13. Teks Tombol (Button)

```css
/* Cari: .btn */
.btn {
  font-size: 0.86rem;
}
```

---

## Referensi satuan ukuran

| Satuan | Artinya |
|--------|---------|
| `rem` | Relatif terhadap ukuran font dasar (1rem = 16px default) |
| `px` | Piksel tetap |
| `vw` | % dari lebar layar (1vw = 1% lebar) |
| `clamp(a,b,c)` | Minimal a, ideal b, maksimal c |

**Contoh konversi cepat (asumsi base 16px):**

| rem | px |
|-----|----|
| 0.75rem | 12px |
| 0.875rem | 14px |
| 1rem | 16px |
| 1.125rem | 18px |
| 1.25rem | 20px |
| 1.5rem | 24px |
| 2rem | 32px |
| 3rem | 48px |
| 4rem | 64px |
