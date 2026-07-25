import { useState, useMemo, useEffect, useCallback } from "react";
import {
  LayoutDashboard, ArrowUpCircle, ArrowDownCircle, Wallet,
  TrendingUp, FileText, LogOut, Plus, Search,
  ChevronDown, Eye, EyeOff, Trash2, X, Check,
  ArrowUp, ArrowDown, Menu, Users, Tag, Shield,
  AlertCircle, UserCheck, UserX, AlertTriangle
} from "lucide-react";
import {
  AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */
type View = "landing" | "login" | "register";
type TransactionType = "pemasukan" | "pengeluaran";
type AppView = "dashboard" | "transactions" | "budget" | "reports";
type AdminView = "users" | "kategori";

interface Transaction {
  id: number;
  kategori: string;
  icon: string;
  jenis: TransactionType;
  jumlah: number;
  tanggal: string;
  deskripsi: string;
}

interface Budget {
  id: number;
  kategori: string;
  icon: string;
  batas: number;
}

interface UserAccount {
  id: number;
  nama: string;
  email: string;
  password: string;
  tanggalDaftar: string;
  aktif: boolean;
}

interface KategoriItem {
  id: number;
  nama: string;
  icon: string;
  tipe: "pemasukan" | "pengeluaran";
}

interface DBShape {
  users: UserAccount[];
  transactions: Record<number, Transaction[]>;
  budgets: Record<number, Budget[]>;
  kategori: KategoriItem[];
}

interface Session {
  role: "user" | "admin";
  nama: string;
  email: string;
  userId?: number;
}

interface ConfirmState {
  label: string;
  onConfirm: () => void;
}

/* ══════════════════════════════════════════
   STORAGE HELPERS
══════════════════════════════════════════ */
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
};

/* ══════════════════════════════════════════
   DEFAULT DATA
══════════════════════════════════════════ */
const DEFAULT_KATEGORI: KategoriItem[] = [
  { id: 1, nama: "Gaji", icon: "💼", tipe: "pemasukan" },
  { id: 2, nama: "Freelance", icon: "💻", tipe: "pemasukan" },
  { id: 3, nama: "Investasi", icon: "📈", tipe: "pemasukan" },
  { id: 4, nama: "Bonus", icon: "🎁", tipe: "pemasukan" },
  { id: 5, nama: "Makan & Minum", icon: "🍜", tipe: "pengeluaran" },
  { id: 6, nama: "Transportasi", icon: "🚗", tipe: "pengeluaran" },
  { id: 7, nama: "Belanja", icon: "🛒", tipe: "pengeluaran" },
  { id: 8, nama: "Kesehatan", icon: "🏥", tipe: "pengeluaran" },
  { id: 9, nama: "Hiburan", icon: "🎮", tipe: "pengeluaran" },
  { id: 10, nama: "Pendidikan", icon: "📚", tipe: "pengeluaran" },
  { id: 11, nama: "Tagihan", icon: "🏠", tipe: "pengeluaran" },
];

const DEFAULT_DB: DBShape = {
  users: [],
  transactions: {},
  budgets: {},
  kategori: DEFAULT_KATEGORI,
};

/* ══════════════════════════════════════════
   DATABASE (persisted to localStorage)
══════════════════════════════════════════ */
const db: DBShape = storage.load("fintrack_db", DEFAULT_DB);
// Ensure kategori exists for older persisted data
if (!db.kategori || db.kategori.length === 0) db.kategori = DEFAULT_KATEGORI;

function persistDB() {
  storage.save("fintrack_db", db);
}

/* ══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */
const fmt = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

const today = () => new Date().toISOString().split("T")[0];

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

function getInitials(nama: string) {
  return nama.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
}

function normCat(s: string) {
  return s.trim().toLowerCase();
}

/* ══════════════════════════════════════════
   HOOKS
══════════════════════════════════════════ */
function useModalClose(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);
}

/* ══════════════════════════════════════════
   SHARED COMPONENTS
══════════════════════════════════════════ */
function Logo({ size = 24 }: { size?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-lg bg-primary flex items-center justify-center text-white font-bold" style={{ width: size, height: size, fontSize: size * 0.5 }}>F</div>
      <span className="font-extrabold text-foreground tracking-tight" style={{ fontSize: size * 0.75 }}>
        Fin<span className="text-primary">Track</span>
      </span>
    </div>
  );
}

