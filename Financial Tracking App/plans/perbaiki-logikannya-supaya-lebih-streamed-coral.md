# Rencana Perbaikan Logika FinTrack — Lebih Profesional

## Context

Aplikasi FinTrack saat ini memiliki sejumlah kelemahan logika yang membuat pengalaman penggunanya terasa belum matang: data hilang saat refresh, sesi reset saat reload, form tidak tervalidasi, aksi hapus tanpa konfirmasi, dan beberapa bug kalkulasi kecil. Perbaikan ini bertujuan menjadikan aplikasi terasa lebih solid, terpercaya, dan siap pakai.

---

## File yang Diubah

- `src/app/App.tsx` — satu-satunya file yang perlu dimodifikasi

---

## Perbaikan yang Akan Dilakukan

### 1. Persistensi Data & Sesi (LocalStorage)

**Masalah**: Semua data (transaksi, budget, akun user) dan sesi login hilang saat halaman di-refresh.

**Solusi**:
- Buat helper `storage` dengan fungsi `load<T>(key, fallback)` dan `save(key, value)` yang wrap `localStorage.getItem/setItem` dengan try/catch dan JSON parse/stringify.
- Inisialisasi `db` dari localStorage saat module load: `const db = storage.load("fintrack_db", { users: [...defaultUsers], transactions: {}, budgets: {}, kategori: [...defaultKategori] })`.
- Setiap kali `db` diubah (tambah/hapus transaksi, budget, user, kategori), langsung panggil `storage.save("fintrack_db", db)`.
- Sesi login disimpan di `sessionStorage` (bukan localStorage) agar otomatis clear saat tab ditutup: `sessionStorage.setItem("fintrack_session", JSON.stringify(session))`.
- `useState<Session | null>` diinisialisasi dari `sessionStorage.getItem("fintrack_session")`.
- Saat logout, hapus `sessionStorage.removeItem("fintrack_session")`.

### 2. Validasi Form yang Lengkap

**Masalah**: Jumlah bisa 0 atau negatif, email tidak divalidasi formatnya, nama kategori bisa duplikat, form tidak memberikan feedback error yang jelas.

