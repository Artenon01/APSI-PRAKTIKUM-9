<<<<<<< HEAD
# LAPORAN ANALISIS DAN PERANCANGAN SISTEM
# APLIKASI FINTRACK — FINANCIAL TRACKING APPLICATION

---

## DAFTAR ISI

- [BAB I — PENDAHULUAN](#bab-i--pendahuluan)
- [BAB II — GAMBARAN UMUM SISTEM](#bab-ii--gambaran-umum-sistem)
- [BAB III — USE CASE DIAGRAM](#bab-iii--use-case-diagram)
- [BAB IV — ACTIVITY DIAGRAM](#bab-iv--activity-diagram)
- [BAB V — CLASS DIAGRAM](#bab-v--class-diagram)
- [BAB VI — ENTITY RELATIONSHIP DIAGRAM (ERD)](#bab-vi--entity-relationship-diagram-erd)
- [BAB VII — SEQUENCE DIAGRAM](#bab-vii--sequence-diagram)
- [BAB VIII — IMPLEMENTASI DAN ANALISIS SISTEM](#bab-viii--implementasi-dan-analisis-sistem)
- [BAB IX — TEKNOLOGI DAN DEPENDENSI](#bab-ix--teknologi-dan-dependensi)
- [BAB X — KESIMPULAN](#bab-x--kesimpulan)

---

# BAB I — PENDAHULUAN

## 1.1 Latar Belakang

### Gambaran Umum Aplikasi FinTrack

FinTrack adalah sebuah aplikasi manajemen keuangan pribadi berbasis web yang dirancang untuk membantu pengguna mencatat, melacak, dan menganalisis arus keuangan mereka secara real-time. Aplikasi ini dibangun sebagai Single Page Application (SPA) menggunakan teknologi modern React dengan TypeScript, serta memanfaatkan browser storage (LocalStorage dan SessionStorage) sebagai mekanisme penyimpanan data sisi klien, sehingga tidak memerlukan server backend tradisional.

Aplikasi ini menyediakan dua peran utama: **User** (pengguna biasa) yang dapat mengelola transaksi, mengatur budget, dan melihat laporan keuangan; serta **Admin** (administrator) yang memiliki wewenang untuk mengelola akun pengguna dan kategori transaksi secara global.

### Permasalahan yang Diselesaikan

Dalam kehidupan sehari-hari, banyak individu mengalami kesulitan dalam mengelola keuangan pribadi mereka. Permasalahan umum yang sering dihadapi antara lain:

1. **Tidak adanya pencatatan transaksi yang terstruktur** — Banyak orang yang tidak mencatat pemasukan dan pengeluaran mereka secara konsisten, sehingga sulit mengetahui ke mana uang mereka pergi.
2. **Kesulitan mengontrol pengeluaran** — Tanpa adanya penetapan batas budget per kategori, pengeluaran cenderung melebihi batas yang seharusnya.
3. **Kurangnya visualisasi data keuangan** — Data keuangan yang hanya berupa angka mentah sulit dipahami tanpa representasi visual seperti grafik dan chart.
4. **Tidak adanya laporan keuangan yang komprehensif** — Pengguna membutuhkan ringkasan keuangan yang mudah dipahami untuk membuat keputusan finansial yang lebih baik.
5. **Kebutuhan akan aksesibilitas** — Pengguna memerlukan aplikasi yang dapat diakses kapan saja melalui browser tanpa perlu instalasi perangkat lunak tambahan.

### Tujuan Pembangunan Sistem

Tujuan utama dari pembangunan sistem FinTrack adalah:

1. Menyediakan platform pencatatan transaksi keuangan yang mudah digunakan dan intuitif.
2. Memungkinkan pengguna untuk menetapkan dan memonitor batas budget per kategori pengeluaran.
3. Menyajikan visualisasi data keuangan melalui grafik interaktif (Area Chart, Pie Chart, Bar Chart).
4. Menghasilkan laporan keuangan komprehensif yang mencakup ringkasan saldo, pemasukan, pengeluaran, dan analisis per kategori.
5. Menyediakan panel administrasi untuk manajemen pengguna dan kategori.
6. Membangun aplikasi yang sepenuhnya berjalan di sisi klien (client-side) tanpa memerlukan server backend.

### Teknologi yang Digunakan

Aplikasi FinTrack dibangun menggunakan stack teknologi modern berikut:

| Teknologi | Versi | Kegunaan |
|---|---|---|
| React | 18.3.1 | Library UI untuk membangun antarmuka komponen |
| TypeScript | (via Vite) | Superset JavaScript dengan static typing |
| Vite | 6.3.5 | Build tool dan development server |
| Tailwind CSS | 4.1.12 | Utility-first CSS framework |
| shadcn/ui | — | Koleksi komponen UI berbasis Radix UI |
| Recharts | 2.15.2 | Library visualisasi data (chart) |
| Lucide React | 0.487.0 | Library ikon berbasis SVG |
| LocalStorage | Web API | Penyimpanan data persisten di browser |
| SessionStorage | Web API | Penyimpanan sesi login di browser |

### Pentingnya Perancangan Sistem

Perancangan sistem yang baik sangat penting dalam pengembangan aplikasi FinTrack karena:

1. **Skalabilitas** — Arsitektur berbasis komponen React memungkinkan penambahan fitur baru tanpa mengubah struktur yang sudah ada.
2. **Maintainability** — Penggunaan TypeScript dengan interface yang jelas memudahkan proses debugging dan maintenance kode.
3. **User Experience** — Perancangan UI/UX yang matang dengan desain modern memastikan pengalaman pengguna yang optimal.
4. **Data Integrity** — Struktur data yang terencana dengan baik menjamin konsistensi dan keandalan penyimpanan data.
5. **Security** — Meskipun berbasis client-side, perancangan keamanan tetap diterapkan melalui validasi input, manajemen sesi, dan kontrol akses berbasis peran.

---

## 1.2 Tujuan

Tujuan dari penyusunan laporan ini adalah:

1. **Menganalisis sistem FinTrack** — Melakukan analisis mendalam terhadap seluruh fungsionalitas dan fitur yang tersedia dalam aplikasi FinTrack, termasuk alur kerja pengguna dan administrator.

2. **Mendeskripsikan arsitektur aplikasi** — Menjelaskan arsitektur Single Page Application (SPA) yang digunakan, termasuk pola desain komponen React, manajemen state, dan alur navigasi antar halaman.

3. **Mendeskripsikan struktur data** — Mendokumentasikan seluruh interface dan tipe data TypeScript yang digunakan, termasuk `UserAccount`, `Transaction`, `Budget`, `KategoriItem`, `Session`, dan `DBShape`.

4. **Mendeskripsikan interaksi antar komponen** — Menjelaskan bagaimana komponen-komponen React berinteraksi satu sama lain melalui props, callback functions, dan shared state.

5. **Mendeskripsikan implementasi fitur** — Mendokumentasikan detail implementasi setiap fitur mulai dari registrasi, login, manajemen transaksi, budget monitoring, visualisasi data, hingga panel administrasi.

---

## 1.3 Ruang Lingkup

Ruang lingkup pembahasan dalam laporan ini mencakup:

### Registrasi
Proses pendaftaran akun pengguna baru dengan validasi nama, email, dan password. Sistem melakukan pengecekan duplikasi email dan menyimpan data pengguna baru ke dalam LocalStorage.

### Login
Proses autentikasi pengguna dan admin dengan mekanisme verifikasi kredensial. Admin menggunakan kredensial statis (`admin` / `admin123`), sedangkan user diverifikasi melalui data yang tersimpan di LocalStorage. Sistem juga memeriksa status aktivasi akun.

### Dashboard
Halaman utama pengguna yang menampilkan ringkasan keuangan berupa total saldo, total pemasukan, total pengeluaran, grafik arus kas (Area Chart), distribusi pengeluaran (Pie Chart), dan daftar 5 transaksi terkini.

### Manajemen Transaksi
Fitur CRUD (Create, Read, Delete) untuk transaksi keuangan. Pengguna dapat menambahkan transaksi baru (pemasukan/pengeluaran), mencari dan memfilter transaksi, serta menghapus transaksi yang sudah ada dengan konfirmasi dialog.

### Budget
Fitur penetapan dan pemantauan budget per kategori pengeluaran. Sistem secara otomatis menghitung persentase penggunaan budget, memberikan peringatan saat penggunaan mendekati batas (≥80%), dan menandai budget yang telah melebihi batas (>100%).

### Laporan
Halaman laporan keuangan komprehensif yang menampilkan saldo akhir, total pemasukan, total pengeluaran, grafik perbandingan pemasukan vs pengeluaran per bulan (Bar Chart), dan analisis pengeluaran per kategori lengkap dengan persentase.

### Admin Panel
Panel khusus administrator yang mencakup dua submenu: **Kelola User** (melihat daftar pengguna, aktivasi/nonaktifkan akun, hapus akun) dan **Kelola Kategori** (menambah dan menghapus kategori transaksi untuk tipe pemasukan maupun pengeluaran).

### LocalStorage
Mekanisme penyimpanan data utama aplikasi yang bersifat persisten. Seluruh data aplikasi (users, transactions, budgets, kategori) disimpan dalam satu key `fintrack_db` dengan format JSON.

### SessionStorage
Mekanisme penyimpanan sesi login pengguna yang bersifat temporary (akan terhapus saat tab/window browser ditutup). Data sesi disimpan dalam key `fintrack_session`.

---

# BAB II — GAMBARAN UMUM SISTEM

## 2.1 Deskripsi Sistem

FinTrack merupakan aplikasi web manajemen keuangan pribadi yang sepenuhnya beroperasi di sisi klien (client-side). Aplikasi ini memungkinkan pengguna untuk:

- **Mencatat transaksi** keuangan harian berupa pemasukan dan pengeluaran dengan kategori, ikon, jumlah, tanggal, dan deskripsi.
- **Mengatur budget** untuk setiap kategori pengeluaran dan memantau realisasinya secara real-time.
- **Melihat dashboard** interaktif yang menampilkan ringkasan keuangan, grafik arus kas, dan distribusi pengeluaran.
- **Menghasilkan laporan** keuangan yang dilengkapi dengan visualisasi data grafis.
- **Panel administrasi** untuk mengelola akun pengguna dan kategori transaksi.

Sistem ini menerapkan arsitektur **multi-role** dengan dua peran utama:
- **User**: Pengguna biasa yang dapat mengakses fitur pencatatan transaksi, budget, dan laporan.
- **Admin**: Administrator yang dapat mengelola semua pengguna dan kategori transaksi global.

Seluruh data disimpan secara lokal di browser menggunakan Web Storage API, sehingga tidak memerlukan koneksi internet atau server backend untuk beroperasi. Hal ini menjadikan FinTrack sebagai solusi yang ringan, cepat, dan mudah di-deploy.

---

## 2.2 Arsitektur Sistem

Aplikasi FinTrack mengadopsi arsitektur **Single Page Application (SPA)** dengan pola desain sebagai berikut:

```
┌──────────────────────────────────────────────────────┐
│                    BROWSER CLIENT                     │
├──────────────────────────────────────────────────────┤
│                                                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │              PRESENTATION LAYER                  │ │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │ │
│  │  │ Landing   │ │ AuthPage │ │ UserAppShell     │ │ │
│  │  │ Page      │ │ (Login/  │ │ ├ Dashboard      │ │ │
│  │  │           │ │ Register)│ │ ├ Transactions   │ │ │
│  │  │           │ │          │ │ ├ Budget         │ │ │
│  │  │           │ │          │ │ └ Reports        │ │ │
│  │  └──────────┘ └──────────┘ └──────────────────┘ │ │
│  │                             ┌──────────────────┐ │ │
│  │                             │ AdminPanel       │ │ │
│  │                             │ ├ Kelola User    │ │ │
│  │                             │ └ Kelola Kategori│ │ │
│  │                             └──────────────────┘ │ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │              BUSINESS LOGIC LAYER                │ │
│  │  ┌──────────────┐  ┌─────────────────────────┐  │ │
│  │  │ State Mgmt   │  │ Helper Functions        │  │ │
│  │  │ (useState,   │  │ (fmt, validate, normCat)│  │ │
│  │  │ useMemo,     │  │                         │  │ │
│  │  │ useCallback) │  │                         │  │ │
│  │  └──────────────┘  └─────────────────────────┘  │ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
│  ┌─────────────────────────────────────────────────┐ │
│  │               DATA ACCESS LAYER                  │ │
│  │  ┌───────────────────┐ ┌─────────────────────┐  │ │
│  │  │ LocalStorage      │ │ SessionStorage      │  │ │
│  │  │ (fintrack_db)     │ │ (fintrack_session)  │  │ │
│  │  │ • users           │ │ • role              │  │ │
│  │  │ • transactions    │ │ • nama              │  │ │
│  │  │ • budgets         │ │ • email             │  │ │
│  │  │ • kategori        │ │ • userId            │  │ │
│  │  └───────────────────┘ └─────────────────────┘  │ │
│  └─────────────────────────────────────────────────┘ │
│                                                       │
└──────────────────────────────────────────────────────┘
```

**Alur Arsitektur:**
1. **Presentation Layer**: Mengatur tampilan UI dan interaksi pengguna melalui komponen React.
2. **Business Logic Layer**: Menangani logika bisnis seperti validasi form, perhitungan budget, dan pemrosesan data.
3. **Data Access Layer**: Mengelola operasi baca/tulis data ke LocalStorage dan SessionStorage melalui objek `storage` helper.

---

## 2.3 Teknologi yang Digunakan

### React (v18.3.1)
React digunakan sebagai library utama untuk membangun antarmuka pengguna. Fitur React yang dimanfaatkan meliputi:
- **Functional Components**: Seluruh komponen dibangun menggunakan function component.
- **React Hooks**: `useState` untuk state management lokal, `useMemo` untuk memoization perhitungan berat, `useEffect` untuk side effects, dan `useCallback` untuk memoization fungsi callback.
- **Conditional Rendering**: Menampilkan komponen yang berbeda berdasarkan state view dan session.
- **Component Composition**: Komposisi komponen melalui props dan children.

### TypeScript
TypeScript digunakan untuk memberikan static type checking pada seluruh kode JavaScript. Fitur yang dimanfaatkan meliputi:
- **Interface definitions**: `Transaction`, `Budget`, `UserAccount`, `KategoriItem`, `Session`, `DBShape`, `ConfirmState`.
- **Type aliases**: `View`, `TransactionType`, `AppView`, `AdminView`.
- **Generic types**: Digunakan pada helper storage `load<T>()` dan `Record<string, string>`.
- **Type narrowing**: Pengecekan tipe untuk conditional rendering dan validasi data.

### Vite (v6.3.5)
Vite digunakan sebagai build tool dan development server. Konfigurasi Vite mencakup:
- **Plugin React**: `@vitejs/plugin-react` untuk mendukung JSX/TSX transformation.
- **Plugin Tailwind CSS**: `@tailwindcss/vite` untuk integrasi Tailwind CSS v4.
- **Path Alias**: Alias `@` di-resolve ke direktori `./src` untuk kemudahan import.
- **Custom Plugin**: `figmaAssetResolver()` untuk me-resolve asset dari Figma.
- **Asset Include**: Support raw import untuk file `.svg` dan `.csv`.

### Tailwind CSS (v4.1.12)
Tailwind CSS digunakan sebagai framework CSS utama dengan pendekatan utility-first. Konfigurasi meliputi:
- **Custom Theme**: Didefinisikan melalui CSS custom properties pada file `theme.css` dengan design token untuk warna, spacing, dan border radius.
- **Design System**: Warna primer hijau (`#1a8c3a`), destruktif merah (`#dc2626`), aksen amber (`#f59e0b`), dan berbagai variasi warna kontekstual.
- **Dark Mode**: Dukungan dark mode melalui `@custom-variant dark`.
- **Animation**: Menggunakan `tw-animate-css` untuk animasi.

### shadcn/ui
shadcn/ui digunakan sebagai library komponen UI headless yang dibangun di atas Radix UI primitives. Komponen-komponen yang tersedia meliputi: Accordion, Alert Dialog, Avatar, Badge, Button, Calendar, Card, Carousel, Chart, Checkbox, Dialog, Drawer, Dropdown Menu, Form, Input, Label, Navigation Menu, Pagination, Popover, Progress, Radio Group, Select, Separator, Sheet, Sidebar, Slider, Switch, Table, Tabs, Toggle, Tooltip, dan lainnya.

### Recharts (v2.15.2)
Recharts digunakan untuk visualisasi data keuangan melalui grafik interaktif:
- **AreaChart**: Menampilkan grafik arus kas (pemasukan vs pengeluaran) per bulan pada Dashboard.
- **PieChart**: Menampilkan distribusi pengeluaran per kategori pada Dashboard.
- **BarChart**: Menampilkan perbandingan pemasukan vs pengeluaran per bulan pada halaman Laporan.
- Dilengkapi dengan fitur `ResponsiveContainer`, `Tooltip`, `Legend`, dan kustomisasi warna.

### LocalStorage
LocalStorage digunakan sebagai database utama untuk menyimpan seluruh data aplikasi secara persisten. Data disimpan dalam satu key utama:
- **Key**: `fintrack_db`
- **Struktur**: JSON object sesuai interface `DBShape` yang mencakup `users`, `transactions`, `budgets`, dan `kategori`.
- **Persistensi**: Data bertahan meskipun browser ditutup atau komputer dimatikan.
- **Kapasitas**: Umumnya 5-10 MB tergantung browser.

### SessionStorage
SessionStorage digunakan untuk menyimpan data sesi login pengguna yang bersifat temporary:
- **Key**: `fintrack_session`
- **Struktur**: JSON object sesuai interface `Session` yang mencakup `role`, `nama`, `email`, dan `userId`.
- **Lifetime**: Data hanya bertahan selama tab/window browser masih terbuka.
- **Keamanan**: Otomatis terhapus saat sesi browser berakhir.

---

## 2.4 Struktur Direktori Proyek

```
Financial Tracking App/
├── index.html                          # Entry point HTML utama
├── package.json                        # Konfigurasi proyek dan dependensi
├── package-lock.json                   # Lock file dependensi
├── pnpm-workspace.yaml                 # Konfigurasi workspace pnpm
├── postcss.config.mjs                  # Konfigurasi PostCSS
├── vite.config.ts                      # Konfigurasi Vite (build tool)
├── default_shadcn_theme.css            # Theme default shadcn/ui
├── ATTRIBUTIONS.md                     # Atribusi dan lisensi
├── README.md                           # Dokumentasi utama
├── README02.md                         # Dokumentasi tambahan
├── README03.md                         # Laporan analisis sistem (file ini)
│
├── src/                                # Direktori source code utama
│   ├── main.tsx                        # Entry point React (render root)
│   │
│   ├── app/                            # Direktori aplikasi utama
│   │   ├── App.tsx                     # Komponen utama (1359 baris)
│   │   │                               #   → Types & Interfaces
│   │   │                               #   → Storage Helpers
│   │   │                               #   → Default Data
│   │   │                               #   → Database (localStorage)
│   │   │                               #   → Helper Functions
│   │   │                               #   → Custom Hooks
│   │   │                               #   → Shared Components
│   │   │                               #   → Landing Page
│   │   │                               #   → AuthPage (Login/Register)
│   │   │                               #   → UserAppShell
│   │   │                               #   → UserDashboard
│   │   │                               #   → UserTransactions
│   │   │                               #   → UserBudget
│   │   │                               #   → UserReports
│   │   │                               #   → AdminPanel
│   │   │                               #   → Root App Component
│   │   │
│   │   └── components/                 # Komponen reusable
│   │       ├── figma/                  # Komponen dari Figma
│   │       └── ui/                     # Komponen UI (shadcn/ui)
│   │           ├── accordion.tsx
│   │           ├── alert-dialog.tsx
│   │           ├── avatar.tsx
│   │           ├── badge.tsx
│   │           ├── button.tsx
│   │           ├── calendar.tsx
│   │           ├── card.tsx
│   │           ├── chart.tsx
│   │           ├── checkbox.tsx
│   │           ├── dialog.tsx
│   │           ├── dropdown-menu.tsx
│   │           ├── input.tsx
│   │           ├── label.tsx
│   │           ├── progress.tsx
│   │           ├── select.tsx
│   │           ├── table.tsx
│   │           ├── tabs.tsx
│   │           ├── tooltip.tsx
│   │           ├── utils.ts            # Utility (cn function)
│   │           ├── use-mobile.ts       # Hook deteksi mobile
│   │           └── ... (48 file total)
│   │
│   ├── imports/                        # Direktori asset import
│   │   └── *.png                       # Asset gambar
│   │
│   └── styles/                         # Direktori stylesheet
│       ├── index.css                   # Entry point CSS (imports)
│       ├── tailwind.css                # Konfigurasi Tailwind CSS
│       ├── theme.css                   # Design tokens & theme
│       ├── fonts.css                   # Font definitions
│       └── globals.css                 # Global styles
│
├── guidelines/                         # Panduan development
├── plans/                              # Rencana pengembangan
└── node_modules/                       # Dependensi terinstal
```

---

# BAB III — USE CASE DIAGRAM

## 3.1 Aktor

### User (Pengguna)
Pengguna biasa yang telah melakukan registrasi dan login ke dalam sistem. User memiliki akses ke fitur pencatatan transaksi, pengaturan budget, dan laporan keuangan.

**Karakteristik:**
- Memiliki akun dengan data: id, nama, email, password, tanggalDaftar, status aktif.
- Setiap user memiliki data transaksi dan budget yang terpisah (isolated per userId).
- Dapat dinonaktifkan oleh admin (field `aktif: false`).

### Admin (Administrator)
Administrator sistem yang memiliki akses ke panel administrasi. Admin menggunakan kredensial statis yang di-hardcode (`email: "admin"`, `password: "admin123"`).

**Karakteristik:**
- Tidak memiliki akun di database `users` (autentikasi dilakukan secara statis).
- Memiliki akses penuh ke manajemen pengguna dan kategori.
- Tidak memiliki fitur pencatatan transaksi atau budget pribadi.

---

## 3.2 Use Case User

```
┌──────────────────────────────────────────────────────┐
│                    SISTEM FINTRACK                    │
│                                                       │
│    ┌──────────────┐     ┌──────────────────────┐     │
│    │  Registrasi  │     │  Kelola Transaksi     │     │
│    └──────────────┘     │  • Tambah Transaksi   │     │
│                          │  • Lihat Transaksi    │     │
│    ┌──────────────┐     │  • Cari Transaksi     │     │
│    │    Login     │     │  • Filter Transaksi   │     │
│    └──────────────┘     │  • Hapus Transaksi    │     │
│                          └──────────────────────┘     │
│    ┌──────────────┐                                   │
│    │   Logout     │     ┌──────────────────────┐     │
│    └──────────────┘     │  Kelola Budget        │     │
│                          │  • Tambah Budget      │     │
│    ┌──────────────┐     │  • Lihat Budget       │     │
│    │  Dashboard   │     │  • Monitoring Budget  │     │
│    └──────────────┘     │  • Hapus Budget       │     │
│                          └──────────────────────┘     │
│    ┌──────────────┐                                   │
│    │   Laporan    │                                   │
│    └──────────────┘                                   │
│                                                       │
└────────────────────────────────────────────── USER ───┘
```

### Registrasi
- **Deskripsi**: User membuat akun baru dengan mengisi nama lengkap, email, dan password.
- **Precondition**: User belum memiliki akun.
- **Postcondition**: Akun baru tersimpan di LocalStorage, user langsung login.
- **Validasi**: Nama tidak boleh kosong, email harus valid dan belum terdaftar, password minimal 6 karakter.

### Login
- **Deskripsi**: User masuk ke sistem menggunakan email dan password yang sudah terdaftar.
- **Precondition**: User sudah memiliki akun yang aktif.
- **Postcondition**: Session tersimpan di SessionStorage, user diarahkan ke Dashboard.
- **Validasi**: Email dan password harus cocok, akun harus berstatus aktif.

### Logout
- **Deskripsi**: User keluar dari sistem dan mengakhiri sesi.
- **Precondition**: User sedang dalam keadaan login.
- **Postcondition**: Session dihapus dari SessionStorage, user diarahkan ke Landing Page.

### Dashboard
- **Deskripsi**: User melihat ringkasan keuangan pada halaman utama.
- **Fitur**: Total saldo, total pemasukan, total pengeluaran, grafik arus kas, distribusi pengeluaran per kategori, daftar 5 transaksi terkini.

### Kelola Transaksi
- **Deskripsi**: User mengelola data transaksi keuangan.
- **Fitur**: Tambah transaksi baru (pemasukan/pengeluaran), pencarian berdasarkan kategori/deskripsi, filter berdasarkan jenis transaksi, hapus transaksi dengan konfirmasi, paginasi (muat 20 per halaman).

### Kelola Budget
- **Deskripsi**: User menetapkan dan memantau budget untuk setiap kategori pengeluaran.
- **Fitur**: Tambah budget baru per kategori, monitoring otomatis (persentase penggunaan), peringatan warna (hijau < 80%, kuning ≥ 80%, merah > 100%), hapus budget.

### Laporan
- **Deskripsi**: User melihat laporan keuangan komprehensif.
- **Fitur**: Saldo akhir, ringkasan pemasukan dan pengeluaran, grafik perbandingan bulanan (Bar Chart), analisis pengeluaran per kategori dengan persentase dan progress bar.

---

## 3.3 Use Case Admin

```
┌──────────────────────────────────────────────────────┐
│                    SISTEM FINTRACK                    │
│                                                       │
│    ┌──────────────┐     ┌──────────────────────┐     │
│    │    Login     │     │  Kelola User          │     │
│    └──────────────┘     │  • Lihat Daftar User  │     │
│                          │  • Aktivasi User      │     │
│    ┌──────────────┐     │  • Nonaktifkan User   │     │
│    │   Logout     │     │  • Hapus User         │     │
│    └──────────────┘     └──────────────────────┘     │
│                                                       │
│                          ┌──────────────────────┐     │
│                          │  Kelola Kategori      │     │
│                          │  • Lihat Kategori     │     │
│                          │  • Tambah Kategori    │     │
│                          │  • Hapus Kategori     │     │
│                          └──────────────────────┘     │
│                                                       │
└───────────────────────────────────────────── ADMIN ───┘
```

### Login
- **Deskripsi**: Admin masuk ke sistem menggunakan kredensial statis.
- **Kredensial**: Username `admin`, Password `admin123`.
- **Postcondition**: Session dengan `role: "admin"` tersimpan, diarahkan ke Admin Panel.

### Logout
- **Deskripsi**: Admin keluar dari sistem.
- **Postcondition**: Session dihapus, kembali ke Landing Page.

### Kelola User
- **Deskripsi**: Admin melihat dan mengelola seluruh akun pengguna.
- **Fitur**: Statistik (total user, aktif, nonaktif), daftar pengguna dengan detail, toggle aktivasi/nonaktifkan akun, hapus akun (beserta seluruh data transaksi dan budget user tersebut).

### Kelola Kategori
- **Deskripsi**: Admin mengelola kategori transaksi yang berlaku secara global.
- **Fitur**: Lihat kategori dikelompokkan berdasarkan tipe (pemasukan/pengeluaran), tambah kategori baru dengan nama, ikon, dan tipe, hapus kategori yang ada.

### Aktivasi User
- **Deskripsi**: Admin mengaktifkan kembali akun pengguna yang sebelumnya dinonaktifkan.
- **Efek**: Field `aktif` pada user diubah menjadi `true`.

### Nonaktifkan User
- **Deskripsi**: Admin menonaktifkan akun pengguna tanpa menghapus datanya.
- **Efek**: Field `aktif` pada user diubah menjadi `false`. User yang sedang login akan otomatis ter-logout.

### Hapus User
- **Deskripsi**: Admin menghapus akun pengguna secara permanen.
- **Efek**: Data user dihapus dari `db.users`, seluruh data `db.transactions[userId]` dan `db.budgets[userId]` juga ikut terhapus.

---

# BAB IV — ACTIVITY DIAGRAM

## 4.1 Activity Diagram Sistem

```
┌─────────────┐
│   START     │
└──────┬──────┘
       │
       ▼
┌──────────────┐
│ Landing Page │
└──────┬───────┘
       │
       ├──── [Klik Masuk] ───────► Halaman Login
       │                               │
       │                     ┌─────────┴─────────┐
       │                     ▼                   ▼
       │              [User Login]         [Admin Login]
       │                     │                   │
       │                     ▼                   ▼
       │              UserAppShell         AdminPanel
       │              ├ Dashboard          ├ Kelola User
       │              ├ Transaksi          └ Kelola Kategori
       │              ├ Budget
       │              └ Laporan
       │
       └──── [Klik Daftar] ──────► Halaman Register
                                        │
                                        ▼
                                  [Registrasi Berhasil]
                                        │
                                        ▼
                                  UserAppShell
```

---

## 4.2 Activity Diagram Registrasi

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌────────────────────┐
│ Buka Halaman       │
│ Registrasi         │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Isi Form:          │
│ • Nama Lengkap     │
│ • Email            │
│ • Password         │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Klik "Daftar       │
│ Sekarang"          │
└────────┬───────────┘
         ▼
    ◆ Validasi Form
   ╱               ╲
  ╱  Ada Error?     ╲
 ╱                   ╲
[Ya]                [Tidak]
 │                    │
 ▼                    ▼
┌──────────┐    ◆ Cek Duplikasi Email
│ Tampilkan│   ╱                    ╲
│ Error    │  ╱  Email Sudah Ada?    ╲
│ Message  │ ╱                       ╲
└──────────┘[Ya]                   [Tidak]
             │                       │
             ▼                       ▼
        ┌──────────┐         ┌─────────────────┐
        │ Tampilkan│         │ Simpan User Baru│
        │ "Email   │         │ ke LocalStorage │
        │ sudah    │         └────────┬────────┘
        │ terdaftar│                  ▼
        │"         │         ┌─────────────────┐
        └──────────┘         │ Buat Session &  │
                              │ Simpan ke       │
                              │ SessionStorage  │
                              └────────┬────────┘
                                       ▼
                              ┌─────────────────┐
                              │ Redirect ke     │
                              │ Dashboard       │
                              └────────┬────────┘
                                       ▼
                                  ┌─────────┐
                                  │   END   │
                                  └─────────┘
```

---

## 4.3 Activity Diagram Login

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌────────────────────┐
│ Buka Halaman Login │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Isi Form:          │
│ • Email / Username │
│ • Password         │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Klik "Masuk"       │
└────────┬───────────┘
         ▼
    ◆ Validasi Form
   ╱               ╲
  ╱  Form Kosong?   ╲
 ╱                   ╲
[Ya]                [Tidak]
 │                    │
 ▼                    ▼
┌──────────┐    ◆ Cek Kredensial Admin
│ Tampilkan│   ╱                      ╲
│ Error    │  ╱ admin / admin123?      ╲
└──────────┘ ╱                         ╲
           [Ya]                       [Tidak]
            │                           │
            ▼                           ▼
   ┌──────────────┐            ◆ Cari User di DB
   │ Set Session  │           ╱                 ╲
   │ role: admin  │          ╱  User Ditemukan?  ╲
   └──────┬───────┘         ╱                     ╲
          │               [Ya]                   [Tidak]
          │                │                       │
          ▼                ▼                       ▼
   ┌──────────────┐  ◆ Cek Status Aktif     ┌──────────┐
   │ Redirect ke  │ ╱                ╲      │ "Email   │
   │ Admin Panel  │╱  Aktif?          ╲     │ atau     │
   └──────────────┘                    ╲    │ password │
                   [Ya]              [Tidak] │ salah"   │
                    │                   │    └──────────┘
                    ▼                   ▼
           ┌──────────────┐    ┌──────────────┐
           │ Set Session  │    │ "Akun        │
           │ role: user   │    │ dinonaktifkan│
           └──────┬───────┘    │"             │
                  │            └──────────────┘
                  ▼
           ┌──────────────┐
           │ Redirect ke  │
           │ Dashboard    │
           └──────┬───────┘
                  ▼
             ┌─────────┐
             │   END   │
             └─────────┘
```

---

## 4.4 Activity Diagram Kelola Transaksi

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌────────────────────────┐
│ Buka Halaman Transaksi │
└────────┬───────────────┘
         ▼
┌────────────────────────┐
│ Tampilkan Daftar       │
│ Transaksi (sorted by   │
│ tanggal descending)    │
└────────┬───────────────┘
         │
    ◆ Pilih Aksi
   ╱    │       ╲
  ╱     │        ╲
[Cari] [Filter]  [Tambah]  [Hapus]
 │       │         │          │
 ▼       ▼         ▼          ▼
┌────┐ ┌─────┐ ┌─────────┐ ┌───────────────┐
│Cari│ │Pilih│ │Buka     │ │Klik icon      │
│kata│ │jenis│ │Modal    │ │hapus pada     │
│kunci│ │All/ │ │Tambah   │ │baris transaksi│
└──┬─┘ │In/  │ │Transaksi│ └───────┬───────┘
   │   │Out  │ └────┬────┘         │
   │   └──┬──┘      │              ▼
   │      │         ▼         ┌───────────┐
   │      │    ┌─────────┐    │Tampilkan  │
   │      │    │Isi Form:│    │Dialog     │
   │      │    │• Jenis  │    │Konfirmasi │
   │      │    │• Ikon   │    └─────┬─────┘
   │      │    │• Kategori│        │
   │      │    │• Jumlah │    ◆ Konfirmasi?
   │      │    │• Tanggal│   ╱         ╲
   │      │    │• Deskrp.│ [Ya]      [Batal]
   │      │    └────┬────┘   │          │
   │      │         ▼        ▼          ▼
   │      │    ◆ Validasi  ┌─────┐  ┌──────┐
   │      │    │           │Hapus│  │Tutup │
   │      │    ▼           │Data │  │Dialog│
   │      │  [Valid]       └──┬──┘  └──────┘
   │      │    │              │
   │      │    ▼              │
   │      │  ┌──────────┐    │
   │      │  │Simpan ke │    │
   │      │  │Storage   │    │
   │      │  └──────────┘    │
   │      │                   │
   └──────┴───────────────────┘
                  │
                  ▼
          ┌──────────────┐
          │ Refresh Daftar│
          │ Transaksi     │
          └──────┬────────┘
                 ▼
            ┌─────────┐
            │   END   │
            └─────────┘
```

---

## 4.5 Activity Diagram Kelola Budget

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌──────────────────────┐
│ Buka Halaman Budget  │
└────────┬─────────────┘
         ▼
┌──────────────────────┐
│ Tampilkan Daftar     │
│ Budget + Monitoring  │
│ (terpakai vs batas)  │
└────────┬─────────────┘
         │
    ◆ Pilih Aksi
   ╱              ╲
[Tambah]        [Hapus]
   │                │
   ▼                ▼
┌──────────┐   ┌───────────────┐
│Buka Modal│   │Dialog         │
│Tambah    │   │Konfirmasi     │
│Budget    │   │Hapus          │
└────┬─────┘   └───────┬───────┘
     ▼                 │
┌──────────┐      ◆ Konfirmasi?
│Isi Form: │     ╱         ╲
│• Ikon    │   [Ya]      [Batal]
│• Kategori│     │
│• Batas   │     ▼
└────┬─────┘  ┌────────┐
     ▼        │Hapus   │
◆ Validasi    │Budget  │
│             └───┬────┘
▼                 │
◆ Duplikasi?      │
│                 │
▼ [Tidak]         │
┌──────────┐      │
│Simpan ke │      │
│Storage   │      │
└────┬─────┘      │
     │            │
     └─────┬──────┘
           ▼
  ┌──────────────────┐
  │ Refresh + Hitung │
  │ Ulang Persentase │
  │ Budget           │
  └──────┬───────────┘
         ▼
    ┌─────────┐
    │   END   │
    └─────────┘
```

---

## 4.6 Activity Diagram Kelola Kategori (Admin)

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌────────────────────────┐
│ Buka Menu              │
│ "Kelola Kategori"      │
└────────┬───────────────┘
         ▼
┌────────────────────────┐
│ Tampilkan Kategori     │
│ (Pemasukan &           │
│  Pengeluaran)          │
└────────┬───────────────┘
         │
    ◆ Pilih Aksi
   ╱              ╲
[Tambah]        [Hapus]
   │                │
   ▼                ▼
┌──────────┐   ┌───────────────┐
│Buka Modal│   │Dialog         │
│Tambah    │   │Konfirmasi     │
│Kategori  │   └───────┬───────┘
└────┬─────┘           │
     ▼            ◆ Konfirmasi?
┌──────────┐     ╱         ╲
│Isi Form: │   [Ya]      [Batal]
│• Tipe    │     │
│  (In/Out)│     ▼
│• Nama    │  ┌─────────┐
│• Ikon    │  │Hapus    │
└────┬─────┘  │Kategori │
     ▼        └────┬────┘
◆ Validasi         │
│                  │
▼ [Valid]          │
◆ Duplikasi?       │
│                  │
▼ [Tidak]          │
┌──────────┐       │
│Simpan    │       │
│Kategori  │       │
│Baru      │       │
└────┬─────┘       │
     │             │
     └──────┬──────┘
            ▼
  ┌───────────────────┐
  │ Refresh Daftar    │
  │ Kategori          │
  └────────┬──────────┘
           ▼
      ┌─────────┐
      │   END   │
      └─────────┘
```

---

## 4.7 Activity Diagram Logout

```
┌─────────┐
│  START  │
└────┬────┘
     ▼
┌────────────────────┐
│ User / Admin klik  │
│ tombol "Keluar"    │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Hapus Session dari │
│ SessionStorage     │
│ (removeItem)       │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Set state session  │
│ = null             │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Set view =         │
│ "landing"          │
└────────┬───────────┘
         ▼
┌────────────────────┐
│ Tampilkan          │
│ Landing Page       │
└────────┬───────────┘
         ▼
    ┌─────────┐
    │   END   │
    └─────────┘
```

---

# BAB V — CLASS DIAGRAM

## 5.1 Enumerasi (Type Aliases)

### View
```typescript
type View = "landing" | "login" | "register"
```
Merepresentasikan halaman utama yang ditampilkan sebelum login:
- `"landing"` — Halaman landing page
- `"login"` — Halaman login
- `"register"` — Halaman registrasi

### TransactionType
```typescript
type TransactionType = "pemasukan" | "pengeluaran"
```
Merepresentasikan jenis transaksi:
- `"pemasukan"` — Transaksi masuk (income)
- `"pengeluaran"` — Transaksi keluar (expense)

### AppView
```typescript
type AppView = "dashboard" | "transactions" | "budget" | "reports"
```
Merepresentasikan halaman/menu dalam area user:
- `"dashboard"` — Dashboard utama
- `"transactions"` — Halaman manajemen transaksi
- `"budget"` — Halaman manajemen budget
- `"reports"` — Halaman laporan keuangan

### AdminView
```typescript
type AdminView = "users" | "kategori"
```
Merepresentasikan halaman/menu dalam area admin:
- `"users"` — Halaman kelola pengguna
- `"kategori"` — Halaman kelola kategori

### RoleType (implicit)
```typescript
role: "user" | "admin"
```
Merepresentasikan peran pengguna dalam sistem:
- `"user"` — Pengguna biasa
- `"admin"` — Administrator

---

## 5.2 Class Data (Interfaces)

### UserAccount
```typescript
interface UserAccount {
  id: number;           // Unique identifier (timestamp)
  nama: string;         // Nama lengkap pengguna
  email: string;        // Alamat email (unique, lowercase)
  password: string;     // Password pengguna (plain text)
  tanggalDaftar: string; // Tanggal registrasi (YYYY-MM-DD)
  aktif: boolean;       // Status aktivasi akun
}
```

### Transaction
```typescript
interface Transaction {
  id: number;           // Unique identifier (timestamp)
  kategori: string;     // Nama kategori transaksi
  icon: string;         // Emoji ikon kategori
  jenis: TransactionType; // Jenis: "pemasukan" | "pengeluaran"
  jumlah: number;       // Jumlah nominal (Rupiah)
  tanggal: string;      // Tanggal transaksi (YYYY-MM-DD)
  deskripsi: string;    // Keterangan opsional
}
```

### Budget
```typescript
interface Budget {
  id: number;           // Unique identifier (timestamp)
  kategori: string;     // Nama kategori budget
  icon: string;         // Emoji ikon kategori
  batas: number;        // Batas maksimum budget (Rupiah)
}
```

### KategoriItem
```typescript
interface KategoriItem {
  id: number;           // Unique identifier
  nama: string;         // Nama kategori
  icon: string;         // Emoji ikon
  tipe: "pemasukan" | "pengeluaran"; // Tipe kategori
}
```

### Session
```typescript
interface Session {
  role: "user" | "admin"; // Peran pengguna
  nama: string;           // Nama yang ditampilkan
  email: string;          // Email pengguna
  userId?: number;        // ID user (undefined untuk admin)
}
```

### DBShape
```typescript
interface DBShape {
  users: UserAccount[];                    // Daftar semua pengguna
  transactions: Record<number, Transaction[]>; // Transaksi per userId
  budgets: Record<number, Budget[]>;       // Budget per userId
  kategori: KategoriItem[];                // Daftar kategori global
}
```

---

## 5.3 Utility Class

### StorageHelper
Objek `storage` yang menyediakan metode untuk operasi baca/tulis ke Web Storage:

```
┌──────────────────────────────────────────┐
│            StorageHelper (storage)        │
├──────────────────────────────────────────┤
│ + load<T>(key, fallback): T              │  → localStorage.getItem + JSON.parse
│ + save(key, value): void                 │  → localStorage.setItem + JSON.stringify
│ + loadSession(): Session | null          │  → sessionStorage.getItem
│ + saveSession(s: Session | null): void   │  → sessionStorage.setItem / removeItem
└──────────────────────────────────────────┘
```

### HelperFunctions
Fungsi-fungsi utilitas yang digunakan di seluruh aplikasi:

```
┌──────────────────────────────────────────┐
│           HelperFunctions                │
├──────────────────────────────────────────┤
│ + fmt(n: number): string                │  → Format angka ke mata uang IDR
│ + today(): string                        │  → Tanggal hari ini (YYYY-MM-DD)
│ + isValidEmail(email: string): boolean   │  → Validasi format email dengan regex
│ + getInitials(nama: string): string      │  → Ambil inisial dari nama
│ + normCat(s: string): string             │  → Normalisasi nama kategori (lowercase)
│ + persistDB(): void                      │  → Simpan database ke LocalStorage
└──────────────────────────────────────────┘
```

### CustomHooks
React custom hooks yang digunakan:

```
┌──────────────────────────────────────────┐
│              CustomHooks                 │
├──────────────────────────────────────────┤
│ + useModalClose(isOpen, onClose): void   │  → Hook untuk menutup modal saat
│                                          │    tombol Escape ditekan
└──────────────────────────────────────────┘
```

---

## 5.4 React Component

### App (Root Component)
```
┌──────────────────────────────────────────┐
│                  App                      │
├──────────────────────────────────────────┤
│ State:                                    │
│  - view: View                            │
│  - session: Session | null               │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + handleLogin(s: Session): void         │
│  + handleLogout(): void                  │
├──────────────────────────────────────────┤
│ Renders:                                  │
│  → AdminPanel     (jika session.role     │
│                    === "admin")           │
│  → UserAppShell   (jika session.role     │
│                    === "user")            │
│  → AuthPage       (jika view login/      │
│                    register)             │
│  → Landing        (default)              │
└──────────────────────────────────────────┘
```

### Landing
```
┌──────────────────────────────────────────┐
│               Landing                     │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - onLogin: () => void                   │
│  - onRegister: () => void                │
├──────────────────────────────────────────┤
│ Sections:                                 │
│  - Navbar (Logo, tombol Masuk/Daftar)    │
│  - Hero Section (tagline, CTA buttons)   │
│  - Preview Dashboard (mock data)         │
│  - Statistik (10.000+, Rp 2M+, 98%)     │
│  - Footer                                │
└──────────────────────────────────────────┘
```

### AuthPage
```
┌──────────────────────────────────────────┐
│              AuthPage                     │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - mode: "login" | "register"            │
│  - onSwitch: () => void                  │
│  - onSuccess: (session) => void          │
│  - onBack: () => void                    │
├──────────────────────────────────────────┤
│ State:                                    │
│  - showPass: boolean                     │
│  - form: {nama, email, password}         │
│  - errors: Record<string, string>        │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + validate(): Record<string, string>    │
│  + handleSubmit(): void                  │
└──────────────────────────────────────────┘
```

### UserAppShell
```
┌──────────────────────────────────────────┐
│            UserAppShell                   │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - session: Session                      │
│  - onLogout: () => void                  │
├──────────────────────────────────────────┤
│ State:                                    │
│  - view: AppView                         │
│  - sidebarOpen: boolean                  │
│  - transactions: Transaction[]           │
│  - budgets: Budget[]                     │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + saveTransactions(data): void          │
│  + saveBudgets(data): void               │
│  + handleLogout(): void                  │
├──────────────────────────────────────────┤
│ Children:                                 │
│  → UserDashboard                         │
│  → UserTransactions                      │
│  → UserBudget                            │
│  → UserReports                           │
└──────────────────────────────────────────┘
```

### UserDashboard
```
┌──────────────────────────────────────────┐
│           UserDashboard                   │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - session: Session                      │
│  - transactions: Transaction[]           │
├──────────────────────────────────────────┤
│ Computed (useMemo):                       │
│  - totalIn, totalOut, saldo              │
│  - recent (5 transaksi terbaru)          │
│  - areaData (data grafik arus kas)       │
│  - pieData (data distribusi pengeluaran) │
├──────────────────────────────────────────┤
│ Renders:                                  │
│  - Kartu ringkasan (Saldo, In, Out)      │
│  - AreaChart (Arus Kas)                  │
│  - PieChart (Distribusi Pengeluaran)     │
│  - Daftar Transaksi Terkini              │
│  - Empty State (jika belum ada data)     │
└──────────────────────────────────────────┘
```

### UserTransactions
```
┌──────────────────────────────────────────┐
│          UserTransactions                 │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - transactions: Transaction[]           │
│  - onChange: (data) => void              │
├──────────────────────────────────────────┤
│ State:                                    │
│  - search: string                        │
│  - filter: "all" | TransactionType       │
│  - showModal: boolean                    │
│  - showCount: number (pagination)        │
│  - confirm: ConfirmState | null          │
│  - form: {...}                           │
│  - formErrors: Record<string, string>    │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + validateForm(): Record               │
│  + handleAdd(): void                     │
└──────────────────────────────────────────┘
```

### UserBudget
```
┌──────────────────────────────────────────┐
│             UserBudget                    │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - budgets: Budget[]                     │
│  - transactions: Transaction[]           │
│  - onChange: (data) => void              │
├──────────────────────────────────────────┤
│ State:                                    │
│  - showModal: boolean                    │
│  - confirm: ConfirmState | null          │
│  - form: {kategori, icon, batas}         │
│  - formErrors: Record<string, string>    │
├──────────────────────────────────────────┤
│ Computed (useMemo):                       │
│  - computed: Budget[] + terpakai         │
│    (menghitung total pengeluaran per     │
│    kategori dari transactions)           │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + validateForm(): Record               │
│  + handleAdd(): void                     │
└──────────────────────────────────────────┘
```

### UserReports
```
┌──────────────────────────────────────────┐
│            UserReports                    │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - transactions: Transaction[]           │
│  - session: Session                      │
├──────────────────────────────────────────┤
│ Computed (useMemo):                       │
│  - totalIn, totalOut, saldo              │
│  - cats (pengeluaran per kategori)       │
│  - barData (data grafik bulanan)         │
├──────────────────────────────────────────┤
│ Renders:                                  │
│  - Kartu Saldo Akhir                     │
│  - BarChart (Pemasukan vs Pengeluaran)   │
│  - Tabel Pengeluaran per Kategori        │
│  - Empty State (jika belum ada data)     │
└──────────────────────────────────────────┘
```

### AdminPanel
```
┌──────────────────────────────────────────┐
│            AdminPanel                     │
├──────────────────────────────────────────┤
│ Props:                                    │
│  - onLogout: () => void                  │
├──────────────────────────────────────────┤
│ State:                                    │
│  - view: AdminView                       │
│  - sidebarOpen: boolean                  │
│  - users: UserAccount[]                  │
│  - kategori: KategoriItem[]              │
│  - showKatModal: boolean                 │
│  - confirm: ConfirmState | null          │
│  - katForm: {nama, icon, tipe}           │
│  - katErrors: Record<string, string>     │
├──────────────────────────────────────────┤
│ Methods:                                  │
│  + refreshUsers(): void                  │
│  + refreshKat(): void                    │
│  + toggleUser(id): void                  │
│  + deleteUser(id): void                  │
│  + validateKat(): Record                 │
│  + addKategori(): void                   │
│  + deleteKategori(id): void              │
│  + handleLogout(): void                  │
└──────────────────────────────────────────┘
```

---

## 5.5 Relasi Antar Class

```
┌────────┐        renders         ┌────────────┐
│  App   │───────────────────────►│  Landing   │
│        │                        └────────────┘
│        │        renders         ┌────────────┐
│        │───────────────────────►│  AuthPage  │
│        │                        └────────────┘
│        │        renders         ┌──────────────┐
│        │───────────────────────►│ UserAppShell │
│        │                        │              │──renders──► UserDashboard
│        │                        │              │──renders──► UserTransactions
│        │                        │              │──renders──► UserBudget
│        │                        │              │──renders──► UserReports
│        │                        └──────────────┘
│        │        renders         ┌────────────┐
│        │───────────────────────►│ AdminPanel │
└────────┘                        └────────────┘

┌────────────────┐    uses     ┌────────────────┐
│ All Components │────────────►│ StorageHelper  │
└────────────────┘             └────────┬───────┘
                                        │ read/write
                          ┌─────────────┼─────────────┐
                          ▼                           ▼
                   ┌──────────────┐           ┌──────────────┐
                   │ LocalStorage │           │SessionStorage│
                   │ (fintrack_db)│           │(fintrack_    │
                   │              │           │  session)    │
                   └──────────────┘           └──────────────┘

┌────────────────┐    uses     ┌────────────────┐
│ UserDashboard  │────────────►│   Recharts     │
│ UserReports    │             │ (AreaChart,    │
│                │             │  PieChart,     │
│                │             │  BarChart)     │
└────────────────┘             └────────────────┘

┌────────────────┐    uses     ┌────────────────┐
│ Multiple Comp. │────────────►│ ConfirmDialog  │
│ (Transactions, │             │ FieldError     │
│  Budget, Admin)│             │ Logo           │
└────────────────┘             └────────────────┘
```

**Deskripsi Relasi:**

| Relasi | Dari | Ke | Tipe | Keterangan |
|---|---|---|---|---|
| Renders | App | Landing | Conditional | Ketika `view === "landing"` dan tidak ada session |
| Renders | App | AuthPage | Conditional | Ketika `view === "login"` atau `"register"` |
| Renders | App | UserAppShell | Conditional | Ketika `session.role === "user"` |
| Renders | App | AdminPanel | Conditional | Ketika `session.role === "admin"` |
| Renders | UserAppShell | UserDashboard | Conditional | Ketika `view === "dashboard"` |
| Renders | UserAppShell | UserTransactions | Conditional | Ketika `view === "transactions"` |
| Renders | UserAppShell | UserBudget | Conditional | Ketika `view === "budget"` |
| Renders | UserAppShell | UserReports | Conditional | Ketika `view === "reports"` |
| Uses | All Components | StorageHelper | Dependency | Untuk operasi baca/tulis data |
| Uses | Dashboard, Reports | Recharts | Dependency | Untuk visualisasi grafik |
| Uses | Multiple | ConfirmDialog | Composition | Untuk dialog konfirmasi hapus |

---

# BAB VI — ENTITY RELATIONSHIP DIAGRAM (ERD)

## 6.1 Entitas

### UserAccount
Menyimpan data akun pengguna yang terdaftar dalam sistem.

| Atribut | Tipe | Keterangan |
|---|---|---|
| **id** (PK) | number | Primary key, generated from `Date.now()` |
| nama | string | Nama lengkap pengguna |
| email | string | Email unik (digunakan untuk login) |
| password | string | Password pengguna |
| tanggalDaftar | string | Tanggal registrasi (YYYY-MM-DD) |
| aktif | boolean | Status aktivasi akun |

### Transaction
Menyimpan data transaksi keuangan milik pengguna.

| Atribut | Tipe | Keterangan |
|---|---|---|
| **id** (PK) | number | Primary key, generated from `Date.now()` |
| kategori | string | Nama kategori transaksi |
| icon | string | Emoji ikon kategori |
| jenis | TransactionType | `"pemasukan"` atau `"pengeluaran"` |
| jumlah | number | Nominal transaksi (Rupiah) |
| tanggal | string | Tanggal transaksi (YYYY-MM-DD) |
| deskripsi | string | Keterangan opsional |
| *userId* (FK) | number | Foreign key ke UserAccount (implicit, melalui key di `Record<number, Transaction[]>`) |

### Budget
Menyimpan data budget pengeluaran per kategori milik pengguna.

| Atribut | Tipe | Keterangan |
|---|---|---|
| **id** (PK) | number | Primary key, generated from `Date.now()` |
| kategori | string | Nama kategori budget |
| icon | string | Emoji ikon kategori |
| batas | number | Batas maksimum budget (Rupiah) |
| *userId* (FK) | number | Foreign key ke UserAccount (implicit) |

### KategoriItem
Menyimpan daftar kategori transaksi yang berlaku secara global.

| Atribut | Tipe | Keterangan |
|---|---|---|
| **id** (PK) | number | Primary key |
| nama | string | Nama kategori |
| icon | string | Emoji ikon |
| tipe | string | `"pemasukan"` atau `"pengeluaran"` |

### AdminAccount (Virtual)
Admin tidak memiliki entitas tersimpan di database. Autentikasi dilakukan melalui perbandingan kredensial statis yang di-hardcode dalam kode sumber.

| Atribut | Tipe | Keterangan |
|---|---|---|
| email | string (hardcoded) | `"admin"` |
| password | string (hardcoded) | `"admin123"` |
| role | string (hardcoded) | `"admin"` |

---

## 6.2 Relasi

### User → Transaction
- **Jenis**: One-to-Many
- **Deskripsi**: Satu user dapat memiliki banyak transaksi.
- **Implementasi**: `db.transactions` bertipe `Record<number, Transaction[]>` dimana key adalah `userId`.
- **Cascade Delete**: Ketika user dihapus, seluruh transaksi user tersebut juga dihapus (`delete db.transactions[id]`).

### User → Budget
- **Jenis**: One-to-Many
- **Deskripsi**: Satu user dapat memiliki banyak budget.
- **Implementasi**: `db.budgets` bertipe `Record<number, Budget[]>` dimana key adalah `userId`.
- **Cascade Delete**: Ketika user dihapus, seluruh budget user tersebut juga dihapus (`delete db.budgets[id]`).

### Budget → Transaction
- **Jenis**: Logical Association (bukan foreign key)
- **Deskripsi**: Budget dipantau melalui pencocokan nama kategori antara budget dan transaksi pengeluaran.
- **Implementasi**: Menggunakan `normCat()` untuk membandingkan nama kategori secara case-insensitive.
  ```typescript
  const terpakai = transactions
    .filter(t => t.jenis === "pengeluaran" && normCat(t.kategori) === normCat(b.kategori))
    .reduce((s, t) => s + t.jumlah, 0);
  ```

### Admin → User
- **Jenis**: Management Relationship
- **Deskripsi**: Admin dapat mengelola (aktivasi, nonaktifkan, hapus) akun user.
- **Implementasi**: Admin langsung memanipulasi array `db.users` dan memanggil `persistDB()`.

### Admin → Kategori
- **Jenis**: Management Relationship
- **Deskripsi**: Admin dapat menambah dan menghapus kategori global.
- **Implementasi**: Admin langsung memanipulasi array `db.kategori` dan memanggil `persistDB()`.

---

## 6.3 Kardinalitas

```
┌──────────────┐      1 : N       ┌──────────────┐
│  UserAccount │──────────────────►│  Transaction │
│              │                   │              │
│  id (PK)     │                   │  id (PK)     │
│  nama        │                   │  kategori    │
│  email       │                   │  icon        │
│  password    │      1 : N       │  jenis       │
│  tanggalDftr │──────────────┐   │  jumlah      │
│  aktif       │              │   │  tanggal     │
└──────┬───────┘              │   │  deskripsi   │
       │                      │   └──────────────┘
       │ N : 1 (managed by)   │
       │                      │   ┌──────────────┐
┌──────┴───────┐              └──►│    Budget    │
│ AdminAccount │                  │              │
│ (Virtual)    │                  │  id (PK)     │
│              │──────────────┐   │  kategori    │
│  email       │   1 : N      │   │  icon        │
│  password    │  (manages)   │   │  batas       │
└──────────────┘              │   └──────┬───────┘
                              │          │
                              │          │ Logical
                              │          │ Association
                              │          │ (by kategori name)
                              │          │
                              │   ┌──────┴───────┐
                              └──►│ KategoriItem │
                                  │              │
                                  │  id (PK)     │
                                  │  nama        │
                                  │  icon        │
                                  │  tipe        │
                                  └──────────────┘
```

**Ringkasan Kardinalitas:**

| Relasi | Kardinalitas | Keterangan |
|---|---|---|
| UserAccount — Transaction | 1 : N | Satu user memiliki banyak transaksi |
| UserAccount — Budget | 1 : N | Satu user memiliki banyak budget |
| Budget — Transaction | N : N (logical) | Satu budget bisa cocok dengan banyak transaksi (berdasarkan nama kategori), dan sebaliknya |
| Admin — UserAccount | 1 : N | Satu admin mengelola banyak user |
| Admin — KategoriItem | 1 : N | Satu admin mengelola banyak kategori |

---

## 6.4 Struktur Database

Seluruh data disimpan dalam satu key LocalStorage (`fintrack_db`) dengan struktur JSON berikut:

```json
{
  "users": [
    {
      "id": 1721900000000,
      "nama": "Andi Wijaya",
      "email": "andi@email.com",
      "password": "password123",
      "tanggalDaftar": "2025-07-25",
      "aktif": true
    }
  ],
  "transactions": {
    "1721900000000": [
      {
        "id": 1721900100000,
        "kategori": "Gaji",
        "icon": "💼",
        "jenis": "pemasukan",
        "jumlah": 4500000,
        "tanggal": "2025-07-01",
        "deskripsi": "Gaji bulan Juli"
      },
      {
        "id": 1721900200000,
        "kategori": "Makan & Minum",
        "icon": "🍜",
        "jenis": "pengeluaran",
        "jumlah": 350000,
        "tanggal": "2025-07-10",
        "deskripsi": "Makan siang minggu ini"
      }
    ]
  },
  "budgets": {
    "1721900000000": [
      {
        "id": 1721900300000,
        "kategori": "Makan & Minum",
        "icon": "🍜",
        "batas": 1000000
      }
    ]
  },
  "kategori": [
    { "id": 1, "nama": "Gaji", "icon": "💼", "tipe": "pemasukan" },
    { "id": 2, "nama": "Freelance", "icon": "💻", "tipe": "pemasukan" },
    { "id": 3, "nama": "Investasi", "icon": "📈", "tipe": "pemasukan" },
    { "id": 4, "nama": "Bonus", "icon": "🎁", "tipe": "pemasukan" },
    { "id": 5, "nama": "Makan & Minum", "icon": "🍜", "tipe": "pengeluaran" },
    { "id": 6, "nama": "Transportasi", "icon": "🚗", "tipe": "pengeluaran" },
    { "id": 7, "nama": "Belanja", "icon": "🛒", "tipe": "pengeluaran" },
    { "id": 8, "nama": "Kesehatan", "icon": "🏥", "tipe": "pengeluaran" },
    { "id": 9, "nama": "Hiburan", "icon": "🎮", "tipe": "pengeluaran" },
    { "id": 10, "nama": "Pendidikan", "icon": "📚", "tipe": "pengeluaran" },
    { "id": 11, "nama": "Tagihan", "icon": "🏠", "tipe": "pengeluaran" }
  ]
}
```

---

# BAB VII — SEQUENCE DIAGRAM

## 7.1 Sequence Diagram Registrasi

```
User          Landing       AuthPage       Validator       DB(localStorage)   SessionStorage
 │               │              │              │                │                  │
 │─ Buka App ──►│              │              │                │                  │
 │               │              │              │                │                  │
 │─ Klik        │              │              │                │                  │
 │  "Daftar"───►│              │              │                │                  │
 │               │─setView     │              │                │                  │
 │               │ ("register")│              │                │                  │
 │               │             │              │                │                  │
 │               │◄────────────│              │                │                  │
 │◄──────────── render AuthPage(mode="register")              │                  │
 │               │              │              │                │                  │
 │─ Isi Form ──────────────────►│              │                │                  │
 │ (nama,email,                │              │                │                  │
 │  password)                  │              │                │                  │
 │               │              │              │                │                  │
 │─ Klik "Daftar ─────────────►│              │                │                  │
 │  Sekarang"   │              │              │                │                  │
 │               │              │─ validate()─►│                │                  │
 │               │              │              │                │                  │
 │               │              │◄─ errors={}──│                │                  │
 │               │              │              │                │                  │
 │               │              │─ cek email ──────────────────►│                  │
 │               │              │  duplikasi   │                │                  │
 │               │              │◄─ not found ─────────────────│                  │
 │               │              │              │                │                  │
 │               │              │─ push newUser ───────────────►│                  │
 │               │              │  db.users    │                │                  │
 │               │              │─ init transactions[id]=[] ──►│                  │
 │               │              │─ init budgets[id]=[] ────────►│                  │
 │               │              │─ persistDB() ────────────────►│                  │
 │               │              │              │                │                  │
 │               │              │─ saveSession(session) ──────────────────────────►│
 │               │              │              │                │                  │
 │               │              │─ onSuccess(session) ──────►App                  │
 │               │              │              │          setSession(s)            │
 │               │              │              │                │                  │
 │◄──────────── render UserAppShell (Dashboard)│                │                  │
 │               │              │              │                │                  │
```

---

## 7.2 Sequence Diagram Login

```
User          Landing       AuthPage       DB(localStorage)   SessionStorage
 │               │              │                │                  │
 │─ Klik        │              │                │                  │
 │  "Masuk" ───►│              │                │                  │
 │               │─setView     │                │                  │
 │               │ ("login") ─►│                │                  │
 │               │              │                │                  │
 │◄──────────── render AuthPage(mode="login")   │                  │
 │               │              │                │                  │
 │─ Isi Form ──────────────────►│                │                  │
 │ (email, password)           │                │                  │
 │               │              │                │                  │
 │─ Klik "Masuk" ──────────────►│                │                  │
 │               │              │                │                  │
 │               │              │─── Cek apakah ─┤                  │
 │               │              │    admin?       │                  │
 │               │              │    (email===    │                  │
 │               │              │    "admin" &&   │                  │
 │               │              │    password===  │                  │
 │               │              │    "admin123")  │                  │
 │               │              │                │                  │
 │               │         [Jika User Biasa]     │                  │
 │               │              │─ db.users.find()──────────────►│  │
 │               │              │  (email match   │               │  │
 │               │              │   + password    │               │  │
 │               │              │   match)        │               │  │
 │               │              │◄─ found user ──────────────────│  │
 │               │              │                │                  │
 │               │              │─ Cek u.aktif ──┤                  │
 │               │              │                │                  │
 │               │         [Jika aktif=true]     │                  │
 │               │              │─ saveSession({role:"user",...})──►│
 │               │              │                │                  │
 │               │              │─ onSuccess(session) ──────►App   │
 │               │              │                │     setSession   │
 │               │              │                │                  │
 │◄──────────── render UserAppShell (Dashboard)  │                  │
 │               │              │                │                  │
 │               │         [Jika Admin]          │                  │
 │               │              │─ saveSession({role:"admin",...})─►│
 │               │              │─ onSuccess(session) ──────►App   │
 │◄──────────── render AdminPanel                │                  │
```

---

## 7.3 Sequence Diagram Tambah Transaksi

```
User        UserTransactions    Validator     DB(localStorage)   UserAppShell
 │                │                │               │                │
 │─ Klik "+       │                │               │                │
 │  Tambah" ─────►│                │               │                │
 │                │                │               │                │
 │◄────────────── render Modal     │               │                │
 │                │ Tambah         │               │                │
 │                │ Transaksi      │               │                │
 │                │                │               │                │
 │─ Pilih Jenis   │                │               │                │
 │  (Pemasukan/   │                │               │                │
 │   Pengeluaran) │                │               │                │
 │─ Pilih Ikon ──►│                │               │                │
 │─ Isi Kategori ►│                │               │                │
 │─ Isi Jumlah ──►│                │               │                │
 │─ Pilih Tanggal►│                │               │                │
 │─ Isi Deskripsi►│                │               │                │
 │                │                │               │                │
 │─ Klik "Simpan  │                │               │                │
 │  Transaksi" ──►│                │               │                │
 │                │─validateForm()►│               │                │
 │                │                │               │                │
 │                │◄─ errors={} ──│               │                │
 │                │                │               │                │
 │                │─ Create new Transaction        │                │
 │                │  {id: Date.now(), ...}         │                │
 │                │                │               │                │
 │                │─ onChange([newTx, ...existing])────────────────►│
 │                │                │               │  saveTransactions()
 │                │                │               │      │         │
 │                │                │               │◄─────┘         │
 │                │                │               │  db.transactions│
 │                │                │               │  [userId]=data │
 │                │                │               │  persistDB()   │
 │                │                │               │                │
 │                │─ setShowModal(false)            │                │
 │                │─ reset form    │               │                │
 │                │                │               │                │
 │◄────────────── render updated   │               │                │
 │                │ table          │               │                │
```

---

## 7.4 Sequence Diagram Monitoring Budget

```
User          UserBudget        Transactions[]    Computed(useMemo)
 │                │                   │                  │
 │─ Buka menu    │                   │                  │
 │  "Budget" ───►│                   │                  │
 │                │                   │                  │
 │                │─ useMemo: compute budget monitoring ──────────►│
 │                │                   │                  │
 │                │  for each budget: │                  │
 │                │    filter transactions ────────────►│
 │                │    where jenis === "pengeluaran"    │
 │                │    && normCat(t.kategori)           │
 │                │       === normCat(b.kategori)       │
 │                │    reduce sum jumlah                │
 │                │                   │                  │
 │                │◄──────────── return computed[]      │
 │                │    [{...budget, terpakai: sum}]     │
 │                │                   │                  │
 │                │─ Hitung pct = (terpakai/batas)*100  │
 │                │                   │                  │
 │                │─ Tentukan warna:  │                  │
 │                │   pct < 80%  → hijau (bg-primary)   │
 │                │   pct >= 80% → kuning (bg-amber-500)│
 │                │   pct > 100% → merah (bg-destructive│
 │                │                + animate-pulse)     │
 │                │                   │                  │
 │◄────────────── render budget cards │                  │
 │                │ dengan progress bar                 │
 │                │ dan indikator warna                 │
 │                │                   │                  │
 │  [Contoh tampilan kartu budget]    │                  │
 │  ┌───────────────────────────────┐ │                  │
 │  │ 🍜 Makan & Minum             │ │                  │
 │  │ Rp 800.000 / Rp 1.000.000    │ │                  │
 │  │ ████████████████░░░░  80%    │ │                  │
 │  │ Sisa: Rp 200.000  ⚠ Hampir  │ │                  │
 │  └───────────────────────────────┘ │                  │
```

---

## 7.5 Sequence Diagram Admin Mengelola User

```
Admin         AdminPanel         DB(localStorage)     User(affected)
 │                │                    │                    │
 │─ Login sebagai │                    │                    │
 │  admin ───────►│                    │                    │
 │                │                    │                    │
 │◄────────────── render Admin Panel   │                    │
 │                │ (view: "users")    │                    │
 │                │                    │                    │
 │                │─ Baca db.users ───►│                    │
 │                │◄─ users[] ────────│                    │
 │                │                    │                    │
 │◄────────────── render statistik     │                    │
 │                │ (Total, Aktif,     │                    │
 │                │  Nonaktif) +       │                    │
 │                │  daftar user       │                    │
 │                │                    │                    │
 │─ [TOGGLE USER] │                    │                    │
 │  Klik ikon ───►│                    │                    │
 │  UserX/UserCheck                    │                    │
 │                │─ toggleUser(id) ──►│                    │
 │                │   u.aktif = !aktif │                    │
 │                │─ persistDB() ─────►│                    │
 │                │─ refreshUsers() ──►│                    │
 │                │                    │                    │
 │                │                    │        (Jika user sedang login
 │                │                    │         dan dinonaktifkan)
 │                │                    │                    │
 │                │                    │──── useEffect ────►│
 │                │                    │     cek u.aktif    │
 │                │                    │     → auto logout  │
 │                │                    │                    │
 │─ [HAPUS USER]  │                    │                    │
 │  Klik Trash ──►│                    │                    │
 │                │◄── ConfirmDialog   │                    │
 │                │                    │                    │
 │─ Klik "Hapus"─►│                    │                    │
 │                │─ deleteUser(id) ──►│                    │
 │                │   db.users.filter  │                    │
 │                │   delete transactions[id]              │
 │                │   delete budgets[id] │                  │
 │                │─ persistDB() ─────►│                    │
 │                │─ refreshUsers() ──►│                    │
 │                │                    │                    │
 │◄────────────── render updated list  │                    │
```

---

## 7.6 Sequence Diagram Admin Mengelola Kategori

```
Admin         AdminPanel         Validator        DB(localStorage)
 │                │                  │                 │
 │─ Pilih menu   │                  │                 │
 │  "Kelola      │                  │                 │
 │   Kategori"──►│                  │                 │
 │                │─ Baca db.kategori──────────────────►│
 │                │◄─ kategori[] ─────────────────────│
 │                │                  │                 │
 │◄────────────── render kategori    │                 │
 │                │ (dikelompokkan   │                 │
 │                │  Pemasukan /     │                 │
 │                │  Pengeluaran)    │                 │
 │                │                  │                 │
 │─ [TAMBAH]     │                  │                 │
 │  Klik "+      │                  │                 │
 │  Tambah" ────►│                  │                 │
 │                │                  │                 │
 │◄────────────── render Modal       │                 │
 │                │                  │                 │
 │─ Pilih Tipe ──►│                  │                 │
 │─ Isi Nama ────►│                  │                 │
 │─ Isi Ikon ────►│                  │                 │
 │                │                  │                 │
 │─ Klik         │                  │                 │
 │  "Simpan" ───►│                  │                 │
 │                │─ validateKat() ─►│                 │
 │                │                  │                 │
 │                │◄─ errors={} ────│                 │
 │                │                  │                 │
 │                │─ Cek duplikasi ──►│                 │
 │                │  (nama + tipe)   │                 │
 │                │◄─ not found ────│                 │
 │                │                  │                 │
 │                │─ db.kategori.push(newK) ──────────►│
 │                │─ persistDB() ────────────────────►│
 │                │─ refreshKat()    │                 │
 │                │                  │                 │
 │◄────────────── render updated     │                 │
 │                │ kategori list    │                 │
 │                │                  │                 │
 │─ [HAPUS]      │                  │                 │
 │  Klik Trash ──►│                  │                 │
 │                │◄── ConfirmDialog  │                 │
 │─ Konfirmasi ──►│                  │                 │
 │                │─ deleteKategori(id) ──────────────►│
 │                │   db.kategori.filter               │
 │                │─ persistDB() ────────────────────►│
 │                │─ refreshKat()    │                 │
 │◄────────────── render updated list│                 │
```

---

# BAB VIII — IMPLEMENTASI DAN ANALISIS SISTEM

## 8.1 Implementasi Database LocalStorage

### Strategi Penyimpanan
Aplikasi FinTrack menggunakan pendekatan **Single Key Storage** dimana seluruh data aplikasi disimpan dalam satu key LocalStorage (`fintrack_db`). Strategi ini memudahkan operasi backup, restore, dan sinkronisasi data.

### Implementasi Storage Helper

```typescript
const storage = {
  load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  save(key: string, value: unknown) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
};
```

**Fitur utama:**
- **Generic type `<T>`**: Mendukung tipe data yang berbeda-beda dengan type safety.
- **Error handling**: Menggunakan try-catch untuk menangani kasus data corrupt atau storage penuh.
- **Fallback value**: Mengembalikan nilai default jika data tidak ditemukan atau terjadi error.
- **JSON serialization**: Data secara otomatis di-serialize (stringify) saat disimpan dan di-parse saat dibaca.

### Inisialisasi Database

```typescript
const DEFAULT_DB: DBShape = {
  users: [],
  transactions: {},
  budgets: {},
  kategori: DEFAULT_KATEGORI,
};

const db: DBShape = storage.load("fintrack_db", DEFAULT_DB);
if (!db.kategori || db.kategori.length === 0) db.kategori = DEFAULT_KATEGORI;
```

Database diinisialisasi saat aplikasi pertama kali dimuat. Jika data sudah ada di LocalStorage, data tersebut akan dimuat. Jika belum, `DEFAULT_DB` akan digunakan. Terdapat juga pengecekan backward compatibility untuk memastikan field `kategori` selalu terisi.

### Persistensi Data

```typescript
function persistDB() {
  storage.save("fintrack_db", db);
}
```

Fungsi `persistDB()` dipanggil setiap kali terjadi perubahan data (tambah transaksi, hapus budget, toggle user, dll) untuk memastikan data selalu tersinkronisasi dengan LocalStorage.

---

## 8.2 Session Management

### Penyimpanan Sesi

```typescript
loadSession(): Session | null {
  try {
    const raw = sessionStorage.getItem("fintrack_session");
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch { return null; }
},
saveSession(s: Session | null) {
  try {
    if (s) sessionStorage.setItem("fintrack_session", JSON.stringify(s));
    else sessionStorage.removeItem("fintrack_session");
  } catch {}
},
```

### Mekanisme Session
1. **Login**: Saat login berhasil, session disimpan ke SessionStorage dan state `session` di-update.
2. **Restore Session**: Saat aplikasi dimuat ulang, session dibaca dari SessionStorage melalui lazy initialization: `useState<Session | null>(() => storage.loadSession())`.
3. **Logout**: Session dihapus dari SessionStorage dan state di-reset ke `null`.
4. **Auto-logout**: Pada `UserAppShell`, terdapat `useEffect` yang memeriksa apakah akun user masih aktif. Jika admin menonaktifkan user yang sedang login, user tersebut akan otomatis ter-logout.

### Keuntungan Menggunakan SessionStorage
- **Otomatis expired**: Sesi berakhir saat tab/window ditutup.
- **Isolasi antar tab**: Setiap tab browser memiliki sesi terpisah.
- **Keamanan**: Data sesi tidak persisten sehingga mengurangi risiko penyalahgunaan.

---

## 8.3 Validasi Form

### Validasi Registrasi
```typescript
const validate = () => {
  const e: Record<string, string> = {};
  if (!isLogin && !form.nama.trim()) e.nama = "Nama lengkap wajib diisi.";
  if (!form.email.trim()) {
    e.email = "Email wajib diisi.";
  } else if (!isLogin && !isValidEmail(form.email)) {
    e.email = "Format email tidak valid.";
  }
  if (!form.password) e.password = "Password wajib diisi.";
  else if (!isLogin && form.password.length < 6) e.password = "Password minimal 6 karakter.";
  return e;
};
```

**Aturan validasi registrasi:**
- Nama lengkap: Wajib diisi (tidak boleh kosong setelah trim).
- Email: Wajib diisi, format harus valid (regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`), tidak boleh sudah terdaftar.
- Password: Wajib diisi, minimal 6 karakter.

### Validasi Transaksi
```typescript
const validateForm = () => {
  const e: Record<string, string> = {};
  if (!form.kategori.trim()) e.kategori = "Kategori wajib diisi.";
  if (!form.jumlah) e.jumlah = "Jumlah wajib diisi.";
  else if (parseInt(form.jumlah) <= 0) e.jumlah = "Jumlah harus lebih dari 0.";
  if (!form.tanggal) e.tanggal = "Tanggal wajib diisi.";
  return e;
};
```

**Aturan validasi transaksi:**
- Kategori: Wajib diisi.
- Jumlah: Wajib diisi dan harus lebih dari 0.
- Tanggal: Wajib diisi.

### Validasi Budget
**Aturan validasi budget:**
- Nama kategori: Wajib diisi, tidak boleh duplikat (case-insensitive via `normCat()`).
- Batas budget: Wajib diisi dan harus lebih dari 0.

### Validasi Kategori (Admin)
**Aturan validasi kategori:**
- Nama kategori: Wajib diisi, tidak boleh duplikat untuk tipe yang sama (case-insensitive).

### Implementasi Error Display
Setiap field form yang memiliki error ditampilkan menggunakan komponen `FieldError`:
```typescript
function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-xs text-destructive mt-1 flex items-center gap-1">
    <AlertCircle className="w-3 h-3" />{msg}
  </p>;
}
```

---

## 8.4 Monitoring Budget

### Mekanisme Perhitungan

Budget monitoring dilakukan secara real-time menggunakan `useMemo` yang akan menghitung ulang setiap kali data `budgets` atau `transactions` berubah:

```typescript
const computed = useMemo(() => budgets.map(b => {
  const terpakai = transactions
    .filter(t => t.jenis === "pengeluaran" && normCat(t.kategori) === normCat(b.kategori))
    .reduce((s, t) => s + t.jumlah, 0);
  return { ...b, terpakai };
}), [budgets, transactions]);
```

### Logika Pencocokan Kategori
Pencocokan antara budget dan transaksi dilakukan berdasarkan nama kategori menggunakan fungsi `normCat()` yang menormalisasi nama kategori ke lowercase setelah di-trim:
```typescript
function normCat(s: string) {
  return s.trim().toLowerCase();
}
```

### Sistem Peringatan Visual

| Kondisi | Persentase | Warna | Efek Visual |
|---|---|---|---|
| Normal | < 80% | Hijau (`bg-primary`) | Progress bar hijau statis |
| Warning | ≥ 80% dan ≤ 100% | Kuning (`bg-amber-500`) | Progress bar kuning + label "Hampir habis" |
| Over Budget | > 100% | Merah (`bg-destructive`) | Progress bar merah + animasi pulse + label "Kelebihan" |

### Perhitungan Persentase

```typescript
const pct = b.batas > 0 ? Math.round((b.terpakai / b.batas) * 100) : 0;
const over = pct > 100;
const warn = pct >= 80 && !over;
const kelebihan = b.terpakai - b.batas;
```

---

## 8.5 Visualisasi Data

### Dashboard — Area Chart (Arus Kas)
**Tujuan**: Menampilkan tren pemasukan dan pengeluaran per bulan.

**Pemrosesan Data:**
```typescript
const areaData = useMemo(() => {
  const months: Record<string, { pemasukan: number; pengeluaran: number }> = {};
  transactions.forEach(t => {
    const key = t.tanggal.slice(0, 7); // Ambil YYYY-MM
    if (!months[key]) months[key] = { pemasukan: 0, pengeluaran: 0 };
    months[key][t.jenis] += t.jumlah;
  });
  return Object.entries(months).sort().map(([k, v]) => ({
    bulan: new Date(k + "-01").toLocaleDateString("id-ID", { month: "short", year: "2-digit" }),
    ...v,
  }));
}, [transactions]);
```

**Syarat Tampil**: Minimal 2 bulan data transaksi yang berbeda.

### Dashboard — Pie Chart (Distribusi Pengeluaran)
**Tujuan**: Menampilkan proporsi pengeluaran per kategori.

**Pemrosesan Data:**
- Filter transaksi jenis "pengeluaran"
- Kelompokkan dan jumlahkan per kategori
- Ambil maksimal 6 kategori teratas
- Palet warna: `["#1a8c3a", "#f59e0b", "#3b82f6", "#8b5cf6", "#dc2626", "#ec4899"]`

### Laporan — Bar Chart (Pemasukan vs Pengeluaran)
**Tujuan**: Perbandingan visual pemasukan dan pengeluaran per bulan.

**Visualisasi:**
- Bar hijau (`#1a8c3a`) untuk pemasukan
- Bar merah (`#dc2626`, opacity 0.7) untuk pengeluaran
- Rounded corners pada bagian atas bar (`radius={[4, 4, 0, 0]}`)

### Fitur Umum Visualisasi
- **ResponsiveContainer**: Grafik otomatis menyesuaikan lebar container.
- **Tooltip**: Menampilkan detail saat hover, dengan format mata uang Indonesia.
- **Legend**: Label keterangan untuk setiap series data.
- **Custom Formatting**: Sumbu Y menggunakan format jutaan (`{(v / 1000000).toFixed(1)}jt`).

---

## 8.6 Keamanan Sistem

### 1. Validasi Input
Setiap form input divalidasi sebelum data disimpan:
- Validasi field kosong
- Validasi format email dengan regex
- Validasi panjang minimum password (6 karakter)
- Validasi nilai numerik (jumlah > 0)
- Validasi duplikasi data (email, nama kategori, nama budget)
- Pembatasan panjang input (`maxLength` pada field nama, kategori, deskripsi)

### 2. Kontrol Akses Berbasis Peran
Sistem menerapkan pemisahan akses berdasarkan peran:
- **User**: Hanya dapat mengakses data milik sendiri (isolated by `userId`).
- **Admin**: Hanya dapat mengakses fitur administrasi (kelola user dan kategori).
- Routing dikontrol melalui conditional rendering berdasarkan `session.role`.

### 3. Auto-Logout untuk Akun Nonaktif
```typescript
useEffect(() => {
  if (session.userId) {
    const u = db.users.find(u => u.id === session.userId);
    if (!u || !u.aktif) onLogout();
  }
});
```
Mekanisme ini memastikan user yang akunnya dinonaktifkan oleh admin akan langsung ter-logout.

### 4. Konfirmasi Hapus
Setiap operasi penghapusan data (transaksi, budget, user, kategori) memerlukan konfirmasi eksplisit melalui `ConfirmDialog` untuk mencegah penghapusan yang tidak disengaja.

### 5. Isolasi Data per User
Data transaksi dan budget disimpan dalam `Record<number, T[]>` yang di-key berdasarkan `userId`, sehingga setiap user hanya dapat mengakses data miliknya sendiri.

### 6. Keterbatasan Keamanan
- **Password tersimpan dalam plain text** — Tidak menggunakan hashing karena aplikasi berjalan sepenuhnya di sisi klien.
- **Kredensial admin di-hardcode** — Username dan password admin tersimpan langsung dalam source code.
- **LocalStorage accessible** — Data dapat dilihat melalui DevTools browser.
- Keterbatasan ini dapat diterima karena aplikasi ini dirancang sebagai aplikasi personal tracking yang berjalan secara lokal.

---

## 8.7 Format Data dan Lokalisasi

### Format Mata Uang
```typescript
const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(n);
```
Menggunakan `Intl.NumberFormat` dengan locale `id-ID` dan mata uang `IDR` untuk format Rupiah Indonesia (contoh: `Rp 4.500.000`).

### Format Tanggal
- **Penyimpanan**: Format ISO `YYYY-MM-DD` (contoh: `"2025-07-25"`).
- **Tampilan**: Menggunakan `toLocaleDateString("id-ID", ...)` untuk format Indonesia.
  - Header: `weekday: "long", year: "numeric", month: "long", day: "numeric"` → "Jumat, 25 Juli 2025"
  - Grafik: `month: "short", year: "2-digit"` → "Jul 25"
  - Budget: `month: "long", year: "numeric"` → "Juli 2025"

### Format Angka pada Grafik
Sumbu Y pada grafik menggunakan format jutaan:
```typescript
tickFormatter={v => `${(v / 1000000).toFixed(1)}jt`}
```
Contoh: `4500000` → `4.5jt`

### Bahasa Antarmuka
Seluruh antarmuka aplikasi menggunakan **Bahasa Indonesia**, termasuk:
- Label form dan tombol
- Pesan error dan validasi
- Kategori default (Gaji, Freelance, Makan & Minum, Transportasi, dll.)
- Notifikasi dan dialog konfirmasi

---

# BAB IX — TEKNOLOGI DAN DEPENDENSI

## 9.1 Production Dependencies

| No | Package | Versi | Deskripsi |
|---|---|---|---|
| 1 | `@emotion/react` | 11.14.0 | CSS-in-JS library untuk React |
| 2 | `@emotion/styled` | 11.14.1 | Styled components menggunakan Emotion |
| 3 | `@mui/icons-material` | 7.3.5 | Koleksi ikon Material Design |
| 4 | `@mui/material` | 7.3.5 | Library komponen Material UI |
| 5 | `@popperjs/core` | 2.11.8 | Engine positioning untuk poppers |
| 6 | `@radix-ui/react-accordion` | 1.2.3 | Komponen Accordion headless |
| 7 | `@radix-ui/react-alert-dialog` | 1.1.6 | Komponen Alert Dialog headless |
| 8 | `@radix-ui/react-aspect-ratio` | 1.1.2 | Komponen Aspect Ratio |
| 9 | `@radix-ui/react-avatar` | 1.1.3 | Komponen Avatar headless |
| 10 | `@radix-ui/react-checkbox` | 1.1.4 | Komponen Checkbox headless |
| 11 | `@radix-ui/react-collapsible` | 1.1.3 | Komponen Collapsible headless |
| 12 | `@radix-ui/react-context-menu` | 2.2.6 | Komponen Context Menu headless |
| 13 | `@radix-ui/react-dialog` | 1.1.6 | Komponen Dialog headless |
| 14 | `@radix-ui/react-dropdown-menu` | 2.1.6 | Komponen Dropdown Menu headless |
| 15 | `@radix-ui/react-hover-card` | 1.1.6 | Komponen Hover Card headless |
| 16 | `@radix-ui/react-label` | 2.1.2 | Komponen Label headless |
| 17 | `@radix-ui/react-menubar` | 1.1.6 | Komponen Menubar headless |
| 18 | `@radix-ui/react-navigation-menu` | 1.2.5 | Komponen Navigation Menu headless |
| 19 | `@radix-ui/react-popover` | 1.1.6 | Komponen Popover headless |
| 20 | `@radix-ui/react-progress` | 1.1.2 | Komponen Progress headless |
| 21 | `@radix-ui/react-radio-group` | 1.2.3 | Komponen Radio Group headless |
| 22 | `@radix-ui/react-scroll-area` | 1.2.3 | Komponen Scroll Area headless |
| 23 | `@radix-ui/react-select` | 2.1.6 | Komponen Select headless |
| 24 | `@radix-ui/react-separator` | 1.1.2 | Komponen Separator headless |
| 25 | `@radix-ui/react-slider` | 1.2.3 | Komponen Slider headless |
| 26 | `@radix-ui/react-slot` | 1.1.2 | Utility Slot untuk composition |
| 27 | `@radix-ui/react-switch` | 1.1.3 | Komponen Switch headless |
| 28 | `@radix-ui/react-tabs` | 1.1.3 | Komponen Tabs headless |
| 29 | `@radix-ui/react-toggle` | 1.1.2 | Komponen Toggle headless |
| 30 | `@radix-ui/react-toggle-group` | 1.1.2 | Komponen Toggle Group headless |
| 31 | `@radix-ui/react-tooltip` | 1.1.8 | Komponen Tooltip headless |
| 32 | `canvas-confetti` | 1.9.4 | Library animasi confetti |
| 33 | `class-variance-authority` | 0.7.1 | Utility untuk variant class management |
| 34 | `clsx` | 2.1.1 | Utility untuk conditional class joining |
| 35 | `cmdk` | 1.1.1 | Komponen Command Menu |
| 36 | `date-fns` | 3.6.0 | Library utilitas tanggal |
| 37 | `embla-carousel-react` | 8.6.0 | Library carousel/slider |
| 38 | `input-otp` | 1.4.2 | Komponen Input OTP |
| 39 | `lucide-react` | 0.487.0 | Library ikon SVG (ikon utama aplikasi) |
| 40 | `motion` | 12.23.24 | Library animasi (Framer Motion) |
| 41 | `next-themes` | 0.4.6 | Theme switching (dark/light mode) |
| 42 | `react-day-picker` | 8.10.1 | Komponen Date Picker |
| 43 | `react-dnd` | 16.0.1 | Library Drag and Drop |
| 44 | `react-dnd-html5-backend` | 16.0.1 | HTML5 backend untuk React DnD |
| 45 | `react-hook-form` | 7.55.0 | Library form management |
| 46 | `react-popper` | 2.3.0 | React wrapper untuk Popper.js |
| 47 | `react-resizable-panels` | 2.1.7 | Komponen panel yang resizable |
| 48 | `react-responsive-masonry` | 2.7.1 | Layout masonry responsif |
| 49 | `react-router` | 7.13.0 | Library routing React |
| 50 | `react-slick` | 0.31.0 | Library carousel/slider |
| 51 | `recharts` | 2.15.2 | **Library visualisasi data (digunakan aktif)** |
| 52 | `sonner` | 2.0.3 | Library toast notification |
| 53 | `tailwind-merge` | 3.2.0 | Utility merge Tailwind class |
| 54 | `tw-animate-css` | 1.3.8 | Animasi CSS untuk Tailwind |
| 55 | `vaul` | 1.1.2 | Komponen Drawer |

**Peer Dependencies:**

| Package | Versi |
|---|---|
| `react` | 18.3.1 |
| `react-dom` | 18.3.1 |

---

## 9.2 Development Dependencies

| No | Package | Versi | Deskripsi |
|---|---|---|---|
| 1 | `@tailwindcss/vite` | 4.1.12 | Plugin Vite untuk Tailwind CSS v4 |
| 2 | `@vitejs/plugin-react` | 4.7.0 | Plugin Vite untuk React (Babel/SWC) |
| 3 | `tailwindcss` | 4.1.12 | Framework CSS utility-first |
| 4 | `vite` | 6.3.5 | Build tool dan dev server |

**Catatan**: Versi Vite di-override menjadi `6.3.5` melalui konfigurasi `pnpm.overrides` untuk memastikan konsistensi versi di seluruh workspace.

---

# BAB X — KESIMPULAN

## 10.1 Kesimpulan

Berdasarkan analisis dan perancangan yang telah dilakukan, dapat disimpulkan bahwa:

1. **Arsitektur yang Tepat**: Aplikasi FinTrack berhasil dibangun sebagai Single Page Application (SPA) menggunakan React 18 dengan TypeScript, yang memberikan pengalaman pengguna yang responsif dan interaktif tanpa memerlukan reload halaman.

2. **Fitur yang Komprehensif**: Sistem ini menyediakan fitur-fitur utama yang dibutuhkan untuk manajemen keuangan pribadi, meliputi pencatatan transaksi (pemasukan dan pengeluaran), pengaturan dan monitoring budget per kategori, visualisasi data melalui grafik interaktif (Area Chart, Pie Chart, Bar Chart), dan laporan keuangan yang komprehensif.

3. **Multi-Role System**: Aplikasi menerapkan kontrol akses berbasis peran dengan dua aktor utama — User dan Admin — yang masing-masing memiliki akses ke fitur yang berbeda sesuai kewenangannya.

4. **Client-Side Storage**: Penggunaan LocalStorage sebagai database utama dan SessionStorage untuk manajemen sesi memungkinkan aplikasi beroperasi secara mandiri tanpa server backend, sehingga mudah di-deploy dan tidak memerlukan infrastruktur tambahan.

5. **Validasi dan Keamanan**: Meskipun beroperasi sepenuhnya di sisi klien, sistem tetap menerapkan validasi input yang ketat, isolasi data per pengguna, mekanisme auto-logout untuk akun yang dinonaktifkan, dan konfirmasi dialog untuk operasi penghapusan data.

6. **UI/UX Modern**: Antarmuka dibangun dengan Tailwind CSS dan komponen shadcn/ui, menghasilkan tampilan yang modern, responsif, dan user-friendly dengan desain yang konsisten menggunakan design token dan system warna yang terstruktur.

7. **Lokalisasi**: Seluruh antarmuka menggunakan Bahasa Indonesia dengan format mata uang Rupiah (IDR) dan format tanggal Indonesia, menjadikan aplikasi ini sangat sesuai untuk pengguna di Indonesia.

---

## 10.2 Saran Pengembangan

Untuk pengembangan lebih lanjut, berikut adalah saran-saran yang dapat diimplementasikan:

1. **Backend Server dan Database**: Mengimplementasikan backend server (Node.js/Express atau Next.js API Routes) dengan database relasional (PostgreSQL/MySQL) atau NoSQL (MongoDB) untuk meningkatkan keamanan, skalabilitas, dan kemampuan multi-device sync.

2. **Autentikasi yang Lebih Aman**: Menerapkan hashing password (bcrypt/argon2), JWT (JSON Web Token) untuk autentikasi, dan kredensial admin yang tersimpan di database — bukan di-hardcode dalam source code.

3. **Fitur CRUD Lengkap**: Menambahkan kemampuan **edit/update** pada transaksi dan budget yang saat ini hanya mendukung Create, Read, dan Delete.

4. **Export dan Import Data**: Menambahkan fitur ekspor data ke format CSV, Excel, atau PDF agar pengguna dapat menyimpan backup data atau mencetak laporan keuangan.

5. **Notifikasi dan Reminder**: Mengimplementasikan sistem notifikasi (push notification) untuk mengingatkan pengguna ketika budget mendekati batas atau sudah melebihi batas.

6. **Multi-Currency Support**: Menambahkan dukungan untuk berbagai mata uang selain Rupiah Indonesia.

7. **Recurring Transactions**: Fitur transaksi berulang otomatis untuk pemasukan/pengeluaran rutin seperti gaji bulanan, tagihan listrik, cicilan, dan lain-lain.

8. **Filter Laporan per Periode**: Menambahkan fitur filter laporan berdasarkan rentang tanggal (mingguan, bulanan, tahunan, custom range).

9. **Dark Mode Toggle**: Mengimplementasikan tombol toggle dark mode yang sudah di-setup pada level CSS (`@custom-variant dark`) namun belum diterapkan pada UI.

10. **Progressive Web App (PWA)**: Mengubah aplikasi menjadi PWA untuk mendukung penggunaan offline yang lebih baik, instalasi di perangkat mobile, dan pengalaman yang lebih mirip aplikasi native.

11. **Testing**: Menambahkan unit test (Jest/Vitest), integration test, dan end-to-end test (Playwright/Cypress) untuk memastikan kualitas dan keandalan kode.

12. **Deployment Otomatis**: Mengkonfigurasi CI/CD pipeline untuk deployment otomatis ke platform hosting seperti Vercel, Netlify, atau GitHub Pages.

---

**Dokumen ini disusun berdasarkan analisis mendalam terhadap source code aplikasi FinTrack (Financial Tracking Application).**

*Terakhir diperbarui: 26 Juli 2026*
=======
# APSI-PRAKTIKUM-9
>>>>>>> de2b1bfec0cb546bf574ed64a045b96e25cc6be6
