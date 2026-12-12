/* ============================================================
   SKIBIDI HOTEL — Fullstack Web App (10 ERD Entities + Auth)
   ============================================================ */

const STORAGE_KEY = 'skibidi_hotel_db_v1';
const SESSION_KEY = 'skibidi_hotel_user_v1';

const PHOTOS = {
    hero: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=85',
    standard: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85',
    deluxe: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85',
    executive: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=85',
};

function todayISO(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
}

function getSeedDB() {
    return {
        tipe_kamar: [
            { id_tipe_kamar: 1, nama_tipe: 'Standard Room', kapasitas: 2, harga_dasar: 350000 },
            { id_tipe_kamar: 2, nama_tipe: 'Deluxe Room', kapasitas: 2, harga_dasar: 550000 },
            { id_tipe_kamar: 3, nama_tipe: 'Executive Suite', kapasitas: 4, harga_dasar: 950000 },
            { id_tipe_kamar: 4, nama_tipe: 'Family Suite', kapasitas: 5, harga_dasar: 1350000 },
        ],
        fasilitas: [
            { id_fasilitas: 1, id_tipe_kamar: 1, nama_fasilitas: 'AC & TV LED 32"' },
            { id_fasilitas: 2, id_tipe_kamar: 1, nama_fasilitas: 'Wi-Fi Gratis' },
            { id_fasilitas: 3, id_tipe_kamar: 1, nama_fasilitas: 'Air Panas' },
            { id_fasilitas: 4, id_tipe_kamar: 2, nama_fasilitas: 'AC & Smart TV 43"' },
            { id_fasilitas: 5, id_tipe_kamar: 2, nama_fasilitas: 'Wi-Fi Kecepatan Tinggi' },
            { id_fasilitas: 6, id_tipe_kamar: 2, nama_fasilitas: 'Mini Bar & Coffee Maker' },
            { id_fasilitas: 7, id_tipe_kamar: 2, nama_fasilitas: 'Balkon Pribadi' },
            { id_fasilitas: 8, id_tipe_kamar: 3, nama_fasilitas: 'Ruang Tamu Terpisah' },
            { id_fasilitas: 9, id_tipe_kamar: 3, nama_fasilitas: 'Bathtub & Shower' },
            { id_fasilitas: 10, id_tipe_kamar: 3, nama_fasilitas: 'Sarapan Gratis 2 Orang' },
            { id_fasilitas: 11, id_tipe_kamar: 4, nama_fasilitas: '2 Kamar Tidur Terpisah' },
            { id_fasilitas: 12, id_tipe_kamar: 4, nama_fasilitas: 'Dapur Kecil & Kulkas' },
            { id_fasilitas: 13, id_tipe_kamar: 4, nama_fasilitas: 'Sarapan Gratis 4 Orang' },
        ],
        kamar: [
            { id_kamar: 1, id_tipe_kamar: 1, no_kamar: '101', status_kamar: 'Tersedia' },
            { id_kamar: 2, id_tipe_kamar: 1, no_kamar: '102', status_kamar: 'Terisi' },
            { id_kamar: 3, id_tipe_kamar: 1, no_kamar: '103', status_kamar: 'Tersedia' },
            { id_kamar: 4, id_tipe_kamar: 2, no_kamar: '201', status_kamar: 'Terisi' },
            { id_kamar: 5, id_tipe_kamar: 2, no_kamar: '202', status_kamar: 'Tersedia' },
            { id_kamar: 6, id_tipe_kamar: 2, no_kamar: '203', status_kamar: 'Maintenance' },
            { id_kamar: 7, id_tipe_kamar: 3, no_kamar: '301', status_kamar: 'Tersedia' },
            { id_kamar: 8, id_tipe_kamar: 3, no_kamar: '302', status_kamar: 'Terisi' },
            { id_kamar: 9, id_tipe_kamar: 4, no_kamar: '401', status_kamar: 'Tersedia' },
        ],
        tamu: [
            { id_tamu: 1, nama: 'Budi Santoso', no_hp: '081234567890', alamat: 'Jl. Merdeka No. 12, Bandung' },
            { id_tamu: 2, nama: 'Siti Aminah', no_hp: '085678901234', alamat: 'Jl. Sudirman No. 45, Jakarta' },
            { id_tamu: 3, nama: 'Andi Wijaya', no_hp: '082198765432', alamat: 'Jl. Diponegoro No. 88, Surabaya' },
            { id_tamu: 4, nama: 'Rina Kusuma', no_hp: '087811223344', alamat: 'Jl. Malioboro No. 5, Yogyakarta' },
        ],
        pegawai: [
            { id_pegawai: 1, nama_pegawai: 'Zafran', jabatan: 'Front Office Manager', no_hp: '081122334455' },
            { id_pegawai: 2, nama_pegawai: 'Dewi Lestari', jabatan: 'Resepsionis', no_hp: '081299887766' },
            { id_pegawai: 3, nama_pegawai: 'Rizky Ramadhan', jabatan: 'Resepsionis', no_hp: '081355667788' },
            { id_pegawai: 4, nama_pegawai: 'Hendra Gunawan', jabatan: 'Kasir', no_hp: '081544332211' },
        ],
        metode_pembayaran: [
            { id_metode: 1, nama_metode: 'Tunai (Cash)', keterangan: 'Pembayaran langsung di meja resepsionis' },
            { id_metode: 2, nama_metode: 'Transfer Bank BCA', keterangan: 'No. Rek 1234567890 a.n. Skibidi Hotel' },
            { id_metode: 3, nama_metode: 'QRIS', keterangan: 'Scan QRIS semua e-wallet & mobile banking' },
            { id_metode: 4, nama_metode: 'Kartu Kredit / Debit', keterangan: 'Visa, Mastercard, dan Debit EDC' },
        ],
        reservasi: [
            { id_reservasi: 1, id_tamu: 1, id_pegawai: 2, check_in: todayISO(-1), check_out: todayISO(2), status: 'Check-In' },
            { id_reservasi: 2, id_tamu: 2, id_pegawai: 3, check_in: todayISO(0), check_out: todayISO(3), status: 'Check-In' },
            { id_reservasi: 3, id_tamu: 3, id_pegawai: 2, check_in: todayISO(2), check_out: todayISO(4), status: 'Booking' },
            { id_reservasi: 4, id_tamu: 4, id_pegawai: 1, check_in: todayISO(-5), check_out: todayISO(-3), status: 'Check-Out' },
        ],
        detail_reservasi: [
            { id_detail_reservasi: 1, id_reservasi: 1, id_kamar: 2, harga_per_malam: 350000, jumlah_malam: 3 },
            { id_detail_reservasi: 2, id_reservasi: 2, id_kamar: 4, harga_per_malam: 550000, jumlah_malam: 3 },
            { id_detail_reservasi: 3, id_reservasi: 2, id_kamar: 8, harga_per_malam: 950000, jumlah_malam: 3 },
            { id_detail_reservasi: 4, id_reservasi: 3, id_kamar: 5, harga_per_malam: 550000, jumlah_malam: 2 },
            { id_detail_reservasi: 5, id_reservasi: 4, id_kamar: 1, harga_per_malam: 350000, jumlah_malam: 2 },
        ],
        layanan_tambahan: [
            { id_layanan: 1, id_reservasi: 1, nama_layanan: 'Extra Bed', harga_layanan: 100000 },
            { id_layanan: 2, id_reservasi: 1, nama_layanan: 'Laundry Express', harga_layanan: 50000 },
            { id_layanan: 3, id_reservasi: 2, nama_layanan: 'Airport Shuttle', harga_layanan: 150000 },
            { id_layanan: 4, id_reservasi: 4, nama_layanan: 'Room Service Dinner', harga_layanan: 125000 },
        ],
        pembayaran: [
            { id_pembayaran: 1, id_reservasi: 1, id_metode: 3, tanggal_bayar: todayISO(-1), jumlah_bayar: 600000 },
            { id_pembayaran: 2, id_reservasi: 2, id_metode: 2, tanggal_bayar: todayISO(0), jumlah_bayar: 2000000 },
            { id_pembayaran: 3, id_reservasi: 4, id_metode: 1, tanggal_bayar: todayISO(-3), jumlah_bayar: 825000 },
        ],
        akun: [
            { id_akun: 1, username: 'admin', password: 'admin123', role: 'pegawai', id_pegawai: 1, id_tamu: null },
            { id_akun: 2, username: 'resepsionis', password: 'staff123', role: 'pegawai', id_pegawai: 2, id_tamu: null },
            { id_akun: 3, username: 'budi', password: 'tamu123', role: 'tamu', id_pegawai: null, id_tamu: 1 },
            { id_akun: 4, username: 'siti', password: 'tamu123', role: 'tamu', id_pegawai: null, id_tamu: 2 },
        ],
    };
}

let db = loadDB();
let currentUser = loadSession();
let uiState = {
    view: 'login',
    adminTab: 'dashboard',
    folioId: null,
    editId: null,
    flash: null,
    loginPortal: 'tamu',
    loginMode: 'login',
    heroIdx: 0,
    guestTipeFilter: 'all',
    guestAvailOnly: false,
    guestMinCap: 0,
    guestSearch: '',
    guestResFilter: 'all',
    boardFilter: 'all',
    resStatusFilter: '',
    resSearch: '',
};
let selectedNightlyPrice = 0;

function loadDB() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seed = getSeedDB();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
}

function saveDB() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function loadSession() {
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
}

function saveSession(u) {
    currentUser = u;
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    else localStorage.removeItem(SESSION_KEY);
}

function nextId(arr, key) {
    return arr.reduce((m, x) => Math.max(m, Number(x[key]) || 0), 0) + 1;
}

function e(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
}

function rupiah(n) {
    return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
}

function tglIndo(iso) {
    if (!iso) return '-';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    const bln = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${String(d.getDate()).padStart(2, '0')} ${bln[d.getMonth()]} ${d.getFullYear()}`;
}

function hitungMalam(ci, co) {
    const d1 = new Date(ci), d2 = new Date(co);
    if (isNaN(d1) || isNaN(d2)) return 1;
    return Math.max(1, Math.round((d2 - d1) / 86400000));
}

function badgeStatus(st) {
    const slug = String(st).toLowerCase().replace(/\s+/g, '-');
    return `<span class="status-pill status-pill--${e(slug)}"><span class="status-dot"></span>${e(st)}</span>`;
}

function setFlash(type, msg) {
    uiState.flash = { type, msg };
}

function renderFlash() {
    if (!uiState.flash) return '';
    const f = uiState.flash;
    uiState.flash = null;
    return `<div class="alert alert-${e(f.type)} alert-dismissible fade show shadow-sm no-print" role="alert">
        ${e(f.msg)}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
}

function getTagihan(idRes) {
    const totalKamar = db.detail_reservasi
        .filter(d => d.id_reservasi === idRes)
        .reduce((s, d) => s + Number(d.harga_per_malam) * Number(d.jumlah_malam), 0);
    const totalLayanan = db.layanan_tambahan
        .filter(l => l.id_reservasi === idRes)
        .reduce((s, l) => s + Number(l.harga_layanan), 0);
    const totalBayar = db.pembayaran
        .filter(p => p.id_reservasi === idRes)
        .reduce((s, p) => s + Number(p.jumlah_bayar), 0);
    const totalTagihan = totalKamar + totalLayanan;
    const sisa = Math.max(0, totalTagihan - totalBayar);
    return { totalKamar, totalLayanan, totalTagihan, totalBayar, sisa, lunas: totalTagihan > 0 && sisa <= 0 };
}

function syncKamarByReservasi(idRes, statusRes) {
    let target = null;
    if (statusRes === 'Check-In') target = 'Terisi';
    else if (statusRes === 'Check-Out' || statusRes === 'Dibatalkan') target = 'Tersedia';
    if (!target) return;
    db.detail_reservasi.filter(d => d.id_reservasi === idRes).forEach(d => {
        const km = db.kamar.find(k => k.id_kamar === d.id_kamar);
        if (km && km.status_kamar !== 'Maintenance') km.status_kamar = target;
    });
}

function roomPhotoFor(namaTipe, idKamar) {
    const l = (namaTipe || '').toLowerCase();
    if (l.includes('family')) return PHOTOS.hero;
    if (l.includes('executive') || l.includes('suite')) return PHOTOS.executive;
    if (l.includes('deluxe')) return PHOTOS.deluxe;
    const arr = [PHOTOS.standard, PHOTOS.deluxe, PHOTOS.executive];
    return arr[idKamar % arr.length];
}