**Solusi**:
- Semua input `type="number"` untuk jumlah/batas budget: tambahkan `min="1"` dan validasi `parseInt(val) <= 0` menampilkan pesan error inline di bawah field (bukan `return` senyap).
- Validasi email dengan regex sederhana: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` — tampilkan error jika format tidak valid.
- Saat admin tambah kategori: cek duplikat nama (case-insensitive) sebelum menyimpan, tampilkan error "Kategori ini sudah ada".
- Saat user tambah budget: cek apakah kategori yang sama sudah ada budgetnya, tampilkan peringatan.
- Semua error ditampilkan sebagai teks merah kecil di bawah input terkait (bukan alert/toast).
- Input teks (`kategori`, `deskripsi`, `nama`) diberi `maxLength` yang sesuai (50 dan 150 karakter).

### 3. Konfirmasi Dialog untuk Aksi Destruktif

**Masalah**: Menghapus transaksi, budget, user, dan kategori hanya butuh satu klik tanpa konfirmasi — mudah terhapus tidak sengaja.

**Solusi**:
- Buat komponen `ConfirmDialog` inline sederhana: modal kecil dengan pesan "Yakin ingin menghapus [item]?" dan dua tombol (Batal / Hapus).
- State: `const [confirmDelete, setConfirmDelete] = useState<{ type: string; id: number; label: string } | null>(null)`.
- Tombol hapus tidak langsung menghapus, tapi memanggil `setConfirmDelete({ type, id, label })`.
- Saat dikonfirmasi, baru jalankan fungsi delete yang sebenarnya.
- Berlaku untuk: hapus transaksi (UserTransactions), hapus budget (UserBudget), hapus user (AdminPanel), hapus kategori (AdminPanel).

### 4. Escape Key & Klik Luar untuk Tutup Modal

**Masalah**: Modal hanya bisa ditutup lewat tombol X — tidak responsif terhadap Escape key atau klik di luar.

**Solusi**:
- Setiap modal: tambahkan `useEffect` yang memasang `keydown` listener untuk `e.key === "Escape"` → tutup modal.
- Backdrop (overlay gelap) sudah ada di setiap modal — tambahkan `onClick` pada backdrop untuk tutup modal.
- Implementasi dengan hook reusable `useModalClose(isOpen, onClose)` yang dipanggil di tiap modal.

### 5. Admin Menonaktifkan User → User Ter-logout

**Masalah**: Jika admin menonaktifkan akun user yang sedang login, user tersebut bisa terus memakai aplikasi di sesinya.

**Solusi**:
- `UserAppShell` menambahkan `useEffect` yang berjalan setiap render, membaca status user saat ini dari `db.users`:
  ```ts
  useEffect(() => {
    if (session.userId) {
      const u = db.users.find(u => u.id === session.userId);
      if (!u || !u.aktif) onLogout();
    }
  });
  ```
- Ini memastikan jika admin disable akun, user otomatis ter-redirect ke landing page pada interaksi berikutnya.

### 6. Budget Progress Bar — Overage > 100%

**Masalah**: Bar dibatasi 100% tapi badge persentase bisa menunjukkan >100%, menciptakan inkonsistensi visual.

**Solusi**:
- Ubah bar agar bisa "overflow" secara visual: gunakan warna merah solid dan animasi pulse jika `pct > 100`.
- Tampilkan persentase asli (misal "127%") di badge, bukan dibatasi.
- Teks di bawah bar: "Kelebihan: Rp X.XXX" jika over budget.

### 7. Area Chart Empty State

**Masalah**: Area chart ditampilkan meski kosong — menampilkan grafik kosong yang tidak informatif.

**Solusi**:
- Wrap area chart dalam kondisi: `{areaData.length >= 2 ? <AreaChart/> : <EmptyChartPlaceholder/>}`.
- `EmptyChartPlaceholder` menampilkan ikon dan teks "Tambahkan minimal 2 transaksi di bulan berbeda untuk melihat grafik arus kas".

### 8. Sinkronisasi Budget ↔ Transaksi

**Masalah**: Budget `terpakai` dihitung dari nama kategori transaksi — jika user mengetik kategori yang sedikit berbeda (capslock, spasi), tidak akan terhitung.

**Solusi**:
- Normalisasi perbandingan: `t.kategori.trim().toLowerCase() === b.kategori.trim().toLowerCase()`.
- Ini membuat pencocokan lebih toleran terhadap perbedaan kecil dalam penulisan.

### 9. Perbaikan Minor UX Lainnya

- **Input jumlah**: tambahkan `min="0"` dan `step="1000"` untuk kemudahan input angka Rupiah.
- **Tanggal**: default ke hari ini (`today()`) yang sudah ada — pastikan konsisten di semua form.
- **Nama user di header**: tampilkan nama lengkap jika hanya satu kata, nama depan jika lebih dari satu kata — sudah ada tapi perlu dipastikan edge case satu kata nama.
- **Pagination transaksi**: jika transaksi > 20, tampilkan tombol "Muat lebih" sederhana (state `showCount` dimulai dari 20, tiap klik +20).
- **Sorting transaksi**: default sort by tanggal descending (terbaru di atas) — sudah ada, tapi pastikan diterapkan di tabel transaksi juga (saat ini hanya di dashboard recent).
- **Register email lowercase**: `form.email.trim().toLowerCase()` saat menyimpan agar tidak ada duplikat karena beda kapitalisasi.

---

## Urutan Implementasi

1. Helper `storage` + inisialisasi `db` dari localStorage → semua `saveTransactions`/`saveBudgets` otomatis persist
2. Sesi di `sessionStorage` + inisialisasi state session dari storage
3. Komponen `ConfirmDialog` + pasang di semua tombol hapus
4. Hook `useModalClose` + pasang di semua modal
5. Validasi form lengkap dengan error messages inline
6. Admin disable user → auto-logout user
7. Budget overage visual + normalisasi kategori matching
8. Area chart empty state + pagination transaksi

---

## Verifikasi

1. Tambah transaksi → refresh halaman → data masih ada ✓
2. Login → refresh halaman → masih login ✓
3. Tutup tab → buka baru → perlu login ulang ✓
4. Klik hapus transaksi → muncul dialog konfirmasi ✓
5. Tekan Escape saat modal terbuka → modal tutup ✓
6. Register dengan email sama → muncul error ✓
7. Input jumlah 0 atau negatif → muncul error ✓
8. Admin disable user → user auto ter-redirect ke landing ✓
9. Budget melebihi batas → progress bar merah + tampilkan kelebihan ✓
10. Admin tambah kategori duplikat → muncul error ✓
