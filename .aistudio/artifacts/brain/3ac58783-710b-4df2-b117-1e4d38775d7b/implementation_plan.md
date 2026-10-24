# Rencana Implementasi: Kinetic Corner Text Along Path & Technical HUD Scrollbar

## Summary
Mengimplementasikan animasi teks kinetik yang bergerak mengikuti jalur sudut kanan atas layar (*Motion Path Text*) persis seperti pada gambar rujukan pengguna, beserta penggaris teknis persentase *scroll* (`018%`) di batas kanan viewport.

## Proposed Changes

### 1. Komponen `KineticCornerPathText.tsx` (`/src/components/ui/KineticCornerPathText.tsx`)
- Membangun komponen animasi *Text Along a Path* di sudut kanan atas layar.
- Menggunakan kalkulasi kurva SVG / `offset-path` dari sisi kanan vertikal berbelok ke atas-kiri.
- Masing-masing huruf dari kata **HIGHLIGHTS** / nama section aktif (`PORTOFOLIO`, `GALERI`, `PROFIL`, `KARIR`) dipecah menjadi karakter individual yang terotasi presisi mengikuti sudut belokan.
- Mengikat posisi pergerakan huruf dengan persentase *scroll progress* halaman.

### 2. HUD Technical Scrollbar Ruler
- Menambahkan garis penggaris teknis (*ruler ticks*) di sepanjang tepi kanan layar.
- Menampilkan penunjuk persentase biru/cyan dinamis (misal `018%`) yang meluncur naik-turun sesuai *scroll progress*.

### 3. Integrasi di `App.tsx`
- Memasang `<KineticCornerPathText />` secara global pada layout utama aplikasi.

## Verification Plan

### Automated Tests
- Jalankan `compile_applet` untuk memastikan kompilasi Vite/React sukses.
- Jalankan `lint_applet` untuk memverifikasi tidak ada error linting / TypeScript.

### Manual Verification
- Uji coba *scroll* halaman di browser preview.
- Verifikasi pergerakan rotasi huruf di sudut kanan atas saat melengkung dari posisi vertikal ke horizontal.
- Verifikasi keakuratan penunjuk persentase penggaris `018%` di tepi kanan.
