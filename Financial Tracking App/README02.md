# 📘 Analisis & Dokumentasi Lengkap Sistem FinTrack

> **Dokumen ini** berisi analisis mendalam mengenai arsitektur, struktur kode, aliran data, dan interaksi sistem dalam aplikasi **FinTrack (Financial Tracking App)**. Seluruh pemodelan sistem digambarkan secara visual menggunakan diagram **Mermaid**.

---

## 📑 Daftar Isi

1. [Pendahuluan & Gambaran Umum](#1-pendahuluan--gambaran-umum)
2. [Struktur Direktori & File Proyek](#2-struktur-direktori--file-proyek)
3. [Use Case Diagram](#3-use-case-diagram)
4. [Activity Diagram](#4-activity-diagram)
5. [Class Diagram / Component Diagram](#5-class-diagram--component-diagram)
6. [Entity Relationship Diagram (ERD)](#6-entity-relationship-diagram-erd)
7. [Sequence Diagram](#7-sequence-diagram)
8. [Analisis Fitur & Implementasi Teknis](#8-analisis-fitur--implementasi-teknis)

---

## 1. Pendahuluan & Gambaran Umum

**FinTrack** adalah aplikasi web berbasis **SPA (Single Page Application)** yang dirancang untuk membantu pengguna mengelola keuangan pribadi secara cerdas. Aplikasi ini dibangun menggunakan **React + TypeScript + Vite** serta di-styling menggunakan **Tailwind CSS v4** dan komponen **shadcn/ui**.

Sistem ini bersifat **standalone client-side** yang mengemulasikan fungsionalitas server menggunakan **LocalStorage** sebagai mesin database penyimpanan lokal, serta **SessionStorage** untuk mengelola sesi login aktif.

### Karakteristik Utama Arsitektur

| Aspek | Detail |
|---|---|
| **Framework** | React 18 + TypeScript |
| **Build Tool** | Vite 6.3.5 |
| **Styling** | Tailwind CSS v4 + shadcn/ui + CSS Variables |
| **Charting** | Recharts 2.15.2 |
| **Icons** | Lucide React 0.487.0 |
| **Database Emulation** | LocalStorage (`fintrack_db`) — variabel `db` bertipe `DBShape` |
| **Session Management** | SessionStorage (`fintrack_session`) |
| **Multi-Role** | 2 peran: **User** (pengguna biasa) dan **Admin** (administrator) |
| **Reactive UI** | Visualisasi data interaktif (AreaChart, PieChart, BarChart) |

---

## 2. Struktur Direktori & File Proyek

Berikut adalah dekomposisi struktur folder dari aplikasi **FinTrack** beserta penjelasan fungsinya masing-masing:

```
Financial Tracking App/
│
├── 📄 package.json                  # Konfigurasi dependensi npm, pustaka, dan skrip build
├── 📄 vite.config.ts                # Konfigurasi build tool Vite dan plugin React + Tailwind
├── 📄 postcss.config.mjs            # Konfigurasi PostCSS untuk pemrosesan style CSS
├── 📄 pnpm-workspace.yaml           # Konfigurasi workspace pnpm
├── 📄 index.html                    # Entry point HTML utama (mount point React: #root)
├── 📄 default_shadcn_theme.css      # Stylesheet default tema shadcn/ui
├── 📄 ATTRIBUTIONS.md               # Atribusi lisensi pihak ketiga
├── 📄 README.md                     # Panduan instalasi & menjalankan aplikasi
├── 📄 README02.md                   # [FILE INI] Dokumentasi analisis teknis & diagram sistem
│
├── 📁 plans/                        # Rencana pengembangan dan desain proyek
├── 📁 guidelines/                   # Panduan implementasi gaya kode dan komponen
│
└── 📁 src/                          # === KODE SUMBER UTAMA ===
    │
    ├── 📄 main.tsx                  # Entry point React — merender <App /> ke DOM (#root)
    │
    ├── 📁 app/
    │   ├── 📄 App.tsx               # ⭐ FILE INTI APLIKASI (1359 baris)
    │   │                            #    Berisi: Semua types, interfaces, storage helpers,
    │   │                            #    default data, hooks, dan seluruh komponen halaman
    │   │                            #    (Landing, Auth, UserAppShell, AdminPanel, dll.)
    │   │
    │   └── 📁 components/
    │       ├── 📁 figma/
    │       │   └── 📄 ImageWithFallback.tsx   # Komponen gambar dengan fallback SVG error
    │       │
    │       └── 📁 ui/               # 48 komponen modular shadcn/ui
    │           ├── 📄 accordion.tsx
    │           ├── 📄 alert-dialog.tsx
    │           ├── 📄 alert.tsx
    │           ├── 📄 avatar.tsx
    │           ├── 📄 badge.tsx
    │           ├── 📄 button.tsx
    │           ├── 📄 calendar.tsx
    │           ├── 📄 card.tsx
    │           ├── 📄 chart.tsx
    │           ├── 📄 checkbox.tsx
    │           ├── 📄 dialog.tsx
    │           ├── 📄 dropdown-menu.tsx
    │           ├── 📄 form.tsx
    │           ├── 📄 input.tsx
    │           ├── 📄 label.tsx
    │           ├── 📄 progress.tsx
    │           ├── 📄 select.tsx
    │           ├── 📄 sidebar.tsx
    │           ├── 📄 table.tsx
    │           ├── 📄 tabs.tsx
    │           ├── 📄 tooltip.tsx
    │           ├── 📄 utils.ts      # Utilitas helper cn() untuk merge kelas Tailwind
    │           ├── 📄 use-mobile.ts  # Hook deteksi perangkat mobile
    │           └── ... (dan lainnya, total 48 file)
    │
    ├── 📁 imports/
    │   └── 📄 8df170d6-...fb48.png  # Aset gambar impor dari Figma
    │
    └── 📁 styles/
        ├── 📄 index.css             # Entry point CSS utama (mengimpor file lain)
        ├── 📄 fonts.css             # Konfigurasi font kustom (Plus Jakarta Sans)
        ├── 📄 globals.css           # Pengaturan style global & CSS reset
        ├── 📄 tailwind.css          # Konfigurasi integrasi Tailwind CSS
        └── 📄 theme.css             # Variabel tema warna (primary, card, border, dll.)
```

### Penjelasan File Inti — `App.tsx` (1359 baris)

File `App.tsx` merupakan jantung aplikasi yang berisi **seluruh logika bisnis** dalam satu file monolitik. Berikut pembagian internal file tersebut:

| Baris | Bagian | Deskripsi |
|---|---|---|
| 1–13 | **Imports** | Import pustaka React, Lucide icons, dan Recharts |
| 14–73 | **Types & Interfaces** | Definisi tipe data: `View`, `TransactionType`, `AppView`, `AdminView`, `Transaction`, `Budget`, `UserAccount`, `KategoriItem`, `DBShape`, `Session`, `ConfirmState` |
| 74–101 | **Storage Helpers** | Modul `storage` untuk operasi baca/tulis LocalStorage & SessionStorage |
| 103–136 | **Default Data & DB Init** | Data kategori bawaan (11 kategori) dan inisialisasi database `db` |
| 138–166 | **Helper Functions & Hooks** | `fmt()` (format mata uang IDR), `today()`, `isValidEmail()`, `getInitials()`, `normCat()`, `useModalClose()` |
| 168–210 | **Shared Components** | `Logo`, `ConfirmDialog`, `FieldError` |
| 220–302 | **Landing Page** | Halaman utama publik dengan hero section, statistik, dan preview dashboard |
| 307–417 | **AuthPage** | Halaman login & register dengan validasi form dan logika autentikasi |
| 422–519 | **UserAppShell** | Shell utama user: sidebar navigasi, header, dan routing konten |
| 524–665 | **UserDashboard** | Dashboard: kartu saldo/pemasukan/pengeluaran, grafik arus kas (AreaChart), distribusi pengeluaran (PieChart), transaksi terkini |
| 670–837 | **UserTransactions** | CRUD transaksi: tabel data, pencarian, filter, modal tambah transaksi |
| 842–978 | **UserBudget** | Kelola budget: kartu budget dengan progress bar, peringatan over-budget |
| 983–1075 | **UserReports** | Laporan keuangan: ringkasan saldo, grafik batang bulanan (BarChart), tabel distribusi per kategori |
| 1080–1330 | **AdminPanel** | Panel admin: kelola user (aktivasi/nonaktifkan/hapus) dan kelola kategori master |
| 1335–1359 | **Root App Component** | Komponen root: routing utama berdasarkan state `view` dan `session` |

---

## 3. Use Case Diagram

Diagram ini mendefinisikan batas sistem, peran pengguna (aktor), serta fungsi-fungsi yang dapat mereka jalankan di dalam aplikasi **FinTrack**.

```mermaid
graph TB
    subgraph "Sistem FinTrack"
        
        subgraph "Fitur Publik"
            UC_REG["📝 Registrasi Akun Baru"]
            UC_LOGIN["🔐 Login ke Sistem"]
            UC_LOGOUT["🚪 Logout dari Sistem"]
        end
        
        subgraph "Fitur Pengguna Biasa (User)"
            UC_DASH["📊 Melihat Dashboard"]
            UC_DASH_SALDO["💰 Lihat Saldo, Pemasukan, Pengeluaran"]
            UC_DASH_GRAFIK["📈 Lihat Grafik Arus Kas Bulanan"]
            UC_DASH_PIE["🥧 Lihat Distribusi Pengeluaran"]
            UC_DASH_RECENT["📋 Lihat Transaksi Terkini"]
            
            UC_TRANS["💳 Kelola Transaksi"]
            UC_TRANS_ADD["➕ Tambah Transaksi Baru"]
            UC_TRANS_SEARCH["🔍 Cari Transaksi"]
            UC_TRANS_FILTER["🏷️ Filter berdasarkan Jenis"]
            UC_TRANS_DEL["🗑️ Hapus Transaksi"]
            
            UC_BUDGET["💼 Kelola Budget"]
            UC_BUDGET_ADD["➕ Tambah Budget Kategori"]
            UC_BUDGET_DEL["🗑️ Hapus Budget"]
            UC_BUDGET_MONITOR["📊 Monitor Progres Budget"]
            
            UC_REPORT["📄 Lihat Laporan Keuangan"]
            UC_REPORT_SUMMARY["💵 Lihat Ringkasan Saldo Akhir"]
            UC_REPORT_BAR["📊 Grafik Batang Bulanan"]
            UC_REPORT_CAT["📂 Distribusi per Kategori"]
        end
        
        subgraph "Fitur Administrator (Admin)"
            UC_ADMIN_USERS["👥 Kelola User"]
            UC_ADMIN_TOGGLE["✅❌ Aktifkan / Nonaktifkan Akun"]
            UC_ADMIN_DELUSER["🗑️ Hapus Akun & Semua Data"]
            UC_ADMIN_STATS["📊 Lihat Statistik User"]
            
            UC_ADMIN_KAT["🏷️ Kelola Kategori Master"]
            UC_ADMIN_KAT_ADD["➕ Tambah Kategori Baru"]
            UC_ADMIN_KAT_DEL["🗑️ Hapus Kategori"]
        end
    end
    
    USER["👤 Pengguna Biasa"]
    ADMIN["🛡️ Administrator"]
    
    USER --> UC_REG
    USER --> UC_LOGIN
    USER --> UC_LOGOUT
    USER --> UC_DASH
    USER --> UC_TRANS
    USER --> UC_BUDGET
    USER --> UC_REPORT
    
    UC_DASH --> UC_DASH_SALDO
    UC_DASH --> UC_DASH_GRAFIK
    UC_DASH --> UC_DASH_PIE
    UC_DASH --> UC_DASH_RECENT
    
    UC_TRANS --> UC_TRANS_ADD
    UC_TRANS --> UC_TRANS_SEARCH
    UC_TRANS --> UC_TRANS_FILTER
    UC_TRANS --> UC_TRANS_DEL
    
    UC_BUDGET --> UC_BUDGET_ADD
    UC_BUDGET --> UC_BUDGET_DEL
    UC_BUDGET --> UC_BUDGET_MONITOR
    
    UC_REPORT --> UC_REPORT_SUMMARY
    UC_REPORT --> UC_REPORT_BAR
    UC_REPORT --> UC_REPORT_CAT
    
    ADMIN --> UC_LOGIN
    ADMIN --> UC_LOGOUT
    ADMIN --> UC_ADMIN_USERS
    ADMIN --> UC_ADMIN_KAT
    
    UC_ADMIN_USERS --> UC_ADMIN_TOGGLE
    UC_ADMIN_USERS --> UC_ADMIN_DELUSER
    UC_ADMIN_USERS --> UC_ADMIN_STATS
    
    UC_ADMIN_KAT --> UC_ADMIN_KAT_ADD
    UC_ADMIN_KAT --> UC_ADMIN_KAT_DEL
```

### Deskripsi Aktor & Use Case

#### 👤 Pengguna Biasa (User)

| Use Case | Deskripsi Detail |
|---|---|
| **Registrasi Akun** | Mendaftarkan diri menggunakan nama lengkap, email unik, dan password (min. 6 karakter). Sistem otomatis membuat wadah penyimpanan transaksi & budget kosong untuk user baru. |
| **Login Akun** | Mengakses sistem dengan email dan password terdaftar. Sistem memvalidasi kecocokan kredensial dan memeriksa status aktif akun. |
| **Melihat Dashboard** | Memantau ringkasan keuangan: saldo terkini, total pemasukan & pengeluaran, grafik tren arus kas bulanan (AreaChart), distribusi pengeluaran per kategori (PieChart), dan 5 transaksi terakhir. |
| **Kelola Transaksi** | Mencatat pemasukan/pengeluaran dengan memilih ikon, kategori, jumlah (Rp), tanggal, dan deskripsi opsional. Dapat dicari berdasarkan kata kunci dan difilter berdasarkan jenis (Semua/Pemasukan/Pengeluaran). |
| **Kelola Budget** | Menetapkan batas pengeluaran maksimum bulanan per kategori. Sistem menampilkan progress bar dinamis, peringatan kuning (≥80%), dan peringatan merah berkedip (>100% / over-budget). |
| **Melihat Laporan** | Menganalisis kondisi keuangan dalam bentuk grafik batang perbandingan pemasukan vs pengeluaran per bulan, dan tabel persentase distribusi pengeluaran per kategori. |

#### 🛡️ Administrator (Admin)

| Use Case | Deskripsi Detail |
|---|---|
| **Login Admin** | Menggunakan kredensial statis master: username `admin`, password `admin123`. |
| **Kelola User** | Melihat daftar seluruh pengguna terdaftar beserta statistik (total, aktif, nonaktif). Dapat memblokir akun (nonaktifkan) yang bermasalah atau menghapus akun beserta seluruh data terkait (cascade delete). |
| **Kelola Kategori Master** | Menambah/menghapus opsi kategori global (pemasukan/pengeluaran) lengkap dengan emoji ikon agar dapat dipilih oleh seluruh pengguna. |

---

## 4. Activity Diagram

Activity diagram di bawah ini menguraikan **seluruh alur kerja sistem**, mulai dari inisialisasi awal aplikasi, penanganan status sesi, hingga pembagian fungsionalitas antara antarmuka **User** dan **Admin**.

### 4.1 Activity Diagram — Alur Utama Sistem

```mermaid
flowchart TD
    A([🚀 Start Aplikasi]) --> B{🔍 Cek Session<br/>di sessionStorage}
    
    B -- "Session Ada<br/>role = admin" --> ADMIN_DASH["🛡️ Tampilkan<br/>Panel Admin"]
    B -- "Session Ada<br/>role = user" --> USER_SHELL["📊 Tampilkan<br/>App Shell User"]
    B -- "Tidak Ada<br/>Session" --> LANDING["🏠 Tampilkan<br/>Landing Page"]
    
    LANDING --> CHOICE{"Pilih Aksi<br/>pada Navbar"}
    CHOICE -- "Klik 'Masuk'" --> LOGIN_PAGE["🔐 Halaman Login"]
    CHOICE -- "Klik 'Daftar Gratis'" --> REGISTER_PAGE["📝 Halaman Register"]
    
    %% === ALUR REGISTER ===
    REGISTER_PAGE --> REG_INPUT["Input:<br/>Nama, Email, Password"]
    REG_INPUT --> REG_VALIDATE{"Validasi Form"}
    REG_VALIDATE -- "Nama kosong /<br/>Email invalid /<br/>Password < 6 char" --> REG_ERROR["❌ Tampilkan<br/>Pesan Error"]
    REG_ERROR --> REG_INPUT
    REG_VALIDATE -- "Valid" --> REG_CHECK_EMAIL{"Email sudah<br/>terdaftar?"}
    REG_CHECK_EMAIL -- "Ya" --> REG_DUP_ERROR["❌ Error:<br/>Email sudah digunakan"]
    REG_DUP_ERROR --> REG_INPUT
    REG_CHECK_EMAIL -- "Tidak" --> REG_SAVE["💾 Simpan Akun Baru<br/>ke LocalStorage"]
    REG_SAVE --> REG_INIT["Inisialisasi wadah<br/>transaksi[] & budget[]"]
    REG_INIT --> REG_SESSION["Set Session<br/>di SessionStorage"]
    REG_SESSION --> USER_SHELL
    
    %% === ALUR LOGIN ===
    LOGIN_PAGE --> LOGIN_INPUT["Input:<br/>Email/Username, Password"]
    LOGIN_INPUT --> LOGIN_VALIDATE{"Validasi Form"}
    LOGIN_VALIDATE -- "Field kosong" --> LOGIN_FIELD_ERROR["❌ Tampilkan<br/>Pesan Error"]
    LOGIN_FIELD_ERROR --> LOGIN_INPUT
    LOGIN_VALIDATE -- "Valid" --> LOGIN_CHECK{"Cek Kredensial"}
    LOGIN_CHECK -- "admin / admin123" --> ADMIN_SESSION["Set Session<br/>role = admin"]
    ADMIN_SESSION --> ADMIN_DASH
    LOGIN_CHECK -- "User ditemukan<br/>& aktif" --> USER_SESSION["Set Session<br/>role = user"]
    USER_SESSION --> USER_SHELL
    LOGIN_CHECK -- "User ditemukan<br/>tapi nonaktif" --> LOGIN_DISABLED["❌ Error: Akun<br/>dinonaktifkan admin"]
    LOGIN_DISABLED --> LOGIN_INPUT
    LOGIN_CHECK -- "Tidak ditemukan" --> LOGIN_WRONG["❌ Error: Email<br/>atau password salah"]
    LOGIN_WRONG --> LOGIN_INPUT
    
    %% === FITUR USER ===
    USER_SHELL --> USER_NAV{"Pilih Menu<br/>Navigasi Sidebar"}
    USER_NAV -- "Dashboard" --> DASH["📊 Lihat Saldo,<br/>Grafik, Transaksi Terkini"]
    USER_NAV -- "Transaksi" --> TRANS["💳 Kelola Transaksi:<br/>Tambah / Cari / Filter / Hapus"]
    USER_NAV -- "Budget" --> BUDGET["💼 Kelola Budget:<br/>Set Batas & Monitor Progres"]
    USER_NAV -- "Laporan" --> REPORT["📄 Lihat Laporan:<br/>Grafik Bulanan & Distribusi"]
    USER_NAV -- "Keluar" --> LOGOUT_USER["🚪 Hapus Session<br/>& Kembali ke Landing"]
    LOGOUT_USER --> LANDING
    
    %% === REACTIVE SECURITY ===
    USER_SHELL --> CHECK_ACTIVE{"🔄 Cek Status Aktif<br/>(setiap siklus render)"}
    CHECK_ACTIVE -- "User dinonaktifkan<br/>atau dihapus admin" --> FORCE_LOGOUT["⚠️ Force Logout<br/>& Alihkan ke Landing"]
    FORCE_LOGOUT --> LANDING
    
    %% === FITUR ADMIN ===
    ADMIN_DASH --> ADMIN_NAV{"Pilih Menu<br/>Navigasi Sidebar"}
    ADMIN_NAV -- "Kelola User" --> MANAGE_USERS["👥 Lihat Statistik,<br/>Aktifkan/Nonaktifkan/Hapus Akun"]
    ADMIN_NAV -- "Kelola Kategori" --> MANAGE_CATS["🏷️ Tambah/Hapus<br/>Kategori Pemasukan & Pengeluaran"]
    ADMIN_NAV -- "Keluar" --> LOGOUT_ADMIN["🚪 Hapus Session<br/>& Kembali ke Landing"]
    LOGOUT_ADMIN --> LANDING
```

### 4.2 Activity Diagram — Detail Alur Tambah Transaksi

```mermaid
flowchart TD
    START([User Klik Tombol<br/>"+ Tambah"]) --> OPEN_MODAL["Buka Modal<br/>Tambah Transaksi"]
    OPEN_MODAL --> SELECT_TYPE["Pilih Jenis:<br/>Pemasukan / Pengeluaran"]
    SELECT_TYPE --> SELECT_ICON["Pilih Ikon Emoji<br/>dari 16 pilihan"]
    SELECT_ICON --> INPUT_DATA["Input Data:<br/>• Kategori (wajib)<br/>• Jumlah Rp (wajib, > 0)<br/>• Tanggal (wajib)<br/>• Deskripsi (opsional)"]
    INPUT_DATA --> CLICK_SAVE["Klik 'Simpan Transaksi'"]
    CLICK_SAVE --> VALIDATE{"Validasi Input"}
    VALIDATE -- "Kategori kosong /<br/>Jumlah ≤ 0 /<br/>Tanggal kosong" --> SHOW_ERROR["❌ Tampilkan<br/>Pesan Error di Field"]
    SHOW_ERROR --> INPUT_DATA
    VALIDATE -- "Semua Valid" --> CREATE_OBJ["Buat Objek Transaction<br/>{id: Date.now(), ...}"]
    CREATE_OBJ --> PREPEND["Tambahkan ke Awal<br/>Array Transaksi User"]
    PREPEND --> PERSIST["💾 Simpan ke<br/>LocalStorage (persistDB)"]
    PERSIST --> CLOSE_MODAL["Tutup Modal &<br/>Reset Form"]
    CLOSE_MODAL --> UPDATE_UI["🔄 Re-render:<br/>• Tabel transaksi diperbarui<br/>• Dashboard saldo diperbarui<br/>• Budget progress diperbarui<br/>• Laporan statistik diperbarui"]
    UPDATE_UI --> DONE([✅ Selesai])
```

### 4.3 Activity Diagram — Detail Alur Monitoring Budget

```mermaid
flowchart TD
    START([User Buka<br/>Halaman Budget]) --> LOAD["Muat data budget[]<br/>& transactions[] User"]
    LOAD --> COMPUTE["Hitung untuk setiap Budget:<br/>terpakai = SUM pengeluaran<br/>dengan kategori yang sama"]
    COMPUTE --> CALC_PCT["Hitung persentase:<br/>pct = (terpakai / batas) × 100%"]
    CALC_PCT --> CHECK{"Evaluasi<br/>Persentase"}
    CHECK -- "pct < 80%" --> SAFE["🟢 Status Aman<br/>Progress bar HIJAU<br/>Tampilkan: Sisa Rp X"]
    CHECK -- "80% ≤ pct < 100%" --> WARN["🟡 Status Hampir Habis<br/>Progress bar KUNING<br/>Badge: 'Hampir habis'"]
    CHECK -- "pct > 100%" --> OVER["🔴 Status Over-Budget<br/>Progress bar MERAH (berkedip)<br/>Tampilkan: Kelebihan Rp X"]
    SAFE --> RENDER["Render Kartu Budget<br/>dengan Visual Sesuai Status"]
    WARN --> RENDER
    OVER --> RENDER
    RENDER --> DONE([✅ Selesai])
```

---

## 5. Class Diagram / Component Diagram

Diagram kelas ini memetakan **struktur data (TypeScript Interfaces)** serta **hierarki komponen React** yang membangun aplikasi beserta state internal dan metode-metodenya.

```mermaid
classDiagram
    direction TB
    
    %% ==========================================
    %% TIPE DATA ENUMERASI
    %% ==========================================
    class View {
        <<enumeration>>
        landing
        login
        register
    }

    class TransactionType {
        <<enumeration>>
        pemasukan
        pengeluaran
    }
    
    class AppView {
        <<enumeration>>
        dashboard
        transactions
        budget
        reports
    }
    
    class AdminView {
        <<enumeration>>
        users
        kategori
    }
    
    class RoleType {
        <<enumeration>>
        user
        admin
    }

    %% ==========================================
    %% STRUKTUR DATA UTAMA (INTERFACES)
    %% ==========================================
    class DBShape {
        +UserAccount[] users
        +Record~number-Transaction[]~ transactions
        +Record~number-Budget[]~ budgets
        +KategoriItem[] kategori
    }
    
    class UserAccount {
        +number id
        +string nama
        +string email
        +string password
        +string tanggalDaftar
        +boolean aktif
    }
    
    class Transaction {
        +number id
        +string kategori
        +string icon
        +TransactionType jenis
        +number jumlah
        +string tanggal
        +string deskripsi
    }
    
    class Budget {
        +number id
        +string kategori
        +string icon
        +number batas
    }
    
    class KategoriItem {
        +number id
        +string nama
        +string icon
        +TransactionType tipe
    }
    
    class Session {
        +RoleType role
        +string nama
        +string email
        +number? userId
    }

    class ConfirmState {
        +string label
        +Function onConfirm
    }

    %% ==========================================
    %% MODUL UTILITAS
    %% ==========================================
    class StorageHelper {
        <<module>>
        +load~T~(key: string, fallback: T) T
        +save(key: string, value: unknown) void
        +loadSession() Session?
        +saveSession(s: Session?) void
    }

    class HelperFunctions {
        <<module>>
        +fmt(n: number) string
        +today() string
        +isValidEmail(email: string) boolean
        +getInitials(nama: string) string
        +normCat(s: string) string
    }

    class CustomHooks {
        <<module>>
        +useModalClose(isOpen: boolean, onClose: Function) void
    }

    %% ==========================================
    %% KOMPONEN REACT — SHARED
    %% ==========================================
    class Logo {
        <<React Component>>
        ~Props~
        +number? size = 24
    }

    class ConfirmDialog {
        <<React Component>>
        ~Props~
        +ConfirmState state
        +Function onCancel
    }

    class FieldError {
        <<React Component>>
        ~Props~
        +string? msg
    }

    %% ==========================================
    %% KOMPONEN REACT — HALAMAN UTAMA
    %% ==========================================
    class App {
        <<React Component - ROOT>>
        -View view
        -Session? session
        +handleLogin(s: Session) void
        +handleLogout() void
    }

    class Landing {
        <<React Component>>
        ~Props~
        +Function onLogin
        +Function onRegister
    }

    class AuthPage {
        <<React Component>>
        ~Props~
        +string mode : login | register
        +Function onSwitch
        +Function onSuccess
        +Function onBack
        ---
        -boolean showPass
        -Object form : nama, email, password
        -Record~string-string~ errors
        +validate() Record~string-string~
        +handleSubmit() void
    }

    class UserAppShell {
        <<React Component>>
        ~Props~
        +Session session
        +Function onLogout
        ---
        -AppView view
        -boolean sidebarOpen
        -Transaction[] transactions
        -Budget[] budgets
        +saveTransactions(data: Transaction[]) void
        +saveBudgets(data: Budget[]) void
    }

    class UserDashboard {
        <<React Component>>
        ~Props~
        +Session session
        +Transaction[] transactions
        ---
        -number totalIn : computed
        -number totalOut : computed
        -number saldo : computed
        -Transaction[] recent : useMemo top 5
        -Object[] areaData : useMemo aggregasi bulanan
        -Object[] pieData : useMemo distribusi pengeluaran
    }

    class UserTransactions {
        <<React Component>>
        ~Props~
        +Transaction[] transactions
        +Function onChange
        ---
        -string search
        -string filter : all | pemasukan | pengeluaran
        -boolean showModal
        -number showCount
        -ConfirmState? confirm
        -Object form
        -Record~string-string~ formErrors
        +handleAdd() void
        +validateForm() Record~string-string~
    }

    class UserBudget {
        <<React Component>>
        ~Props~
        +Budget[] budgets
        +Transaction[] transactions
        +Function onChange
        ---
        -boolean showModal
        -ConfirmState? confirm
        -Object form
        -Record~string-string~ formErrors
        -Object[] computed : useMemo budget + terpakai
        +handleAdd() void
        +validateForm() Record~string-string~
    }

    class UserReports {
        <<React Component>>
        ~Props~
        +Transaction[] transactions
        +Session session
        ---
        -number totalIn : computed
        -number totalOut : computed
        -number saldo : computed
        -Object[] cats : useMemo distribusi per kategori
        -Object[] barData : useMemo aggregasi bulanan
    }

    class AdminPanel {
        <<React Component>>
        ~Props~
        +Function onLogout
        ---
        -AdminView view
        -boolean sidebarOpen
        -UserAccount[] users
        -KategoriItem[] kategori
        -boolean showKatModal
        -ConfirmState? confirm
        -Object katForm
        -Record~string-string~ katErrors
        +toggleUser(id: number) void
        +deleteUser(id: number) void
        +addKategori() void
        +deleteKategori(id: number) void
        +validateKat() Record~string-string~
    }

    %% ==========================================
    %% RELASI KOMPONEN
    %% ==========================================
    App --> Landing : "renders (guest)"
    App --> AuthPage : "renders (login/register)"
    App --> UserAppShell : "renders (session.role == user)"
    App --> AdminPanel : "renders (session.role == admin)"
    
    UserAppShell --> UserDashboard : "renders & passes transactions"
    UserAppShell --> UserTransactions : "renders & passes transactions + onChange"
    UserAppShell --> UserBudget : "renders & passes budgets + transactions + onChange"
    UserAppShell --> UserReports : "renders & passes transactions + session"

    App ..> StorageHelper : "uses"
    AuthPage ..> StorageHelper : "uses (validasi & simpan)"
    UserAppShell ..> StorageHelper : "uses (persistDB)"
    AdminPanel ..> StorageHelper : "uses (persistDB)"

    App ..> HelperFunctions : "uses"
    UserDashboard ..> HelperFunctions : "uses (fmt)"
    UserTransactions ..> HelperFunctions : "uses (fmt, today)"
    UserBudget ..> HelperFunctions : "uses (fmt, normCat)"
    UserReports ..> HelperFunctions : "uses (fmt)"

    UserTransactions ..> ConfirmDialog : "renders (konfirmasi hapus)"
    UserBudget ..> ConfirmDialog : "renders (konfirmasi hapus)"
    AdminPanel ..> ConfirmDialog : "renders (konfirmasi hapus)"

    %% ==========================================
    %% RELASI DATA
    %% ==========================================
    DBShape *-- UserAccount : "contains"
    DBShape *-- Transaction : "contains (per userId)"
    DBShape *-- Budget : "contains (per userId)"
    DBShape *-- KategoriItem : "contains"
    Transaction --> TransactionType : "uses"
    KategoriItem --> TransactionType : "uses"
    Session --> RoleType : "uses"
```

---

## 6. Entity Relationship Diagram (ERD)

Meskipun aplikasi menyimpan seluruh datanya dalam format **dokumen JSON tunggal** di LocalStorage (`DBShape`), data tersebut dirancang dengan **relasi logis relasional** antar entitasnya.

```mermaid
erDiagram
    USER_ACCOUNT {
        int id PK "Timestamp unik (Date.now())"
        string nama "Nama lengkap pengguna"
        string email UK "Alamat email (unik, case-insensitive)"
        string password "Password akun (plaintext)"
        string tanggalDaftar "Format: YYYY-MM-DD"
        boolean aktif "true = aktif, false = diblokir admin"
    }
    
    TRANSACTION {
        int id PK "Timestamp unik (Date.now())"
        string kategori "Nama kategori (contoh: Gaji, Makan)"
        string icon "Emoji ikon representasi visual"
        string jenis "pemasukan ATAU pengeluaran"
        number jumlah "Nilai nominal dalam Rupiah (IDR)"
        string tanggal "Format: YYYY-MM-DD"
        string deskripsi "Keterangan opsional transaksi"
    }
    
    BUDGET {
        int id PK "Timestamp unik (Date.now())"
        string kategori "Nama kategori pengeluaran yang dibatasi"
        string icon "Emoji ikon kategori"
        number batas "Batas maksimal pengeluaran bulanan (IDR)"
    }
    
    KATEGORI_ITEM {
        int id PK "Timestamp unik (Date.now())"
        string nama "Nama kategori (contoh: Gaji, Transportasi)"
        string icon "Emoji ikon kategori"
        string tipe "pemasukan ATAU pengeluaran"
    }
    
    ADMIN_ACCOUNT {
        string username "Hardcoded: admin"
        string password "Hardcoded: admin123"
        string role "admin"
    }

    USER_ACCOUNT ||--o{ TRANSACTION : "memiliki banyak"
    USER_ACCOUNT ||--o{ BUDGET : "menetapkan banyak"
    BUDGET ||--o{ TRANSACTION : "memonitor (match via kategori)"
    ADMIN_ACCOUNT ||--o{ USER_ACCOUNT : "mengelola"
    ADMIN_ACCOUNT ||--o{ KATEGORI_ITEM : "mengelola"
```

### Penjelasan Relasi

| Relasi | Kardinalitas | Deskripsi |
|---|---|---|
| `USER_ACCOUNT` → `TRANSACTION` | **1 : N** (One-to-Many) | Satu user memiliki banyak transaksi. Disimpan sebagai `db.transactions[userId] = Transaction[]`. |
| `USER_ACCOUNT` → `BUDGET` | **1 : N** (One-to-Many) | Satu user dapat menetapkan banyak budget. Disimpan sebagai `db.budgets[userId] = Budget[]`. |
| `BUDGET` → `TRANSACTION` | **1 : N** (Monitoring) | Budget memonitor transaksi pengeluaran yang memiliki **nama kategori yang sama** (case-insensitive via `normCat()`). Ini bukan FK formal melainkan pencocokan string. |
| `ADMIN_ACCOUNT` → `USER_ACCOUNT` | **1 : N** (Manages) | Admin tunggal (hardcoded) mengelola seluruh akun user terdaftar. |
| `ADMIN_ACCOUNT` → `KATEGORI_ITEM` | **1 : N** (Manages) | Admin mengelola daftar kategori master global yang tersedia bagi seluruh user. |

### Catatan Skema Data Penting

1. **Primary Key**: Seluruh `id` menggunakan `Date.now()` (timestamp milidetik) sebagai generator kunci unik.
2. **Foreign Key Implisit**: `TRANSACTION` dan `BUDGET` tidak memiliki kolom `userId` eksplisit. Relasi dibangun melalui **kunci objek** di `db.transactions[userId]` dan `db.budgets[userId]`.
3. **Cascade Delete**: Penghapusan akun user oleh Admin otomatis menghapus seluruh data terkait:
   ```typescript
   db.users = db.users.filter(u => u.id !== id);
   delete db.transactions[id];  // Hapus semua transaksi user
   delete db.budgets[id];       // Hapus semua budget user
   ```
4. **Default Data**: 11 kategori bawaan sudah tersedia saat inisialisasi awal (`DEFAULT_KATEGORI`):
   - **Pemasukan (4)**: Gaji 💼, Freelance 💻, Investasi 📈, Bonus 🎁
   - **Pengeluaran (7)**: Makan & Minum 🍜, Transportasi 🚗, Belanja 🛒, Kesehatan 🏥, Hiburan 🎮, Pendidikan 📚, Tagihan 🏠

---

## 7. Sequence Diagram

Bagian ini menunjukkan **aliran pesan dan interaksi antar komponen** sistem dalam beberapa skenario penting.

### 7.1 Sequence Diagram — Registrasi Akun Baru & Auto-Login

```mermaid
sequenceDiagram
    autonumber
    actor Pengguna
    participant Landing as Landing Page
    participant Auth as AuthPage (Register)
    participant AppRoot as App (Root Component)
    participant DB as db : DBShape
    participant LS as LocalStorage
    participant SS as SessionStorage

    Pengguna->>Landing: Klik "Daftar Gratis"
    Landing->>AppRoot: setView("register")
    AppRoot->>Auth: Render AuthPage(mode="register")
    
    Pengguna->>Auth: Isi form (nama, email, password)
    Pengguna->>Auth: Klik "Daftar Sekarang"
    
    Auth->>Auth: validate()
    Note over Auth: Cek: nama tidak kosong,<br/>email format valid,<br/>password ≥ 6 karakter
    
    alt Validasi Gagal
        Auth-->>Pengguna: Tampilkan pesan error per field
    else Validasi Sukses
        Auth->>DB: Cek email unik di db.users
        
        alt Email Sudah Ada
            DB-->>Auth: User ditemukan
            Auth-->>Pengguna: Error "Email sudah terdaftar"
        else Email Unik
            Auth->>DB: Push UserAccount baru ke db.users
            Auth->>DB: Inisialisasi db.transactions[newId] = []
            Auth->>DB: Inisialisasi db.budgets[newId] = []
            Auth->>LS: persistDB() → simpan db ke fintrack_db
            LS-->>Auth: OK
            
            Auth->>AppRoot: onSuccess(session: {role: "user", nama, email, userId})
            AppRoot->>SS: saveSession(session) → simpan ke fintrack_session
            SS-->>AppRoot: OK
            AppRoot->>AppRoot: setSession(session)
            AppRoot-->>Pengguna: Render UserAppShell (Dashboard)
        end
    end
```

### 7.2 Sequence Diagram — Login (User Biasa & Admin)

```mermaid
sequenceDiagram
    autonumber
    actor Pengguna
    participant Auth as AuthPage (Login)
    participant AppRoot as App (Root Component)
    participant DB as db : DBShape
    participant SS as SessionStorage

    Pengguna->>Auth: Isi email & password
    Pengguna->>Auth: Klik "Masuk"
    
    Auth->>Auth: validate() — cek field tidak kosong
    
    alt Validasi Gagal
        Auth-->>Pengguna: Tampilkan error field
    else Validasi Sukses
        
        alt email == "admin" && password == "admin123"
            Note over Auth: Kredensial Admin Terdeteksi
            Auth->>AppRoot: onSuccess({role: "admin", nama: "Administrator", email: "admin"})
            AppRoot->>SS: saveSession(adminSession)
            AppRoot-->>Pengguna: Render AdminPanel
            
        else Bukan Admin
            Auth->>DB: Cari user: email match + password match
            
            alt User Tidak Ditemukan
                DB-->>Auth: null
                Auth-->>Pengguna: Error "Email atau password salah"
                
            else User Ditemukan tapi Nonaktif
                DB-->>Auth: user.aktif == false
                Auth-->>Pengguna: Error "Akun Anda telah dinonaktifkan"
                
            else User Ditemukan & Aktif
                DB-->>Auth: User valid
                Auth->>AppRoot: onSuccess({role: "user", nama, email, userId})
                AppRoot->>SS: saveSession(userSession)
                AppRoot-->>Pengguna: Render UserAppShell (Dashboard)
            end
        end
    end
```

### 7.3 Sequence Diagram — Pencatatan Transaksi Baru

```mermaid
sequenceDiagram
    autonumber
    actor Pengguna
    participant TransPage as UserTransactions
    participant Shell as UserAppShell
    participant DB as db : DBShape
    participant LS as LocalStorage
    participant Dashboard as UserDashboard
    participant BudgetPage as UserBudget

    Pengguna->>TransPage: Klik tombol "+ Tambah"
    TransPage->>TransPage: setShowModal(true) — buka modal
    
    Pengguna->>TransPage: Pilih jenis (Pemasukan/Pengeluaran)
    Pengguna->>TransPage: Pilih ikon emoji
    Pengguna->>TransPage: Input kategori, jumlah, tanggal, deskripsi
    Pengguna->>TransPage: Klik "Simpan Transaksi"
    
    TransPage->>TransPage: validateForm()
    Note over TransPage: Cek: kategori tidak kosong,<br/>jumlah > 0, tanggal tidak kosong
    
    alt Validasi Gagal
        TransPage-->>Pengguna: Tampilkan pesan error per field
    else Validasi Sukses
        TransPage->>TransPage: Buat objek Transaction {id: Date.now(), ...}
        TransPage->>Shell: onChange([newTransaction, ...existingTransactions])
        
        Shell->>Shell: setTransactions(updatedData)
        Shell->>DB: db.transactions[userId] = updatedData
        Shell->>LS: persistDB()
        LS-->>Shell: OK
        
        TransPage->>TransPage: Tutup modal & reset form
        
        Note over Shell, Dashboard: State transactions berubah → re-render
        Shell->>Dashboard: Props transactions diperbarui
        Dashboard->>Dashboard: Hitung ulang: totalIn, totalOut, saldo
        Dashboard->>Dashboard: Recompute: areaData, pieData, recent
        Dashboard-->>Pengguna: Dashboard diperbarui secara otomatis
        
        Shell->>BudgetPage: Props transactions diperbarui
        BudgetPage->>BudgetPage: Recompute: computed (terpakai per budget)
        BudgetPage-->>Pengguna: Progress budget diperbarui
    end
```

### 7.4 Sequence Diagram — Admin Nonaktifkan User & Force Logout

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    actor UserAktif as User (Sedang Login)
    participant AdminUI as AdminPanel
    participant DB as db : DBShape
    participant LS as LocalStorage
    participant UserShell as UserAppShell

    Note over UserAktif, UserShell: User sedang aktif menjelajah dashboard

    Admin->>AdminUI: Klik ikon "Nonaktifkan" pada user X
    AdminUI->>DB: user.aktif = false (toggleUser)
    AdminUI->>LS: persistDB()
    LS-->>AdminUI: OK
    AdminUI->>AdminUI: Refresh daftar user (re-render)
    AdminUI-->>Admin: User X ditampilkan dengan badge "Nonaktif"

    Note over UserAktif, UserShell: Siklus render berikutnya pada tab User...

    loop Setiap Render Cycle (useEffect tanpa deps)
        UserShell->>DB: Cari user by session.userId
        DB-->>UserShell: user.aktif == false
        UserShell->>UserShell: Panggil onLogout()
        UserShell->>UserShell: Hapus session dari SessionStorage
        UserShell-->>UserAktif: Redirect paksa ke Landing Page
    end

    Note over Admin: Admin juga bisa HAPUS user
    Admin->>AdminUI: Klik ikon "Hapus" pada user Y
    AdminUI->>AdminUI: Tampilkan ConfirmDialog
    Admin->>AdminUI: Konfirmasi "Hapus"
    AdminUI->>DB: db.users.filter(u => u.id !== id)
    AdminUI->>DB: delete db.transactions[id]
    AdminUI->>DB: delete db.budgets[id]
    AdminUI->>LS: persistDB()
    LS-->>AdminUI: OK
    AdminUI-->>Admin: User Y hilang dari daftar
```

### 7.5 Sequence Diagram — Kelola Kategori oleh Admin

```mermaid
sequenceDiagram
    autonumber
    actor Admin
    participant AdminUI as AdminPanel
    participant DB as db : DBShape
    participant LS as LocalStorage

    Admin->>AdminUI: Navigasi ke menu "Kelola Kategori"
    AdminUI->>DB: Baca db.kategori
    DB-->>AdminUI: Daftar KategoriItem[]
    AdminUI-->>Admin: Tampilkan 2 panel: Pemasukan & Pengeluaran

    %% TAMBAH KATEGORI
    Admin->>AdminUI: Klik "+ Tambah Kategori"
    AdminUI->>AdminUI: Buka modal tambah kategori
    Admin->>AdminUI: Pilih tipe (Pemasukan/Pengeluaran)
    Admin->>AdminUI: Input nama kategori & emoji
    Admin->>AdminUI: Klik "Simpan"
    
    AdminUI->>AdminUI: validateKat()
    Note over AdminUI: Cek: nama tidak kosong,<br/>tidak duplikat (same nama + tipe)
    
    alt Validasi Gagal
        AdminUI-->>Admin: Tampilkan error
    else Validasi Sukses
        AdminUI->>DB: Push KategoriItem baru ke db.kategori
        AdminUI->>LS: persistDB()
        LS-->>AdminUI: OK
        AdminUI->>AdminUI: Tutup modal & refresh daftar
        AdminUI-->>Admin: Kategori baru muncul di panel
    end

    %% HAPUS KATEGORI
    Admin->>AdminUI: Hover & klik ikon hapus pada kategori Z
    AdminUI->>AdminUI: Tampilkan ConfirmDialog
    Admin->>AdminUI: Konfirmasi "Hapus"
    AdminUI->>DB: db.kategori.filter(k => k.id !== id)
    AdminUI->>LS: persistDB()
    LS-->>AdminUI: OK
    AdminUI-->>Admin: Kategori Z hilang dari daftar
```

---

## 8. Analisis Fitur & Implementasi Teknis

### 8.1 Sistem Database Lokal (LocalStorage Emulation)

Sistem ini menggunakan objek pembungkus `storage` dengan penanganan error (`try-catch`) guna mencegah crash jika penyimpanan browser penuh atau dalam mode incognito:

```typescript
// Pola Storage Helper (App.tsx baris 77-101)
const storage = {
  load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch { return fallback; }
  },
  save(key: string, value: unknown) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  loadSession(): Session | null { /* baca sessionStorage */ },
  saveSession(s: Session | null) { /* tulis/hapus sessionStorage */ },
};
```

**Karakteristik Kunci:**
- Kunci LocalStorage: `fintrack_db` → menyimpan seluruh objek `DBShape`
- Kunci SessionStorage: `fintrack_session` → menyimpan objek `Session` aktif
- Inisialisasi awal: Jika belum ada data, gunakan `DEFAULT_DB` (termasuk 11 kategori bawaan)
- Migrasi data: Jika data lama tidak memiliki field `kategori`, otomatis diisi `DEFAULT_KATEGORI`

### 8.2 Mekanisme Keamanan Reaktif (Reactive Security)

Pada `UserAppShell`, terdapat `useEffect` **tanpa dependency array** yang berulang di setiap render cycle:

```typescript
// App.tsx baris 433-438
useEffect(() => {
  if (session.userId) {
    const u = db.users.find(u => u.id === session.userId);
    if (!u || !u.aktif) onLogout(); // Force logout
  }
});
```

**Fungsi:** Jika admin menonaktifkan/menghapus user saat user tersebut masih login di tab lain, user akan langsung di-force-logout pada render cycle berikutnya.

### 8.3 Logika Penghitungan Budget & Peringatan

```typescript
// App.tsx baris 850-853
const computed = useMemo(() => budgets.map(b => {
  const terpakai = transactions
    .filter(t => t.jenis === "pengeluaran" && normCat(t.kategori) === normCat(b.kategori))
    .reduce((s, t) => s + t.jumlah, 0);
  return { ...b, terpakai };
}), [budgets, transactions]);
```

**Sistem Peringatan 3 Tingkat:**
| Level | Kondisi | Warna Progress Bar | Indikator Visual |
|---|---|---|---|
| 🟢 Aman | `pct < 80%` | Hijau (`bg-primary`) | Teks: "Sisa: Rp X" |
| 🟡 Peringatan | `80% ≤ pct < 100%` | Kuning (`bg-amber-500`) | Badge: "Hampir habis" |
| 🔴 Over-Budget | `pct > 100%` | Merah berkedip (`bg-destructive animate-pulse`) | Teks: "Kelebihan: Rp X" |

### 8.4 Visualisasi Data & Pelaporan Statistik

Halaman Dashboard dan Laporan menggunakan **Recharts** untuk menampilkan visualisasi interaktif:

| Grafik | Komponen | Lokasi | Data Source |
|---|---|---|---|
| **Arus Kas Bulanan** | `AreaChart` | Dashboard | Agregasi transaksi per bulan (`YYYY-MM`) |
| **Distribusi Pengeluaran** | `PieChart` (Donut) | Dashboard | Top 6 kategori pengeluaran terbesar |
| **Perbandingan Bulanan** | `BarChart` | Laporan | Pemasukan vs Pengeluaran per bulan |
| **Tabel Distribusi** | Tabel HTML | Laporan | Semua kategori pengeluaran + persentase |

Data grafik diolah menggunakan `useMemo` untuk optimasi performa:

```typescript
// Contoh: Aggregasi data untuk AreaChart (App.tsx baris 530-541)
const areaData = useMemo(() => {
  const months: Record<string, { pemasukan: number; pengeluaran: number }> = {};
  transactions.forEach(t => {
    const key = t.tanggal.slice(0, 7); // "YYYY-MM"
    if (!months[key]) months[key] = { pemasukan: 0, pengeluaran: 0 };
    months[key][t.jenis] += t.jumlah;
  });
  return Object.entries(months).sort().map(([k, v]) => ({
    bulan: new Date(k + "-01").toLocaleDateString("id-ID", { month: "short", year: "2-digit" }),
    ...v,
  }));
}, [transactions]);
```

### 8.5 Sistem Validasi Form

Setiap form di aplikasi memiliki validasi client-side yang komprehensif:

| Form | Validasi |
|---|---|
| **Register** | Nama wajib (max 60 char), Email format valid & unik, Password min 6 char |
| **Login** | Email/username & password wajib diisi |
| **Tambah Transaksi** | Kategori wajib (max 50 char), Jumlah > 0, Tanggal wajib |
| **Tambah Budget** | Kategori wajib & unik (tidak boleh duplikat budget), Batas > 0 |
| **Tambah Kategori (Admin)** | Nama wajib & unik per tipe (pemasukan/pengeluaran) |

### 8.6 Format & Lokalisasi

Aplikasi menggunakan lokalisasi **Bahasa Indonesia** secara konsisten:

```typescript
// Format mata uang IDR (App.tsx baris 141-142)
const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(n);
// Output: "Rp 4.500.000"

// Format tanggal Indonesia
new Date().toLocaleDateString("id-ID", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});
// Output: "Sabtu, 26 Juli 2025"
```

---

## 9. Ringkasan Teknologi & Dependensi

### Dependensi Utama (Production)

| Pustaka | Versi | Kegunaan |
|---|---|---|
| `react` / `react-dom` | 18.3.1 | Framework UI utama |
| `recharts` | 2.15.2 | Grafik interaktif (Area, Pie, Bar) |
| `lucide-react` | 0.487.0 | Ikon SVG modern |
| `tailwind-merge` | 3.2.0 | Merge kelas Tailwind tanpa konflik |
| `class-variance-authority` | 0.7.1 | Variant-based styling untuk komponen |
| `clsx` | 2.1.1 | Kondisional className |
| `@radix-ui/*` | various | Primitif UI aksesibel (dialog, dropdown, dll.) |
| `motion` | 12.23.24 | Animasi deklaratif |
| `sonner` | 2.0.3 | Toast notification |

### Dependensi Pengembangan (Dev)

| Pustaka | Versi | Kegunaan |
|---|---|---|
| `vite` | 6.3.5 | Build tool & dev server |
| `@vitejs/plugin-react` | 4.7.0 | Plugin React untuk Vite (JSX transform) |
| `tailwindcss` | 4.1.12 | Framework CSS utility-first |
| `@tailwindcss/vite` | 4.1.12 | Plugin Tailwind untuk Vite |

---

> **Dokumen ini dihasilkan berdasarkan analisis menyeluruh terhadap kode sumber aplikasi FinTrack.**
> 
> **File utama yang dianalisis:** `src/app/App.tsx` (1359 baris)
> 
> **Terakhir diperbarui:** Juli 2026