function ConfirmDialog({ state, onCancel }: { state: ConfirmState; onCancel: () => void }) {
  useModalClose(true, onCancel);
  return (
    <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-sm shadow-2xl">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h3 className="font-bold text-foreground text-base mb-1">Konfirmasi Hapus</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{state.label}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-semibold text-muted-foreground hover:bg-secondary transition-all">
            Batal
          </button>
          <button
            onClick={() => { state.onConfirm(); onCancel(); }}
            className="flex-1 py-2.5 rounded-xl bg-destructive text-white text-sm font-semibold hover:bg-red-700 transition-all"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="text-xs text-destructive mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{msg}</p>;
}

/* ══════════════════════════════════════════
   LANDING PAGE
══════════════════════════════════════════ */
function Landing({ onLogin, onRegister }: { onLogin: () => void; onRegister: () => void }) {
  return (
    <div className="min-h-screen bg-background font-[Plus_Jakarta_Sans,sans-serif]">
      <nav className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo size={32} />
          <div className="flex items-center gap-3">
            <button onClick={onLogin} className="text-sm font-semibold text-primary px-4 py-2 rounded-lg hover:bg-secondary transition-colors">Masuk</button>
            <button onClick={onRegister} className="text-sm font-semibold bg-primary text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">Daftar Gratis</button>
          </div>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase bg-secondary px-3 py-1 rounded-full mb-5">Manajemen Keuangan Pribadi</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground leading-tight mb-5">
            Kelola Keuangan Pribadi <span className="text-primary">Lebih Cerdas</span>
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-md">
            FinTrack membantu Anda melacak pemasukan, pengeluaran, dan budget dengan mudah. Raih kebebasan finansial bersama kami.
          </p>
          <div className="flex gap-4 flex-wrap">
            <button onClick={onRegister} className="bg-primary text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-all shadow-md shadow-green-200">Mulai Sekarang — Gratis</button>
            <button onClick={onLogin} className="border border-border text-foreground font-semibold px-6 py-3 rounded-xl hover:border-primary hover:text-primary transition-all">Masuk ke Akun</button>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Gratis selamanya</div>
            <div className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary" /> Tanpa kartu kredit</div>
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-xl border border-border p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Logo size={24} />
            <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded-lg">Juli 2025</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Saldo", val: "Rp 3,77 jt", c: "text-primary" },
              { label: "Pemasukan", val: "Rp 6,7 jt", c: "text-primary" },
              { label: "Pengeluaran", val: "Rp 2,93 jt", c: "text-destructive" },
            ].map(s => (
              <div key={s.label} className="bg-secondary rounded-xl p-3">
                <p className="text-xs text-muted-foreground mb-1">{s.label}</p>
                <p className={`text-sm font-bold ${s.c}`}>{s.val}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            {[
              { icon: "💼", label: "Gaji", val: "+Rp 4.500.000", type: "in" },
              { icon: "🍜", label: "Makan & Minum", val: "-Rp 350.000", type: "out" },
              { icon: "🚗", label: "Transportasi", val: "-Rp 180.000", type: "out" },
              { icon: "📈", label: "Investasi", val: "+Rp 500.000", type: "in" },
            ].map(t => (
              <div key={t.label} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div className="flex items-center gap-2.5"><span className="text-lg">{t.icon}</span><span className="text-sm font-medium text-foreground">{t.label}</span></div>
                <span className={`text-sm font-bold font-mono ${t.type === "in" ? "text-primary" : "text-destructive"}`}>{t.val}</span>
              </div>
            ))}
          </div>
          <div className="bg-secondary rounded-xl p-3 text-center text-xs text-muted-foreground">Preview Dashboard FinTrack ✨</div>
        </div>
      </section>

      <section className="bg-primary py-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-3 gap-8 text-center text-white">
          {[{ val: "10.000+", label: "Pengguna Aktif" }, { val: "Rp 2M+", label: "Transaksi Dicatat" }, { val: "98%", label: "Kepuasan Pengguna" }].map(s => (
            <div key={s.label}><div className="text-3xl font-extrabold mb-1">{s.val}</div><div className="text-sm text-green-100">{s.label}</div></div>
          ))}
        </div>
      </section>

      <footer className="bg-card border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
          <Logo size={24} />
          <p className="text-xs text-muted-foreground">© 2025 FinTrack. Hak cipta dilindungi undang-undang.</p>
        </div>
      </footer>
    </div>
  );
}

/* ══════════════════════════════════════════
   AUTH PAGE
══════════════════════════════════════════ */
function AuthPage({ mode, onSwitch, onSuccess, onBack }: {
  mode: "login" | "register";
  onSwitch: () => void;
  onSuccess: (session: Session) => void;
  onBack: () => void;
}) {
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ nama: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const isLogin = mode === "login";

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

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setErrors({});

    if (isLogin) {
      if (form.email === "admin" && form.password === "admin123") {
        onSuccess({ role: "admin", nama: "Administrator", email: "admin" });
        return;
      }
      const found = db.users.find(u => u.email.toLowerCase() === form.email.toLowerCase() && u.password === form.password);
      if (!found) { setErrors({ email: "Email atau password salah." }); return; }
      if (!found.aktif) { setErrors({ email: "Akun Anda telah dinonaktifkan. Hubungi admin." }); return; }
      onSuccess({ role: "user", nama: found.nama, email: found.email, userId: found.id });
    } else {
      const emailNorm = form.email.trim().toLowerCase();
      const exists = db.users.find(u => u.email.toLowerCase() === emailNorm);
      if (exists) { setErrors({ email: "Email sudah terdaftar. Silakan gunakan email lain." }); return; }
      const newUser: UserAccount = { id: Date.now(), nama: form.nama.trim(), email: emailNorm, password: form.password, tanggalDaftar: today(), aktif: true };
      db.users.push(newUser);
      db.transactions[newUser.id] = [];
      db.budgets[newUser.id] = [];
      persistDB();
      onSuccess({ role: "user", nama: newUser.nama, email: newUser.email, userId: newUser.id });
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 font-[Plus_Jakarta_Sans,sans-serif]">
      <div className="bg-primary hidden md:flex flex-col justify-between p-12 text-white">
        <button onClick={onBack}><Logo size={32} /></button>
        <div>
          <h2 className="text-4xl font-extrabold leading-tight mb-4">
            Kelola Keuangan<br />dengan Lebih<br /><span className="text-green-200">Cerdas & Mudah</span>
          </h2>
          <p className="text-green-100 text-sm leading-relaxed max-w-xs">Catat setiap transaksi, pantau budget, dan raih tujuan finansial Anda bersama FinTrack.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4"><div className="text-2xl font-extrabold">10rb+</div><div className="text-xs text-green-200">Pengguna Aktif</div></div>
          <div className="bg-white/10 rounded-xl p-4"><div className="text-2xl font-extrabold">Rp 2M+</div><div className="text-xs text-green-200">Transaksi Dicatat</div></div>
        </div>
      </div>

      <div className="bg-background flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="md:hidden mb-8"><button onClick={onBack}><Logo size={28} /></button></div>
          <h1 className="text-2xl font-extrabold text-foreground mb-1">{isLogin ? "Selamat Datang Kembali!" : "Buat Akun Baru"}</h1>
          <p className="text-sm text-muted-foreground mb-8">{isLogin ? "Masukkan kredensial Anda untuk melanjutkan." : "Daftar gratis dan mulai kelola keuanganmu."}</p>

          <div className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Nama Lengkap</label>
                <input maxLength={60} className={`w-full bg-input-background border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 transition-all ${errors.nama ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="cth. Andi Wijaya" value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} />
                <FieldError msg={errors.nama} />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">{isLogin ? "Email / Username" : "Email"}</label>
              <input className={`w-full bg-input-background border rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 transition-all ${errors.email ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder={isLogin ? "email@example.com atau admin" : "email@example.com"} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <FieldError msg={errors.email} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} className={`w-full bg-input-background border rounded-xl px-4 py-3 pr-12 text-sm outline-none focus:ring-2 transition-all ${errors.password ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <FieldError msg={errors.password} />
            </div>

            <button onClick={handleSubmit} className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all shadow-md shadow-green-200 mt-2">
              {isLogin ? "Masuk" : "Daftar Sekarang"}
            </button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
            <button onClick={() => { setErrors({}); onSwitch(); }} className="text-primary font-semibold hover:underline">{isLogin ? "Daftar Sekarang" : "Masuk"}</button>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   USER APP SHELL
══════════════════════════════════════════ */
function UserAppShell({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [view, setView] = useState<AppView>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(
    session.userId ? (db.transactions[session.userId] ?? []) : []
  );
  const [budgets, setBudgets] = useState<Budget[]>(
    session.userId ? (db.budgets[session.userId] ?? []) : []
  );

  // Auto-logout if admin disables this user
  useEffect(() => {
    if (session.userId) {
      const u = db.users.find(u => u.id === session.userId);
      if (!u || !u.aktif) onLogout();
    }
  });

  const saveTransactions = useCallback((data: Transaction[]) => {
    setTransactions(data);
    if (session.userId) { db.transactions[session.userId] = data; persistDB(); }
  }, [session.userId]);

  const saveBudgets = useCallback((data: Budget[]) => {
    setBudgets(data);
    if (session.userId) { db.budgets[session.userId] = data; persistDB(); }
  }, [session.userId]);

  const handleLogout = () => { setSidebarOpen(false); onLogout(); };

  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "transactions", label: "Transaksi", icon: ArrowUpCircle },
    { id: "budget", label: "Budget", icon: Wallet },
    { id: "reports", label: "Laporan", icon: FileText },
  ] as const;

  const navLabel: Record<AppView, string> = {
    dashboard: `Halo, ${session.nama.split(" ")[0]}! 👋`,
    transactions: "Transaksi",
    budget: "Budget",
    reports: "Laporan",
  };

  return (
    <div className="min-h-screen flex bg-background font-[Plus_Jakarta_Sans,sans-serif]">
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-card border-r border-border flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-5 border-b border-border"><Logo size={28} /></div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {nav.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setView(id); setSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${view === id ? "bg-primary text-white shadow-sm shadow-green-200" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
              <Icon className="w-4 h-4 flex-shrink-0" />{label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-2.5 mb-1">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{getInitials(session.nama)}</div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{session.nama}</p>
              <p className="text-xs text-muted-foreground truncate">{session.email}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all">
            <LogOut className="w-4 h-4" />Keluar
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-card border-b border-border px-6 h-16 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground"><Menu className="w-5 h-5" /></button>
            <div>
              <h2 className="text-base font-bold text-foreground">{navLabel[view]}</h2>
              <p className="text-xs text-muted-foreground">{view === "dashboard" ? "Berikut ringkasan keuangan Anda" : new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">{getInitials(session.nama)}</div>
            <button onClick={handleLogout} title="Keluar" className="p-2 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6" style={{ scrollbarWidth: "none" }}>
          {view === "dashboard" && <UserDashboard session={session} transactions={transactions} />}
          {view === "transactions" && <UserTransactions transactions={transactions} onChange={saveTransactions} />}
          {view === "budget" && <UserBudget budgets={budgets} transactions={transactions} onChange={saveBudgets} />}
          {view === "reports" && <UserReports transactions={transactions} session={session} />}
        </main>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   USER DASHBOARD
══════════════════════════════════════════ */
function UserDashboard({ session, transactions }: { session: Session; transactions: Transaction[] }) {
  const totalIn = transactions.filter(t => t.jenis === "pemasukan").reduce((s, t) => s + t.jumlah, 0);
  const totalOut = transactions.filter(t => t.jenis === "pengeluaran").reduce((s, t) => s + t.jumlah, 0);
  const saldo = totalIn - totalOut;
  const recent = useMemo(() => [...transactions].sort((a, b) => b.tanggal.localeCompare(a.tanggal)).slice(0, 5), [transactions]);

  const areaData = useMemo(() => {
    const months: Record<string, { pemasukan: number; pengeluaran: number }> = {};
    transactions.forEach(t => {
      const key = t.tanggal.slice(0, 7);
      if (!months[key]) months[key] = { pemasukan: 0, pengeluaran: 0 };
      months[key][t.jenis] += t.jumlah;
    });
    return Object.entries(months).sort().map(([k, v]) => ({
      bulan: new Date(k + "-01").toLocaleDateString("id-ID", { month: "short", year: "2-digit" }),
      ...v,
    }));
  }, [transactions]);

  const pieData = useMemo(() => {
    const cats: Record<string, number> = {};
    transactions.filter(t => t.jenis === "pengeluaran").forEach(t => { cats[t.kategori] = (cats[t.kategori] ?? 0) + t.jumlah; });
    const COLORS = ["#1a8c3a", "#f59e0b", "#3b82f6", "#8b5cf6", "#dc2626", "#ec4899"];
    return Object.entries(cats).slice(0, 6).map(([name, value], i) => ({ name, value, color: COLORS[i % COLORS.length] }));
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="text-6xl mb-5">💸</div>
        <h2 className="text-2xl font-extrabold text-foreground mb-3">Mulai Perjalanan Finansialmu!</h2>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Halo <span className="font-semibold text-foreground">{session.nama}</span>! Belum ada data transaksi. Tambahkan transaksi pertamamu di menu <strong>Transaksi</strong>.
        </p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: "➕", title: "Tambah Transaksi", desc: "Catat pemasukan & pengeluaran" },
            { icon: "💰", title: "Atur Budget", desc: "Tetapkan batas pengeluaran" },
            { icon: "📊", title: "Lihat Laporan", desc: "Analisis keuangan Anda" },
          ].map(s => (
            <div key={s.title} className="bg-card rounded-2xl border border-border p-4">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="font-bold text-sm text-foreground">{s.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Saldo", val: saldo, bg: "bg-primary", valC: "text-white", subC: "text-green-200" },
          { label: "Total Pemasukan", val: totalIn, bg: "bg-secondary", valC: "text-primary", subC: "text-muted-foreground" },
          { label: "Total Pengeluaran", val: totalOut, bg: "bg-destructive/10", valC: "text-destructive", subC: "text-muted-foreground" },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-5 border border-border`}>
            <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${s.subC}`}>{s.label}</p>
            <p className={`text-2xl font-extrabold font-mono ${s.valC}`}>{fmt(s.val)}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-5">
          <h3 className="font-bold text-foreground mb-4">Arus Kas</h3>
          {areaData.length >= 2 ? (
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={areaData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1a8c3a" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#1a8c3a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#5a7a60" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#5a7a60" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000000).toFixed(1)}jt`} />
                <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: "#fff", border: "1px solid rgba(26,140,58,0.12)", borderRadius: 12, fontSize: 12 }} />
                <Area type="monotone" dataKey="pemasukan" name="Pemasukan" stroke="#1a8c3a" strokeWidth={2.5} fill="url(#gi)" dot={{ r: 3, fill: "#1a8c3a" }} />
                <Area type="monotone" dataKey="pengeluaran" name="Pengeluaran" stroke="#dc2626" strokeWidth={2.5} fill="none" dot={{ r: 3, fill: "#dc2626" }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex flex-col items-center justify-center text-center text-muted-foreground">
              <div className="text-3xl mb-3">📈</div>
              <p className="text-sm font-medium text-foreground">Grafik belum tersedia</p>
              <p className="text-xs mt-1 max-w-[200px]">Tambahkan transaksi di setidaknya 2 bulan berbeda untuk melihat grafik arus kas.</p>
            </div>
          )}
        </div>

        {pieData.length > 0 && (
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="font-bold text-foreground mb-4">Pengeluaran</h3>
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} strokeWidth={0} />)}
                </Pie>
                <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                    <span className="text-muted-foreground truncate max-w-[80px]">{d.name}</span>
                  </div>
                  <span className="font-mono font-semibold text-foreground">{fmt(d.value)}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-card rounded-2xl border border-border p-5">
        <h3 className="font-bold text-foreground mb-4">Transaksi Terkini</h3>
        <div className="space-y-1">
          {recent.map(t => (
            <div key={t.id} className="flex items-center gap-4 py-2.5 px-3 rounded-xl hover:bg-secondary/50 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-secondary flex items-center justify-center text-lg flex-shrink-0">{t.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground truncate">{t.kategori}</p>
                <p className="text-xs text-muted-foreground truncate">{t.deskripsi || "—"}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className={`text-sm font-bold font-mono ${t.jenis === "pemasukan" ? "text-primary" : "text-destructive"}`}>{t.jenis === "pemasukan" ? "+" : "-"}{fmt(t.jumlah)}</p>
                <p className="text-xs text-muted-foreground">{t.tanggal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════
   USER TRANSACTIONS
══════════════════════════════════════════ */
function UserTransactions({ transactions, onChange }: { transactions: Transaction[]; onChange: (d: Transaction[]) => void }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | TransactionType>("all");
  const [showModal, setShowModal] = useState(false);
  const [showCount, setShowCount] = useState(20);
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [form, setForm] = useState({ kategori: "", icon: "💵", jenis: "pemasukan" as TransactionType, jumlah: "", deskripsi: "", tanggal: today() });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useModalClose(showModal, () => setShowModal(false));

  const sorted = useMemo(() => [...transactions].sort((a, b) => b.tanggal.localeCompare(a.tanggal)), [transactions]);

  const filtered = useMemo(() => sorted.filter(t => {
    const ms = t.kategori.toLowerCase().includes(search.toLowerCase()) || t.deskripsi.toLowerCase().includes(search.toLowerCase());
    return ms && (filter === "all" || t.jenis === filter);
  }), [sorted, search, filter]);

  const visible = filtered.slice(0, showCount);

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!form.kategori.trim()) e.kategori = "Kategori wajib diisi.";
    if (!form.jumlah) e.jumlah = "Jumlah wajib diisi.";
    else if (parseInt(form.jumlah) <= 0) e.jumlah = "Jumlah harus lebih dari 0.";
    if (!form.tanggal) e.tanggal = "Tanggal wajib diisi.";
    return e;
  };

  const handleAdd = () => {
    const e = validateForm();
    if (Object.keys(e).length > 0) { setFormErrors(e); return; }
    onChange([{ id: Date.now(), kategori: form.kategori.trim(), icon: form.icon, jenis: form.jenis, jumlah: parseInt(form.jumlah), tanggal: form.tanggal, deskripsi: form.deskripsi.trim() }, ...transactions]);
    setShowModal(false);
    setForm({ kategori: "", icon: "💵", jenis: "pemasukan", jumlah: "", deskripsi: "", tanggal: today() });
    setFormErrors({});
  };

  const icons = ["💼", "💻", "🍜", "🚗", "🛒", "🏥", "🎮", "📚", "📈", "🏠", "💵", "🎁", "🎓", "✈️", "🏋️", "🎵"];

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Cari transaksi..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {(["all", "pemasukan", "pengeluaran"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${filter === f ? "bg-primary text-white" : "bg-card border border-border text-muted-foreground hover:border-primary/30"}`}>
              {f === "all" ? "Semua" : f === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
            </button>
          ))}
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all flex-shrink-0">
          <Plus className="w-4 h-4" /> Tambah
        </button>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">📭</div>
            <p className="text-muted-foreground text-sm font-medium">{transactions.length === 0 ? "Belum ada transaksi. Klik Tambah untuk mulai!" : "Tidak ada transaksi yang cocok."}</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Kategori</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden md:table-cell">Deskripsi</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide hidden sm:table-cell">Tanggal</th>
                    <th className="text-left px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Jenis</th>
                    <th className="text-right px-5 py-3.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide">Jumlah</th>
                    <th className="px-5 py-3.5 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {visible.map(t => (
                    <tr key={t.id} className="hover:bg-secondary/30 transition-colors group">
                      <td className="px-5 py-3.5"><div className="flex items-center gap-3"><span className="text-xl">{t.icon}</span><span className="font-semibold text-foreground">{t.kategori}</span></div></td>
                      <td className="px-5 py-3.5 text-muted-foreground hidden md:table-cell max-w-[180px] truncate">{t.deskripsi || "—"}</td>
                      <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground hidden sm:table-cell">{t.tanggal}</td>
                      <td className="px-5 py-3.5">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${t.jenis === "pemasukan" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                          {t.jenis === "pemasukan" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                          {t.jenis === "pemasukan" ? "Masuk" : "Keluar"}
                        </span>
                      </td>
                      <td className={`px-5 py-3.5 text-right font-bold font-mono text-sm ${t.jenis === "pemasukan" ? "text-primary" : "text-destructive"}`}>{t.jenis === "pemasukan" ? "+" : "-"}{fmt(t.jumlah)}</td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => setConfirm({ label: `Hapus transaksi "${t.kategori}" senilai ${fmt(t.jumlah)}? Tindakan ini tidak dapat dibatalkan.`, onConfirm: () => onChange(transactions.filter(x => x.id !== t.id)) })}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1 rounded-lg hover:bg-destructive/10"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length > showCount && (
              <div className="border-t border-border px-5 py-3 text-center">
                <button onClick={() => setShowCount(c => c + 20)} className="text-sm font-semibold text-primary hover:underline">
                  Muat lebih ({filtered.length - showCount} tersisa)
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {confirm && <ConfirmDialog state={confirm} onCancel={() => setConfirm(null)} />}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-foreground text-lg">Tambah Transaksi</h3>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-secondary"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {(["pemasukan", "pengeluaran"] as const).map(j => (
                  <button key={j} onClick={() => setForm({ ...form, jenis: j })} className={`py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.jenis === j ? (j === "pemasukan" ? "bg-primary text-white border-primary" : "bg-destructive text-white border-destructive") : "border-border text-muted-foreground hover:border-primary/30"}`}>
                    {j === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Ikon</label>
                <div className="flex flex-wrap gap-2">
                  {icons.map(ic => (
                    <button key={ic} onClick={() => setForm({ ...form, icon: ic })} className={`w-9 h-9 rounded-lg text-lg transition-all ${form.icon === ic ? "bg-primary/20 ring-2 ring-primary" : "bg-secondary hover:bg-accent/30"}`}>{ic}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Kategori</label>
                <input maxLength={50} className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all ${formErrors.kategori ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="cth. Makan & Minum" value={form.kategori} onChange={e => setForm({ ...form, kategori: e.target.value })} />
                <FieldError msg={formErrors.kategori} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Jumlah (Rp)</label>
                <input type="number" min="1" step="1000" className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all font-mono ${formErrors.jumlah ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="0" value={form.jumlah} onChange={e => setForm({ ...form, jumlah: e.target.value })} />
                <FieldError msg={formErrors.jumlah} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Tanggal</label>
                <input type="date" className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all ${formErrors.tanggal ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} value={form.tanggal} onChange={e => setForm({ ...form, tanggal: e.target.value })} />
                <FieldError msg={formErrors.tanggal} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Deskripsi <span className="font-normal text-muted-foreground">(opsional)</span></label>
                <input maxLength={150} className="w-full bg-input-background border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Keterangan transaksi..." value={form.deskripsi} onChange={e => setForm({ ...form, deskripsi: e.target.value })} />
              </div>
              <button onClick={handleAdd} className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all">Simpan Transaksi</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   USER BUDGET
══════════════════════════════════════════ */
function UserBudget({ budgets, transactions, onChange }: { budgets: Budget[]; transactions: Transaction[]; onChange: (d: Budget[]) => void }) {
  const [showModal, setShowModal] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [form, setForm] = useState({ kategori: "", icon: "💰", batas: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useModalClose(showModal, () => setShowModal(false));

  const computed = useMemo(() => budgets.map(b => {
    const terpakai = transactions.filter(t => t.jenis === "pengeluaran" && normCat(t.kategori) === normCat(b.kategori)).reduce((s, t) => s + t.jumlah, 0);
    return { ...b, terpakai };
  }), [budgets, transactions]);

  const validateForm = () => {
    const e: Record<string, string> = {};
    if (!form.kategori.trim()) e.kategori = "Nama kategori wajib diisi.";
    else {
      const dup = budgets.find(b => normCat(b.kategori) === normCat(form.kategori));
      if (dup) e.kategori = "Budget untuk kategori ini sudah ada.";
    }
    if (!form.batas) e.batas = "Batas budget wajib diisi.";
    else if (parseInt(form.batas) <= 0) e.batas = "Batas budget harus lebih dari 0.";
    return e;
  };

  const handleAdd = () => {
    const e = validateForm();
    if (Object.keys(e).length > 0) { setFormErrors(e); return; }
    onChange([...budgets, { id: Date.now(), kategori: form.kategori.trim(), icon: form.icon, batas: parseInt(form.batas) }]);
    setShowModal(false);
    setForm({ kategori: "", icon: "💰", batas: "" });
    setFormErrors({});
  };

  const icons = ["🍜", "🚗", "🛒", "🏥", "🎮", "📚", "🏠", "💰", "✈️", "🏋️", "🎓", "🎁"];

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-foreground text-lg">Budget Bulan Ini</h2>
          <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" })}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all">
          <Plus className="w-4 h-4" /> Tambah Budget
        </button>
      </div>

      {computed.length === 0 ? (
        <div className="text-center py-16 bg-card rounded-2xl border border-border">
          <div className="text-4xl mb-3">💰</div>
          <p className="font-semibold text-foreground mb-1">Belum Ada Budget</p>
          <p className="text-sm text-muted-foreground">Tambahkan budget untuk mulai mengontrol pengeluaran Anda.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {computed.map(b => {
            const pct = b.batas > 0 ? Math.round((b.terpakai / b.batas) * 100) : 0;
            const over = pct > 100;
            const warn = pct >= 80 && !over;
            const kelebihan = b.terpakai - b.batas;
            return (
              <div key={b.id} className={`bg-card rounded-2xl border p-5 hover:shadow-md transition-all ${over ? "border-destructive/30" : "border-border"}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-xl">{b.icon}</div>
                    <div>
                      <p className="font-bold text-foreground">{b.kategori}</p>
                      <p className="text-xs text-muted-foreground font-mono">{fmt(b.terpakai)} / {fmt(b.batas)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${over ? "bg-destructive/10 text-destructive" : warn ? "bg-amber-100 text-amber-700" : "bg-primary/10 text-primary"}`}>{pct}%</span>
                    <button
                      onClick={() => setConfirm({ label: `Hapus budget "${b.kategori}"? Tindakan ini tidak dapat dibatalkan.`, onConfirm: () => onChange(budgets.filter(x => x.id !== b.id)) })}
                      className="text-muted-foreground hover:text-destructive p-1 rounded-lg hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="w-full bg-secondary rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${over ? "bg-destructive animate-pulse" : warn ? "bg-amber-500" : "bg-primary"}`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs font-mono">
                  {over ? (
                    <span className="text-destructive font-semibold">Kelebihan: {fmt(kelebihan)}</span>
                  ) : (
                    <span className="text-muted-foreground">Sisa: {fmt(b.batas - b.terpakai)}</span>
                  )}
                  {warn && <span className="text-amber-600 font-semibold">Hampir habis</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {confirm && <ConfirmDialog state={confirm} onCancel={() => setConfirm(null)} />}

      {showModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-foreground text-lg">Tambah Budget</h3>
              <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Ikon</label>
                <div className="flex flex-wrap gap-2">
                  {icons.map(ic => (
                    <button key={ic} onClick={() => setForm({ ...form, icon: ic })} className={`w-9 h-9 rounded-lg text-lg transition-all ${form.icon === ic ? "bg-primary/20 ring-2 ring-primary" : "bg-secondary hover:bg-accent/30"}`}>{ic}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Nama Kategori</label>
                <input maxLength={50} className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all ${formErrors.kategori ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="cth. Makan & Minum" value={form.kategori} onChange={e => setForm({ ...form, kategori: e.target.value })} />
                <FieldError msg={formErrors.kategori} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Batas Budget (Rp)</label>
                <input type="number" min="1" step="10000" className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all font-mono ${formErrors.batas ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="0" value={form.batas} onChange={e => setForm({ ...form, batas: e.target.value })} />
                <FieldError msg={formErrors.batas} />
              </div>
              <button onClick={handleAdd} className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   USER REPORTS
══════════════════════════════════════════ */
function UserReports({ transactions, session }: { transactions: Transaction[]; session: Session }) {
  const totalIn = transactions.filter(t => t.jenis === "pemasukan").reduce((s, t) => s + t.jumlah, 0);
  const totalOut = transactions.filter(t => t.jenis === "pengeluaran").reduce((s, t) => s + t.jumlah, 0);
  const saldo = totalIn - totalOut;

  const cats = useMemo(() => {
    const m: Record<string, number> = {};
    transactions.filter(t => t.jenis === "pengeluaran").forEach(t => { m[t.kategori] = (m[t.kategori] ?? 0) + t.jumlah; });
    const COLORS = ["#1a8c3a", "#f59e0b", "#3b82f6", "#8b5cf6", "#dc2626", "#ec4899"];
    return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([name, value], i) => ({ name, value, color: COLORS[i % COLORS.length] }));
  }, [transactions]);

  const barData = useMemo(() => {
    const months: Record<string, { pemasukan: number; pengeluaran: number }> = {};
    transactions.forEach(t => {
      const key = t.tanggal.slice(0, 7);
      if (!months[key]) months[key] = { pemasukan: 0, pengeluaran: 0 };
      months[key][t.jenis] += t.jumlah;
    });
    return Object.entries(months).sort().map(([k, v]) => ({
      bulan: new Date(k + "-01").toLocaleDateString("id-ID", { month: "short", year: "2-digit" }),
      ...v,
    }));
  }, [transactions]);

  if (transactions.length === 0) {
    return (
      <div className="text-center py-20 max-w-md mx-auto">
        <div className="text-4xl mb-3">📊</div>
        <p className="font-semibold text-foreground mb-1">Belum Ada Data Laporan</p>
        <p className="text-sm text-muted-foreground">Tambahkan transaksi terlebih dahulu untuk melihat laporan keuangan Anda.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-foreground text-lg">Laporan Keuangan</h2>
          <p className="text-sm text-muted-foreground">Atas nama: {session.nama}</p>
        </div>
      </div>

      <div className="bg-primary rounded-2xl p-6 text-white">
        <p className="text-green-200 text-sm font-semibold mb-1">Saldo Akhir</p>
        <p className="text-4xl font-extrabold font-mono mb-4">{fmt(saldo)}</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-xl p-4"><p className="text-xs text-green-200 mb-1">Total Pemasukan</p><p className="text-xl font-bold font-mono">{fmt(totalIn)}</p></div>
          <div className="bg-white/10 rounded-xl p-4"><p className="text-xs text-green-200 mb-1">Total Pengeluaran</p><p className="text-xl font-bold font-mono">{fmt(totalOut)}</p></div>
        </div>
      </div>

      {barData.length >= 2 && (
        <div className="bg-card rounded-2xl border border-border p-5">
          <h3 className="font-bold text-foreground mb-4">Pemasukan vs Pengeluaran per Bulan</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
              <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#5a7a60" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#5a7a60" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000000).toFixed(1)}jt`} />
              <Tooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: "#fff", border: "1px solid rgba(26,140,58,0.12)", borderRadius: 12, fontSize: 12 }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="pemasukan" name="Pemasukan" fill="#1a8c3a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#dc2626" opacity={0.7} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {cats.length > 0 && (
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border"><h3 className="font-bold text-foreground">Pengeluaran per Kategori</h3></div>
          <div className="divide-y divide-border/50">
            {cats.map(d => {
              const pct = totalOut > 0 ? Math.round((d.value / totalOut) * 100) : 0;
              return (
                <div key={d.name} className="px-5 py-3.5 flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-sm font-medium text-foreground flex-1">{d.name}</span>
                  <div className="w-32 bg-secondary rounded-full h-1.5 overflow-hidden hidden sm:block">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: d.color }} />
                  </div>
                  <span className="text-xs font-bold font-mono text-muted-foreground w-8 text-right">{pct}%</span>
                  <span className="text-sm font-bold font-mono text-foreground w-28 text-right">{fmt(d.value)}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════
   ADMIN PANEL
══════════════════════════════════════════ */
function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [view, setView] = useState<AdminView>("users");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [users, setUsers] = useState<UserAccount[]>([...db.users]);
  const [kategori, setKategori] = useState([...db.kategori]);
  const [showKatModal, setShowKatModal] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmState | null>(null);
  const [katForm, setKatForm] = useState({ nama: "", icon: "📂", tipe: "pengeluaran" as "pemasukan" | "pengeluaran" });
  const [katErrors, setKatErrors] = useState<Record<string, string>>({});

  useModalClose(showKatModal, () => setShowKatModal(false));

  const refreshUsers = () => setUsers([...db.users]);
  const refreshKat = () => setKategori([...db.kategori]);

  const toggleUser = (id: number) => {
    const u = db.users.find(u => u.id === id);
    if (!u) return;
    u.aktif = !u.aktif;
    persistDB();
    refreshUsers();
  };

  const deleteUser = (id: number) => {
    db.users = db.users.filter(u => u.id !== id);
    delete db.transactions[id];
    delete db.budgets[id];
    persistDB();
    refreshUsers();
  };

  const validateKat = () => {
    const e: Record<string, string> = {};
    if (!katForm.nama.trim()) e.nama = "Nama kategori wajib diisi.";
    else {
      const dup = db.kategori.find(k => normCat(k.nama) === normCat(katForm.nama) && k.tipe === katForm.tipe);
      if (dup) e.nama = "Kategori dengan nama ini sudah ada.";
    }
    return e;
  };

  const addKategori = () => {
    const e = validateKat();
    if (Object.keys(e).length > 0) { setKatErrors(e); return; }
    const newK: KategoriItem = { id: Date.now(), nama: katForm.nama.trim(), icon: katForm.icon, tipe: katForm.tipe };
    db.kategori.push(newK);
    persistDB();
    refreshKat();
    setShowKatModal(false);
    setKatForm({ nama: "", icon: "📂", tipe: "pengeluaran" });
    setKatErrors({});
  };

  const deleteKategori = (id: number) => {
    db.kategori = db.kategori.filter(k => k.id !== id);
    persistDB();
    refreshKat();
  };

  const handleLogout = () => { setSidebarOpen(false); onLogout(); };

  const nav = [
    { id: "users", label: "Kelola User", icon: Users },
    { id: "kategori", label: "Kelola Kategori", icon: Tag },
  ] as const;

  return (
    <div className="min-h-screen flex bg-background font-[Plus_Jakarta_Sans,sans-serif]">
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 bg-foreground flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}>
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-sm">F</div>
            <span className="font-extrabold text-white tracking-tight">Fin<span className="text-primary">Track</span></span>
          </div>
          <div className="mt-3 flex items-center gap-2 bg-white/10 rounded-xl px-3 py-2">
            <Shield className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-xs font-semibold text-white/80">Panel Administrator</span>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setView(id); setSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${view === id ? "bg-primary text-white" : "text-white/60 hover:bg-white/10 hover:text-white"}`}>
              <Icon className="w-4 h-4 flex-shrink-0" />{label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AD</div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">Administrator</p>
              <p className="text-xs text-white/50 truncate">admin</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-white/60 hover:bg-red-500/20 hover:text-red-400 transition-all">
            <LogOut className="w-4 h-4" />Keluar
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-card border-b border-border px-6 h-16 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-muted-foreground hover:text-foreground"><Menu className="w-5 h-5" /></button>
            <div>
              <h2 className="text-base font-bold text-foreground">{view === "users" ? "Kelola User" : "Kelola Kategori"}</h2>
              <p className="text-xs text-muted-foreground">Panel Administrator FinTrack</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-destructive px-3 py-2 rounded-lg hover:bg-destructive/10 transition-all">
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-6" style={{ scrollbarWidth: "none" }}>
          {/* ─── Users ─── */}
          {view === "users" && (
            <div className="max-w-5xl mx-auto space-y-5">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Total User", val: users.length, c: "text-foreground" },
                  { label: "Aktif", val: users.filter(u => u.aktif).length, c: "text-primary" },
                  { label: "Nonaktif", val: users.filter(u => !u.aktif).length, c: "text-destructive" },
                ].map(s => (
                  <div key={s.label} className="bg-card rounded-2xl border border-border p-4">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1">{s.label}</p>
                    <p className={`text-2xl font-extrabold ${s.c}`}>{s.val}</p>
                  </div>
                ))}
              </div>

              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-bold text-foreground">Daftar Pengguna</h3>
                  <span className="text-xs text-muted-foreground">{users.length} pengguna terdaftar</span>
                </div>
                {users.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground text-sm">Belum ada pengguna terdaftar.</div>
                ) : (
                  <div className="divide-y divide-border/50">
                    {users.map(u => (
                      <div key={u.id} className="flex items-center gap-4 px-5 py-4 hover:bg-secondary/30 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-bold text-primary flex-shrink-0">{getInitials(u.nama)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground text-sm">{u.nama}</p>
                          <p className="text-xs text-muted-foreground">{u.email}</p>
                          <p className="text-xs text-muted-foreground font-mono mt-0.5">Daftar: {u.tanggalDaftar}</p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${u.aktif ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>{u.aktif ? "Aktif" : "Nonaktif"}</span>
                          <button
                            onClick={() => toggleUser(u.id)}
                            title={u.aktif ? "Nonaktifkan akun" : "Aktifkan akun"}
                            className={`p-2 rounded-lg transition-all ${u.aktif ? "text-muted-foreground hover:text-amber-600 hover:bg-amber-50" : "text-muted-foreground hover:text-primary hover:bg-primary/10"}`}
                          >
                            {u.aktif ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => setConfirm({ label: `Hapus akun "${u.nama}" (${u.email})? Semua data transaksi dan budget user ini akan ikut terhapus.`, onConfirm: () => deleteUser(u.id) })}
                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ─── Kategori ─── */}
          {view === "kategori" && (
            <div className="max-w-3xl mx-auto space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-foreground text-lg">Kelola Kategori</h2>
                  <p className="text-sm text-muted-foreground">{kategori.length} kategori tersedia</p>
                </div>
                <button onClick={() => setShowKatModal(true)} className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition-all">
                  <Plus className="w-4 h-4" /> Tambah Kategori
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {(["pemasukan", "pengeluaran"] as const).map(tipe => (
                  <div key={tipe} className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className={`px-4 py-3 border-b border-border ${tipe === "pemasukan" ? "bg-primary/5" : "bg-destructive/5"}`}>
                      <h3 className={`font-bold text-sm ${tipe === "pemasukan" ? "text-primary" : "text-destructive"}`}>{tipe === "pemasukan" ? "Kategori Pemasukan" : "Kategori Pengeluaran"}</h3>
                    </div>
                    <div className="divide-y divide-border/50">
                      {kategori.filter(k => k.tipe === tipe).map(k => (
                        <div key={k.id} className="flex items-center justify-between px-4 py-3 hover:bg-secondary/30 transition-colors group">
                          <div className="flex items-center gap-3"><span className="text-xl">{k.icon}</span><span className="text-sm font-medium text-foreground">{k.nama}</span></div>
                          <button
                            onClick={() => setConfirm({ label: `Hapus kategori "${k.nama}"?`, onConfirm: () => deleteKategori(k.id) })}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive p-1 rounded-lg hover:bg-destructive/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                      {kategori.filter(k => k.tipe === tipe).length === 0 && (
                        <p className="text-center text-xs text-muted-foreground py-4">Belum ada kategori</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {showKatModal && (
                <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowKatModal(false); }}>
                  <div className="bg-card rounded-2xl border border-border p-6 w-full max-w-sm shadow-2xl">
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="font-bold text-foreground text-lg">Tambah Kategori</h3>
                      <button onClick={() => setShowKatModal(false)} className="text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        {(["pemasukan", "pengeluaran"] as const).map(t => (
                          <button key={t} onClick={() => setKatForm({ ...katForm, tipe: t })} className={`py-2 rounded-xl text-xs font-semibold border transition-all ${katForm.tipe === t ? (t === "pemasukan" ? "bg-primary text-white border-primary" : "bg-destructive text-white border-destructive") : "border-border text-muted-foreground"}`}>
                            {t === "pemasukan" ? "Pemasukan" : "Pengeluaran"}
                          </button>
                        ))}
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Nama Kategori</label>
                        <input maxLength={50} className={`w-full bg-input-background border rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 transition-all ${katErrors.nama ? "border-destructive focus:ring-destructive/20" : "border-border focus:border-primary focus:ring-primary/20"}`} placeholder="Nama kategori" value={katForm.nama} onChange={e => setKatForm({ ...katForm, nama: e.target.value })} />
                        <FieldError msg={katErrors.nama} />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-muted-foreground mb-1.5">Ikon (emoji)</label>
                        <input className="w-full bg-input-background border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-2xl" value={katForm.icon} maxLength={4} onChange={e => setKatForm({ ...katForm, icon: e.target.value })} placeholder="📂" />
                      </div>
                      <button onClick={addKategori} className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-all">Simpan</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {confirm && <ConfirmDialog state={confirm} onCancel={() => setConfirm(null)} />}
    </div>
  );
}

/* ══════════════════════════════════════════
   ROOT
══════════════════════════════════════════ */
export default function App() {
  const [view, setView] = useState<View>("landing");
  const [session, setSession] = useState<Session | null>(() => storage.loadSession());

  const handleLogin = (s: Session) => {
    setSession(s);
    storage.saveSession(s);
  };

  const handleLogout = () => {
    setSession(null);
    storage.saveSession(null);
    setView("landing");
  };

  if (session) {
    if (session.role === "admin") return <AdminPanel onLogout={handleLogout} />;
    return <UserAppShell session={session} onLogout={handleLogout} />;
  }

  if (view === "login") return <AuthPage mode="login" onSwitch={() => setView("register")} onSuccess={handleLogin} onBack={() => setView("landing")} />;
  if (view === "register") return <AuthPage mode="register" onSwitch={() => setView("login")} onSuccess={handleLogin} onBack={() => setView("landing")} />;
  return <Landing onLogin={() => setView("login")} onRegister={() => setView("register")} />;
}