function resetAllData() {
    if (!confirm('Reset seluruh data kembali ke data contoh awal?')) return;
    db = getSeedDB();
    saveDB();
    setFlash('success', 'Data contoh Skibidi Hotel berhasil di-reset.');
    render();
}

function logout() {
    saveSession(null);
    uiState.view = 'login';
    uiState.folioId = null;
    uiState.editId = null;
    setFlash('info', 'Anda telah keluar dari sistem.');
    render();
}

function navigate(view, opts = {}) {
    if (opts.adminTab !== undefined) uiState.adminTab = opts.adminTab;
    if (opts.folioId !== undefined) uiState.folioId = opts.folioId;
    uiState.editId = opts.editId ?? null;
    uiState.view = view;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ============================================================
   LOGIN & REGISTER VIEW
   ============================================================ */
function renderLogin() {
    const isStaff = uiState.loginPortal === 'pegawai';
    const isReg = !isStaff && uiState.loginMode === 'register';
    return `
    <div class="auth-resort-body" style="background-image:url('${PHOTOS.hero}');">
      <div class="auth-resort-overlay">
        <div class="container text-white">
          <div class="resort-top-strip d-flex flex-wrap justify-content-between align-items-center gap-3 pb-2 pt-3">
            <div class="d-none d-md-flex align-items-center gap-2">
              <i class="bi bi-envelope fs-4 text-white"></i>
              <div>
                <div class="fw-bold" style="font-size:0.68rem;letter-spacing:0.08em;">EMAIL RESERVASI</div>
                <div class="opacity-75">reservasi@skibidihotel.com</div>
              </div>
            </div>
            <div class="text-center mx-auto mx-md-0">
              <div class="lux-brand-h" style="font-size:2.3rem;">S</div>
              <div class="lux-brand-text">SKIBIDI HOTEL</div>
            </div>
            <div class="d-none d-md-flex align-items-center gap-2 text-end">
              <div>
                <div class="fw-bold" style="font-size:0.68rem;letter-spacing:0.08em;">HUBUNGI KAMI</div>
                <div class="opacity-75">+62 812-3456-7890</div>
              </div>
              <i class="bi bi-telephone fs-4 text-white"></i>
            </div>
          </div>
        </div>

        <div class="container flex-grow-1 d-flex align-items-center justify-content-center py-4">
          <div class="auth-resort-card">
            <div class="text-center mb-3">
              <span class="eyebrow-label">Enjoy A Luxury Experience</span>
              <h2 class="font-serif fw-bold mt-1 mb-1">
                ${isStaff ? 'Staff & Admin Console' : (isReg ? 'Register Guest Account' : 'Guest Sanctuary Login')}
              </h2>
              <p class="text-muted small mb-0">
                ${isStaff ? 'Masuk khusus petugas & admin manajemen hotel.' : 'Masuk untuk memesan kamar & memantau reservasi pribadi Anda.'}
              </p>
            </div>

            ${renderFlash()}

            <div class="role-switcher mb-3">
              <button type="button" class="role-tab ${!isStaff ? 'is-active' : ''}" onclick="uiState.loginPortal='tamu';uiState.loginMode='login';render();">
                <i class="bi bi-person"></i><span>Tamu / Pengguna</span>
              </button>
              <button type="button" class="role-tab ${isStaff ? 'is-active' : ''}" onclick="uiState.loginPortal='pegawai';uiState.loginMode='login';render();">
                <i class="bi bi-shield-lock"></i><span>Admin / Pegawai</span>
              </button>
            </div>

            ${!isStaff ? `
              <div class="d-flex justify-content-center gap-4 mb-3 border-bottom pb-2">
                <button type="button" class="mode-link ${!isReg ? 'is-active' : ''}" onclick="uiState.loginMode='login';render();">MASUK AKUN</button>
                <button type="button" class="mode-link ${isReg ? 'is-active' : ''}" onclick="uiState.loginMode='register';render();">DAFTAR TAMU BARU</button>
              </div>
            ` : ''}

            ${isReg ? `
              <form onsubmit="handleRegister(event)">
                <div class="row g-2 mb-2">
                  <div class="col-sm-6">
                    <label class="form-label small fw-semibold">Nama Lengkap</label>
                    <input type="text" id="regNama" class="form-control" placeholder="Nama lengkap" required>
                  </div>
                  <div class="col-sm-6">
                    <label class="form-label small fw-semibold">No. HP / WA</label>
                    <input type="text" id="regHp" class="form-control" placeholder="08xxxxxxxxxx" required>
                  </div>
                </div>
                <div class="mb-2">
                  <label class="form-label small fw-semibold">Alamat</label>
                  <input type="text" id="regAlamat" class="form-control" placeholder="Alamat lengkap" required>
                </div>
                <div class="row g-2 mb-3">
                  <div class="col-sm-6">
                    <label class="form-label small fw-semibold">Username</label>
                    <input type="text" id="regUser" class="form-control" placeholder="cth: zafran24" required>
                  </div>
                  <div class="col-sm-6">
                    <label class="form-label small fw-semibold">Password</label>
                    <input type="password" id="regPass" class="form-control" minlength="4" placeholder="Min. 4 karakter" required>
                  </div>
                </div>
                <button type="submit" class="btn btn-resort-gold w-100 py-2">Daftar &amp; Masuk</button>
              </form>
            ` : `
              <form onsubmit="handleLogin(event)">
                <div class="mb-3">
                  <label class="form-label small fw-bold text-uppercase" style="font-size:0.72rem;letter-spacing:0.06em;">Username</label>
                  <input type="text" id="loginUser" class="form-control" placeholder="Masukkan username" required>
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-bold text-uppercase" style="font-size:0.72rem;letter-spacing:0.06em;">Password</label>
                  <input type="password" id="loginPass" class="form-control" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-resort-gold w-100 py-2 mb-3">
                  ${isStaff ? 'Login Admin / Pegawai' : 'Login Portal Tamu'}
                </button>
                <div class="demo-box">
                  <div class="small fw-bold text-muted mb-2" style="font-size:0.74rem;">
                    <i class="bi bi-lightning-charge-fill text-gold me-1"></i>KLIK ISI CEPAT AKUN DEMO:
                  </div>
                  <div class="d-flex flex-wrap gap-2">
                    ${isStaff ? `
                      <button type="button" class="demo-chip" onclick="fillDemo('admin','admin123')">Zafran / Manager (<code>admin</code>)</button>
                      <button type="button" class="demo-chip" onclick="fillDemo('resepsionis','staff123')">Resepsionis (<code>resepsionis</code>)</button>
                    ` : `
                      <button type="button" class="demo-chip" onclick="fillDemo('budi','tamu123')">Budi Santoso (<code>budi</code>)</button>
                      <button type="button" class="demo-chip" onclick="fillDemo('siti','tamu123')">Siti Aminah (<code>siti</code>)</button>
                    `}
                  </div>
                </div>
              </form>
            `}
          </div>
        </div>
      </div>
    </div>`;
}

function fillDemo(u, p) {
    const iu = document.getElementById('loginUser');
    const ip = document.getElementById('loginPass');
    if (iu) iu.value = u;
    if (ip) ip.value = p;
}

function handleLogin(ev) {
    ev.preventDefault();
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value;
    const akun = db.akun.find(a => a.username.toLowerCase() === u.toLowerCase() && a.password === p);
    if (!akun) {
        setFlash('danger', 'Username atau kata sandi tidak cocok.');
        return render();
    }
    if (akun.role !== uiState.loginPortal) {
        setFlash('danger', `Akun ini tidak terdaftar pada portal ${uiState.loginPortal === 'pegawai' ? 'Admin / Pegawai' : 'Tamu / Pengguna'}.`);
        return render();
    }
    const peg = akun.id_pegawai ? db.pegawai.find(x => x.id_pegawai === akun.id_pegawai) : null;
    const tam = akun.id_tamu ? db.tamu.find(x => x.id_tamu === akun.id_tamu) : null;
    saveSession({
        id_akun: akun.id_akun,
        username: akun.username,
        role: akun.role,
        id_pegawai: akun.id_pegawai,
        id_tamu: akun.id_tamu,
        nama: akun.role === 'pegawai' ? (peg?.nama_pegawai || akun.username) : (tam?.nama || akun.username),
        jabatan: peg?.jabatan || 'Tamu Hotel',
    });
    setFlash('success', `Selamat datang kembali, ${currentUser.nama}.`);
    navigate(akun.role === 'pegawai' ? 'admin' : 'guest', { adminTab: 'dashboard' });
}

function handleRegister(ev) {
    ev.preventDefault();
    const nama = document.getElementById('regNama').value.trim();
    const hp = document.getElementById('regHp').value.trim();
    const alamat = document.getElementById('regAlamat').value.trim();
    const username = document.getElementById('regUser').value.trim();
    const password = document.getElementById('regPass').value;
    if (db.akun.some(a => a.username.toLowerCase() === username.toLowerCase())) {
        setFlash('danger', 'Username sudah digunakan.');
        return render();
    }
    const idTamu = nextId(db.tamu, 'id_tamu');
    db.tamu.push({ id_tamu: idTamu, nama, no_hp: hp, alamat });
    const idAkun = nextId(db.akun, 'id_akun');
    db.akun.push({ id_akun: idAkun, username, password, role: 'tamu', id_pegawai: null, id_tamu: idTamu });
    saveDB();
    saveSession({ id_akun: idAkun, username, role: 'tamu', id_pegawai: null, id_tamu: idTamu, nama, jabatan: 'Tamu Hotel' });
    setFlash('success', 'Akun tamu berhasil dibuat! Selamat datang di Skibidi Hotel.');
    navigate('guest');
}

/* ============================================================
   GUEST PORTAL VIEW (Strictly isolated to currentUser.id_tamu)
   ============================================================ */
function renderGuestPortal() {
    const guest = db.tamu.find(t => t.id_tamu === currentUser.id_tamu) || { nama: currentUser.nama, no_hp: '', alamat: '' };
    const myRes = db.reservasi
        .filter(r => r.id_tamu === currentUser.id_tamu)
        .sort((a, b) => b.id_reservasi - a.id_reservasi);

    const roomsSorted = [...db.kamar].map(k => {
        const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === k.id_tipe_kamar) || {};
        const facs = db.fasilitas.filter(f => f.id_tipe_kamar === k.id_tipe_kamar).map(f => f.nama_fasilitas);
        return { ...k, nama_tipe: tk.nama_tipe || '-', kapasitas: tk.kapasitas || 2, harga_dasar: tk.harga_dasar || 0, facs };
    }).sort((a, b) => (b.status_kamar === 'Tersedia') - (a.status_kamar === 'Tersedia') || a.harga_dasar - b.harga_dasar);

    const filteredRooms = roomsSorted.filter(km => {
        if (uiState.guestTipeFilter !== 'all' && String(km.id_tipe_kamar) !== String(uiState.guestTipeFilter)) return false;
        if (uiState.guestAvailOnly && km.status_kamar !== 'Tersedia') return false;
        if (uiState.guestMinCap && km.kapasitas < uiState.guestMinCap) return false;
        if (uiState.guestSearch && !(km.nama_tipe + ' ' + km.no_kamar).toLowerCase().includes(uiState.guestSearch)) return false;
        return true;
    });

    const filteredMyRes = myRes.filter(r => uiState.guestResFilter === 'all' || r.status === uiState.guestResFilter);
    const roomsTop6 = [...db.kamar].sort((a, b) => a.no_kamar.localeCompare(b.no_kamar)).slice(0, 6);
    const heroImgs = [PHOTOS.hero, PHOTOS.deluxe, PHOTOS.executive];

    return `
    <section class="lux-hero" id="top-hero">
      <div class="lux-hero-slides">
        ${heroImgs.map((src, i) => `<div class="lux-hero-slide ${i === uiState.heroIdx ? 'is-active' : ''}" style="background-image:url('${src}');"></div>`).join('')}
      </div>
      <div class="lux-hero-overlay"></div>

      <div class="lux-hero-inner container">
        <div class="lux-topbar mb-5">
          <a href="#top-hero" class="lux-brand">
            <span class="lux-brand-h">S</span>
            <span class="lux-brand-text">SKIBIDI HOTEL</span>
          </a>

          <nav class="lux-glass-nav d-none d-md-flex">
            <a href="#top-hero" class="lux-glass-link is-active"><i class="bi bi-house-door"></i>Home</a>
            <a href="#koleksi-kamar" class="lux-glass-link"><i class="bi bi-door-open"></i>Kamar</a>
            <a href="#reservasi-saya" class="lux-glass-link"><i class="bi bi-calendar2-check"></i>Reservasi (${myRes.length})</a>
            <a href="#papan-status" class="lux-glass-link"><i class="bi bi-grid"></i>Status</a>
          </nav>

          <div class="d-flex align-items-center gap-2">
            <button type="button" class="lux-icon-circle" onclick="document.getElementById('heroSearchBar').classList.toggle('d-none')" title="Cari Kamar">
              <i class="bi bi-search"></i>
            </button>
            <button type="button" class="lux-icon-circle lux-icon-circle--light" onclick="logout()" title="Keluar (${e(guest.nama)})">
              <i class="bi bi-box-arrow-right"></i>
            </button>
          </div>
        </div>

        <div id="heroSearchBar" class="mx-auto mb-3 w-100 ${uiState.guestSearch ? '' : 'd-none'}" style="max-width:460px;">
          <div class="bg-white p-1 px-3 shadow d-flex align-items-center" style="border-radius:999px;">
            <i class="bi bi-search text-gold me-2"></i>
            <input type="text" class="form-control border-0 bg-transparent shadow-none py-1"
                   placeholder="Cari tipe atau nomor kamar (cth: Deluxe, 202)..."
                   value="${e(uiState.guestSearch)}"
                   oninput="uiState.guestSearch=this.value.toLowerCase().trim();render();">
          </div>
        </div>

        <div class="row align-items-end g-4 mt-auto">
          <div class="col-lg-5">
            <div class="lux-welcome-badge mb-3">
              <i class="bi bi-stars"></i>
              <span>Selamat Datang, ${e(guest.nama)}</span>
            </div>
            <h1 class="lux-hero-heading mb-3">Enjoy A Luxury<em>Experience</em></h1>
            <p class="text-white-50 small mb-4" style="max-width:380px;">
              Nikmati kenyamanan terbaik dengan fasilitas premium dan pelayanan yang tak terlupakan di Skibidi Hotel.
            </p>
            <div class="d-flex flex-wrap align-items-center gap-3">
              <a href="#koleksi-kamar" class="btn btn-resort-gold">Pesan Sekarang <i class="bi bi-chevron-right ms-1"></i></a>
              <div class="d-inline-flex align-items-center gap-2 small text-white-50">
                <button type="button" class="btn btn-sm p-0 text-white-50 border-0" onclick="moveHeroSlide(-1)"><i class="bi bi-arrow-left"></i></button>
                <span class="fw-semibold text-white">0${uiState.heroIdx + 1} / 03</span>
                <button type="button" class="btn btn-sm p-0 text-white-50 border-0" onclick="moveHeroSlide(1)"><i class="bi bi-arrow-right"></i></button>
              </div>
            </div>
          </div>

          <div class="col-lg-7">
            <div class="lux-booking-bar">
              <div class="lux-bar-field">
                <i class="bi bi-calendar3 text-gold fs-5"></i>
                <div class="w-100">
                  <label>Check-in</label>
                  <input type="date" id="barCheckIn" min="${todayISO(0)}" value="${todayISO(0)}">
                </div>
              </div>
              <div class="lux-bar-field">
                <i class="bi bi-calendar2-check text-gold fs-5"></i>
                <div class="w-100">
                  <label>Check-out</label>
                  <input type="date" id="barCheckOut" min="${todayISO(1)}" value="${todayISO(2)}">
                </div>
              </div>
              <div class="lux-bar-field">
                <i class="bi bi-people text-gold fs-5"></i>
                <div class="w-100">
                  <label>Tamu</label>
                  <select id="barGuests">
                    <option value="1">1 Tamu</option>
                    <option value="2" selected>2 Tamu</option>
                    <option value="3">3 Tamu</option>
                    <option value="4">4 Tamu</option>
                    <option value="5">5+ Tamu</option>
                  </select>
                </div>
              </div>
              <button type="button" class="btn btn-resort-gold px-4" onclick="applyHeroBar()">
                <i class="bi bi-search me-1"></i>Cari Kamar
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="lux-wave-divider">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none">
          <path d="M0,42 C240,108 520,12 860,64 C1120,104 1320,56 1440,36 L1440,110 L0,110 Z" fill="#fbf9f5"/>
          <path d="M0,42 C240,108 520,12 860,64 C1120,104 1320,56 1440,36" fill="none" stroke="#c9954c" stroke-opacity="0.45" stroke-width="2"/>
        </svg>
      </div>
    </section>

    <div class="container mt-3">${renderFlash()}</div>

    <section id="koleksi-kamar" class="container pt-4 pb-5">
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <div class="eyebrow-line mb-1">Kamar Unggulan</div>
          <h2 class="font-serif fw-bold mb-1" style="font-size:2.05rem;">Our Most Popular Rooms</h2>
          <p class="text-muted small mb-0">Pilihan kamar terbaik dengan fasilitas lengkap untuk pengalaman menginap yang sempurna.</p>
        </div>
        <div class="d-flex flex-wrap align-items-center gap-2">
          <button type="button" class="filter-pill-btn ${uiState.guestTipeFilter === 'all' ? 'is-active' : ''}" onclick="uiState.guestTipeFilter='all';uiState.guestMinCap=0;render();">Semua</button>
          ${db.tipe_kamar.map(tk => `
            <button type="button" class="filter-pill-btn ${String(uiState.guestTipeFilter) === String(tk.id_tipe_kamar) ? 'is-active' : ''}"
                    onclick="uiState.guestTipeFilter='${tk.id_tipe_kamar}';uiState.guestMinCap=0;render();">${e(tk.nama_tipe)}</button>
          `).join('')}
          <div class="form-check form-switch ms-2 mb-0 d-inline-flex align-items-center gap-2">
            <input class="form-check-input" type="checkbox" id="toggleAvail" ${uiState.guestAvailOnly ? 'checked' : ''} onchange="uiState.guestAvailOnly=this.checked;render();">
            <label class="form-check-label small text-muted" for="toggleAvail">Tersedia saja</label>
          </div>
        </div>
      </div>

      <div class="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-4">
        ${filteredRooms.map((km, idx) => {
            const avail = km.status_kamar === 'Tersedia';
            const dot = avail ? 'lux-dot--green' : (km.status_kamar === 'Terisi' ? 'lux-dot--red' : 'lux-dot--amber');
            return `
            <div class="col">
              <div class="lux-room-card">
                <div class="lux-room-media">
                  <img src="${roomPhotoFor(km.nama_tipe, km.id_kamar)}" alt="${e(km.nama_tipe)}">
                  ${idx === 0 ? `<span class="lux-tag-pill lux-tag-pill--gold"><i class="bi bi-star-fill"></i>Terlaris</span>` : ''}
                  ${idx === 1 ? `<span class="lux-tag-pill lux-tag-pill--promo"><i class="bi bi-percent"></i>Pilihan</span>` : ''}
                  <button type="button" class="lux-fav-btn" onclick="this.classList.toggle('is-liked')"><i class="bi bi-heart"></i></button>
                  <div class="lux-room-status-float">
                    <span>Room #${e(km.no_kamar)} &ndash; ${e(km.status_kamar)}</span>
                    <span class="lux-dot ${dot}"></span>
                  </div>
                </div>
                <div class="lux-room-body">
                  <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                    <h3 class="font-serif fs-5 fw-bold mb-0 lh-sm">${e(km.nama_tipe)}</h3>
                    <div class="text-end text-nowrap">
                      <div class="fw-bold" style="font-size:0.95rem;">${rupiah(km.harga_dasar)}</div>
                      <div class="text-muted" style="font-size:0.7rem;">/malam</div>
                    </div>
                  </div>
                  <div class="d-flex justify-content-between align-items-center mt-auto pt-2 border-top" style="border-color:var(--border-light)!important;">
                    <div class="d-flex align-items-center gap-2 text-muted" style="font-size:0.76rem;">
                      <span><i class="bi bi-people me-1"></i>${km.kapasitas} Tamu</span>
                      <span>&bull;</span>
                      <span><i class="bi bi-stars me-1 text-gold"></i>${km.facs.length} Fasilitas</span>
                    </div>
                    ${avail ? `
                      <button type="button" class="lux-room-arrow" title="Pesan Kamar Ini" onclick="openGuestBooking(${km.id_kamar})">
                        <i class="bi bi-chevron-right"></i>
                      </button>
                    ` : `<span class="badge rounded-pill bg-light text-muted border" style="font-size:0.68rem;">${e(km.status_kamar)}</span>`}
                  </div>
                </div>
              </div>
            </div>`;
        }).join('')}
      </div>
    </section>

    <section id="papan-status" class="container pb-5">
      <div class="row g-3 align-items-stretch">
        <div class="col-lg-3">
          <div class="lux-dark-bento d-flex flex-column justify-content-between">
            <div>
              <div class="small text-champagne fw-semibold mb-1"><i class="bi bi-crown me-1"></i>Reservasi Anda</div>
              <h5 class="font-serif fw-bold mb-1">Papan Status Kamar</h5>
              <p class="small text-white-50 mb-3">Pantau ketersediaan kamar langsung dan kelola reservasi Anda.</p>
            </div>
            <div><a href="#reservasi-saya" class="btn btn-resort-gold btn-sm">Kelola Reservasi <i class="bi bi-chevron-right ms-1"></i></a></div>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="lux-status-board">
            <div class="row row-cols-2 row-cols-sm-3 g-2 w-100">
              ${roomsTop6.map(rm => {
                  const st = rm.status_kamar;
                  const dot = st === 'Tersedia' ? 'lux-dot--green' : (st === 'Terisi' ? 'lux-dot--red' : 'lux-dot--amber');
                  const txt = st === 'Tersedia' ? 'text-success' : (st === 'Terisi' ? 'text-danger' : 'text-warning');
                  return `
                  <div class="col">
                    <div class="lux-mini-room ${st === 'Maintenance' ? 'is-maintenance' : ''}">
                      <div class="d-flex align-items-center justify-content-center gap-1 mb-1">
                        <i class="bi bi-door-open text-muted small"></i>
                        <span class="fw-bold small">#${e(rm.no_kamar)}</span>
                      </div>
                      <div class="${txt} d-inline-flex align-items-center justify-content-center gap-1" style="font-size:0.72rem;font-weight:600;">
                        <span class="lux-dot ${dot}" style="width:6px;height:6px;"></span><span>${e(st)}</span>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </div>
        <div class="col-lg-3">
          <div class="lux-help-bento d-flex flex-column justify-content-between">
            <div>
              <div class="d-flex align-items-center gap-2 mb-1"><i class="bi bi-headset fs-5 text-gold"></i><h6 class="font-serif fw-bold mb-0">Butuh Bantuan?</h6></div>
              <p class="small text-muted mb-3">Hubungi resepsionis kami 24 jam di <strong>+62 812-3456-7890</strong>.</p>
            </div>
            <div><a href="mailto:reservasi@skibidihotel.com" class="btn btn-resort-gold btn-sm">Hubungi Kami <i class="bi bi-chevron-right ms-1"></i></a></div>
          </div>
        </div>
      </div>
    </section>

    <section id="reservasi-saya" class="container pb-5">
      <div class="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
        <div>
          <div class="eyebrow-line mb-1">Privasi Akun Anda</div>
          <h3 class="font-serif fw-bold mb-0">Reservasi Saya</h3>
        </div>
        <div class="d-flex flex-wrap gap-1">
          ${['all', 'Booking', 'Check-In', 'Check-Out'].map(st => `
            <button type="button" class="filter-pill-btn py-1 px-3 ${uiState.guestResFilter === st ? 'is-active' : ''}"
                    onclick="uiState.guestResFilter='${st}';render();">${st === 'all' ? 'Semua' : st}</button>
          `).join('')}
        </div>
      </div>

      <div class="card-modern p-3 p-md-4">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead>
              <tr><th>ID</th><th>Kamar</th><th>Jadwal Menginap</th><th>Pembayaran</th><th>Status</th><th class="text-end">Aksi</th></tr>
            </thead>
            <tbody>
              ${filteredMyRes.length === 0 ? `
                <tr><td colspan="6" class="text-center text-muted py-5">Belum ada reservasi. Klik ikon <strong>&gt;</strong> pada kamar di atas untuk memesan.</td></tr>
              ` : filteredMyRes.map(mr => {
                  const tgh = getTagihan(mr.id_reservasi);
                  const kamars = db.detail_reservasi.filter(d => d.id_reservasi === mr.id_reservasi)
                      .map(d => db.kamar.find(k => k.id_kamar === d.id_kamar)?.no_kamar).filter(Boolean).join(', ');
                  return `
                  <tr>
                    <td class="fw-bold">#${mr.id_reservasi}</td>
                    <td>${kamars ? `<span class="badge rounded-pill bg-dark">#${e(kamars)}</span>` : '-'}</td>
                    <td class="small text-nowrap">${tglIndo(mr.check_in)} &rarr; ${tglIndo(mr.check_out)}</td>
                    <td class="small text-nowrap">
                      <div class="fw-bold">${rupiah(tgh.totalTagihan)}</div>
                      ${tgh.sisa > 0 ? `<span class="text-danger">Sisa ${rupiah(tgh.sisa)}</span>` : `<span class="text-success fw-semibold"><i class="bi bi-check-circle-fill me-1"></i>Lunas</span>`}
                    </td>
                    <td>${badgeStatus(mr.status)}</td>
                    <td class="text-end text-nowrap">
                      <button class="btn btn-resort-gold btn-sm" onclick="navigate('folio',{folioId:${mr.id_reservasi}})">${tgh.sisa > 0 ? 'Bayar' : 'Detail'}</button>
                      ${mr.status === 'Booking' ? `<button class="btn btn-sm btn-outline-danger ms-1" onclick="cancelGuestBooking(${mr.id_reservasi})">Batal</button>` : ''}
                    </td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <footer class="resort-footer py-4 mt-4 no-print">
      <div class="container d-flex flex-wrap justify-content-between align-items-center gap-2">
        <div><span class="font-serif fs-5 text-white fw-bold me-2">S</span>&copy; ${new Date().getFullYear()} <strong class="text-white">SKIBIDI HOTEL</strong></div>
        <div>Masuk sebagai tamu: <strong class="text-champagne">${e(guest.nama)}</strong> &bull; Data reservasi privat</div>
      </div>
    </footer>`;
}

function moveHeroSlide(step) {
    uiState.heroIdx = (uiState.heroIdx + step + 3) % 3;
    render();
}

function applyHeroBar() {
    const ci = document.getElementById('barCheckIn')?.value;
    const co = document.getElementById('barCheckOut')?.value;
    const g = parseInt(document.getElementById('barGuests')?.value || '1', 10);
    if (ci) document.getElementById('bookCheckIn').value = ci;
    if (co) document.getElementById('bookCheckOut').value = co;
    uiState.guestMinCap = g;
    uiState.guestAvailOnly = true;
    render();
    document.getElementById('koleksi-kamar')?.scrollIntoView({ behavior: 'smooth' });
}

function openGuestBooking(idKamar) {
    const km = db.kamar.find(k => k.id_kamar === idKamar);
    if (!km) return;
    const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === km.id_tipe_kamar) || {};
    const facs = db.fasilitas.filter(f => f.id_tipe_kamar === km.id_tipe_kamar).map(f => f.nama_fasilitas);
    const guest = db.tamu.find(t => t.id_tamu === currentUser.id_tamu) || {};
    selectedNightlyPrice = Number(tk.harga_dasar || 0);

    document.getElementById('bookIdKamar').value = idKamar;
    document.getElementById('bookRoomTitle').textContent = `Room #${km.no_kamar} — ${tk.nama_tipe}`;
    document.getElementById('bookFacilities').textContent = facs.length ? 'Fasilitas: ' + facs.join(' • ') : 'Fasilitas standar resort.';
    document.getElementById('bookNama').value = guest.nama || currentUser.nama;
    document.getElementById('bookHp').value = guest.no_hp || '';
    document.getElementById('bookAlamat').value = guest.alamat || '';
    const ci = document.getElementById('bookCheckIn');
    const co = document.getElementById('bookCheckOut');
    if (!ci.value) ci.value = todayISO(0);
    if (!co.value) co.value = todayISO(2);
    document.getElementById('bookExtraService').value = '';

    document.getElementById('bookingPaymentMethods').innerHTML = db.metode_pembayaran.map((m, idx) => `
      <label class="pay-method-option">
        <input type="radio" name="book_metode" value="${m.id_metode}" ${idx === 0 ? 'checked' : ''} required>
        <div>
          <div class="fw-semibold small">${e(m.nama_metode)}</div>
          ${m.keterangan ? `<div class="text-muted" style="font-size:0.75rem;">${e(m.keterangan)}</div>` : ''}
        </div>
      </label>
    `).join('');

    goBookingStep(1);
    calcEstimate();
    new bootstrap.Modal(document.getElementById('bookingModal')).show();
}

function goBookingStep(step) {
    if (step === 2) {
        const nama = document.getElementById('bookNama').value.trim();
        const hp = document.getElementById('bookHp').value.trim();
        const alamat = document.getElementById('bookAlamat').value.trim();
        const ci = document.getElementById('bookCheckIn').value;
        const co = document.getElementById('bookCheckOut').value;
        if (!nama || !hp || !alamat || !ci || !co) return alert('Mohon lengkapi data diri dan tanggal menginap.');
        if (new Date(co) <= new Date(ci)) return alert('Check-Out harus minimal 1 hari setelah Check-In.');
        document.getElementById('sumNama').textContent = `${nama} (${hp})`;
        document.getElementById('sumJadwal').textContent = `${ci} → ${co}`;
        calcEstimate();
    }
    const is1 = step === 1;
    document.getElementById('bookingStep1').classList.toggle('d-none', !is1);
    document.getElementById('bookingStep2').classList.toggle('d-none', is1);
    document.getElementById('footerStep1').classList.toggle('d-none', !is1);
    document.getElementById('footerStep2').classList.toggle('d-none', is1);
    document.getElementById('stepBar2').classList.toggle('is-active', !is1);
    document.getElementById('bookingStepLabel').innerHTML = is1 ? 'Langkah 1 dari 2 &bull; Data &amp; Jadwal' : 'Langkah 2 dari 2 &bull; Pembayaran';
}

function calcEstimate() {
    const ci = document.getElementById('bookCheckIn').value;
    const co = document.getElementById('bookCheckOut').value;
    const nights = hitungMalam(ci, co);
    const sel = document.getElementById('bookExtraService');
    const svc = parseFloat(sel.options[sel.selectedIndex]?.getAttribute('data-price') || '0');
    const roomCost = nights * selectedNightlyPrice;
    const total = roomCost + svc;
    document.getElementById('estSummaryLine').textContent = `${nights} Malam` + (svc > 0 ? ' + Layanan Tambahan' : '');
    document.getElementById('estRoomCost').textContent = rupiah(roomCost);
    document.getElementById('estServiceCost').textContent = rupiah(svc);
    document.getElementById('estTotal').textContent = rupiah(total);
    document.getElementById('estTotalStep2').textContent = rupiah(total);
}

function submitGuestBooking(ev) {
    ev.preventDefault();
    const idKamar = Number(document.getElementById('bookIdKamar').value);
    const nama = document.getElementById('bookNama').value.trim();
    const hp = document.getElementById('bookHp').value.trim();
    const alamat = document.getElementById('bookAlamat').value.trim();
    const ci = document.getElementById('bookCheckIn').value;
    const co = document.getElementById('bookCheckOut').value;
    const svcSel = document.getElementById('bookExtraService');
    const svcName = svcSel.value;
    const svcPrice = Number(svcSel.options[svcSel.selectedIndex]?.getAttribute('data-price') || '0');
    const metodeRadio = document.querySelector('input[name="book_metode"]:checked');
    const idMetode = Number(metodeRadio?.value || 0);

    const km = db.kamar.find(k => k.id_kamar === idKamar);
    const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === km?.id_tipe_kamar);
    if (!km || !tk || !idMetode) return;

    // Update guest profile
    const g = db.tamu.find(t => t.id_tamu === currentUser.id_tamu);
    if (g) { g.nama = nama; g.no_hp = hp; g.alamat = alamat; }
    currentUser.nama = nama;
    saveSession(currentUser);

    const nights = hitungMalam(ci, co);
    const idRes = nextId(db.reservasi, 'id_reservasi');
    db.reservasi.push({ id_reservasi: idRes, id_tamu: currentUser.id_tamu, id_pegawai: db.pegawai[1]?.id_pegawai || 1, check_in: ci, check_out: co, status: 'Booking' });
    db.detail_reservasi.push({ id_detail_reservasi: nextId(db.detail_reservasi, 'id_detail_reservasi'), id_reservasi: idRes, id_kamar: idKamar, harga_per_malam: tk.harga_dasar, jumlah_malam: nights });
    if (svcName && svcPrice > 0) {
        db.layanan_tambahan.push({ id_layanan: nextId(db.layanan_tambahan, 'id_layanan'), id_reservasi: idRes, nama_layanan: svcName, harga_layanan: svcPrice });
    }
    const total = tk.harga_dasar * nights + svcPrice;
    db.pembayaran.push({ id_pembayaran: nextId(db.pembayaran, 'id_pembayaran'), id_reservasi: idRes, id_metode: idMetode, tanggal_bayar: todayISO(0), jumlah_bayar: total });
    saveDB();

    bootstrap.Modal.getInstance(document.getElementById('bookingModal'))?.hide();
    const metode = db.metode_pembayaran.find(m => m.id_metode === idMetode);
    setFlash('success', `Reservasi #${idRes} untuk Kamar #${km.no_kamar} berhasil dibayar LUNAS (${rupiah(total)} via ${metode?.nama_metode || '-'}).`);
    navigate('folio', { folioId: idRes });
}

function cancelGuestBooking(idRes) {
    if (!confirm(`Batalkan reservasi #${idRes}?`)) return;
    const r = db.reservasi.find(x => x.id_reservasi === idRes && x.id_tamu === currentUser.id_tamu);
    if (r && r.status === 'Booking') {
        r.status = 'Dibatalkan';
        syncKamarByReservasi(idRes, 'Dibatalkan');
        saveDB();
        setFlash('success', `Reservasi #${idRes} berhasil dibatalkan.`);
        render();
    }
}

/* ============================================================
   FOLIO / DETAIL RESERVASI (Shared: Guest sees ONLY own, Admin sees all)
   ============================================================ */
function renderFolio() {
    const idRes = Number(uiState.folioId);
    const res = db.reservasi.find(r => r.id_reservasi === idRes);
    const isStaff = currentUser.role === 'pegawai';
    if (!res || (!isStaff && res.id_tamu !== currentUser.id_tamu)) {
        setFlash('danger', 'Reservasi tidak ditemukan atau Anda tidak memiliki akses.');
        return navigate(isStaff ? 'admin' : 'guest');
    }

    const tamu = db.tamu.find(t => t.id_tamu === res.id_tamu) || {};
    const peg = db.pegawai.find(p => p.id_pegawai === res.id_pegawai) || {};
    const details = db.detail_reservasi.filter(d => d.id_reservasi === idRes);
    const services = db.layanan_tambahan.filter(l => l.id_reservasi === idRes);
    const payments = db.pembayaran.filter(p => p.id_reservasi === idRes);
    const tgh = getTagihan(idRes);
    const malam = hitungMalam(res.check_in, res.check_out);

    const content = `
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4 no-print">
        <button class="btn btn-outline-secondary btn-sm" onclick="navigate('${isStaff ? 'admin' : 'guest'}',{adminTab:'reservasi'})">
          <i class="bi bi-arrow-left me-1"></i>Kembali
        </button>
        <button onclick="window.print()" class="btn btn-resort-dark btn-sm"><i class="bi bi-printer me-1"></i>Cetak Invoice</button>
      </div>

      ${renderFlash()}

      <div class="card-modern p-4 mb-4">
        <div class="row g-4 align-items-center">
          <div class="col-md-7">
            <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
              <h4 class="font-serif fw-bold mb-0">Reservasi #${idRes}</h4>
              ${badgeStatus(res.status)}
              ${tgh.lunas ? `<span class="status-pill status-pill--tersedia"><span class="status-dot"></span>Lunas</span>` : ''}
            </div>
            <div class="row g-2 small text-muted mt-2">
              <div class="col-sm-6">
                <strong class="text-dark d-block">Tamu</strong>
                ${e(tamu.nama)} (${e(tamu.no_hp)})<br>${e(tamu.alamat)}
              </div>
              <div class="col-sm-6">
                <strong class="text-dark d-block">Jadwal &amp; Petugas</strong>
                ${tglIndo(res.check_in)} &rarr; ${tglIndo(res.check_out)} (${malam} malam)<br>
                Petugas: ${e(peg.nama_pegawai)}
              </div>
            </div>
          </div>
          <div class="col-md-5">
            <div class="p-3 rounded-4" style="background:var(--surface-soft);">
              <div class="d-flex justify-content-between small mb-1"><span>Subtotal Kamar</span><span class="fw-semibold">${rupiah(tgh.totalKamar)}</span></div>
              <div class="d-flex justify-content-between small mb-1"><span>Layanan Tambahan</span><span class="fw-semibold">${rupiah(tgh.totalLayanan)}</span></div>
              <hr class="my-2">
              <div class="d-flex justify-content-between fw-bold"><span>Total Tagihan</span><span>${rupiah(tgh.totalTagihan)}</span></div>
              <div class="d-flex justify-content-between small text-success mt-1"><span>Sudah Dibayar</span><span class="fw-semibold">${rupiah(tgh.totalBayar)}</span></div>
              <div class="d-flex justify-content-between fw-bold mt-1 ${tgh.sisa > 0 ? 'text-danger' : 'text-success'}">
                <span>Sisa Tagihan</span><span>${tgh.sisa > 0 ? rupiah(tgh.sisa) : 'LUNAS'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-4">
        <div class="col-lg-6">
          <div class="card-modern p-4 h-100">
            <h6 class="font-serif fs-5 fw-bold mb-3">Kamar Dipesan</h6>
            <table class="table table-sm align-middle mb-0">
              <thead><tr><th>Kamar</th><th>Harga/Mlm</th><th>Mlm</th><th class="text-end">Subtotal</th></tr></thead>
              <tbody>
                ${details.length === 0 ? `<tr><td colspan="4" class="text-center text-muted py-3">Belum ada kamar.</td></tr>` : details.map(d => {
                    const km = db.kamar.find(k => k.id_kamar === d.id_kamar) || {};
                    const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === km.id_tipe_kamar) || {};
                    return `<tr>
                      <td><strong>#${e(km.no_kamar)}</strong><div class="small text-muted">${e(tk.nama_tipe)}</div></td>
                      <td>${rupiah(d.harga_per_malam)}</td><td>${d.jumlah_malam}</td>
                      <td class="text-end fw-semibold">${rupiah(d.harga_per_malam * d.jumlah_malam)}</td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="card-modern p-4 h-100">
            <h6 class="font-serif fs-5 fw-bold mb-3">Layanan Tambahan</h6>
            <table class="table table-sm align-middle mb-0">
              <thead><tr><th>Nama Layanan</th><th class="text-end">Harga</th></tr></thead>
              <tbody>
                ${services.length === 0 ? `<tr><td colspan="2" class="text-center text-muted py-3">Tidak ada layanan tambahan.</td></tr>` : services.map(s => `
                  <tr><td class="fw-semibold">${e(s.nama_layanan)}</td><td class="text-end fw-semibold">${rupiah(s.harga_layanan)}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="col-12">
          <div class="card-modern p-4">
            <h6 class="font-serif fs-5 fw-bold mb-3">Pembayaran</h6>
            <table class="table table-sm align-middle mb-3">
              <thead><tr><th>ID</th><th>Tanggal Bayar</th><th>Metode</th><th class="text-end">Jumlah Bayar</th></tr></thead>
              <tbody>
                ${payments.length === 0 ? `<tr><td colspan="4" class="text-center text-muted py-3">Belum ada pembayaran tercatat.</td></tr>` : payments.map(p => {
                    const m = db.metode_pembayaran.find(x => x.id_metode === p.id_metode);
                    return `<tr>
                      <td>#${p.id_pembayaran}</td><td>${tglIndo(p.tanggal_bayar)}</td>
                      <td><span class="badge bg-light text-dark border">${e(m?.nama_metode || '-')}</span></td>
                      <td class="text-end fw-bold text-success">${rupiah(p.jumlah_bayar)}</td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>

            <div class="border-top pt-3 no-print">
              ${tgh.totalTagihan <= 0 ? `<div class="small text-muted">Belum ada tagihan pada reservasi ini.</div>` :
                tgh.lunas ? `<div class="alert alert-success mb-0 py-2 px-3 small"><i class="bi bi-check-circle-fill me-2"></i><strong>Pembayaran Tuntas (LUNAS)</strong> &mdash; Total ${rupiah(tgh.totalBayar)} telah dibayar.</div>` :
                res.status === 'Dibatalkan' ? `<div class="small text-muted">Reservasi telah dibatalkan.</div>` : `
                <form onsubmit="payFullFolio(event, ${idRes})">
                  <div class="row g-2 align-items-center">
                    <div class="col-md-5">
                      <select id="folioMetode" class="form-select" required>
                        <option value="">-- Pilih Metode Pembayaran --</option>
                        ${db.metode_pembayaran.map(m => `<option value="${m.id_metode}">${e(m.nama_metode)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="col-md-4">
                      <div class="px-3 py-2 rounded-4 small d-flex justify-content-between" style="background:var(--surface-soft);">
                        <span class="text-muted">Nominal Lunas:</span>
                        <strong class="text-dark">${rupiah(tgh.sisa)}</strong>
                      </div>
                    </div>
                    <div class="col-md-3 d-grid">
                      <button type="submit" class="btn btn-resort-gold"><i class="bi bi-check2-circle me-1"></i>Bayar Lunas</button>
                    </div>
                  </div>
                </form>`}
            </div>
          </div>
        </div>
      </div>`;

    if (isStaff) return wrapAdminShell('Folio Reservasi #' + idRes, content);
    return `
      <div class="container pt-3 no-print">
        <nav class="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2" style="background:var(--espresso);border-radius:999px;box-shadow:0 12px 30px rgba(31,25,21,0.16);">
          <a href="#" onclick="event.preventDefault();navigate('guest')" class="lux-brand ps-2">
            <span class="lux-brand-h" style="font-size:1.55rem;">S</span>
            <span class="lux-brand-text" style="font-size:0.66rem;">SKIBIDI HOTEL</span>
          </a>
          <div class="d-flex flex-wrap align-items-center gap-1">
            <a href="#" onclick="event.preventDefault();navigate('guest')" class="lux-glass-link">Home</a>
            <a href="#" onclick="event.preventDefault();navigate('guest')" class="lux-glass-link is-active">Reservasi Saya</a>
            <a href="#" onclick="event.preventDefault();logout()" class="lux-glass-link text-champagne">Keluar</a>
          </div>
        </nav>
      </div>
      <main class="container py-4">${content}</main>`;
}

function payFullFolio(ev, idRes) {
    ev.preventDefault();
    const idMetode = Number(document.getElementById('folioMetode').value);
    const tgh = getTagihan(idRes);
    if (!idMetode || tgh.sisa <= 0) return;
    db.pembayaran.push({ id_pembayaran: nextId(db.pembayaran, 'id_pembayaran'), id_reservasi: idRes, id_metode: idMetode, tanggal_bayar: todayISO(0), jumlah_bayar: tgh.sisa });
    saveDB();
    setFlash('success', `Pembayaran sebesar ${rupiah(tgh.sisa)} berhasil. Status tagihan kini LUNAS.`);
    render();
}

/* ============================================================
   ADMIN SHELL & ALL 10 ERD CRUD MODULES
   ============================================================ */
function wrapAdminShell(title, innerHtml) {
    const nav = [
        ['Ringkasan', [['dashboard', 'bi-speedometer2', 'Dashboard']]],
        ['Operasional', [
            ['reservasi', 'bi-calendar2-check', 'Reservasi'],
            ['detail_reservasi', 'bi-card-list', 'Detail Reservasi'],
            ['layanan_tambahan', 'bi-bag-plus', 'Layanan Tambahan'],
            ['pembayaran', 'bi-cash-stack', 'Pembayaran'],
        ]],
        ['Master Data', [
            ['kamar', 'bi-door-open', 'Kamar'],
            ['tipe_kamar', 'bi-grid-1x2', 'Tipe Kamar'],
            ['fasilitas', 'bi-stars', 'Fasilitas'],
            ['tamu', 'bi-people', 'Tamu'],
            ['pegawai', 'bi-person-badge', 'Pegawai'],
            ['metode_pembayaran', 'bi-credit-card', 'Metode Pembayaran'],
        ]],
    ];

    return `
    <div class="app-wrapper">
      <aside class="sidebar d-none d-lg-flex flex-column">
        <div class="sidebar-brand">
          <div class="lux-brand-h">S</div>
          <div class="lux-brand-text mt-1">SKIBIDI HOTEL</div>
          <div class="small mt-1 text-champagne fw-semibold" style="font-size:0.65rem;letter-spacing:0.12em;">STAFF CONSOLE</div>
        </div>
        <nav class="nav flex-column flex-grow-1 pb-2">
          ${nav.map(([sec, items]) => `
            <div class="sidebar-section">${sec}</div>
            ${items.map(([id, icon, label]) => `
              <a href="#" class="nav-link ${uiState.view === 'admin' && uiState.adminTab === id ? 'active' : ''}"
                 onclick="event.preventDefault();navigate('admin',{adminTab:'${id}'})">
                <i class="bi ${icon}"></i><span>${label}</span>
              </a>
            `).join('')}
          `).join('')}
          <div class="sidebar-section">Sistem</div>
          <a href="#" class="nav-link" onclick="event.preventDefault();resetAllData()">
            <i class="bi bi-arrow-counterclockwise"></i><span>Reset Data Contoh</span>
          </a>
        </nav>
        <div class="sidebar-user-card">
          <div class="d-flex align-items-center justify-content-between gap-2">
            <div class="text-truncate">
              <div class="small fw-bold text-white text-truncate">${e(currentUser.nama)}</div>
              <div style="font-size:0.7rem;color:#aaa;">${e(currentUser.jabatan)}</div>
            </div>
            <button class="btn btn-sm btn-outline-warning px-2 py-1" onclick="logout()" title="Keluar"><i class="bi bi-box-arrow-right"></i></button>
          </div>
        </div>
      </aside>

      <div class="main-content">
        <header class="topbar d-flex align-items-center justify-content-between no-print">
          <div>
            <span class="eyebrow-label" style="font-size:0.64rem;">Skibidi Hotel &bull; Admin</span>
            <h5 class="font-serif fs-4 fw-bold mb-0 lh-1">${e(title)}</h5>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-resort-gold btn-sm" onclick="navigate('admin',{adminTab:'reservasi'})">
              <i class="bi bi-plus-lg me-1"></i>Reservasi Baru
            </button>
            <button class="btn btn-outline-secondary btn-sm d-lg-none" onclick="logout()">Keluar</button>
          </div>
        </header>
        <main class="p-3 p-md-4 flex-grow-1">
          ${uiState.view === 'admin' ? renderFlash() : ''}
          ${innerHtml}
        </main>
        <footer class="px-4 py-3 text-muted small border-top bg-white no-print">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>&copy; ${new Date().getFullYear()} <strong class="font-serif text-dark">Skibidi Hotel</strong> &mdash; Manajemen Operasional Hotel</span>
            <span>Pegawai aktif: <strong>${e(currentUser.nama)}</strong> (${e(currentUser.jabatan)})</span>
          </div>
        </footer>
      </div>
    </div>`;
}

function renderAdmin() {
    switch (uiState.adminTab) {
        case 'dashboard': return wrapAdminShell('Dashboard', renderAdminDashboard());
        case 'reservasi': return wrapAdminShell('Reservasi', renderAdminReservasi());
        case 'pembayaran': return wrapAdminShell('Pembayaran', renderAdminPembayaran());
        case 'kamar': return wrapAdminShell('Master Kamar', renderSimpleCrud('kamar'));
        case 'tipe_kamar': return wrapAdminShell('Master Tipe Kamar', renderSimpleCrud('tipe_kamar'));
        case 'fasilitas': return wrapAdminShell('Master Fasilitas', renderSimpleCrud('fasilitas'));
        case 'tamu': return wrapAdminShell('Master Tamu', renderSimpleCrud('tamu'));
        case 'pegawai': return wrapAdminShell('Master Pegawai', renderSimpleCrud('pegawai'));
        case 'metode_pembayaran': return wrapAdminShell('Metode Pembayaran', renderSimpleCrud('metode_pembayaran'));
        case 'detail_reservasi': return wrapAdminShell('Detail Reservasi', renderSimpleCrud('detail_reservasi'));
        case 'layanan_tambahan': return wrapAdminShell('Layanan Tambahan', renderSimpleCrud('layanan_tambahan'));
        default: return wrapAdminShell('Dashboard', renderAdminDashboard());
    }
}

function renderAdminDashboard() {
    const tersedia = db.kamar.filter(k => k.status_kamar === 'Tersedia').length;
    const terisi = db.kamar.filter(k => k.status_kamar === 'Terisi').length;
    const maint = db.kamar.filter(k => k.status_kamar === 'Maintenance').length;
    const aktif = db.reservasi.filter(r => r.status === 'Booking' || r.status === 'Check-In').length;
    const totalBayar = db.pembayaran.reduce((s, p) => s + Number(p.jumlah_bayar), 0);
    const rooms = db.kamar.filter(k => uiState.boardFilter === 'all' || k.status_kamar === uiState.boardFilter);
    const recent = [...db.reservasi].sort((a, b) => b.id_reservasi - a.id_reservasi).slice(0, 8);

    return `
      <div class="card-modern mb-4 overflow-hidden position-relative text-white"
           style="background:linear-gradient(105deg,rgba(24,18,14,0.9) 0%,rgba(35,26,20,0.68) 55%,rgba(24,18,14,0.35) 100%),url('${PHOTOS.hero}') center/cover no-repeat;border:none;border-radius:26px;">
        <div class="p-4 p-md-5">
          <div class="row g-3 align-items-center">
            <div class="col-md-8">
              <div class="lux-welcome-badge mb-2"><i class="bi bi-stars"></i><span>Skibidi Hotel &bull; Management Console</span></div>
              <h2 class="font-serif fw-bold mt-1 mb-2" style="font-size:2.1rem;">Selamat Bertugas, <em class="text-champagne fw-normal">${e(currentUser.nama)}</em></h2>
              <p class="mb-0 text-white-50 small" style="max-width:520px;">Pantau status kamar, kelola reservasi tamu, layanan tambahan, dan verifikasi pembayaran hotel secara terpusat.</p>
            </div>
            <div class="col-md-4 text-md-end">
              <button class="btn btn-resort-gold" onclick="navigate('admin',{adminTab:'reservasi'})">Kelola Reservasi <i class="bi bi-chevron-right ms-1"></i></button>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-sm-6 col-xl-3"><div class="card-modern kpi-card p-3"><div class="d-flex justify-content-between align-items-center">
          <div><div class="text-muted small fw-bold text-uppercase" style="font-size:0.7rem;">Kamar Tersedia</div><div class="font-serif fs-2 fw-bold lh-sm mt-1">${tersedia} <span class="fs-6 text-muted fw-normal">/ ${db.kamar.length}</span></div><div class="small text-muted">Terisi: ${terisi} &bull; Maint: ${maint}</div></div>
          <div class="kpi-icon"><i class="bi bi-door-open"></i></div>
        </div></div></div>
        <div class="col-sm-6 col-xl-3"><div class="card-modern kpi-card p-3"><div class="d-flex justify-content-between align-items-center">
          <div><div class="text-muted small fw-bold text-uppercase" style="font-size:0.7rem;">Reservasi Aktif</div><div class="font-serif fs-2 fw-bold lh-sm mt-1">${aktif}</div><div class="small text-muted">Total: ${db.reservasi.length} reservasi</div></div>
          <div class="kpi-icon"><i class="bi bi-calendar2-check"></i></div>
        </div></div></div>
        <div class="col-sm-6 col-xl-3"><div class="card-modern kpi-card p-3"><div class="d-flex justify-content-between align-items-center">
          <div><div class="text-muted small fw-bold text-uppercase" style="font-size:0.7rem;">Tamu Terdaftar</div><div class="font-serif fs-2 fw-bold lh-sm mt-1">${db.tamu.length}</div><div class="small"><a href="#" onclick="event.preventDefault();navigate('admin',{adminTab:'tamu'})" class="text-decoration-none text-gold fw-semibold">Kelola Tamu &rarr;</a></div></div>
          <div class="kpi-icon"><i class="bi bi-people"></i></div>
        </div></div></div>
        <div class="col-sm-6 col-xl-3"><div class="card-modern kpi-card p-3"><div class="d-flex justify-content-between align-items-center">
          <div><div class="text-muted small fw-bold text-uppercase" style="font-size:0.7rem;">Total Pembayaran</div><div class="font-serif fs-4 fw-bold lh-sm mt-1 text-success">${rupiah(totalBayar)}</div><div class="small"><a href="#" onclick="event.preventDefault();navigate('admin',{adminTab:'pembayaran'})" class="text-decoration-none text-gold fw-semibold">Lihat Pembayaran &rarr;</a></div></div>
          <div class="kpi-icon"><i class="bi bi-cash-stack"></i></div>
        </div></div></div>
      </div>

      <div class="card-modern p-4 mb-4">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div><span class="eyebrow-label">Live Floor Status</span><h5 class="font-serif fw-bold mb-0">Papan Status Kamar</h5></div>
          <div class="d-flex flex-wrap gap-1">
            ${['all', 'Tersedia', 'Terisi', 'Maintenance'].map(st => `
              <button class="filter-pill-btn py-1 px-3 ${uiState.boardFilter === st ? 'is-active' : ''}" onclick="uiState.boardFilter='${st}';render();">${st === 'all' ? 'Semua' : st}</button>
            `).join('')}
          </div>
        </div>
        <div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-xl-6 g-3">
          ${rooms.map(km => {
              const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === km.id_tipe_kamar) || {};
              const st = km.status_kamar;
              const dot = st === 'Tersedia' ? 'lux-dot--green' : (st === 'Terisi' ? 'lux-dot--red' : 'lux-dot--amber');
              const txt = st === 'Tersedia' ? 'text-success' : (st === 'Terisi' ? 'text-danger' : 'text-warning');
              return `<div class="col"><div class="lux-mini-room ${st === 'Maintenance' ? 'is-maintenance' : ''} h-100 p-3">
                <div class="font-serif fw-bold fs-4">#${e(km.no_kamar)}</div>
                <div class="small text-muted text-truncate mb-2">${e(tk.nama_tipe)}</div>
                <div class="${txt} small fw-semibold"><span class="lux-dot ${dot} me-1"></span>${e(st)}</div>
              </div></div>`;
          }).join('')}
        </div>
      </div>

      <div class="card-modern p-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <div><span class="eyebrow-label">Recent Bookings</span><h5 class="font-serif fw-bold mb-0">Reservasi Terbaru</h5></div>
          <button class="btn btn-resort-gold btn-sm" onclick="navigate('admin',{adminTab:'reservasi'})">Semua Reservasi</button>
        </div>
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead><tr><th>Tamu &amp; Kamar</th><th>Jadwal</th><th>Pembayaran</th><th>Status</th><th class="text-end">Detail</th></tr></thead>
            <tbody>
              ${recent.map(r => {
                  const t = db.tamu.find(x => x.id_tamu === r.id_tamu) || {};
                  const tgh = getTagihan(r.id_reservasi);
                  const kms = db.detail_reservasi.filter(d => d.id_reservasi === r.id_reservasi).map(d => db.kamar.find(k => k.id_kamar === d.id_kamar)?.no_kamar).filter(Boolean).join(', ');
                  return `<tr>
                    <td><span class="text-muted fw-bold">#${r.id_reservasi}</span> <strong>${e(t.nama)}</strong> ${kms ? `<span class="badge rounded-pill bg-dark ms-1">Kamar ${e(kms)}</span>` : ''}</td>
                    <td class="small text-nowrap">${tglIndo(r.check_in)} &rarr; ${tglIndo(r.check_out)}</td>
                    <td class="small">${tgh.lunas ? `<span class="text-success fw-semibold">Lunas</span>` : `<span class="text-danger">Sisa ${rupiah(tgh.sisa)}</span>`}</td>
                    <td>${badgeStatus(r.status)}</td>
                    <td class="text-end"><button class="btn btn-resort-gold btn-sm" onclick="navigate('folio',{folioId:${r.id_reservasi}})">Folio</button></td>
                  </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
}

function renderAdminReservasi() {
    const editRes = uiState.editId ? db.reservasi.find(r => r.id_reservasi === uiState.editId) : null;
    const editTamu = editRes ? db.tamu.find(t => t.id_tamu === editRes.id_tamu) : null;
    const rows = [...db.reservasi].sort((a, b) => b.id_reservasi - a.id_reservasi).filter(r => {
        if (uiState.resStatusFilter && r.status !== uiState.resStatusFilter) return false;
        if (uiState.resSearch) {
            const t = db.tamu.find(x => x.id_tamu === r.id_tamu)?.nama || '';
            if (!(t + ' #' + r.id_reservasi).toLowerCase().includes(uiState.resSearch)) return false;
        }
        return true;
    });

    return `
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card-modern p-4">
          <h6 class="font-serif fs-5 fw-bold mb-3">${editRes ? `Edit Reservasi #${editRes.id_reservasi}` : 'Reservasi Baru'}</h6>
          <form onsubmit="saveAdminReservasi(event)">
            ${editRes ? `
              <div class="mb-2">
                <label class="form-label small fw-semibold">Pilih Pelanggan</label>
                <select id="admEditTamuId" class="form-select" required onchange="syncEditTamuAdm(this.value)">
                  ${db.tamu.map(t => `<option value="${t.id_tamu}" ${t.id_tamu === editRes.id_tamu ? 'selected' : ''}>${e(t.nama)} (${e(t.no_hp)})</option>`).join('')}
                </select>
              </div>
              <div class="p-3 rounded-4 mb-3" style="background:var(--surface-soft);">
                <div class="small fw-bold text-muted mb-2" style="font-size:0.7rem;">KOREKSI DATA PELANGGAN</div>
                <div class="mb-2"><label class="form-label small mb-1">Nama Tamu</label><input id="admEditNama" class="form-control form-control-sm" value="${e(editTamu?.nama)}" required></div>
                <div class="row g-2">
                  <div class="col-6"><label class="form-label small mb-1">No. HP</label><input id="admEditHp" class="form-control form-control-sm" value="${e(editTamu?.no_hp)}"></div>
                  <div class="col-6"><label class="form-label small mb-1">Alamat</label><input id="admEditAlamat" class="form-control form-control-sm" value="${e(editTamu?.alamat)}"></div>
                </div>
              </div>
            ` : `
              <div class="mb-2">
                <label class="form-label small fw-semibold">Nama Tamu</label>
                <input id="admNewNama" class="form-control" list="admTamuList" placeholder="Ketik nama lengkap tamu..." required>
                <datalist id="admTamuList">${db.tamu.map(t => `<option value="${e(t.nama)}">`).join('')}</datalist>
              </div>
              <div class="row g-2 mb-3">
                <div class="col-6"><label class="form-label small fw-semibold">No. HP</label><input id="admNewHp" class="form-control" placeholder="08xxxxxxxxxx"></div>
                <div class="col-6"><label class="form-label small fw-semibold">Alamat</label><input id="admNewAlamat" class="form-control" placeholder="Kota / Alamat"></div>
              </div>
            `}
            <div class="mb-3">
              <label class="form-label small fw-semibold">Pegawai Pendata</label>
              <select id="admResPegawai" class="form-select" required>
                ${db.pegawai.map(p => `<option value="${p.id_pegawai}" ${(editRes?.id_pegawai || 1) === p.id_pegawai ? 'selected' : ''}>${e(p.nama_pegawai)} (${e(p.jabatan)})</option>`).join('')}
              </select>
            </div>
            <div class="row g-2 mb-3">
              <div class="col-6"><label class="form-label small fw-semibold">Check-In</label><input type="date" id="admResIn" class="form-control" value="${editRes?.check_in || todayISO(0)}" required></div>
              <div class="col-6"><label class="form-label small fw-semibold">Check-Out</label><input type="date" id="admResOut" class="form-control" value="${editRes?.check_out || todayISO(1)}" required></div>
            </div>
            <div class="mb-3">
              <label class="form-label small fw-semibold">Status</label>
              <select id="admResStatus" class="form-select">
                ${['Booking', 'Check-In', 'Check-Out', 'Dibatalkan'].map(st => `<option value="${st}" ${(editRes?.status || 'Booking') === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
            ${!editRes ? `
              <div class="mb-3">
                <label class="form-label small fw-semibold">Kamar</label>
                <select id="admResKamar" class="form-select">
                  <option value="0">-- Pilih kamar nanti --</option>
                  ${db.kamar.map(k => {
                      const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === k.id_tipe_kamar) || {};
                      return `<option value="${k.id_kamar}">#${e(k.no_kamar)} — ${e(tk.nama_tipe)} (${rupiah(tk.harga_dasar)}) [${e(k.status_kamar)}]</option>`;
                  }).join('')}
                </select>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Pembayaran Langsung (Opsional)</label>
                <select id="admResMetode" class="form-select">
                  <option value="0">-- Bayar nanti --</option>
                  ${db.metode_pembayaran.map(m => `<option value="${m.id_metode}">${e(m.nama_metode)}</option>`).join('')}
                </select>
              </div>
            ` : ''}
            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-resort-gold flex-grow-1">${editRes ? 'Simpan Perubahan' : 'Buat Reservasi'}</button>
              ${editRes ? `<button type="button" class="btn btn-outline-secondary" onclick="navigate('admin',{adminTab:'reservasi'})">Batal</button>` : ''}
            </div>
          </form>
        </div>
      </div>

      <div class="col-lg-8">
        <div class="card-modern p-4">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <h6 class="font-serif fs-5 fw-bold mb-0">Daftar Reservasi (${rows.length})</h6>
            <div class="d-flex flex-wrap gap-2">
              <select class="form-select form-select-sm" style="width:auto;" onchange="uiState.resStatusFilter=this.value;render();">
                <option value="">Semua Status</option>
                ${['Booking', 'Check-In', 'Check-Out', 'Dibatalkan'].map(st => `<option value="${st}" ${uiState.resStatusFilter === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
              <input class="form-control form-control-sm" style="width:170px;" placeholder="Cari tamu / ID..." value="${e(uiState.resSearch)}" oninput="uiState.resSearch=this.value.toLowerCase();render();">
            </div>
          </div>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>Tamu &amp; Kamar</th><th>Jadwal</th><th>Pembayaran</th><th>Status</th><th class="text-end">Aksi</th></tr></thead>
              <tbody>
                ${rows.map(r => {
                    const t = db.tamu.find(x => x.id_tamu === r.id_tamu) || {};
                    const p = db.pegawai.find(x => x.id_pegawai === r.id_pegawai) || {};
                    const kms = db.detail_reservasi.filter(d => d.id_reservasi === r.id_reservasi).map(d => db.kamar.find(k => k.id_kamar === d.id_kamar)?.no_kamar).filter(Boolean).join(', ');
                    const tgh = getTagihan(r.id_reservasi);
                    return `<tr>
                      <td>
                        <div class="d-flex align-items-center gap-1 flex-wrap">
                          <span class="text-muted small fw-bold">#${r.id_reservasi}</span>
                          <span class="fw-semibold">${e(t.nama)}</span>
                          ${kms ? `<span class="badge rounded-pill bg-dark" style="font-size:0.68rem;">Kamar ${e(kms)}</span>` : ''}
                        </div>
                        <div class="small text-muted">Petugas: ${e(p.nama_pegawai)}</div>
                      </td>
                      <td class="small text-nowrap">${tglIndo(r.check_in)}<br><span class="text-muted">s/d ${tglIndo(r.check_out)}</span></td>
                      <td class="small text-nowrap">
                        <div class="fw-semibold">${rupiah(tgh.totalTagihan)}</div>
                        ${tgh.lunas ? `<span class="text-success fw-semibold">Lunas</span>` : `<span class="text-danger">Sisa ${rupiah(tgh.sisa)}</span>`}
                      </td>
                      <td>
                        ${badgeStatus(r.status)}
                        ${r.status === 'Booking' ? `<div><button class="btn btn-link p-0 small text-success text-decoration-none fw-semibold" style="font-size:0.74rem;" onclick="quickStatus(${r.id_reservasi},'Check-In')">&rarr; Check-In</button></div>` : ''}
                        ${r.status === 'Check-In' ? `<div><button class="btn btn-link p-0 small text-secondary text-decoration-none fw-semibold" style="font-size:0.74rem;" onclick="quickStatus(${r.id_reservasi},'Check-Out')">&rarr; Check-Out</button></div>` : ''}
                      </td>
                      <td class="text-end text-nowrap">
                        <button class="btn btn-sm btn-resort-gold" onclick="navigate('folio',{folioId:${r.id_reservasi}})">Folio</button>
                        <button class="btn btn-sm btn-outline-secondary" onclick="navigate('admin',{adminTab:'reservasi',editId:${r.id_reservasi}})"><i class="bi bi-pencil"></i></button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteRes(${r.id_reservasi})"><i class="bi bi-trash"></i></button>
                      </td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
}

function syncEditTamuAdm(id) {
    const t = db.tamu.find(x => x.id_tamu === Number(id));
    if (!t) return;
    document.getElementById('admEditNama').value = t.nama;
    document.getElementById('admEditHp').value = t.no_hp;
    document.getElementById('admEditAlamat').value = t.alamat;
}

function saveAdminReservasi(ev) {
    ev.preventDefault();
    const idPeg = Number(document.getElementById('admResPegawai').value);
    const ci = document.getElementById('admResIn').value;
    const co = document.getElementById('admResOut').value;
    const status = document.getElementById('admResStatus').value;
    if (new Date(co) < new Date(ci)) { setFlash('danger', 'Tanggal check-out tidak valid.'); return render(); }

    if (uiState.editId) {
        const idTamu = Number(document.getElementById('admEditTamuId').value);
        const nama = document.getElementById('admEditNama').value.trim();
        const hp = document.getElementById('admEditHp').value.trim() || '-';
        const al = document.getElementById('admEditAlamat').value.trim() || '-';
        const t = db.tamu.find(x => x.id_tamu === idTamu);
        if (t) { t.nama = nama; t.no_hp = hp; t.alamat = al; }
        const r = db.reservasi.find(x => x.id_reservasi === uiState.editId);
        if (r) { r.id_tamu = idTamu; r.id_pegawai = idPeg; r.check_in = ci; r.check_out = co; r.status = status; }
        syncKamarByReservasi(uiState.editId, status);
        saveDB();
        setFlash('success', `Reservasi #${uiState.editId} & data tamu "${nama}" berhasil diperbarui.`);
        return navigate('admin', { adminTab: 'reservasi' });
    }

    const nama = document.getElementById('admNewNama').value.trim();
    const hp = document.getElementById('admNewHp').value.trim() || '-';
    const al = document.getElementById('admNewAlamat').value.trim() || '-';
    let tamu = db.tamu.find(t => t.nama.toLowerCase() === nama.toLowerCase());
    if (!tamu) {
        tamu = { id_tamu: nextId(db.tamu, 'id_tamu'), nama, no_hp: hp, alamat: al };
        db.tamu.push(tamu);
    }
    const idRes = nextId(db.reservasi, 'id_reservasi');
    db.reservasi.push({ id_reservasi: idRes, id_tamu: tamu.id_tamu, id_pegawai: idPeg, check_in: ci, check_out: co, status });

    const idKm = Number(document.getElementById('admResKamar').value);
    const idMet = Number(document.getElementById('admResMetode').value);
    let total = 0;
    if (idKm > 0) {
        const km = db.kamar.find(k => k.id_kamar === idKm);
        const tk = db.tipe_kamar.find(t => t.id_tipe_kamar === km?.id_tipe_kamar);
        if (tk) {
            const m = hitungMalam(ci, co);
            total = tk.harga_dasar * m;
            db.detail_reservasi.push({ id_detail_reservasi: nextId(db.detail_reservasi, 'id_detail_reservasi'), id_reservasi: idRes, id_kamar: idKm, harga_per_malam: tk.harga_dasar, jumlah_malam: m });
        }
    }
    if (idMet > 0 && total > 0) {
        db.pembayaran.push({ id_pembayaran: nextId(db.pembayaran, 'id_pembayaran'), id_reservasi: idRes, id_metode: idMet, tanggal_bayar: todayISO(0), jumlah_bayar: total });
    }
    syncKamarByReservasi(idRes, status);
    saveDB();
    setFlash('success', `Reservasi #${idRes} atas nama "${nama}" berhasil dibuat.`);
    navigate('folio', { folioId: idRes });
}

function quickStatus(idRes, st) {
    const r = db.reservasi.find(x => x.id_reservasi === idRes);
    if (!r) return;
    r.status = st;
    syncKamarByReservasi(idRes, st);
    saveDB();
    setFlash('success', `Status reservasi #${idRes} diubah menjadi ${st}.`);
    render();
}

function deleteRes(idRes) {
    if (!confirm(`Hapus reservasi #${idRes}?`)) return;
    syncKamarByReservasi(idRes, 'Dibatalkan');
    db.reservasi = db.reservasi.filter(x => x.id_reservasi !== idRes);
    db.detail_reservasi = db.detail_reservasi.filter(x => x.id_reservasi !== idRes);
    db.layanan_tambahan = db.layanan_tambahan.filter(x => x.id_reservasi !== idRes);
    db.pembayaran = db.pembayaran.filter(x => x.id_reservasi !== idRes);
    saveDB();
    setFlash('success', 'Reservasi berhasil dihapus.');
    render();
}

function renderAdminPembayaran() {
    const unpaid = db.reservasi.filter(r => r.status !== 'Dibatalkan' && getTagihan(r.id_reservasi).sisa > 0);
    const totalMasuk = db.pembayaran.reduce((s, p) => s + Number(p.jumlah_bayar), 0);

    return `
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card-modern p-4">
          <h6 class="font-serif fs-5 fw-bold mb-3">Selesaikan Pembayaran</h6>
          ${unpaid.length === 0 ? `
            <div class="alert alert-success small mb-0"><i class="bi bi-check-circle-fill me-1"></i>Seluruh reservasi aktif sudah <strong>LUNAS</strong>.</div>
          ` : `
            <form onsubmit="saveAdminPay(event)">
              <div class="mb-3">
                <label class="form-label small fw-semibold">Pilih Reservasi Belum Lunas</label>
                <select id="payAdmRes" class="form-select" required onchange="document.getElementById('payAdmAmt').textContent=rupiah(this.options[this.selectedIndex].dataset.sisa||0)">
                  <option value="" data-sisa="0">-- Pilih Reservasi --</option>
                  ${unpaid.map(r => {
                      const t = db.tamu.find(x => x.id_tamu === r.id_tamu);
                      const s = getTagihan(r.id_reservasi).sisa;
                      return `<option value="${r.id_reservasi}" data-sisa="${s}">#${r.id_reservasi} — ${e(t?.nama)} (${rupiah(s)})</option>`;
                  }).join('')}
                </select>
              </div>
              <div class="mb-3 p-3 rounded-4 d-flex justify-content-between align-items-center" style="background:var(--surface-soft);">
                <span class="small text-muted">Nominal Otomatis (Lunas)</span>
                <strong class="font-serif fs-5 text-gold" id="payAdmAmt">Rp 0</strong>
              </div>
              <div class="mb-3">
                <label class="form-label small fw-semibold">Metode Pembayaran</label>
                <select id="payAdmMet" class="form-select" required>
                  ${db.metode_pembayaran.map(m => `<option value="${m.id_metode}">${e(m.nama_metode)}</option>`).join('')}
                </select>
              </div>
              <button type="submit" class="btn btn-resort-gold w-100">Bayar Lunas</button>
            </form>
          `}
        </div>
      </div>
      <div class="col-lg-8">
        <div class="card-modern p-4">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <div><h6 class="font-serif fs-5 fw-bold mb-0">Pembayaran (${db.pembayaran.length})</h6><small class="text-success fw-semibold">Total Masuk: ${rupiah(totalMasuk)}</small></div>
          </div>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>ID</th><th>Tanggal</th><th>Reservasi &amp; Tamu</th><th>Metode</th><th class="text-end">Jumlah</th><th class="text-end">Aksi</th></tr></thead>
              <tbody>
                ${[...db.pembayaran].reverse().map(p => {
                    const r = db.reservasi.find(x => x.id_reservasi === p.id_reservasi);
                    const t = db.tamu.find(x => x.id_tamu === r?.id_tamu);
                    const m = db.metode_pembayaran.find(x => x.id_metode === p.id_metode);
                    return `<tr>
                      <td>#${p.id_pembayaran}</td><td>${tglIndo(p.tanggal_bayar)}</td>
                      <td><a href="#" onclick="event.preventDefault();navigate('folio',{folioId:${p.id_reservasi}})" class="fw-semibold text-dark text-decoration-none">Reservasi #${p.id_reservasi}</a><div class="small text-muted">${e(t?.nama || '-')}</div></td>
                      <td><span class="badge bg-light text-dark border">${e(m?.nama_metode || '-')}</span></td>
                      <td class="text-end fw-bold text-success">${rupiah(p.jumlah_bayar)}</td>
                      <td class="text-end"><button class="btn btn-sm btn-outline-danger" onclick="deleteSimple('pembayaran','id_pembayaran',${p.id_pembayaran})"><i class="bi bi-trash"></i></button></td>
                    </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
}

function saveAdminPay(ev) {
    ev.preventDefault();
    const idRes = Number(document.getElementById('payAdmRes').value);
    const idMet = Number(document.getElementById('payAdmMet').value);
    const sisa = getTagihan(idRes).sisa;
    if (!idRes || !idMet || sisa <= 0) return;
    db.pembayaran.push({ id_pembayaran: nextId(db.pembayaran, 'id_pembayaran'), id_reservasi: idRes, id_metode: idMet, tanggal_bayar: todayISO(0), jumlah_bayar: sisa });
    saveDB();
    setFlash('success', `Pembayaran ${rupiah(sisa)} berhasil. Reservasi #${idRes} kini LUNAS.`);
    render();
}

/* Generic Clean CRUD for the remaining 8 ERD tables */
const CRUD_SCHEMAS = {
    kamar: {
        pk: 'id_kamar', label: 'Kamar',
        fields: [
            { name: 'no_kamar', label: 'No. Kamar', type: 'text', required: true },
            { name: 'id_tipe_kamar', label: 'Tipe Kamar', type: 'select', source: () => db.tipe_kamar.map(x => [x.id_tipe_kamar, x.nama_tipe]) },
            { name: 'status_kamar', label: 'Status', type: 'select', source: () => [['Tersedia', 'Tersedia'], ['Terisi', 'Terisi'], ['Maintenance', 'Maintenance']] },
        ],
        cols: [
            ['No. Kamar', r => `<strong>#${e(r.no_kamar)}</strong>`],
            ['Tipe', r => e(db.tipe_kamar.find(t => t.id_tipe_kamar === Number(r.id_tipe_kamar))?.nama_tipe || '-')],
            ['Status', r => badgeStatus(r.status_kamar)],
        ],
    },
    tipe_kamar: {
        pk: 'id_tipe_kamar', label: 'Tipe Kamar',
        fields: [
            { name: 'nama_tipe', label: 'Nama Tipe', type: 'text', required: true },
            { name: 'kapasitas', label: 'Kapasitas', type: 'number', required: true },
            { name: 'harga_dasar', label: 'Harga Dasar (Rp)', type: 'number', required: true },
        ],
        cols: [
            ['Nama Tipe', r => `<strong>${e(r.nama_tipe)}</strong>`],
            ['Kapasitas', r => `${r.kapasitas} Orang`],
            ['Harga Dasar', r => `<span class="fw-semibold">${rupiah(r.harga_dasar)}</span>`],
        ],
    },
    fasilitas: {
        pk: 'id_fasilitas', label: 'Fasilitas',
        fields: [
            { name: 'id_tipe_kamar', label: 'Tipe Kamar', type: 'select', source: () => db.tipe_kamar.map(x => [x.id_tipe_kamar, x.nama_tipe]) },
            { name: 'nama_fasilitas', label: 'Nama Fasilitas', type: 'text', required: true },
        ],
        cols: [
            ['Tipe Kamar', r => e(db.tipe_kamar.find(t => t.id_tipe_kamar === Number(r.id_tipe_kamar))?.nama_tipe || '-')],
            ['Nama Fasilitas', r => `<strong>${e(r.nama_fasilitas)}</strong>`],
        ],
    },
    tamu: {
        pk: 'id_tamu', label: 'Tamu',
        fields: [
            { name: 'nama', label: 'Nama Lengkap', type: 'text', required: true },
            { name: 'no_hp', label: 'No. HP', type: 'text', required: true },
            { name: 'alamat', label: 'Alamat', type: 'text', required: true },
        ],
        cols: [
            ['Nama', r => `<strong>${e(r.nama)}</strong>`],
            ['No. HP', r => e(r.no_hp)],
            ['Alamat', r => `<span class="small text-muted">${e(r.alamat)}</span>`],
        ],
    },
    pegawai: {
        pk: 'id_pegawai', label: 'Pegawai',
        fields: [
            { name: 'nama_pegawai', label: 'Nama Pegawai', type: 'text', required: true },
            { name: 'jabatan', label: 'Jabatan', type: 'text', required: true },
            { name: 'no_hp', label: 'No. HP', type: 'text', required: true },
        ],
        cols: [
            ['Nama Pegawai', r => `<strong>${e(r.nama_pegawai)}</strong>`],
            ['Jabatan', r => `<span class="badge bg-light text-dark border">${e(r.jabatan)}</span>`],
            ['No. HP', r => e(r.no_hp)],
        ],
    },
    metode_pembayaran: {
        pk: 'id_metode', label: 'Metode Pembayaran',
        fields: [
            { name: 'nama_metode', label: 'Nama Metode', type: 'text', required: true },
            { name: 'keterangan', label: 'Keterangan', type: 'text', required: false },
        ],
        cols: [
            ['Nama Metode', r => `<strong>${e(r.nama_metode)}</strong>`],
            ['Keterangan', r => `<span class="small text-muted">${e(r.keterangan || '-')}</span>`],
        ],
    },
    detail_reservasi: {
        pk: 'id_detail_reservasi', label: 'Detail Reservasi',
        fields: [
            { name: 'id_reservasi', label: 'Reservasi', type: 'select', source: () => db.reservasi.map(x => [x.id_reservasi, `#${x.id_reservasi} — ${db.tamu.find(t => t.id_tamu === x.id_tamu)?.nama || ''}`]) },
            { name: 'id_kamar', label: 'Kamar', type: 'select', source: () => db.kamar.map(x => [x.id_kamar, `#${x.no_kamar}`]) },
            { name: 'harga_per_malam', label: 'Harga/Malam (Rp)', type: 'number', required: true },
            { name: 'jumlah_malam', label: 'Jumlah Malam', type: 'number', required: true },
        ],
        cols: [
            ['Reservasi', r => `#${r.id_reservasi}`],
            ['Kamar', r => `#${e(db.kamar.find(k => k.id_kamar === Number(r.id_kamar))?.no_kamar || '-')}`],
            ['Subtotal', r => `<strong>${rupiah(Number(r.harga_per_malam) * Number(r.jumlah_malam))}</strong> (${r.jumlah_malam} mlm)`],
        ],
    },
    layanan_tambahan: {
        pk: 'id_layanan', label: 'Layanan Tambahan',
        fields: [
            { name: 'id_reservasi', label: 'Reservasi', type: 'select', source: () => db.reservasi.map(x => [x.id_reservasi, `#${x.id_reservasi} — ${db.tamu.find(t => t.id_tamu === x.id_tamu)?.nama || ''}`]) },
            { name: 'nama_layanan', label: 'Nama Layanan', type: 'text', required: true },
            { name: 'harga_layanan', label: 'Harga (Rp)', type: 'number', required: true },
        ],
        cols: [
            ['Reservasi', r => `#${r.id_reservasi}`],
            ['Layanan', r => `<strong>${e(r.nama_layanan)}</strong>`],
            ['Harga', r => rupiah(r.harga_layanan)],
        ],
    },
};

function renderSimpleCrud(table) {
    const schema = CRUD_SCHEMAS[table];
    const rows = db[table] || [];
    const editRow = uiState.editId ? rows.find(x => x[schema.pk] === uiState.editId) : null;

    return `
    <div class="row g-4">
      <div class="col-lg-4">
        <div class="card-modern p-4">
          <h6 class="font-serif fs-5 fw-bold mb-3">${editRow ? `Edit ${schema.label}` : `Tambah ${schema.label}`}</h6>
          <form onsubmit="saveSimple(event,'${table}')">
            ${schema.fields.map(f => {
                const val = editRow ? (editRow[f.name] ?? '') : '';
                if (f.type === 'select') {
                    return `<div class="mb-3"><label class="form-label small fw-semibold">${f.label}</label>
                      <select id="sf_${f.name}" class="form-select" required>
                        ${f.source().map(([v, lbl]) => `<option value="${e(v)}" ${String(val) === String(v) ? 'selected' : ''}>${e(lbl)}</option>`).join('')}
                      </select></div>`;
                }
                return `<div class="mb-3"><label class="form-label small fw-semibold">${f.label}</label>
                  <input type="${f.type}" id="sf_${f.name}" class="form-control" value="${e(val)}" ${f.required ? 'required' : ''}></div>`;
            }).join('')}
            <div class="d-flex gap-2">
              <button type="submit" class="btn btn-resort-gold flex-grow-1">${editRow ? 'Simpan' : 'Tambah'}</button>
              ${editRow ? `<button type="button" class="btn btn-outline-secondary" onclick="navigate('admin',{adminTab:'${table}'})">Batal</button>` : ''}
            </div>
          </form>
        </div>
      </div>
      <div class="col-lg-8">
        <div class="card-modern p-4">
          <h6 class="font-serif fs-5 fw-bold mb-3">Daftar ${schema.label} (${rows.length})</h6>
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead><tr><th>ID</th>${schema.cols.map(([h]) => `<th>${h}</th>`).join('')}<th class="text-end">Aksi</th></tr></thead>
              <tbody>
                ${rows.map(r => `<tr>
                  <td class="text-muted">#${r[schema.pk]}</td>
                  ${schema.cols.map(([, fn]) => `<td>${fn(r)}</td>`).join('')}
                  <td class="text-end text-nowrap">
                    <button class="btn btn-sm btn-outline-secondary" onclick="navigate('admin',{adminTab:'${table}',editId:${r[schema.pk]}})"><i class="bi bi-pencil"></i></button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteSimple('${table}','${schema.pk}',${r[schema.pk]})"><i class="bi bi-trash"></i></button>
                  </td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
}

function saveSimple(ev, table) {
    ev.preventDefault();
    const schema = CRUD_SCHEMAS[table];
    const obj = {};
    schema.fields.forEach(f => {
        const raw = document.getElementById('sf_' + f.name).value;
        obj[f.name] = (f.type === 'number' || f.name.startsWith('id_')) ? Number(raw) : raw.trim();
    });
    if (uiState.editId) {
        const idx = db[table].findIndex(x => x[schema.pk] === uiState.editId);
        if (idx >= 0) db[table][idx] = { ...db[table][idx], ...obj };
        setFlash('success', `${schema.label} berhasil diperbarui.`);
    } else {
        obj[schema.pk] = nextId(db[table], schema.pk);
        db[table].push(obj);
        setFlash('success', `${schema.label} berhasil ditambahkan.`);
    }
    saveDB();
    navigate('admin', { adminTab: table });
}

function deleteSimple(table, pk, id) {
    if (!confirm('Hapus data ini?')) return;
    db[table] = db[table].filter(x => x[pk] !== id);
    saveDB();
    setFlash('success', 'Data berhasil dihapus.');
    render();
}

/* ============================================================
   BOOT & RENDER
   ============================================================ */
function render() {
    if (!currentUser) uiState.view = 'login';
    else if (uiState.view === 'login') uiState.view = currentUser.role === 'pegawai' ? 'admin' : 'guest';

    const root = document.getElementById('appRoot');
    if (uiState.view === 'login') root.innerHTML = renderLogin();
    else if (uiState.view === 'guest') root.innerHTML = renderGuestPortal();
    else if (uiState.view === 'folio') root.innerHTML = renderFolio();
    else root.innerHTML = renderAdmin();
}

render();
