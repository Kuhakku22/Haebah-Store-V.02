(() => {
  'use strict';

  // =========================================================================
  // 1. INITIAL DATA & STATE (HAEBAH OFFICIAL STORE — v2.2 KASIR PRO)
  // =========================================================================
  const STORAGE_KEY = 'haebah_pos_erp_state_v2';
  const SESSION_KEY = 'haebah_pos_auth_session_v2';

  const PROMO_VOUCHERS = {
    HAEBAH10: { code: 'HAEBAH10', type: 'percent', value: 10, minSpend: 50000, label: 'Diskon 10% (Min. Rp 50rb)' },
    RESELLER50: { code: 'RESELLER50', type: 'nominal', value: 50000, minSpend: 500000, label: 'Potongan Rp 50rb (Min. Rp 500rb)' },
    JUMATBERKAH: { code: 'JUMATBERKAH', type: 'nominal', value: 15000, minSpend: 100000, label: 'Potongan Rp 15rb (Min. Rp 100rb)' }
  };

  const DEFAULT_PRODUCTS = [
    { id: 'p1', sku: 'HBH-PC-001', barcode: 'HBH-PC-001', name: 'Peci Bib Syeh (Habaib)', category: 'Kopyah / Peci', hpp: 16500, retail: 30000, reseller: 25000, wholesale: 22000, stock: 86, minStock: 20, image: '' },
    { id: 'p2', sku: 'HBH-PC-002', barcode: 'HBH-PC-002', name: 'Peci Malaysia Haebah', category: 'Kopyah / Peci', hpp: 14000, retail: 25000, reseller: 21000, wholesale: 18500, stock: 112, minStock: 25, image: '' },
    { id: 'p3', sku: 'HBH-PC-003', barcode: 'HBH-PC-003', name: 'Peci Rajut Premium', category: 'Kopyah / Peci', hpp: 13500, retail: 25000, reseller: 21000, wholesale: 18000, stock: 94, minStock: 25, image: '' },
    { id: 'p4', sku: 'HBH-PC-004', barcode: 'HBH-PC-004', name: 'Kopiah Albukhori', category: 'Kopyah / Peci', hpp: 17000, retail: 30000, reseller: 26000, wholesale: 23000, stock: 48, minStock: 15, image: '' },
    { id: 'p5', sku: 'HBH-PC-005', barcode: 'HBH-PC-005', name: 'Peci Bludru Haebah', category: 'Kopyah / Peci', hpp: 22000, retail: 40000, reseller: 34000, wholesale: 30000, stock: 34, minStock: 15, image: '' },
    { id: 'p6', sku: 'HBH-PC-006', barcode: 'HBH-PC-006', name: 'Peci Gus Igdam', category: 'Kopyah / Peci', hpp: 18000, retail: 35000, reseller: 29000, wholesale: 25000, stock: 14, minStock: 15, image: '' },
    { id: 'p7', sku: 'HBH-AB-001', barcode: 'HBH-AB-001', name: 'Abaya Jalabiya (Produksi Sendiri)', category: 'Abaya & Gamis', hpp: 105000, retail: 185000, reseller: 155000, wholesale: 135000, stock: 28, minStock: 10, image: '' },
    { id: 'p8', sku: 'HBH-KM-001', barcode: 'HBH-KM-001', name: 'Kemko Haebah Lengan Panjang', category: 'Kemko & Koko', hpp: 82000, retail: 145000, reseller: 120000, wholesale: 105000, stock: 32, minStock: 10, image: '' },
    { id: 'p9', sku: 'HBH-KM-002', barcode: 'HBH-KM-002', name: 'Koko Taqwa Bordir Emas', category: 'Kemko & Koko', hpp: 78000, retail: 135000, reseller: 112000, wholesale: 98000, stock: 11, minStock: 12, image: '' },
    { id: 'p10', sku: 'HBH-SR-001', barcode: 'HBH-SR-001', name: 'Sarung Tenun Haebah', category: 'Sarung & Perlengkapan', hpp: 55000, retail: 95000, reseller: 80000, wholesale: 70000, stock: 40, minStock: 10, image: '' }
  ];

  // Category visual themes & bespoke boutique SVG illustrations (zero broken images, instant luxury feel)
  const CATEGORY_VISUALS = {
    'Kopyah / Peci': {
      gradient: 'from-[#3B281E] via-[#54392A] to-[#271912]',
      accent: '#E8D0A0',
      tag: 'KOLEKSI PECI',
      svg: `<svg viewBox="0 0 120 72" class="w-24 h-16 drop-shadow-md" fill="none">
        <ellipse cx="60" cy="21" rx="34" ry="9" fill="#C89D54" fill-opacity="0.22" stroke="#E8D0A0" stroke-width="2"/>
        <path d="M26 21V48C26 53.5 41.2 58 60 58C78.8 58 94 53.5 94 48V21" fill="#231610" fill-opacity="0.55" stroke="#E8D0A0" stroke-width="2.2"/>
        <path d="M27 36C36 41 48 43 60 43C72 43 84 41 93 36" stroke="#C89D54" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M48 31L54 27L60 31L66 27L72 31" stroke="#F2DFBA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    'Abaya & Gamis': {
      gradient: 'from-[#2A1D28] via-[#4A2E3D] to-[#23161E]',
      accent: '#F2DFBA',
      tag: 'PRODUKSI SENDIRI',
      svg: `<svg viewBox="0 0 120 72" class="w-24 h-16 drop-shadow-md" fill="none">
        <path d="M47 12L60 18L73 12L86 22L80 34L73 30L78 62H42L47 30L40 34L34 22L47 12Z" fill="#1D1219" fill-opacity="0.5" stroke="#F2DFBA" stroke-width="2" stroke-linejoin="round"/>
        <path d="M60 18V62" stroke="#C89D54" stroke-width="1.6" stroke-dasharray="3 3"/>
        <circle cx="60" cy="25" r="2" fill="#C89D54"/>
        <circle cx="60" cy="33" r="2" fill="#C89D54"/>
      </svg>`
    },
    'Kemko & Koko': {
      gradient: 'from-[#1E2E2A] via-[#2C4740] to-[#16221F]',
      accent: '#E8D0A0',
      tag: 'BUSANA PRIA',
      svg: `<svg viewBox="0 0 120 72" class="w-24 h-16 drop-shadow-md" fill="none">
        <path d="M46 13H74L90 25L83 36L74 31V60H46V31L37 36L30 25L46 13Z" fill="#121E1B" fill-opacity="0.48" stroke="#E8D0A0" stroke-width="2" stroke-linejoin="round"/>
        <path d="M53 13V24C53 26.5 67 26.5 67 24V13" stroke="#C89D54" stroke-width="1.8"/>
        <path d="M60 25V44" stroke="#C89D54" stroke-width="1.8" stroke-linecap="round"/>
        <rect x="65" y="34" width="6" height="7" rx="1.5" stroke="#F2DFBA" stroke-width="1.4"/>
      </svg>`
    },
    'Sarung & Perlengkapan': {
      gradient: 'from-[#282B3A] via-[#3C4259] to-[#1D202C]',
      accent: '#E8D0A0',
      tag: 'TENUN PREMIUM',
      svg: `<svg viewBox="0 0 120 72" class="w-24 h-16 drop-shadow-md" fill="none">
        <rect x="33" y="14" width="54" height="44" rx="5" fill="#161822" fill-opacity="0.52" stroke="#E8D0A0" stroke-width="2"/>
        <path d="M33 26H87M33 46H87" stroke="#C89D54" stroke-width="1.8"/>
        <path d="M48 14V58M72 14V58" stroke="#C89D54" stroke-opacity="0.7" stroke-width="1.5" stroke-dasharray="3 3"/>
        <path d="M54 36L60 31L66 36L60 41L54 36Z" fill="#C89D54" fill-opacity="0.65"/>
      </svg>`
    }
  };

  function makeDateOffset(hoursAgo) {
    const d = new Date(Date.now() - hoursAgo * 3600 * 1000);
    return d.toISOString();
  }

  function createSeedState() {
    const due7Days = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    const txs = [
      {
        id: 'INV/HBH/20261231/0001',
        date: makeDateOffset(4.5),
        tier: 'retail',
        payment: 'Tunai',
        channel: 'Toko Offline',
        cashier: 'Kasir Shift 1 (Aisyah)',
        customer: 'Pembeli Umum',
        customerPhone: '',
        items: [
          { productId: 'p1', sku: 'HBH-PC-001', name: 'Peci Bib Syeh (Habaib)', category: 'Kopyah / Peci', qty: 2, unitPrice: 30000, hpp: 16500 },
          { productId: 'p2', sku: 'HBH-PC-002', name: 'Peci Malaysia Haebah', category: 'Kopyah / Peci', qty: 3, unitPrice: 25000, hpp: 14000 },
          { productId: 'p3', sku: 'HBH-PC-003', name: 'Peci Rajut Premium', category: 'Kopyah / Peci', qty: 2, unitPrice: 25000, hpp: 13500 }
        ],
        subtotal: 185000,
        discountAmount: 0,
        voucherCode: '',
        total: 185000,
        totalHpp: 102000,
        cashReceived: 200000,
        change: 15000,
        paymentStatus: 'paid',
        paidAmount: 185000,
        remainingDue: 0,
        dueDate: '',
        payments: [{ date: makeDateOffset(4.5), amount: 185000, method: 'Tunai', note: 'Bayar lunas', actor: 'Kasir Shift 1 (Aisyah)' }]
      },
      {
        id: 'INV/HBH/20261231/0002',
        date: makeDateOffset(3.1),
        tier: 'reseller',
        payment: 'Transfer Bank',
        channel: 'WhatsApp / Reseller',
        cashier: 'Kasir Shift 1 (Aisyah)',
        customer: 'Reseller Ust. Farhan (Bangil)',
        customerPhone: '081234567890',
        items: [
          { productId: 'p1', sku: 'HBH-PC-001', name: 'Peci Bib Syeh (Habaib)', category: 'Kopyah / Peci', qty: 10, unitPrice: 25000, hpp: 16500 },
          { productId: 'p2', sku: 'HBH-PC-002', name: 'Peci Malaysia Haebah', category: 'Kopyah / Peci', qty: 10, unitPrice: 21000, hpp: 14000 },
          { productId: 'p7', sku: 'HBH-AB-001', name: 'Abaya Jalabiya (Produksi Sendiri)', category: 'Abaya & Gamis', qty: 3, unitPrice: 155000, hpp: 105000 }
        ],
        subtotal: 925000,
        discountAmount: 0,
        voucherCode: '',
        total: 925000,
        totalHpp: 620000,
        cashReceived: 500000,
        change: 0,
        paymentStatus: 'partial',
        paidAmount: 500000,
        remainingDue: 425000,
        dueDate: due7Days,
        payments: [{ date: makeDateOffset(3.1), amount: 500000, method: 'Transfer Bank', note: 'DP Awal Reseller', actor: 'Kasir Shift 1 (Aisyah)' }]
      },
      {
        id: 'INV/HBH/20261231/0003',
        date: makeDateOffset(1.8),
        tier: 'wholesale',
        payment: 'Transfer Bank',
        channel: 'Grosir Kodian',
        cashier: 'Owner Haebah Official',
        customer: 'Toko Muslim Al-Barokah (Pasuruan)',
        customerPhone: '085611223344',
        items: [
          { productId: 'p1', sku: 'HBH-PC-001', name: 'Peci Bib Syeh (Habaib)', category: 'Kopyah / Peci', qty: 20, unitPrice: 22000, hpp: 16500 },
          { productId: 'p3', sku: 'HBH-PC-003', name: 'Peci Rajut Premium', category: 'Kopyah / Peci', qty: 20, unitPrice: 18000, hpp: 13500 },
          { productId: 'p8', sku: 'HBH-KM-001', name: 'Kemko Haebah Lengan Panjang', category: 'Kemko & Koko', qty: 6, unitPrice: 105000, hpp: 82000 }
        ],
        subtotal: 1430000,
        discountAmount: 0,
        voucherCode: '',
        total: 1430000,
        totalHpp: 1092000,
        cashReceived: 1430000,
        change: 0,
        paymentStatus: 'paid',
        paidAmount: 1430000,
        remainingDue: 0,
        dueDate: '',
        payments: [{ date: makeDateOffset(1.8), amount: 1430000, method: 'Transfer Bank', note: 'Bayar lunas', actor: 'Owner Haebah Official' }]
      },
      {
        id: 'INV/HBH/20261231/0004',
        date: makeDateOffset(0.7),
        tier: 'retail',
        payment: 'QRIS',
        channel: 'Shopee / TikTok Shop',
        cashier: 'Kasir Shift 1 (Aisyah)',
        customer: 'Order Online #TTK-8821',
        customerPhone: '',
        items: [
          { productId: 'p4', sku: 'HBH-PC-004', name: 'Kopiah Albukhori', category: 'Kopyah / Peci', qty: 2, unitPrice: 30000, hpp: 17000 },
          { productId: 'p7', sku: 'HBH-AB-001', name: 'Abaya Jalabiya (Produksi Sendiri)', category: 'Abaya & Gamis', qty: 2, unitPrice: 185000, hpp: 105000 }
        ],
        subtotal: 430000,
        discountAmount: 0,
        voucherCode: '',
        total: 430000,
        totalHpp: 244000,
        cashReceived: 430000,
        change: 0,
        paymentStatus: 'paid',
        paidAmount: 430000,
        remainingDue: 0,
        dueDate: '',
        payments: [{ date: makeDateOffset(0.7), amount: 430000, method: 'QRIS', note: 'Bayar lunas', actor: 'Kasir Shift 1 (Aisyah)' }]
      }
    ];

    const journals = [];
    txs.forEach(tx => {
      const cashAcc = tx.payment === 'Tunai' ? '1-101 Kas Toko' : '1-102 Bank / QRIS';
      const revAcc = tx.tier === 'retail' ? '4-101 Penjualan Eceran' : tx.tier === 'reseller' ? '4-102 Penjualan Reseller' : '4-103 Penjualan Grosir';
      if (tx.paidAmount > 0) {
        journals.push({
          id: 'JRN-' + tx.id.slice(-4) + '-A',
          date: tx.date,
          ref: tx.id,
          desc: `${tx.remainingDue > 0 ? 'DP ' : ''}Penjualan ${tierLabel(tx.tier)} (${tx.customer})`,
          debitAcc: cashAcc,
          creditAcc: revAcc,
          amount: tx.paidAmount,
          actor: tx.cashier
        });
      }
      if (tx.remainingDue > 0) {
        journals.push({
          id: 'JRN-' + tx.id.slice(-4) + '-P',
          date: tx.date,
          ref: tx.id,
          desc: `Piutang / Kasbon ${tierLabel(tx.tier)} (${tx.customer})`,
          debitAcc: '1-103 Piutang Usaha',
          creditAcc: revAcc,
          amount: tx.remainingDue,
          actor: tx.cashier
        });
      }
      journals.push({
        id: 'JRN-' + tx.id.slice(-4) + '-B',
        date: tx.date,
        ref: tx.id,
        desc: `Pengakuan HPP & Pengurangan Stok ${tx.id}`,
        debitAcc: '5-101 Harga Pokok Penjualan (HPP)',
        creditAcc: '1-201 Persediaan Barang Dagang',
        amount: tx.totalHpp,
        actor: tx.cashier
      });
    });

    const expenses = [
      { id: 'EXP-001', date: makeDateOffset(5), account: '5-202 Beban Kemasan & Packing', source: '1-101 Kas Toko', amount: 85000, note: 'Polymailer, lakban & kertas struk thermal', actor: 'Owner Haebah Official' },
      { id: 'EXP-002', date: makeDateOffset(2), account: '5-204 Beban Iklan Shopee / TikTok', source: '1-102 Bank / QRIS', amount: 150000, note: 'Top-up iklan Live TikTok Shop Haebah', actor: 'Owner Haebah Official' }
    ];

    expenses.forEach(ex => {
      journals.push({
        id: 'JRN-' + ex.id,
        date: ex.date,
        ref: ex.id,
        desc: ex.note,
        debitAcc: ex.account,
        creditAcc: ex.source,
        amount: ex.amount,
        actor: ex.actor
      });
    });

    const stockLogs = [
      { id: 'STK-001', date: makeDateOffset(6), sku: 'HBH-PC-001', productName: 'Peci Bib Syeh (Habaib)', type: 'IN', qty: 60, note: 'Restock 3 Kodi dari Supplier', actor: 'Owner Haebah Official' },
      { id: 'STK-002', date: makeDateOffset(5.5), sku: 'HBH-AB-001', productName: 'Abaya Jalabiya (Produksi Sendiri)', type: 'IN', qty: 20, note: 'Masuk hasil jahit produksi internal', actor: 'Owner Haebah Official' },
      { id: 'STK-003', date: makeDateOffset(4.5), sku: 'HBH-PC-001', productName: 'Peci Bib Syeh (Habaib)', type: 'OUT', qty: 2, note: 'Penjualan INV/HBH/20261231/0001', actor: 'Kasir Shift 1 (Aisyah)' },
      { id: 'STK-004', date: makeDateOffset(1.8), sku: 'HBH-PC-003', productName: 'Peci Rajut Premium', type: 'OUT', qty: 20, note: 'Penjualan Grosir INV/HBH/20261231/0003', actor: 'Owner Haebah Official' }
    ];

    return {
      theme: 'light', // 'light' | 'dark'
      sidebarCollapsed: false, // desktop mini icon-only sidebar
      posLayout: 'grid', // 'grid' | 'compact'
      ownerPin: '1234',
      staffPin: '0000',
      role: 'owner', // 'owner' | 'staff'
      userName: 'Owner Haebah Official',
      staffName: 'Kasir Shift 1 (Aisyah)',
      activeTab: 'pos',
      posTier: 'retail',
      posCategory: 'Semua',
      posSearch: '',
      posPayment: 'Tunai',
      posChannel: 'Toko Offline',
      posCustomer: '',
      posCustomerPhone: '',
      posCashInput: '',
      posDiscountType: 'nominal', // 'nominal' | 'percent'
      posDiscountValue: '',
      posVoucherCode: '',
      posSaleMode: 'paid', // 'paid' | 'credit'
      posDpAmount: '',
      posDueDate: '',
      debtFilter: 'unpaid', // 'all' | 'unpaid' | 'paid'
      cart: [],
      quickRecapCounts: {},
      recapFilterCat: 'Semua',
      recapFilterTier: 'Semua',
      products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
      transactions: txs,
      journals: journals,
      expenses: expenses,
      stockLogs: stockLogs,
      initialCapital: 15000000,
      txCounter: 5
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.transactions)) {
          const merged = Object.assign(createSeedState(), parsed);
          merged.products = merged.products.map(p => Object.assign({ image: '', barcode: p.sku || '' }, p));
          merged.transactions = merged.transactions.map(t => {
            const total = Number(t.total) || 0;
            const paidAmount = t.paidAmount != null ? Number(t.paidAmount) : total;
            const remainingDue = t.remainingDue != null ? Number(t.remainingDue) : Math.max(0, total - paidAmount);
            return Object.assign({
              customerPhone: '',
              subtotal: t.subtotal != null ? Number(t.subtotal) : total,
              discountAmount: Number(t.discountAmount) || 0,
              voucherCode: '',
              paymentStatus: remainingDue > 0 ? (paidAmount > 0 ? 'partial' : 'unpaid') : 'paid',
              paidAmount,
              remainingDue,
              dueDate: '',
              payments: Array.isArray(t.payments) ? t.payments : [{ date: t.date, amount: paidAmount, method: t.payment || 'Tunai', note: 'Pembayaran awal', actor: t.cashier || 'Kasir' }]
            }, t);
          });
          return merged;
        }
      }
    } catch (e) { /* fallback */ }
    return createSeedState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      showToast('Penyimpanan penuh! Coba gunakan foto berukuran lebih kecil.', 'warning');
    }
  }

  let state = loadState();
  let activeCharts = [];
  let modalSelectedRole = state.role;
  let mobileCartOpen = false;
  let isAuthenticated = false;
  let loginPopupOpen = false;
  let loginSelectedRole = 'owner';
  let loginPinBuffer = '';
  let currentReceiptTx = null;
  let qrScannerInstance = null;
  let lastScannedCode = '';
  let lastScannedTime = 0;

  function getStoredSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function setStoredSession(role, staffName) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({
        role,
        staffName: staffName || state.staffName,
        loggedInAt: new Date().toISOString()
      }));
    } catch (e) {}
  }

  function clearStoredSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function getExpectedPin(role) {
    return role === 'owner' ? String(state.ownerPin || '1234') : String(state.staffPin || '0000');
  }

  function updateLoginUI() {
    const ownerBtn = document.getElementById('loginRoleOwnerBtn');
    const staffBtn = document.getElementById('loginRoleStaffBtn');
    const roleHint = document.getElementById('loginRoleHintText');
    const staffWrap = document.getElementById('loginStaffNameWrap');
    const hintEl = document.getElementById('loginDefaultHint');

    if (loginSelectedRole === 'owner') {
      ownerBtn.className = 'login-tab-btn active-owner py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5';
      staffBtn.className = 'login-tab-btn py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5';
      if (roleHint) roleHint.textContent = 'Akses penuh: POS, HPP, Master Produk & Akuntansi';
      staffWrap.classList.add('hidden');
    } else {
      ownerBtn.className = 'login-tab-btn py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5';
      staffBtn.className = 'login-tab-btn active-staff py-2 px-3 text-xs font-extrabold flex items-center justify-center gap-1.5';
      if (roleHint) roleHint.textContent = 'Akses operasional: Kasir POS, Rekap Harga & Cek Stok';
      staffWrap.classList.remove('hidden');
    }

    if (hintEl) {
      const expected = getExpectedPin(loginSelectedRole);
      const isDefault = (loginSelectedRole === 'owner' && expected === '1234') || (loginSelectedRole === 'staff' && expected === '0000');
      if (isDefault) {
        hintEl.textContent = `Demo: ${expected}`;
        hintEl.classList.remove('hidden');
      } else {
        hintEl.classList.add('hidden');
      }
    }

    renderLoginPinDots(false);
  }

  function openLoginPopup() {
    loginPopupOpen = true;
    loginPinBuffer = '';
    document.getElementById('loginPinError').classList.add('hidden');
    const popup = document.getElementById('loginPopupModal');
    if (popup) {
      popup.classList.remove('hidden');
      popup.classList.add('flex');
    }
    updateLoginUI();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function closeLoginPopup() {
    loginPopupOpen = false;
    loginPinBuffer = '';
    const popup = document.getElementById('loginPopupModal');
    if (popup) {
      popup.classList.add('hidden');
      popup.classList.remove('flex');
    }
    renderLoginPinDots(false);
  }

  function renderLoginPinDots(isError = false) {
    const expectedLen = getExpectedPin(loginSelectedRole).length;
    document.querySelectorAll('[data-pin-dot]').forEach(dot => {
      const idx = Number(dot.dataset.pinDot);
      dot.classList.remove('filled', 'error', 'opacity-40', 'hidden');
      if (idx >= Math.max(4, expectedLen)) {
        dot.classList.add('hidden');
      } else if (idx < loginPinBuffer.length) {
        dot.classList.add(isError ? 'error' : 'filled');
      } else if (idx >= expectedLen) {
        dot.classList.add('opacity-40');
      }
    });
  }

  function showLoginScreen() {
    isAuthenticated = false;
    loginPinBuffer = '';
    loginSelectedRole = state.role || 'owner';
    document.getElementById('loginStaffNameInput').value = state.staffName || 'Kasir Shift 1 (Aisyah)';
    document.getElementById('loginPinError').classList.add('hidden');
    document.getElementById('appShell').classList.add('hidden');
    document.getElementById('appShell').classList.remove('flex');
    document.getElementById('mobileBottomNav').classList.add('hidden');
    document.getElementById('mobileFloatingCartBar').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    closeLoginPopup();
    updateLoginUI();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function enterAppAfterAuth() {
    isAuthenticated = true;
    closeLoginPopup();
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('appShell').classList.remove('hidden');
    document.getElementById('appShell').classList.add('flex');
    document.getElementById('mobileBottomNav').classList.remove('hidden');
    renderAll();
  }

  function attemptLoginSubmit() {
    const expected = getExpectedPin(loginSelectedRole);
    const errEl = document.getElementById('loginPinError');
    const dotsWrap = document.getElementById('loginPinDotsWrap');

    if (loginPinBuffer !== expected) {
      renderLoginPinDots(true);
      errEl.classList.remove('hidden');
      dotsWrap.classList.remove('animate-pin-shake');
      void dotsWrap.offsetWidth;
      dotsWrap.classList.add('animate-pin-shake');
      setTimeout(() => {
        loginPinBuffer = '';
        renderLoginPinDots(false);
      }, 420);
      return;
    }

    errEl.classList.add('hidden');
    state.role = loginSelectedRole;
    if (loginSelectedRole === 'staff') {
      const sName = document.getElementById('loginStaffNameInput').value.trim();
      if (sName) state.staffName = sName;
      if (['dashboard', 'products', 'accounting'].includes(state.activeTab)) {
        state.activeTab = 'pos';
      }
    }
    saveState();
    setStoredSession(state.role, state.staffName);
    loginPinBuffer = '';
    enterAppAfterAuth();
    showToast(state.role === 'owner' ? 'Selamat datang, Owner Haebah Official!' : `Shift aktif: ${state.staffName}`);
  }

  function pushLoginPinDigit(digit) {
    if (!/^\d$/.test(digit) || loginPinBuffer.length >= 6) return;
    document.getElementById('loginPinError').classList.add('hidden');
    loginPinBuffer += digit;
    renderLoginPinDots(false);
    const expected = getExpectedPin(loginSelectedRole);
    if (loginPinBuffer.length === expected.length && loginPinBuffer === expected) {
      setTimeout(attemptLoginSubmit, 120);
    }
  }

  function lockAndLogout() {
    closeMobileSidebar();
    closeMobileCartDrawer();
    closeRoleModal();
    clearStoredSession();
    showLoginScreen();
    showToast('Layar dikunci. Silakan masukkan PIN untuk masuk kembali.');
  }

  // =========================================================================
  // 2. THEME & VISUAL HELPERS
  // =========================================================================
  function applyTheme(theme) {
    const t = theme === 'dark' ? 'dark' : 'light';
    state.theme = t;
    document.documentElement.setAttribute('data-theme', t);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', t === 'dark' ? '#140E0B' : '#3B281E');

    const topIcon = document.getElementById('topThemeIcon');
    const sideIcon = document.getElementById('sidebarThemeIcon');
    const loginIcon = document.getElementById('loginThemeIcon');
    const sideLabel = document.getElementById('sidebarThemeLabel');
    const sidePill = document.getElementById('sidebarThemePill');

    if (topIcon) topIcon.setAttribute('data-lucide', t === 'dark' ? 'sun' : 'moon');
    if (sideIcon) sideIcon.setAttribute('data-lucide', t === 'dark' ? 'sun' : 'moon');
    if (loginIcon) loginIcon.setAttribute('data-lucide', t === 'dark' ? 'sun' : 'moon');
    if (sideLabel) sideLabel.textContent = t === 'dark' ? 'Mode Terang' : 'Mode Gelap';
    if (sidePill) sidePill.textContent = t === 'dark' ? 'ON' : 'OFF';

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    saveState();
    if (state.activeTab === 'dashboard') {
      renderMainOnly();
    }
    showToast(state.theme === 'dark' ? 'Mode Gelap (Espresso Gold) aktif' : 'Mode Terang (Cream Boutique) aktif');
  }

  function getCategoryVisual(category) {
    return CATEGORY_VISUALS[category] || CATEGORY_VISUALS['Kopyah / Peci'];
  }

  function renderProductVisual(prod, size = 'card') {
    const vis = getCategoryVisual(prod.category);
    const hasImg = prod.image && String(prod.image).trim().length > 0;

    if (size === 'thumb') {
      if (hasImg) {
        return `<div class="w-11 h-11 rounded-xl overflow-hidden border border-stone-200 shrink-0 bg-haebah-dark">
          <img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" class="w-full h-full object-cover" loading="lazy" />
        </div>`;
      }
      return `<div class="w-11 h-11 rounded-xl bg-gradient-to-br ${vis.gradient} border border-amber-400/25 shrink-0 flex items-center justify-center p-1.5">
        ${vis.svg.replace('w-24 h-16', 'w-8 h-8')}
      </div>`;
    }

    // Full card banner visual
    if (hasImg) {
      return `
        <div class="product-thumb mb-2.5 border border-stone-200/70">
          <img src="${escapeHtml(prod.image)}" alt="${escapeHtml(prod.name)}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');" />
          <div class="hidden absolute inset-0 bg-gradient-to-br ${vis.gradient} haebah-pattern flex flex-col items-center justify-center p-2">
            ${vis.svg}
          </div>
          <div class="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/55 to-transparent pointer-events-none"></div>
          <span class="absolute bottom-2 left-2.5 text-[10px] font-mono font-semibold text-amber-100/95 tracking-wide drop-shadow">${escapeHtml(prod.sku)}</span>
        </div>
      `;
    }

    return `
      <div class="product-thumb mb-2.5 bg-gradient-to-br ${vis.gradient} haebah-pattern flex flex-col items-center justify-center p-2 border border-amber-400/20">
        <span class="absolute top-2 left-2.5 text-[9px] font-extrabold tracking-widest uppercase text-amber-200/80 bg-black/25 px-2 py-0.5 rounded-full border border-amber-300/20">${escapeHtml(vis.tag)}</span>
        ${vis.svg}
        <span class="absolute bottom-2 left-2.5 text-[10px] font-mono font-semibold text-amber-100/80">${escapeHtml(prod.sku)}</span>
      </div>
    `;
  }

  function compressImageFile(file, maxSize = 420, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Gagal membaca file gambar'));
      reader.onload = ev => {
        const img = new Image();
        img.onerror = () => reject(new Error('Format gambar tidak valid'));
        img.onload = () => {
          let { width, height } = img;
          if (width > maxSize || height > maxSize) {
            if (width > height) {
              height = Math.round((height * maxSize) / width);
              width = maxSize;
            } else {
              width = Math.round((width * maxSize) / height);
              height = maxSize;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function updatePhotoPreview(imgSrc) {
    const box = document.getElementById('prodPhotoPreviewBox');
    const clearBtn = document.getElementById('clearProdPhotoBtn');
    if (!box) return;
    if (imgSrc && imgSrc.trim()) {
      box.innerHTML = `<img src="${escapeHtml(imgSrc)}" alt="Preview" class="w-full h-full object-cover" />`;
      if (clearBtn) clearBtn.classList.remove('hidden');
    } else {
      const cat = document.getElementById('prodCategory')?.value || 'Kopyah / Peci';
      const vis = getCategoryVisual(cat);
      box.innerHTML = `<div class="w-full h-full bg-gradient-to-br ${vis.gradient} flex items-center justify-center p-2">${vis.svg.replace('w-24 h-16', 'w-14 h-10')}</div>`;
      if (clearBtn) clearBtn.classList.add('hidden');
    }
  }

  // =========================================================================
  // 3. FORMATTERS & UTILITIES
  // =========================================================================
  function rp(num) {
    const n = Number(num) || 0;
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
  }

  function shortRp(num) {
    const n = Number(num) || 0;
    if (n >= 1000000) return 'Rp ' + (n / 1000000).toFixed(1).replace('.0', '') + ' jt';
    if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + 'k';
    return 'Rp ' + n;
  }

  function tierLabel(tier) {
    if (tier === 'reseller') return 'Reseller';
    if (tier === 'wholesale') return 'Grosir';
    return 'Eceran';
  }

  function tierBadgeClass(tier) {
    if (tier === 'reseller') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (tier === 'wholesale') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    return 'bg-amber-100 text-amber-900 border-amber-200';
  }

  function getProductPrice(prod, tier) {
    if (tier === 'reseller') return Number(prod.reseller) || 0;
    if (tier === 'wholesale') return Number(prod.wholesale) || 0;
    return Number(prod.retail) || 0;
  }

  function fmtDateTime(iso) {
    const d = new Date(iso);
    return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  }

  function playBeep() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 1046;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 110);
    } catch (e) {}
  }

  function formatWaPhone(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    if (!digits) return '';
    if (digits.startsWith('0')) return '62' + digits.slice(1);
    if (digits.startsWith('62')) return digits;
    if (digits.startsWith('8')) return '62' + digits;
    return digits;
  }

  function openWhatsApp(phone, text) {
    const cleanPhone = formatWaPhone(phone);
    const encoded = encodeURIComponent(text);
    const url = cleanPhone ? `https://wa.me/${cleanPhone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function buildWaReceiptText(tx) {
    const statusLine = tx.remainingDue > 0
      ? `*Status:* BELUM LUNAS (Kasbon/DP)\n*Sudah Dibayar:* ${rp(tx.paidAmount)}\n*Sisa Tagihan:* *${rp(tx.remainingDue)}*${tx.dueDate ? `\n*Jatuh Tempo:* ${tx.dueDate}` : ''}`
      : `*Status:* LUNAS (${tx.payment})`;
    const itemLines = tx.items.map(i => `• ${i.name}\n  ${i.qty} x ${rp(i.unitPrice)} = ${rp(i.qty * i.unitPrice)}`).join('\n');
    const discLine = tx.discountAmount > 0
      ? `Subtotal : ${rp(tx.subtotal || tx.total + tx.discountAmount)}\nDiskon${tx.voucherCode ? ` (${tx.voucherCode})` : ''} : -${rp(tx.discountAmount)}\n`
      : '';
    return [
      `*HAEBAH OFFICIAL STORE*`,
      `_Wear Your Dignity • Pasuruan_`,
      `────────────────────`,
      `No. Nota : ${tx.id}`,
      `Tanggal  : ${fmtDateTime(tx.date)}`,
      `Kasir    : ${tx.cashier}`,
      `Pembeli  : ${tx.customer}`,
      `Tier     : ${tierLabel(tx.tier)}`,
      `────────────────────`,
      itemLines,
      `────────────────────`,
      `${discLine}*TOTAL TAGIHAN : ${rp(tx.total)}*`,
      statusLine,
      tx.remainingDue === 0 && tx.change > 0 ? `Kembalian : ${rp(tx.change)}` : '',
      `────────────────────`,
      `Jazakumullahu Khairan 🙏`,
      `Terima kasih telah berbelanja di *Haebah Official Store*!`
    ].filter(Boolean).join('\n');
  }

  function buildWaDebtReminderText(tx) {
    return [
      `Assalamu'alaikum Warahmatullahi Wabarakatuh, *${tx.customer}* 🙏`,
      ``,
      `Mohon izin menginformasikan rincian tagihan transaksi di *HAEBAH OFFICIAL STORE*:`,
      `• No. Invoice : ${tx.id}`,
      `• Tanggal     : ${fmtDateTime(tx.date)}`,
      `• Total Nota  : ${rp(tx.total)}`,
      `• Sudah Bayar : ${rp(tx.paidAmount)}`,
      `• *Sisa Tagihan : ${rp(tx.remainingDue)}*`,
      tx.dueDate ? `• Jatuh Tempo : ${tx.dueDate}` : '',
      ``,
      `Apabila sudah melakukan transfer/pembayaran, mohon konfirmasi agar kami catat pelunasannya. Jazakumullahu Khairan 🤲`
    ].filter(Boolean).join('\n');
  }

  function calcCartSummary() {
    const subtotal = state.cart.reduce((s, item) => s + item.qty * item.unitPrice, 0);
    const totalQty = state.cart.reduce((s, item) => s + item.qty, 0);

    // Manual discount
    const rawDisc = Math.max(0, Number(state.posDiscountValue) || 0);
    let manualDiscount = 0;
    if (state.posDiscountType === 'percent') {
      manualDiscount = Math.round(subtotal * (Math.min(100, rawDisc) / 100));
    } else {
      manualDiscount = Math.min(subtotal, rawDisc);
    }

    // Voucher discount
    let voucherDiscount = 0;
    let activeVoucher = null;
    let voucherNote = '';
    const vCode = String(state.posVoucherCode || '').trim().toUpperCase();
    if (vCode && PROMO_VOUCHERS[vCode]) {
      const v = PROMO_VOUCHERS[vCode];
      if (subtotal >= v.minSpend) {
        activeVoucher = v;
        voucherDiscount = v.type === 'percent'
          ? Math.round(subtotal * (v.value / 100))
          : v.value;
      } else {
        voucherNote = `Voucher ${v.code} min. belanja ${rp(v.minSpend)}`;
      }
    }

    const totalDiscount = Math.min(subtotal, manualDiscount + voucherDiscount);
    const grandTotal = Math.max(0, subtotal - totalDiscount);
    const cashVal = Number(state.posCashInput) || 0;
    const change = state.posSaleMode === 'paid' && state.posPayment === 'Tunai'
      ? Math.max(0, cashVal - grandTotal)
      : 0;
    const dpVal = state.posSaleMode === 'credit'
      ? Math.min(grandTotal, Math.max(0, Number(state.posDpAmount) || 0))
      : grandTotal;
    const remainingDue = state.posSaleMode === 'credit' ? Math.max(0, grandTotal - dpVal) : 0;

    return {
      subtotal,
      totalQty,
      manualDiscount,
      voucherDiscount,
      activeVoucher,
      voucherNote,
      totalDiscount,
      grandTotal,
      cashVal,
      change,
      dpVal,
      remainingDue
    };
  }

  function addProductToCart(prod, addQty = 1, fromScanner = false) {
    if (!prod) return false;
    const existing = state.cart.find(c => c.productId === prod.id);
    const currentQty = existing ? existing.qty : 0;
    if (currentQty + addQty > prod.stock) {
      showToast(`Stok ${prod.name} tinggal ${prod.stock} pcs!`, 'warning');
      return false;
    }
    if (existing) {
      existing.qty += addQty;
      existing.unitPrice = getProductPrice(prod, state.posTier);
    } else {
      state.cart.push({
        productId: prod.id,
        sku: prod.sku,
        name: prod.name,
        category: prod.category,
        qty: addQty,
        unitPrice: getProductPrice(prod, state.posTier),
        hpp: prod.hpp
      });
    }
    if (fromScanner) {
      playBeep();
      showToast(`Scan masuk: ${prod.name} (+${addQty})`);
    } else {
      const totalInCart = state.cart.reduce((s, i) => s + i.qty, 0);
      if (totalInCart >= 20 && state.posTier === 'retail') {
        showToast('Total >= 1 Kodi (20 pcs). Klik "Grosir" untuk harga kodian!', 'warning');
      }
    }
    saveState();
    renderMainOnly();
    return true;
  }

  function addProductByCode(rawCode) {
    const code = String(rawCode || '').trim().toLowerCase();
    if (!code) return false;
    const prod = state.products.find(p =>
      String(p.sku || '').toLowerCase() === code ||
      String(p.barcode || '').toLowerCase() === code
    );
    if (!prod) {
      showToast(`Kode "${rawCode}" tidak ditemukan di master produk!`, 'error');
      return false;
    }
    return addProductToCart(prod, 1, true);
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    const colors = type === 'error'
      ? 'bg-red-700 text-white border-red-800'
      : type === 'warning'
      ? 'bg-amber-600 text-white border-amber-700'
      : 'bg-haebah-dark text-amber-100 border-amber-500/40';
    el.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-xl border text-xs font-semibold flex items-center gap-2.5 transition-all duration-200 ${colors}`;
    el.innerHTML = `<i data-lucide="${type === 'error' ? 'alert-circle' : type === 'warning' ? 'alert-triangle' : 'check-circle-2'}" class="w-4 h-4 shrink-0"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(el);
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [el] });
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function destroyCharts() {
    activeCharts.forEach(c => { try { c.destroy(); } catch (e) {} });
    activeCharts = [];
  }

  function exportCSV(filename, headers, rows) {
    const csvContent = [
      headers.map(h => `"${String(h).replace(/"/g, '""')}"`).join(','),
      ...rows.map(r => r.map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`File ${filename} berhasil diunduh!`);
  }

  // =========================================================================
  // 4. NAVIGATION, SIDEBAR & MOBILE BOTTOM-NAV
  // =========================================================================
  const NAV_ITEMS = [
    { id: 'pos', label: 'Kasir POS & Hitung Cepat', shortLabel: 'Kasir', icon: 'shopping-cart', roles: ['owner', 'staff'], subtitle: 'Transaksi cepat 3 tier harga, diskon/voucher, kasbon DP & scan barcode' },
    { id: 'price_recap', label: 'Rekap Per Harga', shortLabel: 'Rekap', icon: 'calculator', roles: ['owner', 'staff'], subtitle: 'Rekap otomatis & hitung cepat jumlah barang di setiap kelompok harga (30k, 25k, dll.)' },
    { id: 'debts', label: 'Piutang & Kasbon', shortLabel: 'Piutang', icon: 'wallet', roles: ['owner', 'staff'], subtitle: 'Pantau kasbon reseller/grosir, catat cicilan pelunasan & tagih via WhatsApp' },
    { id: 'history', label: 'Riwayat & Shift', shortLabel: 'Riwayat', icon: 'receipt', roles: ['owner', 'staff'], subtitle: 'Daftar transaksi, cetak/kirim WA struk & setoran shift kasir' },
    { id: 'stock_view', label: 'Stok & Barang Keluar', shortLabel: 'Stok', icon: 'boxes', roles: ['owner', 'staff'], subtitle: 'Pantau ketersediaan stok, peringatan ROP & log barang keluar-masuk' },
    { id: 'divider_erp', type: 'divider', label: 'MODUL KHUSUS OWNER (ERP)', roles: ['owner'] },
    { id: 'dashboard', label: 'Dashboard Eksekutif', shortLabel: 'Dashboard', icon: 'layout-dashboard', roles: ['owner'], subtitle: 'KPI Omzet, Laba Kotor, Margin & Grafik Komposisi Tier Harga' },
    { id: 'products', label: 'Master Produk & 3 Harga', shortLabel: 'Produk', icon: 'tags', roles: ['owner'], subtitle: 'Kelola SKU, Barcode, Foto Produk, HPP (Modal), Harga Eceran, Reseller & Grosir' },
    { id: 'accounting', label: 'Akuntansi ERP (PSAK EMKM)', shortLabel: 'Akuntansi', icon: 'book-open-check', roles: ['owner'], subtitle: 'Jurnal Umum Double-Entry, Piutang Usaha, Beban Operasional, Laba Rugi & PPh UMKM 0,5%' }
  ];

  function applySidebarCollapsed(collapsed) {
    state.sidebarCollapsed = Boolean(collapsed);
    const sidebar = document.getElementById('sidebar');
    const toggleIcon = document.getElementById('desktopSidebarToggleIcon');
    const roleBtn = document.getElementById('openRoleModalBtn');
    if (sidebar) {
      sidebar.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    }
    if (toggleIcon) {
      toggleIcon.setAttribute('data-lucide', state.sidebarCollapsed ? 'panel-left-open' : 'panel-left-close');
    }
    if (roleBtn) {
      const roleTip = state.role === 'owner' ? 'Mode Owner — Klik untuk ganti' : `Mode Kasir (${state.staffName}) — Klik untuk ganti`;
      roleBtn.setAttribute('data-tooltip', roleTip);
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function toggleDesktopSidebar() {
    applySidebarCollapsed(!state.sidebarCollapsed);
    saveState();
  }

  function renderSidebar() {
    const isOwner = state.role === 'owner';
    const badge = document.getElementById('sidebarRoleBadge');
    const uName = document.getElementById('sidebarUserName');
    const rDesc = document.getElementById('sidebarRoleDesc');
    const topLabel = document.getElementById('topRoleLabel');
    const topBtn = document.getElementById('topRoleSwitchBtn');

    if (isOwner) {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-400/30';
      badge.innerHTML = '<i data-lucide="crown" class="w-3 h-3"></i> MODE OWNER';
      uName.textContent = state.userName;
      rDesc.textContent = 'Akses Penuh POS, HPP & Akuntansi ERP';
      topLabel.textContent = 'Owner';
      topBtn.className = 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100';
    } else {
      badge.className = 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30';
      badge.innerHTML = '<i data-lucide="badge-check" class="w-3 h-3"></i> MODE KARYAWAN';
      uName.textContent = state.staffName;
      rDesc.textContent = 'Kasir, Rekap Harga & Cek Stok';
      topLabel.textContent = 'Kasir';
      topBtn.className = 'inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100';
    }

    const allowed = NAV_ITEMS.filter(item => item.roles.includes(state.role));
    if (!allowed.some(i => i.id === state.activeTab)) {
      state.activeTab = 'pos';
    }

    const lowStockCount = state.products.filter(p => p.stock <= p.minStock).length;
    const unpaidDebtCount = state.transactions.filter(t => (t.remainingDue || 0) > 0).length;

    const navEl = document.getElementById('sidebarNav');
    navEl.innerHTML = allowed.map(item => {
      if (item.type === 'divider') {
        return `<div class="nav-divider pt-4 pb-1.5 px-3 text-[10px] font-bold tracking-wider text-amber-400/75 uppercase">${item.label}</div>`;
      }
      const active = state.activeTab === item.id ? 'active' : '';
      let alertPill = '';
      if (item.id === 'stock_view' && lowStockCount > 0) {
        alertPill = `<span class="nav-badge-pill ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-red-500/90 text-white">${lowStockCount}</span>`;
      } else if (item.id === 'debts' && unpaidDebtCount > 0) {
        alertPill = `<span class="nav-badge-pill ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500 text-stone-950">${unpaidDebtCount}</span>`;
      }
      return `
        <button data-tab="${item.id}" data-tooltip="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}" class="nav-item ${active} w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-left">
          <i data-lucide="${item.icon}" class="w-4 h-4 shrink-0"></i>
          <span class="sidebar-hide-collapsed truncate">${item.label}</span>
          ${alertPill}
        </button>
      `;
    }).join('');

    navEl.querySelectorAll('button[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        saveState();
        closeMobileSidebar();
        renderAll();
      });
    });

    renderMobileBottomNav(lowStockCount, unpaidDebtCount);

    const currentMeta = NAV_ITEMS.find(i => i.id === state.activeTab) || NAV_ITEMS[0];
    document.getElementById('pageTitle').textContent = currentMeta.label;
    document.getElementById('pageSubtitle').textContent = currentMeta.subtitle || '';
  }

  function renderMobileBottomNav(lowStockCount, unpaidDebtCount = 0) {
    const grid = document.getElementById('mobileBottomNavGrid');
    if (!grid) return;

    const isOwner = state.role === 'owner';
    const tabs = [
      { id: 'pos', label: 'Kasir', icon: 'shopping-cart' },
      { id: 'price_recap', label: 'Rekap', icon: 'calculator' },
      { id: 'debts', label: 'Piutang', icon: 'wallet', badge: unpaidDebtCount, badgeColor: 'bg-amber-500 text-stone-950' },
      { id: 'stock_view', label: 'Stok', icon: 'boxes', badge: lowStockCount, badgeColor: 'bg-red-600 text-white' },
      { id: '__menu', label: isOwner ? 'ERP' : 'Menu', icon: isOwner ? 'layout-grid' : 'menu' }
    ];

    const menuTabs = ['history', 'dashboard', 'products', 'accounting'];

    grid.innerHTML = tabs.map(t => {
      const isActive = t.id === '__menu'
        ? menuTabs.includes(state.activeTab)
        : state.activeTab === t.id;
      return `
        <button data-bottom-tab="${t.id}" type="button" class="bottom-nav-item ${isActive ? 'active' : ''} flex flex-col items-center justify-center gap-0.5 relative py-1">
          <div class="relative flex items-center justify-center w-9 h-7 rounded-xl ${isActive ? 'bg-amber-500/15' : ''}">
            <i data-lucide="${t.icon}" class="w-[18px] h-[18px]"></i>
            ${t.badge ? `<span class="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full ${t.badgeColor || 'bg-red-600 text-white'} text-[9px] font-extrabold flex items-center justify-center">${t.badge}</span>` : ''}
          </div>
          <span class="text-[10px] font-bold leading-none">${t.label}</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('[data-bottom-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.bottomTab;
        if (target === '__menu') {
          openMobileSidebar();
          return;
        }
        state.activeTab = target;
        saveState();
        renderAll();
      });
    });
  }

  // =========================================================================
  // 5. CART PANEL & MOBILE FLOATING BAR / DRAWER
  // =========================================================================
  function renderCartInnerHtml(prefix = 'desk') {
    const summary = calcCartSummary();
    const { subtotal, totalQty, totalDiscount, activeVoucher, voucherNote, grandTotal, change, dpVal, remainingDue } = summary;

    return `
      <div class="flex items-center justify-between border-b border-stone-200 pb-3">
        <div>
          <h2 class="text-sm font-extrabold text-stone-900 flex items-center gap-2">
            <i data-lucide="shopping-bag" class="w-4 h-4 text-haebah"></i> Keranjang Kasir
          </h2>
          <p class="text-[11px] text-stone-500">${totalQty} barang &bull; Tier <strong class="text-stone-800">${tierLabel(state.posTier)}</strong></p>
        </div>
        ${state.cart.length > 0 ? `
          <button data-clear-cart type="button" class="text-xs font-semibold text-red-600 hover:text-red-700 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-red-50">
            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> Kosongkan
          </button>
        ` : ''}
      </div>

      <!-- Cart Items -->
      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        ${state.cart.length === 0 ? `
          <div class="py-7 text-center text-stone-400">
            <i data-lucide="shopping-cart" class="w-8 h-8 mx-auto mb-2 opacity-45"></i>
            <div class="text-xs font-semibold">Keranjang masih kosong</div>
            <div class="text-[11px] mt-0.5">Ketuk +1 / +5 / +Kodi atau scan barcode produk</div>
          </div>
        ` : state.cart.map(item => `
          <div class="p-2.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <div class="text-xs font-bold text-stone-900 truncate">${escapeHtml(item.name)}</div>
              <div class="text-[11px] text-stone-500">${rp(item.unitPrice)} &times; ${item.qty} = <strong class="text-haebah">${rp(item.unitPrice * item.qty)}</strong></div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button data-cart-dec="${item.productId}" type="button" class="w-7 h-7 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-xs font-extrabold">-</button>
              <input data-cart-qty="${item.productId}" type="number" min="1" value="${item.qty}" class="w-11 h-7 text-center rounded-lg border border-stone-300 text-xs font-bold bg-white" />
              <button data-cart-inc="${item.productId}" type="button" class="w-7 h-7 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 text-xs font-extrabold">+</button>
              <button data-cart-del="${item.productId}" type="button" class="w-7 h-7 rounded-lg text-red-500 hover:bg-red-50 flex items-center justify-center"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Diskon & Voucher Section -->
      <div class="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
            <i data-lucide="ticket-percent" class="w-3.5 h-3.5 text-gold"></i> Diskon &amp; Voucher
          </span>
          <div class="inline-flex bg-white border border-stone-200 rounded-lg p-0.5 text-[10px] font-bold">
            <button data-disc-type="nominal" type="button" class="px-2 py-0.5 rounded ${state.posDiscountType === 'nominal' ? 'bg-haebah text-amber-100' : 'text-stone-600'}">Rp</button>
            <button data-disc-type="percent" type="button" class="px-2 py-0.5 rounded ${state.posDiscountType === 'percent' ? 'bg-haebah text-amber-100' : 'text-stone-600'}">%</button>
          </div>
        </div>
        <div class="flex items-center gap-1.5">
          <input id="${prefix === 'desk' ? 'posDiscInput' : 'posDiscInputMob'}" data-pos-disc type="number" min="0" value="${escapeHtml(state.posDiscountValue)}" placeholder="${state.posDiscountType === 'percent' ? 'Diskon % (0-100)' : 'Potongan Rp'}" class="flex-1 px-2.5 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold bg-white" />
          <button data-quick-disc="percent:5" type="button" class="px-2 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-amber-50 text-[10px] font-bold text-stone-700">5%</button>
          <button data-quick-disc="percent:10" type="button" class="px-2 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-amber-50 text-[10px] font-bold text-stone-700">10%</button>
          <button data-quick-disc="nominal:10000" type="button" class="px-2 py-1.5 rounded-lg bg-white border border-stone-200 hover:bg-amber-50 text-[10px] font-bold text-stone-700">10k</button>
        </div>
        <div class="flex items-center gap-1.5">
          <input data-voucher-input type="text" value="${escapeHtml(state.posVoucherCode)}" placeholder="Kode voucher (HAEBAH10 / RESELLER50)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-stone-300 text-[11px] font-mono uppercase bg-white" />
          ${state.posVoucherCode ? `
            <button data-clear-voucher type="button" class="px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-[10px] font-bold">Hapus</button>
          ` : `
            <button data-apply-voucher type="button" class="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[10px] font-bold">Pakai</button>
          `}
        </div>
        ${activeVoucher ? `<div class="text-[10px] font-semibold text-emerald-700 flex items-center gap-1"><i data-lucide="badge-percent" class="w-3 h-3"></i> Voucher ${activeVoucher.code} aktif (${activeVoucher.label})</div>` : ''}
        ${voucherNote ? `<div class="text-[10px] font-semibold text-amber-700">${escapeHtml(voucherNote)}</div>` : ''}
      </div>

      <!-- Customer, WA, Channel & Payment -->
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="block text-[11px] font-semibold text-stone-600 mb-1">Nama Pembeli / Reseller</label>
          <input data-pos-customer type="text" value="${escapeHtml(state.posCustomer)}" placeholder="Umum / Nama Reseller" class="w-full px-2.5 py-1.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-stone-600 mb-1">No. WhatsApp (Struk)</label>
          <input data-pos-phone type="tel" value="${escapeHtml(state.posCustomerPhone)}" placeholder="0812xxxxxxxx" class="w-full px-2.5 py-1.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-stone-600 mb-1">Channel Penjualan</label>
          <select data-pos-channel class="w-full px-2.5 py-1.5 rounded-xl border border-stone-300 text-xs bg-white">
            ${['Toko Offline', 'WhatsApp / Reseller', 'Grosir Kodian', 'Shopee / TikTok Shop'].map(ch => `
              <option value="${ch}" ${state.posChannel === ch ? 'selected' : ''}>${ch}</option>
            `).join('')}
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-stone-600 mb-1">Metode Bayar</label>
          <select data-pos-payment class="w-full px-2.5 py-1.5 rounded-xl border border-stone-300 text-xs bg-white">
            ${['Tunai', 'QRIS', 'Transfer Bank', 'COD Marketplace'].map(pm => `
              <option value="${pm}" ${state.posPayment === pm ? 'selected' : ''}>${pm}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <!-- Sale Payment Mode: Lunas vs Kasbon / Tempo -->
      <div class="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 border border-stone-200">
        <button data-sale-mode="paid" type="button" class="py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${state.posSaleMode === 'paid' ? 'bg-emerald-600 text-white shadow-sm' : 'text-stone-600 hover:bg-white'}">
          <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Bayar Lunas
        </button>
        <button data-sale-mode="credit" type="button" class="py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${state.posSaleMode === 'credit' ? 'bg-amber-600 text-white shadow-sm' : 'text-stone-600 hover:bg-white'}">
          <i data-lucide="clock" class="w-3.5 h-3.5"></i> Kasbon / Tempo
        </button>
      </div>

      <!-- Total & Payment Execution Card -->
      <div class="rounded-2xl bg-haebah-dark haebah-pattern text-white p-4 space-y-2 border border-amber-400/20">
        ${totalDiscount > 0 ? `
          <div class="flex items-center justify-between text-[11px] text-stone-300">
            <span>Subtotal (${totalQty} pcs)</span>
            <span>${rp(subtotal)}</span>
          </div>
          <div class="flex items-center justify-between text-[11px] text-emerald-300 font-semibold">
            <span>Diskon / Voucher</span>
            <span>- ${rp(totalDiscount)}</span>
          </div>
        ` : `
          <div class="flex items-center justify-between text-xs text-stone-300">
            <span>Total Tagihan (${totalQty} pcs)</span>
            <span class="px-2 py-0.5 rounded-full bg-white/10 text-amber-200 font-semibold">${tierLabel(state.posTier)}</span>
          </div>
        `}
        <div class="text-2xl font-extrabold text-amber-200 tracking-tight">${rp(grandTotal)}</div>

        ${state.posSaleMode === 'credit' ? `
          <div class="pt-2 border-t border-white/10 space-y-2">
            <div class="flex items-center gap-2">
              <span class="text-xs text-amber-200 shrink-0">DP / Muka:</span>
              <input id="${prefix === 'desk' ? 'posDpInput' : 'posDpInputMob'}" data-pos-dp type="number" min="0" value="${escapeHtml(state.posDpAmount)}" placeholder="0 (tanpa DP)" class="flex-1 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>
            <div class="grid grid-cols-3 gap-1.5">
              <button data-quick-dp="0" type="button" class="py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-semibold">Tanpa DP</button>
              <button data-quick-dp="half" type="button" class="py-1 rounded-lg bg-amber-500/30 hover:bg-amber-500/45 text-amber-100 text-[10px] font-bold">DP 50%</button>
              <input data-pos-due type="date" value="${escapeHtml(state.posDueDate)}" title="Jatuh Tempo" class="px-1.5 py-1 rounded-lg bg-white/10 border border-white/20 text-white text-[10px]" />
            </div>
            <div class="flex items-center justify-between text-xs pt-1">
              <span class="text-stone-300">Sisa Piutang (Kasbon):</span>
              <span class="font-extrabold text-amber-300 text-sm">${rp(remainingDue)}</span>
            </div>
          </div>
        ` : state.posPayment === 'Tunai' ? `
          <div class="pt-2 border-t border-white/10 space-y-2">
            <div class="flex items-center gap-2">
              <span class="text-xs text-stone-300 shrink-0">Uang Tunai:</span>
              <input id="${prefix === 'desk' ? 'posCashInput' : 'posCashInputMobile'}" data-pos-cash type="number" min="0" value="${escapeHtml(state.posCashInput)}" placeholder="0" class="flex-1 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>
            <div class="grid grid-cols-4 gap-1.5">
              <button data-quick-cash="exact" type="button" class="py-1.5 rounded-lg bg-amber-500/30 hover:bg-amber-500/45 text-amber-100 text-[11px] font-bold">Uang Pas</button>
              <button data-quick-cash="50000" type="button" class="py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold">50k</button>
              <button data-quick-cash="100000" type="button" class="py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold">100k</button>
              <button data-quick-cash="200000" type="button" class="py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold">200k</button>
            </div>
            <div class="flex items-center justify-between text-xs pt-1">
              <span class="text-stone-300">Kembalian:</span>
              <span class="font-extrabold text-emerald-300 text-sm">${rp(change)}</span>
            </div>
          </div>
        ` : `
          <div class="text-[11px] text-emerald-300 flex items-center gap-1.5 pt-1">
            <i data-lucide="check-circle" class="w-3.5 h-3.5"></i> Pembayaran non-tunai (${escapeHtml(state.posPayment)}) dicatat pas ke 1-102 Bank/QRIS.
          </div>
        `}
      </div>

      <button data-checkout-btn type="button" ${state.cart.length === 0 ? 'disabled' : ''} class="w-full py-3.5 rounded-xl ${state.posSaleMode === 'credit' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'} disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2">
        <i data-lucide="${state.posSaleMode === 'credit' ? 'clock' : 'check-check'}" class="w-4 h-4"></i>
        ${state.posSaleMode === 'credit' ? 'Simpan Nota Kasbon & Struk' : 'Proses Bayar & Cetak Struk'}
      </button>
    `;
  }

  function updateMobileCartUI() {
    const bar = document.getElementById('mobileFloatingCartBar');
    const drawer = document.getElementById('mobileCartDrawer');
    const drawerBody = document.getElementById('mobileCartDrawerBody');
    const { totalQty, grandTotal } = calcCartSummary();

    if (bar) {
      if (state.activeTab === 'pos' && totalQty > 0 && isAuthenticated) {
        bar.classList.remove('hidden');
        document.getElementById('mobileCartQtyBadge').textContent = totalQty;
        document.getElementById('mobileCartTierInfo').textContent = `Keranjang • ${totalQty} pcs • ${tierLabel(state.posTier)}`;
        document.getElementById('mobileCartTotalText').textContent = rp(grandTotal);
      } else {
        bar.classList.add('hidden');
      }
    }

    if (drawer && drawerBody && mobileCartOpen) {
      if (state.activeTab !== 'pos') {
        closeMobileCartDrawer();
      } else {
        drawerBody.innerHTML = renderCartInnerHtml('mob');
        bindCartControlEvents(drawerBody);
        if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [drawerBody] });
      }
    }
  }

  function openMobileCartDrawer() {
    mobileCartOpen = true;
    const drawer = document.getElementById('mobileCartDrawer');
    const drawerBody = document.getElementById('mobileCartDrawerBody');
    drawerBody.innerHTML = renderCartInnerHtml('mob');
    bindCartControlEvents(drawerBody);
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [drawer] });
  }

  function closeMobileCartDrawer() {
    mobileCartOpen = false;
    const drawer = document.getElementById('mobileCartDrawer');
    if (drawer) {
      drawer.classList.add('hidden');
      drawer.classList.remove('flex');
    }
  }

  function bindCartControlEvents(rootEl) {
    if (!rootEl) return;

    rootEl.querySelectorAll('[data-cart-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = state.cart.find(c => c.productId === btn.dataset.cartDec);
        if (!item) return;
        if (item.qty > 1) item.qty -= 1;
        else state.cart = state.cart.filter(c => c.productId !== item.productId);
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-cart-inc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = state.cart.find(c => c.productId === btn.dataset.cartInc);
        const prod = state.products.find(p => p.id === btn.dataset.cartInc);
        if (!item || !prod) return;
        if (item.qty + 1 > prod.stock) {
          showToast(`Stok maksimal ${prod.stock} pcs`, 'warning');
          return;
        }
        item.qty += 1;
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-cart-qty]').forEach(inp => {
      inp.addEventListener('change', e => {
        const val = Math.max(1, parseInt(e.target.value, 10) || 1);
        const item = state.cart.find(c => c.productId === inp.dataset.cartQty);
        const prod = state.products.find(p => p.id === inp.dataset.cartQty);
        if (!item || !prod) return;
        item.qty = Math.min(val, prod.stock);
        if (val > prod.stock) showToast(`Stok tersedia hanya ${prod.stock} pcs`, 'warning');
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-cart-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cart = state.cart.filter(c => c.productId !== btn.dataset.cartDel);
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-clear-cart]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cart = [];
        state.posCashInput = '';
        state.posDiscountValue = '';
        state.posVoucherCode = '';
        state.posDpAmount = '';
        saveState();
        closeMobileCartDrawer();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-disc-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posDiscountType = btn.dataset.discType;
        state.posDiscountValue = '';
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-pos-disc]').forEach(inp => {
      inp.addEventListener('input', e => {
        const activeId = inp.id;
        state.posDiscountValue = e.target.value;
        saveState();
        renderMainOnly();
        const fresh = document.getElementById(activeId);
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    });

    rootEl.querySelectorAll('[data-quick-disc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [t, v] = btn.dataset.quickDisc.split(':');
        state.posDiscountType = t;
        state.posDiscountValue = v;
        saveState();
        renderMainOnly();
        showToast(`Diskon ${t === 'percent' ? v + '%' : rp(v)} diterapkan`);
      });
    });

    rootEl.querySelectorAll('[data-voucher-input]').forEach(inp => {
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const code = inp.value.trim().toUpperCase();
          if (PROMO_VOUCHERS[code]) {
            state.posVoucherCode = code;
            saveState();
            renderMainOnly();
            showToast(`Voucher ${code} diterapkan!`);
          } else {
            showToast('Kode voucher tidak dikenal (Coba: HAEBAH10, RESELLER50, JUMATBERKAH)', 'warning');
          }
        }
      });
    });

    rootEl.querySelectorAll('[data-apply-voucher]').forEach(btn => {
      btn.addEventListener('click', () => {
        const inp = rootEl.querySelector('[data-voucher-input]');
        const code = (inp ? inp.value : '').trim().toUpperCase();
        if (!code) {
          showToast('Ketik kode voucher: HAEBAH10, RESELLER50, atau JUMATBERKAH', 'warning');
          return;
        }
        if (PROMO_VOUCHERS[code]) {
          state.posVoucherCode = code;
          saveState();
          renderMainOnly();
          showToast(`Voucher ${code} aktif!`);
        } else {
          showToast(`Kode "${code}" tidak valid! Coba: HAEBAH10 / RESELLER50 / JUMATBERKAH`, 'error');
        }
      });
    });

    rootEl.querySelectorAll('[data-clear-voucher]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posVoucherCode = '';
        saveState();
        renderMainOnly();
        showToast('Voucher dihapus');
      });
    });

    rootEl.querySelectorAll('[data-sale-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posSaleMode = btn.dataset.saleMode;
        if (state.posSaleMode === 'credit' && !state.posDueDate) {
          state.posDueDate = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10);
        }
        saveState();
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-pos-dp]').forEach(inp => {
      inp.addEventListener('input', e => {
        const activeId = inp.id;
        state.posDpAmount = e.target.value;
        renderMainOnly();
        const fresh = document.getElementById(activeId);
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    });

    rootEl.querySelectorAll('[data-quick-dp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const { grandTotal } = calcCartSummary();
        state.posDpAmount = btn.dataset.quickDp === 'half' ? String(Math.round(grandTotal / 2)) : '0';
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-pos-due]').forEach(inp => {
      inp.addEventListener('change', e => { state.posDueDate = e.target.value; saveState(); });
    });

    rootEl.querySelectorAll('[data-pos-channel]').forEach(sel => {
      sel.addEventListener('change', e => { state.posChannel = e.target.value; saveState(); });
    });

    rootEl.querySelectorAll('[data-pos-payment]').forEach(sel => {
      sel.addEventListener('change', e => { state.posPayment = e.target.value; saveState(); renderMainOnly(); });
    });

    rootEl.querySelectorAll('[data-pos-customer]').forEach(inp => {
      inp.addEventListener('input', e => { state.posCustomer = e.target.value; });
    });

    rootEl.querySelectorAll('[data-pos-phone]').forEach(inp => {
      inp.addEventListener('input', e => { state.posCustomerPhone = e.target.value; });
    });

    rootEl.querySelectorAll('[data-pos-cash]').forEach(inp => {
      inp.addEventListener('input', e => {
        const activeId = inp.id;
        state.posCashInput = e.target.value;
        renderMainOnly();
        const fresh = document.getElementById(activeId);
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    });

    rootEl.querySelectorAll('[data-quick-cash]').forEach(btn => {
      btn.addEventListener('click', () => {
        const { grandTotal } = calcCartSummary();
        state.posCashInput = btn.dataset.quickCash === 'exact' ? String(grandTotal) : btn.dataset.quickCash;
        renderMainOnly();
      });
    });

    rootEl.querySelectorAll('[data-checkout-btn]').forEach(btn => {
      btn.addEventListener('click', processCheckout);
    });
  }

  // =========================================================================
  // 6. VIEW: KASIR POS & HITUNG CEPAT (PREMIUM BOUTIQUE UX)
  // =========================================================================
  function renderPOSView() {
    const categories = ['Semua', ...Array.from(new Set(state.products.map(p => p.category)))];
    const filtered = state.products.filter(p => {
      const catOk = state.posCategory === 'Semua' || p.category === state.posCategory;
      const q = state.posSearch.trim().toLowerCase();
      const searchOk = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || String(p.barcode || '').toLowerCase().includes(q) || String(getProductPrice(p, state.posTier)).includes(q);
      return catOk && searchOk;
    });

    const todayOmzet = state.transactions.reduce((s, t) => s + t.total, 0);
    const totalPcsSold = state.transactions.reduce((s, t) => s + t.items.reduce((a, b) => a + b.qty, 0), 0);
    const lowStockCount = state.products.filter(p => p.stock <= p.minStock).length;

    return `
      <div class="space-y-4 view-enter">
        <!-- Quick Boutique Status Strip -->
        <div class="rounded-2xl bg-gradient-to-r from-[#271912] via-[#3B281E] to-[#4E3528] haebah-pattern text-white px-4 py-3.5 border border-amber-400/25 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl border border-amber-400/50 overflow-hidden shrink-0 shadow-md bg-[#1C1410]">
              <img src="./logo-icon-192.png" alt="HAEBAH" class="w-full h-full object-cover" />
            </div>
            <div class="min-w-0">
              <div class="text-[11px] text-amber-200/80 font-semibold uppercase tracking-wider">Shift Aktif • ${escapeHtml(state.role === 'owner' ? state.userName : state.staffName)}</div>
              <div class="text-sm sm:text-base font-extrabold text-white truncate">Omzet Tercatat: <span class="text-amber-300">${rp(todayOmzet)}</span> <span class="text-xs font-medium text-stone-300">(${state.transactions.length} nota • ${totalPcsSold} pcs)</span></div>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            ${lowStockCount > 0 ? `
              <button id="posLowStockJump" type="button" class="px-2.5 py-1.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-red-200 text-[11px] font-bold flex items-center gap-1.5 transition">
                <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i> ${lowStockCount} Stok Menipis
              </button>
            ` : ''}
            <div class="inline-flex bg-black/25 p-0.5 rounded-xl border border-white/10">
              <button data-pos-layout="grid" type="button" title="Tampilan Kartu Foto" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${state.posLayout === 'grid' ? 'bg-amber-400 text-stone-950' : 'text-stone-300 hover:text-white'}">
                <i data-lucide="layout-grid" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Kartu</span>
              </button>
              <button data-pos-layout="compact" type="button" title="Tampilan List Kompak" class="px-2.5 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${state.posLayout === 'compact' ? 'bg-amber-400 text-stone-950' : 'text-stone-300 hover:text-white'}">
                <i data-lucide="list" class="w-3.5 h-3.5"></i><span class="hidden sm:inline">Kompak</span>
              </button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <!-- Left: Product Catalog & Tier Selector -->
          <div class="xl:col-span-7 space-y-4">
            <!-- Tier Switcher + Search Bar -->
            <div class="card-surface p-4 space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div class="text-xs font-extrabold text-stone-500 uppercase tracking-wider">Tingkat Harga Kasir</div>
                  <div class="text-[11px] text-stone-500">Harga katalog &amp; keranjang otomatis menyesuaikan tier</div>
                </div>
                <div class="tier-switcher inline-flex p-1 rounded-xl w-full sm:w-auto">
                  <button data-set-tier="retail" type="button" class="tier-btn flex-1 sm:flex-none ${state.posTier === 'retail' ? 'active' : 'hover:bg-stone-200/50'} px-3.5 py-2 rounded-lg text-xs font-bold transition">Eceran</button>
                  <button data-set-tier="reseller" type="button" class="tier-btn flex-1 sm:flex-none ${state.posTier === 'reseller' ? 'active' : 'hover:bg-stone-200/50'} px-3.5 py-2 rounded-lg text-xs font-bold transition">Reseller</button>
                  <button data-set-tier="wholesale" type="button" class="tier-btn flex-1 sm:flex-none ${state.posTier === 'wholesale' ? 'active' : 'hover:bg-stone-200/50'} px-3.5 py-2 rounded-lg text-xs font-bold transition">Grosir</button>
                </div>
              </div>

              <div class="space-y-2.5">
                <div class="flex items-center gap-2">
                  <div class="relative flex-1">
                    <i data-lucide="search" class="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2"></i>
                    <input id="posSearchInput" type="text" value="${escapeHtml(state.posSearch)}" placeholder="Cari produk, harga, atau scan SKU + Enter..." class="w-full pl-10 pr-9 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
                    ${state.posSearch ? `<button id="clearPosSearchBtn" type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-stone-400 hover:text-stone-700"><i data-lucide="x" class="w-4 h-4"></i></button>` : ''}
                  </div>
                  <button id="openScannerBtn" type="button" title="Scan Barcode / QR Kamera" class="px-3.5 py-2.5 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-xs font-bold flex items-center gap-1.5 shrink-0 shadow-sm transition">
                    <i data-lucide="scan-barcode" class="w-4 h-4"></i>
                    <span class="hidden sm:inline">Scan</span>
                  </button>
                </div>
                <div class="flex sm:flex-wrap gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  ${categories.map(c => `
                    <button data-pos-cat="${escapeHtml(c)}" type="button" class="px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition shrink-0 ${state.posCategory === c ? 'bg-haebah text-amber-100 border-haebah shadow-sm' : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'}">${escapeHtml(c)}</button>
                  `).join('')}
                </div>
              </div>
            </div>

            <!-- Product Grid or Compact List -->
            ${filtered.length === 0 ? `
              <div class="card-surface p-10 text-center text-stone-500 text-sm">
                <i data-lucide="search-x" class="w-8 h-8 mx-auto mb-2 opacity-40"></i>
                Produk tidak ditemukan untuk pencarian "${escapeHtml(state.posSearch)}".
              </div>
            ` : state.posLayout === 'compact' ? `
              <div class="space-y-2">
                ${filtered.map(p => {
                  const price = getProductPrice(p, state.posTier);
                  const inCart = state.cart.find(c => c.productId === p.id);
                  const lowStock = p.stock <= p.minStock;
                  return `
                    <div class="card-surface product-card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${inCart ? 'ring-2 ring-amber-500/70 bg-amber-50/20' : ''}">
                      <div class="flex items-center gap-3 min-w-0">
                        ${renderProductVisual(p, 'thumb')}
                        <div class="min-w-0">
                          <div class="flex items-center gap-2">
                            <span class="text-sm font-bold text-stone-900 truncate">${escapeHtml(p.name)}</span>
                            ${inCart ? `<span class="px-1.5 py-0.5 rounded-full bg-amber-500 text-stone-950 text-[10px] font-extrabold shrink-0">x${inCart.qty}</span>` : ''}
                          </div>
                          <div class="flex items-center gap-2 text-[11px] text-stone-500 mt-0.5">
                            <span class="font-mono">${escapeHtml(p.sku)}</span>
                            <span>&bull;</span>
                            <span class="font-bold ${lowStock ? 'text-red-600' : 'text-stone-600'}">Stok: ${p.stock}</span>
                            <span>&bull;</span>
                            <span class="font-extrabold text-haebah text-xs">${rp(price)}</span>
                          </div>
                        </div>
                      </div>
                      <div class="grid grid-cols-3 gap-1.5 sm:w-48 shrink-0">
                        <button data-add-prod="${p.id}" data-add-qty="1" type="button" class="min-h-[36px] py-1.5 px-2 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-xs font-bold transition">+1</button>
                        <button data-add-prod="${p.id}" data-add-qty="5" type="button" class="min-h-[36px] py-1.5 px-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition">+5</button>
                        <button data-add-prod="${p.id}" data-add-qty="20" type="button" class="min-h-[36px] py-1.5 px-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-bold transition">+Kodi</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
                ${filtered.map(p => {
                  const price = getProductPrice(p, state.posTier);
                  const inCart = state.cart.find(c => c.productId === p.id);
                  const lowStock = p.stock <= p.minStock;
                  return `
                    <div class="card-surface product-card p-3 flex flex-col justify-between gap-2 relative ${inCart ? 'ring-2 ring-amber-500/80 bg-amber-50/20' : ''}">
                      ${inCart ? `<span class="absolute -top-2 -right-2 z-10 min-w-[26px] h-6 px-1.5 rounded-full bg-amber-500 text-stone-950 text-[11px] font-extrabold shadow-md flex items-center justify-center border-2 border-white">x${inCart.qty}</span>` : ''}
                      <div>
                        <div class="relative">
                          ${renderProductVisual(p, 'card')}
                          <span class="absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm ${lowStock ? 'bg-red-600 text-white' : 'bg-black/55 text-white backdrop-blur-sm'}">Stok ${p.stock}</span>
                        </div>
                        <div class="text-xs sm:text-sm font-bold text-stone-900 leading-snug line-clamp-2 min-h-[34px]">${escapeHtml(p.name)}</div>
                        <div class="text-[10px] text-stone-500 mt-0.5 truncate">${escapeHtml(p.category)}</div>
                      </div>
                      <div class="pt-1">
                        <div class="flex items-center justify-between gap-1 mb-2">
                          <span class="text-sm sm:text-base font-extrabold text-haebah">${rp(price)}</span>
                          <span class="text-[9px] font-bold px-1.5 py-0.5 rounded border ${tierBadgeClass(state.posTier)}">${tierLabel(state.posTier)}</span>
                        </div>
                        <div class="grid grid-cols-3 gap-1.5">
                          <button data-add-prod="${p.id}" data-add-qty="1" type="button" class="min-h-[36px] py-1.5 px-1 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-[11px] font-bold whitespace-nowrap active:scale-95 transition">+1</button>
                          <button data-add-prod="${p.id}" data-add-qty="5" type="button" class="min-h-[36px] py-1.5 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-bold whitespace-nowrap active:scale-95 transition">+5</button>
                          <button data-add-prod="${p.id}" data-add-qty="20" type="button" title="Tambah 1 Kodi (20 pcs)" class="min-h-[36px] py-1.5 px-1 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-[10px] sm:text-[11px] font-bold whitespace-nowrap active:scale-95 transition">+Kodi</button>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          <!-- Right: Active Cart & Quick Checkout (Desktop Split-Screen; Mobile uses Floating Bar + Drawer) -->
          <div id="desktopCartPanel" class="hidden xl:block xl:col-span-5 card-surface p-5 space-y-4 sticky top-20">
            ${renderCartInnerHtml('desk')}
          </div>
        </div>
      </div>
    `;
  }

  function bindPOSEvents() {
    const lowJump = document.getElementById('posLowStockJump');
    if (lowJump) {
      lowJump.addEventListener('click', () => {
        state.activeTab = 'stock_view';
        saveState();
        renderAll();
      });
    }

    document.querySelectorAll('[data-pos-layout]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posLayout = btn.dataset.posLayout;
        saveState();
        renderMainOnly();
      });
    });

    document.querySelectorAll('[data-set-tier]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newTier = btn.dataset.setTier;
        state.posTier = newTier;
        state.cart.forEach(item => {
          const prod = state.products.find(p => p.id === item.productId);
          if (prod) item.unitPrice = getProductPrice(prod, newTier);
        });
        saveState();
        renderAll();
        showToast(`Harga kasir beralih ke tier ${tierLabel(newTier)}`);
      });
    });

    const searchInput = document.getElementById('posSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', e => {
        state.posSearch = e.target.value;
        renderMainOnly();
        const fresh = document.getElementById('posSearchInput');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && state.posSearch.trim()) {
          e.preventDefault();
          const ok = addProductByCode(state.posSearch.trim());
          if (ok) {
            state.posSearch = '';
            renderMainOnly();
            const fresh = document.getElementById('posSearchInput');
            if (fresh) fresh.focus();
          }
        }
      });
    }

    const scanBtn = document.getElementById('openScannerBtn');
    if (scanBtn) scanBtn.addEventListener('click', openScannerModal);

    const clearSearch = document.getElementById('clearPosSearchBtn');
    if (clearSearch) {
      clearSearch.addEventListener('click', () => {
        state.posSearch = '';
        renderMainOnly();
      });
    }

    document.querySelectorAll('[data-pos-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posCategory = btn.dataset.posCat;
        renderMainOnly();
      });
    });

    document.querySelectorAll('[data-add-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prodId = btn.dataset.addProd;
        const addQty = Number(btn.dataset.addQty) || 1;
        const prod = state.products.find(p => p.id === prodId);
        addProductToCart(prod, addQty, false);
      });
    });

    bindCartControlEvents(document.getElementById('desktopCartPanel'));
  }

  function processCheckout() {
    if (state.cart.length === 0) return;
    const summary = calcCartSummary();
    const { subtotal, totalDiscount, activeVoucher, grandTotal, dpVal, remainingDue } = summary;
    const totalHpp = state.cart.reduce((s, i) => s + i.qty * i.hpp, 0);

    const isCredit = state.posSaleMode === 'credit';
    if (isCredit && !state.posCustomer.trim()) {
      showToast('Untuk transaksi Kasbon/Tempo, mohon isi Nama Pembeli / Reseller terlebih dahulu!', 'warning');
      return;
    }

    const cashReceived = isCredit
      ? dpVal
      : (state.posPayment === 'Tunai' ? (Number(state.posCashInput) || grandTotal) : grandTotal);

    if (!isCredit && state.posPayment === 'Tunai' && cashReceived < grandTotal) {
      showToast('Uang tunai kurang dari total tagihan!', 'error');
      return;
    }

    const now = new Date();
    const ymd = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
    const invId = `INV/HBH/${ymd}/${String(state.txCounter).padStart(4, '0')}`;
    state.txCounter += 1;

    const actor = state.role === 'owner' ? state.userName : state.staffName;
    const customer = state.posCustomer.trim() || (state.posTier === 'wholesale' ? 'Pelanggan Grosir' : state.posTier === 'reseller' ? 'Reseller Haebah' : 'Pembeli Umum');
    const customerPhone = state.posCustomerPhone.trim();

    const paidAmount = isCredit ? dpVal : grandTotal;
    const paymentStatus = remainingDue > 0 ? (paidAmount > 0 ? 'partial' : 'unpaid') : 'paid';

    const tx = {
      id: invId,
      date: now.toISOString(),
      tier: state.posTier,
      payment: state.posPayment,
      channel: state.posChannel,
      cashier: actor,
      customer: customer,
      customerPhone: customerPhone,
      items: JSON.parse(JSON.stringify(state.cart)),
      subtotal: subtotal,
      discountAmount: totalDiscount,
      voucherCode: activeVoucher ? activeVoucher.code : '',
      total: grandTotal,
      totalHpp: totalHpp,
      cashReceived: cashReceived,
      change: isCredit ? 0 : Math.max(0, cashReceived - grandTotal),
      paymentStatus: paymentStatus,
      paidAmount: paidAmount,
      remainingDue: remainingDue,
      dueDate: isCredit ? (state.posDueDate || '') : '',
      payments: paidAmount > 0
        ? [{ date: now.toISOString(), amount: paidAmount, method: state.posPayment, note: isCredit ? 'DP Awal Kasbon' : 'Bayar lunas', actor }]
        : []
    };

    tx.items.forEach(item => {
      const prod = state.products.find(p => p.id === item.productId);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - item.qty);
        state.stockLogs.unshift({
          id: 'STK-' + Date.now().toString().slice(-5),
          date: tx.date,
          sku: prod.sku,
          productName: prod.name,
          type: 'OUT',
          qty: item.qty,
          note: `Penjualan ${tierLabel(tx.tier)} ${invId}`,
          actor: actor
        });
      }
    });

    const cashAcc = tx.payment === 'Tunai' ? '1-101 Kas Toko' : '1-102 Bank / QRIS';
    const revAcc = tx.tier === 'retail' ? '4-101 Penjualan Eceran' : tx.tier === 'reseller' ? '4-102 Penjualan Reseller' : '4-103 Penjualan Grosir';

    state.journals.unshift({
      id: 'JRN-' + String(state.txCounter) + '-B',
      date: tx.date,
      ref: invId,
      desc: `Pengakuan HPP & Pengurangan Stok ${invId}`,
      debitAcc: '5-101 Harga Pokok Penjualan (HPP)',
      creditAcc: '1-201 Persediaan Barang Dagang',
      amount: totalHpp,
      actor: actor
    });
    if (totalDiscount > 0) {
      state.journals.unshift({
        id: 'JRN-' + String(state.txCounter) + '-D',
        date: tx.date,
        ref: invId,
        desc: `Diskon/Voucher ${activeVoucher ? activeVoucher.code + ' ' : ''}(${customer})`,
        debitAcc: '4-109 Potongan / Diskon Penjualan',
        creditAcc: revAcc,
        amount: totalDiscount,
        actor: actor
      });
    }
    if (remainingDue > 0) {
      state.journals.unshift({
        id: 'JRN-' + String(state.txCounter) + '-P',
        date: tx.date,
        ref: invId,
        desc: `Piutang / Kasbon ${tierLabel(tx.tier)} (${customer})`,
        debitAcc: '1-103 Piutang Usaha',
        creditAcc: revAcc,
        amount: remainingDue,
        actor: actor
      });
    }
    if (paidAmount > 0) {
      state.journals.unshift({
        id: 'JRN-' + String(state.txCounter) + '-A',
        date: tx.date,
        ref: invId,
        desc: `${remainingDue > 0 ? 'DP ' : ''}Penjualan ${tierLabel(tx.tier)} (${customer})`,
        debitAcc: cashAcc,
        creditAcc: revAcc,
        amount: paidAmount,
        actor: actor
      });
    }

    state.transactions.unshift(tx);
    state.cart = [];
    state.posCustomer = '';
    state.posCustomerPhone = '';
    state.posCashInput = '';
    state.posDiscountValue = '';
    state.posVoucherCode = '';
    state.posSaleMode = 'paid';
    state.posDpAmount = '';
    state.posDueDate = '';
    closeMobileCartDrawer();
    saveState();
    renderAll();
    showToast(isCredit
      ? `Nota Kasbon ${invId} dicatat! Sisa piutang ${rp(remainingDue)}`
      : `Transaksi ${invId} berhasil & masuk Jurnal ERP!`);
    openReceiptModal(tx);
  }

  // =========================================================================
  // 7. VIEW: REKAP PER HARGA (PRICE-BUCKET RECAP)
  // =========================================================================
  function buildPriceBuckets() {
    const map = {};
    state.transactions.forEach(tx => {
      if (state.recapFilterTier !== 'Semua' && tx.tier !== state.recapFilterTier) return;
      tx.items.forEach(item => {
        if (state.recapFilterCat !== 'Semua' && item.category !== state.recapFilterCat) return;
        const key = `${item.category}__${item.unitPrice}`;
        if (!map[key]) {
          map[key] = {
            category: item.category,
            unitPrice: item.unitPrice,
            qty: 0,
            subtotal: 0,
            variants: new Set(),
            tiers: new Set()
          };
        }
        map[key].qty += item.qty;
        map[key].subtotal += item.qty * item.unitPrice;
        map[key].variants.add(item.name);
        map[key].tiers.add(tierLabel(tx.tier));
      });
    });
    return Object.values(map).sort((a, b) => a.category.localeCompare(b.category) || b.unitPrice - a.unitPrice);
  }

  function renderPriceRecapView() {
    const categories = ['Semua', ...Array.from(new Set(state.products.map(p => p.category)))];
    const buckets = buildPriceBuckets();
    const totalQty = buckets.reduce((s, b) => s + b.qty, 0);
    const totalOmzet = buckets.reduce((s, b) => s + b.subtotal, 0);

    const counterMap = {};
    state.products.forEach(p => {
      const key = `${p.category}|${p.retail}`;
      if (!counterMap[key]) {
        counterMap[key] = { key, category: p.category, price: p.retail, variants: [] };
      }
      counterMap[key].variants.push(p.name);
    });
    const quickPriceCards = Object.values(counterMap).sort((a, b) => a.category.localeCompare(b.category) || b.price - a.price);

    let quickTotalQty = 0;
    let quickTotalRp = 0;
    quickPriceCards.forEach(c => {
      const q = Number(state.quickRecapCounts[c.key]) || 0;
      quickTotalQty += q;
      quickTotalRp += q * c.price;
    });

    return `
      <div class="space-y-5 view-enter">
        <div class="rounded-2xl bg-gradient-to-r from-[#271912] via-[#3B281E] to-[#5A3E2E] haebah-pattern text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-amber-400/20 shadow-md">
          <div>
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[11px] font-bold mb-2">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> SISTEM REKAP PER HARGA HAEBAH
            </div>
            <h2 class="text-lg font-extrabold text-amber-100">Rekap Cepat Berdasarkan Kelompok Harga Satuan</h2>
            <p class="text-xs text-stone-200 mt-1 max-w-2xl">
              Semua varian dengan harga sama (misalnya <strong>Peci Malaysia 25k + Peci Rajut 25k</strong>, atau <strong>Peci Bib Syeh 30k + Kopiah Albukhori 30k</strong>) otomatis digabung dan dihitung total jumlah barangnya per kelompok harga.
            </p>
          </div>
          <button id="exportPriceRecapBtn" type="button" class="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-extrabold flex items-center gap-2 shrink-0 transition">
            <i data-lucide="download" class="w-4 h-4"></i> Ekspor Rekap CSV
          </button>
        </div>

        <!-- SECTION A -->
        <div class="card-surface p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-stone-900">1. Rekap Otomatis dari Transaksi Kasir</h3>
              <p class="text-xs text-stone-500">Terhitung langsung dari seluruh nota kasir tanpa perlu hitung manual</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <select id="recapCatFilter" class="px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-white font-semibold">
                ${categories.map(c => `<option value="${escapeHtml(c)}" ${state.recapFilterCat === c ? 'selected' : ''}>Kategori: ${escapeHtml(c)}</option>`).join('')}
              </select>
              <select id="recapTierFilter" class="px-3 py-1.5 rounded-xl border border-stone-300 text-xs bg-white font-semibold">
                <option value="Semua" ${state.recapFilterTier === 'Semua' ? 'selected' : ''}>Semua Tier Harga</option>
                <option value="retail" ${state.recapFilterTier === 'retail' ? 'selected' : ''}>Hanya Eceran</option>
                <option value="reseller" ${state.recapFilterTier === 'reseller' ? 'selected' : ''}>Hanya Reseller</option>
                <option value="wholesale" ${state.recapFilterTier === 'wholesale' ? 'selected' : ''}>Hanya Grosir</option>
              </select>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 bg-stone-50">
                  <th class="py-2.5 px-3 font-bold">Kategori</th>
                  <th class="py-2.5 px-3 font-bold">Kelompok Harga</th>
                  <th class="py-2.5 px-3 font-bold">Varian Termasuk</th>
                  <th class="py-2.5 px-3 font-bold text-center">Jumlah Barang</th>
                  <th class="py-2.5 px-3 font-bold text-right">Total Omzet</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100 text-xs">
                ${buckets.length === 0 ? `
                  <tr><td colspan="5" class="py-8 text-center text-stone-400">Belum ada transaksi pada filter ini.</td></tr>
                ` : buckets.map(b => `
                  <tr class="hover:bg-amber-50/40">
                    <td class="py-3 px-3 font-semibold text-stone-800">${escapeHtml(b.category)}</td>
                    <td class="py-3 px-3">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-haebah text-amber-100 font-extrabold text-xs">${rp(b.unitPrice)}</span>
                    </td>
                    <td class="py-3 px-3 text-stone-600">
                      <div class="font-medium text-stone-800">${escapeHtml(Array.from(b.variants).join(', '))}</div>
                      <div class="text-[10px] text-stone-400 mt-0.5">Tier: ${escapeHtml(Array.from(b.tiers).join(', '))}</div>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <span class="inline-flex items-center justify-center min-w-[44px] px-2.5 py-1 rounded-full bg-amber-100 text-amber-950 font-extrabold">${b.qty} pcs</span>
                    </td>
                    <td class="py-3 px-3 text-right font-extrabold text-haebah">${rp(b.subtotal)}</td>
                  </tr>
                `).join('')}
              </tbody>
              <tfoot>
                <tr class="bg-stone-100 font-extrabold text-xs text-stone-900 border-t-2 border-stone-300">
                  <td colspan="3" class="py-3 px-3">TOTAL REKAP PER HARGA</td>
                  <td class="py-3 px-3 text-center">${totalQty} pcs</td>
                  <td class="py-3 px-3 text-right text-sm text-haebah">${rp(totalOmzet)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <!-- SECTION B -->
        <div class="card-surface p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-stone-900">2. Kalkulator Hitung &amp; Rekap Cepat per Harga (Input Kilat)</h3>
              <p class="text-xs text-stone-500">Cocok untuk rekap cepat akhir hari atau hitung borongan: cukup ketuk jumlah barang di setiap harga!</p>
            </div>
            <div class="flex items-center gap-2">
              <button id="resetQuickRecapBtn" type="button" class="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-semibold text-stone-700 hover:bg-stone-100">Reset Hitungan</button>
              <button id="commitQuickRecapBtn" type="button" ${quickTotalQty === 0 ? 'disabled' : ''} class="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white text-xs font-bold transition">Simpan ke Transaksi (${quickTotalQty} pcs)</button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${quickPriceCards.map(card => {
              const qty = Number(state.quickRecapCounts[card.key]) || 0;
              return `
                <div class="p-4 rounded-xl border transition ${qty > 0 ? 'border-amber-500 bg-amber-50/40' : 'border-stone-200 bg-stone-50/50'}">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-[11px] font-bold text-stone-500 uppercase">${escapeHtml(card.category)}</span>
                    <span class="text-sm font-extrabold text-haebah bg-white px-2.5 py-0.5 rounded-lg border border-stone-200">${rp(card.price)}</span>
                  </div>
                  <div class="text-[11px] text-stone-600 truncate mb-3" title="${escapeHtml(card.variants.join(', '))}">${escapeHtml(card.variants.join(' • '))}</div>
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1">
                      <button data-qr-adj="${escapeHtml(card.key)}" data-qr-delta="-1" type="button" class="w-8 h-8 rounded-lg bg-white border border-stone-300 hover:bg-stone-100 font-bold text-sm">-</button>
                      <input data-qr-input="${escapeHtml(card.key)}" type="number" min="0" value="${qty}" class="w-14 h-8 text-center rounded-lg border border-stone-300 font-extrabold text-sm bg-white" />
                      <button data-qr-adj="${escapeHtml(card.key)}" data-qr-delta="1" type="button" class="w-8 h-8 rounded-lg bg-haebah text-amber-100 hover:bg-haebah-dark font-bold text-sm">+</button>
                      <button data-qr-adj="${escapeHtml(card.key)}" data-qr-delta="10" type="button" class="px-2 h-8 rounded-lg bg-amber-100 text-amber-950 hover:bg-amber-200 font-bold text-xs">+10</button>
                    </div>
                    <div class="text-right">
                      <div class="text-[10px] text-stone-500">Subtotal</div>
                      <div class="text-xs font-extrabold text-stone-900">${rp(qty * card.price)}</div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="rounded-xl bg-haebah-dark text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div class="text-xs text-stone-300">Total Hitung Cepat: <strong class="text-white">${quickTotalQty} pcs</strong> dari kelompok harga terpilih</div>
            <div class="text-lg font-extrabold text-amber-300">${rp(quickTotalRp)}</div>
          </div>
        </div>
      </div>
    `;
  }

  function bindPriceRecapEvents() {
    const catSel = document.getElementById('recapCatFilter');
    if (catSel) catSel.addEventListener('change', e => { state.recapFilterCat = e.target.value; renderMainOnly(); });

    const tierSel = document.getElementById('recapTierFilter');
    if (tierSel) tierSel.addEventListener('change', e => { state.recapFilterTier = e.target.value; renderMainOnly(); });

    document.querySelectorAll('[data-qr-adj]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.qrAdj;
        const delta = Number(btn.dataset.qrDelta) || 0;
        state.quickRecapCounts[key] = Math.max(0, (Number(state.quickRecapCounts[key]) || 0) + delta);
        saveState();
        renderMainOnly();
      });
    });

    document.querySelectorAll('[data-qr-input]').forEach(inp => {
      inp.addEventListener('change', e => {
        state.quickRecapCounts[inp.dataset.qrInput] = Math.max(0, parseInt(e.target.value, 10) || 0);
        saveState();
        renderMainOnly();
      });
    });

    const resetBtn = document.getElementById('resetQuickRecapBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.quickRecapCounts = {};
        saveState();
        renderMainOnly();
        showToast('Kalkulator hitung cepat direset');
      });
    }

    const commitBtn = document.getElementById('commitQuickRecapBtn');
    if (commitBtn) {
      commitBtn.addEventListener('click', () => {
        const entries = Object.entries(state.quickRecapCounts).filter(([, q]) => Number(q) > 0);
        if (entries.length === 0) return;

        const items = [];
        entries.forEach(([key, q]) => {
          const [cat, priceStr] = key.split('|');
          const price = Number(priceStr);
          const matchingProd = state.products.find(p => p.category === cat && p.retail === price);
          const hpp = matchingProd ? matchingProd.hpp : Math.round(price * 0.55);
          items.push({
            productId: matchingProd ? matchingProd.id : 'quick_' + price,
            sku: matchingProd ? matchingProd.sku : 'HBH-QR-' + (price / 1000),
            name: `Rekap ${cat} Harga ${shortRp(price)}`,
            category: cat,
            qty: Number(q),
            unitPrice: price,
            hpp: hpp
          });
          if (matchingProd) matchingProd.stock = Math.max(0, matchingProd.stock - Number(q));
        });

        const total = items.reduce((s, i) => s + i.qty * i.unitPrice, 0);
        const totalHpp = items.reduce((s, i) => s + i.qty * i.hpp, 0);
        const now = new Date();
        const ymd = now.getFullYear().toString() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
        const invId = `INV/HBH/${ymd}/${String(state.txCounter).padStart(4, '0')}`;
        state.txCounter += 1;
        const actor = state.role === 'owner' ? state.userName : state.staffName;

        const tx = {
          id: invId,
          date: now.toISOString(),
          tier: 'retail',
          payment: 'Tunai',
          channel: 'Rekap Cepat Harga',
          cashier: actor,
          customer: 'Rekap Harian per Harga',
          items,
          total,
          totalHpp,
          cashReceived: total,
          change: 0
        };

        state.transactions.unshift(tx);
        state.journals.unshift(
          { id: 'JRN-QR-' + state.txCounter + '-A', date: tx.date, ref: invId, desc: `Rekap Cepat per Harga (${invId})`, debitAcc: '1-101 Kas Toko', creditAcc: '4-101 Penjualan Eceran', amount: total, actor },
          { id: 'JRN-QR-' + state.txCounter + '-B', date: tx.date, ref: invId, desc: `HPP Rekap Cepat (${invId})`, debitAcc: '5-101 Harga Pokok Penjualan (HPP)', creditAcc: '1-201 Persediaan Barang Dagang', amount: totalHpp, actor }
        );
        state.quickRecapCounts = {};
        saveState();
        renderMainOnly();
        showToast(`Rekap cepat tersimpan sebagai ${invId} & masuk Jurnal ERP!`);
      });
    }

    const exportBtn = document.getElementById('exportPriceRecapBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const buckets = buildPriceBuckets();
        exportCSV(
          'Haebah_Rekap_Per_Harga.csv',
          ['Kategori', 'Harga Satuan', 'Varian Produk', 'Jumlah Barang (Pcs)', 'Total Omzet (Rp)'],
          buckets.map(b => [b.category, b.unitPrice, Array.from(b.variants).join('; '), b.qty, b.subtotal])
        );
      });
    }
  }

  // =========================================================================
  // 7B. VIEW: PIUTANG & KASBON RESELLER / GROSIR
  // =========================================================================
  function renderDebtsView() {
    const creditTxs = state.transactions.filter(t =>
      t.paymentStatus !== 'paid' || (Array.isArray(t.payments) && t.payments.length > 1) || t.dueDate
    );
    const unpaidTxs = state.transactions.filter(t => (t.remainingDue || 0) > 0);
    const totalRemaining = unpaidTxs.reduce((s, t) => s + (t.remainingDue || 0), 0);
    const totalCollected = creditTxs.reduce((s, t) => s + (t.paidAmount || 0), 0);

    const visibleTxs = creditTxs.filter(t => {
      if (state.debtFilter === 'unpaid') return (t.remainingDue || 0) > 0;
      if (state.debtFilter === 'paid') return (t.remainingDue || 0) === 0;
      return true;
    });

    return `
      <div class="space-y-5 view-enter">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="card-surface p-4 border-l-4 border-l-amber-500">
            <div class="text-xs font-semibold text-stone-500">Total Piutang Belum Lunas</div>
            <div class="text-2xl font-extrabold text-amber-800 mt-1">${rp(totalRemaining)}</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Akun 1-103 Piutang Usaha</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-red-500">
            <div class="text-xs font-semibold text-stone-500">Nota Kasbon Aktif</div>
            <div class="text-2xl font-extrabold text-red-700 mt-1">${unpaidTxs.length} Nota</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Menunggu pelunasan / cicilan</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-emerald-600">
            <div class="text-xs font-semibold text-stone-500">Sudah Masuk (DP &amp; Cicilan)</div>
            <div class="text-2xl font-extrabold text-emerald-700 mt-1">${rp(totalCollected)}</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Otomatis tercatat ke Kas / Bank</div>
          </div>
        </div>

        <div class="card-surface p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="text-sm font-bold text-stone-900">Buku Piutang &amp; Kasbon Pelanggan / Reseller</h3>
              <p class="text-xs text-stone-500">Catat pembayaran DP/cicilan atau kirim pengingat tagihan sopan langsung ke WhatsApp.</p>
            </div>
            <div class="inline-flex bg-stone-100 p-1 rounded-xl border border-stone-200 self-start">
              <button data-debt-filter="unpaid" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${state.debtFilter === 'unpaid' ? 'bg-haebah text-amber-100' : 'text-stone-600'}">Belum Lunas (${unpaidTxs.length})</button>
              <button data-debt-filter="paid" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${state.debtFilter === 'paid' ? 'bg-haebah text-amber-100' : 'text-stone-600'}">Sudah Lunas</button>
              <button data-debt-filter="all" type="button" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${state.debtFilter === 'all' ? 'bg-haebah text-amber-100' : 'text-stone-600'}">Semua (${creditTxs.length})</button>
            </div>
          </div>

          ${visibleTxs.length === 0 ? `
            <div class="py-10 text-center text-stone-400 text-xs">
              <i data-lucide="wallet" class="w-9 h-9 mx-auto mb-2 opacity-40"></i>
              Tidak ada catatan piutang pada filter ini. Untuk membuat kasbon baru, pilih mode <strong>Kasbon / Tempo</strong> di Kasir POS.
            </div>
          ` : `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
              ${visibleTxs.map(tx => {
                const paid = tx.paidAmount || 0;
                const rem = tx.remainingDue || 0;
                const pct = tx.total > 0 ? Math.min(100, Math.round((paid / tx.total) * 100)) : 100;
                const isDone = rem <= 0;
                return `
                  <div class="p-4 rounded-2xl border ${isDone ? 'border-emerald-200 bg-emerald-50/30' : 'border-amber-300 bg-amber-50/25'} space-y-3">
                    <div class="flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="flex items-center gap-2 flex-wrap">
                          <span class="text-sm font-extrabold text-stone-900">${escapeHtml(tx.customer)}</span>
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-200 text-amber-950'}">${isDone ? 'LUNAS' : 'BELUM LUNAS'}</span>
                        </div>
                        <div class="text-[11px] font-mono text-stone-500 mt-0.5">${escapeHtml(tx.id)} &bull; ${fmtDateTime(tx.date)}</div>
                        ${tx.dueDate ? `<div class="text-[11px] font-semibold text-amber-800 mt-0.5">Jatuh Tempo: ${escapeHtml(tx.dueDate)}</div>` : ''}
                      </div>
                      <span class="px-2 py-0.5 rounded border text-[10px] font-bold shrink-0 ${tierBadgeClass(tx.tier)}">${tierLabel(tx.tier)}</span>
                    </div>

                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between text-xs">
                        <span class="text-stone-600">Terbayar: <strong class="text-emerald-700">${rp(paid)}</strong> / ${rp(tx.total)}</span>
                        <span class="font-extrabold ${isDone ? 'text-emerald-700' : 'text-red-700'}">${isDone ? '100% Lunas' : 'Sisa: ' + rp(rem)}</span>
                      </div>
                      <div class="w-full h-2 rounded-full bg-stone-200 overflow-hidden">
                        <div class="h-full rounded-full transition-all ${isDone ? 'bg-emerald-600' : 'bg-amber-500'}" style="width: ${pct}%"></div>
                      </div>
                    </div>

                    ${Array.isArray(tx.payments) && tx.payments.length > 0 ? `
                      <div class="text-[11px] text-stone-600 bg-white/80 rounded-xl p-2.5 border border-stone-200 space-y-1">
                        <div class="text-[10px] font-bold uppercase text-stone-400">Riwayat Pembayaran</div>
                        ${tx.payments.map(pm => `
                          <div class="flex items-center justify-between gap-2">
                            <span class="truncate">${fmtDateTime(pm.date)} &bull; ${escapeHtml(pm.method)} (${escapeHtml(pm.note || '-')})</span>
                            <strong class="text-emerald-700 shrink-0">+${rp(pm.amount)}</strong>
                          </div>
                        `).join('')}
                      </div>
                    ` : ''}

                    <div class="flex flex-wrap gap-2 pt-1">
                      ${!isDone ? `
                        <button data-open-pay-debt="${escapeHtml(tx.id)}" type="button" class="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition">
                          <i data-lucide="banknote" class="w-3.5 h-3.5"></i> Catat Bayar / Cicil
                        </button>
                        <button data-remind-wa="${escapeHtml(tx.id)}" type="button" class="py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition">
                          <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> Tagih WA
                        </button>
                      ` : ''}
                      <button data-debt-receipt="${escapeHtml(tx.id)}" type="button" class="py-2 px-3 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 text-xs font-semibold flex items-center justify-center gap-1.5">
                        <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Struk
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function bindDebtsEvents() {
    document.querySelectorAll('[data-debt-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.debtFilter = btn.dataset.debtFilter;
        renderMainOnly();
      });
    });

    document.querySelectorAll('[data-open-pay-debt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tx = state.transactions.find(t => t.id === btn.dataset.openPayDebt);
        if (tx) openPayDebtModal(tx);
      });
    });

    document.querySelectorAll('[data-remind-wa]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tx = state.transactions.find(t => t.id === btn.dataset.remindWa);
        if (!tx) return;
        openWhatsApp(tx.customerPhone || '', buildWaDebtReminderText(tx));
      });
    });

    document.querySelectorAll('[data-debt-receipt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tx = state.transactions.find(t => t.id === btn.dataset.debtReceipt);
        if (tx) openReceiptModal(tx);
      });
    });
  }

  // =========================================================================
  // 8. VIEW: RIWAYAT TRANSAKSI & SHIFT KASIR
  // =========================================================================
  function renderHistoryView() {
    const isOwner = state.role === 'owner';
    let tunaiTotal = 0;
    let nonTunaiTotal = 0;
    state.transactions.forEach(t => {
      const pays = Array.isArray(t.payments) && t.payments.length > 0
        ? t.payments
        : [{ method: t.payment, amount: t.paidAmount != null ? t.paidAmount : t.total }];
      pays.forEach(p => {
        if (p.method === 'Tunai') tunaiTotal += Number(p.amount) || 0;
        else nonTunaiTotal += Number(p.amount) || 0;
      });
    });
    const totalPcs = state.transactions.reduce((s, t) => s + t.items.reduce((a, b) => a + b.qty, 0), 0);

    return `
      <div class="space-y-5 view-enter">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="card-surface p-4 border-l-4 border-l-[#3B281E]">
            <div class="text-xs font-semibold text-stone-500">Total Setoran Tunai (Laci Kasir)</div>
            <div class="text-xl font-extrabold text-haebah mt-1">${rp(tunaiTotal)}</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Masuk akun 1-101 Kas Toko</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-blue-600">
            <div class="text-xs font-semibold text-stone-500">Total Non-Tunai (QRIS / Transfer / COD)</div>
            <div class="text-xl font-extrabold text-blue-700 mt-1">${rp(nonTunaiTotal)}</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Masuk akun 1-102 Bank / QRIS</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-emerald-600">
            <div class="text-xs font-semibold text-stone-500">Total Nota &amp; Barang Keluar</div>
            <div class="text-xl font-extrabold text-emerald-700 mt-1">${state.transactions.length} Nota &bull; ${totalPcs} pcs</div>
            <div class="text-[11px] text-stone-500 mt-0.5">Terverifikasi sistem audit shift</div>
          </div>
        </div>

        <div class="card-surface p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 class="text-sm font-bold text-stone-900">Daftar Transaksi Penjualan</h3>
              <p class="text-xs text-stone-500">${isOwner ? 'Owner dapat mencetak ulang struk atau mengekspor seluruh riwayat.' : 'Karyawan hanya dapat melihat dan mencetak ulang struk (hapus nota dikunci demi keamanan audit).'}</p>
            </div>
            <button id="exportTxCsvBtn" type="button" class="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 flex items-center gap-1.5 self-start">
              <i data-lucide="download" class="w-3.5 h-3.5"></i> Ekspor CSV
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 bg-stone-50">
                  <th class="py-2.5 px-3">No. Invoice &amp; Waktu</th>
                  <th class="py-2.5 px-3">Pembeli / Channel</th>
                  <th class="py-2.5 px-3">Tier &amp; Bayar</th>
                  <th class="py-2.5 px-3">Kasir</th>
                  <th class="py-2.5 px-3 text-right">Total</th>
                  ${isOwner ? '<th class="py-2.5 px-3 text-right">Laba Kotor</th>' : ''}
                  <th class="py-2.5 px-3 text-center">Struk</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100 text-xs">
                ${state.transactions.map(tx => `
                  <tr class="hover:bg-stone-50">
                    <td class="py-3 px-3">
                      <div class="font-mono font-bold text-stone-900">${escapeHtml(tx.id)}</div>
                      <div class="text-[11px] text-stone-500">${fmtDateTime(tx.date)}</div>
                    </td>
                    <td class="py-3 px-3">
                      <div class="font-semibold text-stone-800">${escapeHtml(tx.customer)}</div>
                      <div class="text-[11px] text-stone-500">${escapeHtml(tx.channel)} (${tx.items.reduce((a, b) => a + b.qty, 0)} pcs)</div>
                    </td>
                    <td class="py-3 px-3">
                      <span class="inline-block px-2 py-0.5 rounded border text-[10px] font-bold ${tierBadgeClass(tx.tier)}">${tierLabel(tx.tier)}</span>
                      <span class="inline-block ml-1 px-1.5 py-0.5 rounded text-[10px] font-bold ${(tx.remainingDue || 0) > 0 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}">${(tx.remainingDue || 0) > 0 ? 'Kasbon' : 'Lunas'}</span>
                      <div class="text-[11px] text-stone-600 mt-0.5">${escapeHtml(tx.payment)}${(tx.remainingDue || 0) > 0 ? ` • Sisa ${rp(tx.remainingDue)}` : ''}</div>
                    </td>
                    <td class="py-3 px-3 text-stone-700">${escapeHtml(tx.cashier)}</td>
                    <td class="py-3 px-3 text-right">
                      <div class="font-extrabold text-haebah">${rp(tx.total)}</div>
                      ${(tx.discountAmount || 0) > 0 ? `<div class="text-[10px] text-emerald-700">Diskon -${rp(tx.discountAmount)}</div>` : ''}
                    </td>
                    ${isOwner ? `<td class="py-3 px-3 text-right font-bold text-emerald-700">${rp(tx.total - tx.totalHpp)}</td>` : ''}
                    <td class="py-3 px-3 text-center">
                      <div class="inline-flex gap-1">
                        <button data-view-receipt="${escapeHtml(tx.id)}" type="button" class="px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-800 font-semibold text-[11px] inline-flex items-center gap-1">
                          <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Struk
                        </button>
                        <button data-wa-receipt="${escapeHtml(tx.id)}" type="button" title="Kirim Struk ke WhatsApp" class="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 inline-flex items-center">
                          <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function bindHistoryEvents() {
    document.querySelectorAll('[data-view-receipt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tx = state.transactions.find(t => t.id === btn.dataset.viewReceipt);
        if (tx) openReceiptModal(tx);
      });
    });

    document.querySelectorAll('[data-wa-receipt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tx = state.transactions.find(t => t.id === btn.dataset.waReceipt);
        if (tx) openWhatsApp(tx.customerPhone || '', buildWaReceiptText(tx));
      });
    });

    const expBtn = document.getElementById('exportTxCsvBtn');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        exportCSV(
          'Haebah_Riwayat_Transaksi.csv',
          ['Invoice', 'Tanggal', 'Customer', 'Channel', 'Tier', 'Metode Bayar', 'Kasir', 'Total Omzet'],
          state.transactions.map(t => [t.id, fmtDateTime(t.date), t.customer, t.channel, tierLabel(t.tier), t.payment, t.cashier, t.total])
        );
      });
    }
  }

  // =========================================================================
  // 9. VIEW: STOK & BUKU BARANG KELUAR/MASUK
  // =========================================================================
  function renderStockView() {
    const isOwner = state.role === 'owner';
    const lowStockItems = state.products.filter(p => p.stock <= p.minStock);
    const totalStockPcs = state.products.reduce((s, p) => s + p.stock, 0);
    const totalInventoryVal = state.products.reduce((s, p) => s + p.stock * p.hpp, 0);

    return `
      <div class="space-y-5 view-enter">
        ${lowStockItems.length > 0 ? `
          <div class="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-start gap-3">
              <i data-lucide="alert-triangle" class="w-5 h-5 text-amber-600 shrink-0 mt-0.5"></i>
              <div>
                <div class="text-xs font-bold text-amber-950">Peringatan Reorder Point (ROP) — ${lowStockItems.length} Produk Stok Menipis!</div>
                <div class="text-xs text-amber-800 mt-0.5">${lowStockItems.map(i => `${i.name} (sisa ${i.stock})`).join(' &bull; ')}</div>
              </div>
            </div>
            ${isOwner ? `<button id="openStockModalFromAlert" type="button" class="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shrink-0">Restock Sekarang</button>` : ''}
          </div>
        ` : ''}

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="card-surface p-4">
            <div class="text-xs font-semibold text-stone-500">Total SKU Aktif</div>
            <div class="text-xl font-extrabold text-stone-900 mt-1">${state.products.length} Varian</div>
          </div>
          <div class="card-surface p-4">
            <div class="text-xs font-semibold text-stone-500">Total Stok Fisik Toko</div>
            <div class="text-xl font-extrabold text-haebah mt-1">${totalStockPcs.toLocaleString('id-ID')} pcs</div>
          </div>
          <div class="card-surface p-4">
            <div class="text-xs font-semibold text-stone-500">${isOwner ? 'Nilai Aset Persediaan (HPP)' : 'Status Keamanan Stok'}</div>
            <div class="text-xl font-extrabold ${isOwner ? 'text-emerald-700' : 'text-amber-700'} mt-1">${isOwner ? rp(totalInventoryVal) : (lowStockItems.length === 0 ? 'Aman Semua' : lowStockItems.length + ' Perlu Restock')}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-7 card-surface p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-stone-900">Posisi Stok Real-Time</h3>
              ${isOwner ? `<button id="openStockModalBtn" type="button" class="px-3 py-1.5 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-xs font-bold flex items-center gap-1.5"><i data-lucide="plus" class="w-3.5 h-3.5"></i> Restock / Mutasi</button>` : ''}
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse text-xs">
                <thead>
                  <tr class="border-b border-stone-200 text-[11px] uppercase text-stone-500 bg-stone-50">
                    <th class="py-2 px-2.5">Produk</th>
                    <th class="py-2 px-2.5 text-center">Stok</th>
                    <th class="py-2 px-2.5 text-center">Min</th>
                    <th class="py-2 px-2.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-100">
                  ${state.products.map(p => {
                    const low = p.stock <= p.minStock;
                    return `
                      <tr class="hover:bg-stone-50">
                        <td class="py-2.5 px-2.5">
                          <div class="flex items-center gap-2.5">
                            ${renderProductVisual(p, 'thumb')}
                            <div class="min-w-0">
                              <div class="font-bold text-stone-900 truncate">${escapeHtml(p.name)}</div>
                              <div class="text-[10px] font-mono text-stone-400">${escapeHtml(p.sku)} &bull; ${escapeHtml(p.category)}</div>
                            </div>
                          </div>
                        </td>
                        <td class="py-2.5 px-2.5 text-center font-extrabold text-stone-900">${p.stock}</td>
                        <td class="py-2.5 px-2.5 text-center text-stone-500">${p.minStock}</td>
                        <td class="py-2.5 px-2.5 text-center">
                          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${low ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}">${low ? 'Menipis' : 'Aman'}</span>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="lg:col-span-5 card-surface p-5 space-y-3">
            <h3 class="text-sm font-bold text-stone-900">Buku Barang Keluar / Masuk</h3>
            <div class="space-y-2.5 max-h-[440px] overflow-y-auto pr-1">
              ${state.stockLogs.map(log => `
                <div class="p-3 rounded-xl border border-stone-200 bg-stone-50/70 flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="px-1.5 py-0.5 rounded text-[10px] font-extrabold ${log.type === 'IN' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}">${log.type === 'IN' ? 'MASUK' : 'KELUAR'}</span>
                      <span class="text-xs font-bold text-stone-900 truncate">${escapeHtml(log.productName)}</span>
                    </div>
                    <div class="text-[11px] text-stone-600 mt-1">${escapeHtml(log.note)}</div>
                    <div class="text-[10px] text-stone-400 mt-0.5">${fmtDateTime(log.date)} &bull; ${escapeHtml(log.actor)}</div>
                  </div>
                  <div class="font-extrabold text-sm shrink-0 ${log.type === 'IN' ? 'text-emerald-700' : 'text-red-700'}">${log.type === 'IN' ? '+' : '-'}${log.qty}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindStockEvents() {
    [document.getElementById('openStockModalBtn'), document.getElementById('openStockModalFromAlert')]
      .forEach(b => { if (b) b.addEventListener('click', openStockModal); });
  }

  // =========================================================================
  // 10. VIEW: DASHBOARD EKSEKUTIF (OWNER ONLY — THEME-AWARE CHARTS)
  // =========================================================================
  function renderDashboardView() {
    const totalOmzet = state.transactions.reduce((s, t) => s + t.total, 0);
    const totalHpp = state.transactions.reduce((s, t) => s + t.totalHpp, 0);
    const grossProfit = totalOmzet - totalHpp;
    const totalExp = state.expenses.reduce((s, e) => s + e.amount, 0);
    const netProfit = grossProfit - totalExp;
    const marginPct = totalOmzet > 0 ? ((grossProfit / totalOmzet) * 100).toFixed(1) : '0.0';
    const totalPcs = state.transactions.reduce((s, t) => s + t.items.reduce((a, b) => a + b.qty, 0), 0);

    const retailOmzet = state.transactions.filter(t => t.tier === 'retail').reduce((s, t) => s + t.total, 0);
    const resellerOmzet = state.transactions.filter(t => t.tier === 'reseller').reduce((s, t) => s + t.total, 0);
    const wholesaleOmzet = state.transactions.filter(t => t.tier === 'wholesale').reduce((s, t) => s + t.total, 0);

    return `
      <div class="space-y-5 view-enter">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="card-surface p-4 border-l-4 border-l-[#3B281E]">
            <div class="text-xs font-semibold text-stone-500">Total Omzet Penjualan</div>
            <div class="text-2xl font-extrabold text-haebah mt-1">${rp(totalOmzet)}</div>
            <div class="text-[11px] text-stone-500 mt-1">${state.transactions.length} transaksi &bull; ${totalPcs} pcs terjual</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-emerald-600">
            <div class="text-xs font-semibold text-stone-500">Laba Kotor (Gross Profit)</div>
            <div class="text-2xl font-extrabold text-emerald-700 mt-1">${rp(grossProfit)}</div>
            <div class="text-[11px] text-emerald-700 font-semibold mt-1">Margin Kotor: ${marginPct}%</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-amber-500">
            <div class="text-xs font-semibold text-stone-500">Laba Bersih (Setelah Beban)</div>
            <div class="text-2xl font-extrabold ${netProfit >= 0 ? 'text-stone-900' : 'text-red-600'} mt-1">${rp(netProfit)}</div>
            <div class="text-[11px] text-stone-500 mt-1">Beban Operasional: ${rp(totalExp)}</div>
          </div>
          <div class="card-surface p-4 border-l-4 border-l-blue-600">
            <div class="text-xs font-semibold text-stone-500">Estimasi PPh Final UMKM (0,5%)</div>
            <div class="text-2xl font-extrabold text-blue-700 mt-1">${rp(totalOmzet * 0.005)}</div>
            <div class="text-[11px] text-stone-500 mt-1">Sesuai PP No. 55 Tahun 2022</div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="card-surface p-4 flex items-center justify-between">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900">ECERAN</span>
              <div class="text-lg font-extrabold text-stone-900 mt-1">${rp(retailOmzet)}</div>
            </div>
            <div class="text-xs font-bold text-stone-500">${totalOmzet > 0 ? Math.round((retailOmzet / totalOmzet) * 100) : 0}%</div>
          </div>
          <div class="card-surface p-4 flex items-center justify-between">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">RESELLER</span>
              <div class="text-lg font-extrabold text-stone-900 mt-1">${rp(resellerOmzet)}</div>
            </div>
            <div class="text-xs font-bold text-stone-500">${totalOmzet > 0 ? Math.round((resellerOmzet / totalOmzet) * 100) : 0}%</div>
          </div>
          <div class="card-surface p-4 flex items-center justify-between">
            <div>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">GROSIR / KODIAN</span>
              <div class="text-lg font-extrabold text-stone-900 mt-1">${rp(wholesaleOmzet)}</div>
            </div>
            <div class="text-xs font-bold text-stone-500">${totalOmzet > 0 ? Math.round((wholesaleOmzet / totalOmzet) * 100) : 0}%</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-7 card-surface p-5">
            <h3 class="text-sm font-bold text-stone-900 mb-3">Omzet per Kategori Busana</h3>
            <div class="relative h-64">
              <canvas id="catChart"></canvas>
            </div>
          </div>
          <div class="lg:col-span-5 card-surface p-5">
            <h3 class="text-sm font-bold text-stone-900 mb-3">Komposisi Penjualan per Tier Harga</h3>
            <div class="relative h-64">
              <canvas id="tierChart"></canvas>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindDashboardCharts() {
    const isDark = state.theme === 'dark';
    const textColor = isDark ? '#D4C5B7' : '#57534E';
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';

    const catTotals = {};
    state.transactions.forEach(tx => {
      tx.items.forEach(i => {
        catTotals[i.category] = (catTotals[i.category] || 0) + i.qty * i.unitPrice;
      });
    });

    const catCtx = document.getElementById('catChart');
    if (catCtx && typeof Chart !== 'undefined') {
      activeCharts.push(new Chart(catCtx, {
        type: 'bar',
        data: {
          labels: Object.keys(catTotals),
          datasets: [{
            label: 'Omzet (Rp)',
            data: Object.values(catTotals),
            backgroundColor: [isDark ? '#D4A85E' : '#3B281E', '#C89D54', '#059669', '#2563EB'],
            borderRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: textColor }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { color: textColor, callback: v => shortRp(v) }, grid: { color: gridColor } }
          }
        }
      }));
    }

    const tierCtx = document.getElementById('tierChart');
    if (tierCtx && typeof Chart !== 'undefined') {
      const r = state.transactions.filter(t => t.tier === 'retail').reduce((s, t) => s + t.total, 0);
      const rs = state.transactions.filter(t => t.tier === 'reseller').reduce((s, t) => s + t.total, 0);
      const w = state.transactions.filter(t => t.tier === 'wholesale').reduce((s, t) => s + t.total, 0);
      activeCharts.push(new Chart(tierCtx, {
        type: 'doughnut',
        data: {
          labels: ['Eceran', 'Reseller', 'Grosir'],
          datasets: [{
            data: [r, rs, w],
            backgroundColor: ['#C89D54', '#2563EB', '#059669'],
            borderWidth: 2,
            borderColor: isDark ? '#1E1511' : '#FFFFFF'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: textColor } } }
        }
      }));
    }
  }

  // =========================================================================
  // 11. VIEW: MASTER PRODUK & 3 TIER HARGA (OWNER ONLY — WITH PHOTOS)
  // =========================================================================
  function renderProductsView() {
    return `
      <div class="card-surface p-5 space-y-4 view-enter">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 class="text-sm font-bold text-stone-900">Master Produk, Foto, HPP &amp; 3 Tingkat Harga</h3>
            <p class="text-xs text-stone-500">Hanya Owner yang dapat mengupload foto produk, melihat HPP/Modal, dan mengatur harga Eceran, Reseller, &amp; Grosir.</p>
          </div>
          <button id="addNewProductBtn" type="button" class="px-4 py-2.5 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-xs font-bold flex items-center gap-1.5 self-start shadow-sm">
            <i data-lucide="plus" class="w-4 h-4"></i> Tambah Produk
          </button>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500 bg-stone-50">
                <th class="py-2.5 px-3">Produk &amp; SKU</th>
                <th class="py-2.5 px-3 text-right">HPP (Modal)</th>
                <th class="py-2.5 px-3 text-right text-amber-800">Eceran</th>
                <th class="py-2.5 px-3 text-right text-blue-800">Reseller</th>
                <th class="py-2.5 px-3 text-right text-emerald-800">Grosir</th>
                <th class="py-2.5 px-3 text-center">Stok</th>
                <th class="py-2.5 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-100">
              ${state.products.map(p => `
                <tr class="hover:bg-stone-50">
                  <td class="py-3 px-3">
                    <div class="flex items-center gap-3">
                      ${renderProductVisual(p, 'thumb')}
                      <div class="min-w-0">
                        <div class="font-bold text-stone-900">${escapeHtml(p.name)}</div>
                        <div class="text-[10px] font-mono text-stone-400">${escapeHtml(p.sku)} &bull; ${escapeHtml(p.category)}${p.image ? ' • 📷 Foto Custom' : ''}</div>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-3 text-right font-medium text-stone-600">${rp(p.hpp)}</td>
                  <td class="py-3 px-3 text-right font-bold text-amber-900">${rp(p.retail)}</td>
                  <td class="py-3 px-3 text-right font-bold text-blue-800">${rp(p.reseller)}</td>
                  <td class="py-3 px-3 text-right font-bold text-emerald-800">${rp(p.wholesale)}</td>
                  <td class="py-3 px-3 text-center font-bold">${p.stock}</td>
                  <td class="py-3 px-3 text-center">
                    <div class="inline-flex gap-1">
                      <button data-edit-prod="${p.id}" type="button" class="p-2 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-700" title="Edit Produk & Foto"><i data-lucide="pencil" class="w-3.5 h-3.5"></i></button>
                      <button data-del-prod="${p.id}" type="button" class="p-2 rounded-lg bg-stone-100 hover:bg-red-100 text-red-600" title="Hapus Produk"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function bindProductsEvents() {
    const addBtn = document.getElementById('addNewProductBtn');
    if (addBtn) addBtn.addEventListener('click', () => openProductModal(null));

    document.querySelectorAll('[data-edit-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prod = state.products.find(p => p.id === btn.dataset.editProd);
        if (prod) openProductModal(prod);
      });
    });

    document.querySelectorAll('[data-del-prod]').forEach(btn => {
      btn.addEventListener('click', () => {
        const prod = state.products.find(p => p.id === btn.dataset.delProd);
        if (!prod) return;
        state.products = state.products.filter(p => p.id !== prod.id);
        state.cart = state.cart.filter(c => c.productId !== prod.id);
        saveState();
        renderMainOnly();
        showToast(`Produk "${prod.name}" dihapus dari master`);
      });
    });
  }

  // =========================================================================
  // 12. VIEW: ERP AKUNTANSI PSAK EMKM (OWNER ONLY)
  // =========================================================================
  function renderAccountingView() {
    const revRetail = state.transactions.filter(t => t.tier === 'retail').reduce((s, t) => s + (t.subtotal || t.total), 0);
    const revReseller = state.transactions.filter(t => t.tier === 'reseller').reduce((s, t) => s + (t.subtotal || t.total), 0);
    const revWholesale = state.transactions.filter(t => t.tier === 'wholesale').reduce((s, t) => s + (t.subtotal || t.total), 0);
    const totalDiscounts = state.transactions.reduce((s, t) => s + (t.discountAmount || 0), 0);
    const totalRev = revRetail + revReseller + revWholesale - totalDiscounts;
    const totalHpp = state.transactions.reduce((s, t) => s + t.totalHpp, 0);
    const grossProfit = totalRev - totalHpp;
    const totalExp = state.expenses.reduce((s, e) => s + e.amount, 0);
    const netProfit = grossProfit - totalExp;
    const pphUmkm = totalRev * 0.005;

    let cashSales = 0;
    let bankSales = 0;
    state.transactions.forEach(t => {
      const pays = Array.isArray(t.payments) && t.payments.length > 0
        ? t.payments
        : [{ method: t.payment, amount: t.paidAmount != null ? t.paidAmount : t.total }];
      pays.forEach(p => {
        if (p.method === 'Tunai') cashSales += Number(p.amount) || 0;
        else bankSales += Number(p.amount) || 0;
      });
    });
    const totalPiutang = state.transactions.reduce((s, t) => s + (t.remainingDue || 0), 0);
    const cashExp = state.expenses.filter(e => e.source.startsWith('1-101')).reduce((s, e) => s + e.amount, 0);
    const bankExp = state.expenses.filter(e => e.source.startsWith('1-102')).reduce((s, e) => s + e.amount, 0);
    const kasAkhir = 2500000 + cashSales - cashExp;
    const bankAkhir = 4000000 + bankSales - bankExp;
    const persediaanVal = state.products.reduce((s, p) => s + p.stock * p.hpp, 0);
    const totalAset = kasAkhir + bankAkhir + totalPiutang + persediaanVal;

    return `
      <div class="space-y-5 view-enter">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2 text-xs text-stone-600">
            <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">PSAK EMKM / IFRS for SMEs</span>
            <span>Jurnal Double-Entry otomatis setiap transaksi</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button id="openExpenseModalBtn" type="button" class="px-3.5 py-2 rounded-xl bg-haebah hover:bg-haebah-dark text-amber-100 text-xs font-bold flex items-center gap-1.5">
              <i data-lucide="plus-circle" class="w-3.5 h-3.5"></i> Catat Beban Operasional
            </button>
            <button id="exportJournalCsvBtn" type="button" class="px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 flex items-center gap-1.5">
              <i data-lucide="download" class="w-3.5 h-3.5"></i> Ekspor Jurnal CSV
            </button>
            <button id="resetDemoDataBtn" type="button" class="px-3.5 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700 flex items-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i> Reset Data Demo
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div class="card-surface p-5 space-y-3">
            <div class="border-b border-stone-200 pb-2.5">
              <h3 class="text-sm font-bold text-stone-900">Laporan Laba Rugi (PSAK EMKM)</h3>
              <p class="text-[11px] text-stone-500">HAEBAH OFFICIAL STORE &bull; Periode Berjalan</p>
            </div>
            <div class="space-y-1.5 text-xs">
              <div class="font-bold text-stone-500 uppercase text-[10px]">Pendapatan Usaha</div>
              <div class="flex justify-between"><span>4-101 Penjualan Eceran</span><span class="font-semibold">${rp(revRetail)}</span></div>
              <div class="flex justify-between"><span>4-102 Penjualan Reseller</span><span class="font-semibold">${rp(revReseller)}</span></div>
              <div class="flex justify-between"><span>4-103 Penjualan Grosir</span><span class="font-semibold">${rp(revWholesale)}</span></div>
              ${totalDiscounts > 0 ? `<div class="flex justify-between text-red-700"><span>4-109 Potongan / Diskon Penjualan</span><span>(${rp(totalDiscounts)})</span></div>` : ''}
              <div class="flex justify-between font-bold text-stone-900 pt-1 border-t border-stone-200"><span>Total Pendapatan Bersih</span><span>${rp(totalRev)}</span></div>

              <div class="font-bold text-stone-500 uppercase text-[10px] pt-2">Harga Pokok Penjualan</div>
              <div class="flex justify-between text-red-700"><span>5-101 Harga Pokok Penjualan (HPP)</span><span>(${rp(totalHpp)})</span></div>
              <div class="flex justify-between font-extrabold text-emerald-800 pt-1 border-t border-stone-200"><span>LABA KOTOR</span><span>${rp(grossProfit)}</span></div>

              <div class="font-bold text-stone-500 uppercase text-[10px] pt-2">Beban Operasional</div>
              ${state.expenses.length === 0 ? '<div class="text-stone-400 italic">Belum ada beban dicatat</div>' : state.expenses.map(ex => `
                <div class="flex justify-between text-stone-700"><span>${escapeHtml(ex.account)}</span><span class="text-red-700">(${rp(ex.amount)})</span></div>
              `).join('')}

              <div class="flex justify-between font-extrabold text-sm text-haebah pt-2 mt-2 border-t-2 border-stone-300">
                <span>LABA BERSIH SEBELUM PAJAK</span>
                <span>${rp(netProfit)}</span>
              </div>
              <div class="flex justify-between text-[11px] text-blue-800 bg-blue-50 px-2.5 py-1.5 rounded-lg mt-1">
                <span>Estimasi PPh Final UMKM 0,5% (PP 55/2022)</span>
                <span class="font-bold">${rp(pphUmkm)}</span>
              </div>
            </div>
          </div>

          <div class="card-surface p-5 space-y-3">
            <div class="border-b border-stone-200 pb-2.5">
              <h3 class="text-sm font-bold text-stone-900">Posisi Aset &amp; Neraca Ringkas</h3>
              <p class="text-[11px] text-stone-500">Valuasi Kas, Bank/QRIS &amp; Persediaan Barang Dagang</p>
            </div>
            <div class="space-y-2 text-xs">
              <div class="font-bold text-stone-500 uppercase text-[10px]">Aset Lancar</div>
              <div class="flex justify-between p-2.5 rounded-lg bg-stone-50"><span>1-101 Kas Toko (Tunai)</span><span class="font-bold">${rp(kasAkhir)}</span></div>
              <div class="flex justify-between p-2.5 rounded-lg bg-stone-50"><span>1-102 Bank / QRIS / Marketplace</span><span class="font-bold">${rp(bankAkhir)}</span></div>
              <div class="flex justify-between p-2.5 rounded-lg bg-amber-50/70"><span>1-103 Piutang Usaha (Kasbon)</span><span class="font-bold text-amber-900">${rp(totalPiutang)}</span></div>
              <div class="flex justify-between p-2.5 rounded-lg bg-stone-50"><span>1-201 Persediaan Barang Dagang (HPP)</span><span class="font-bold">${rp(persediaanVal)}</span></div>
              <div class="flex justify-between font-extrabold text-sm text-haebah pt-2 border-t-2 border-stone-300">
                <span>TOTAL ASET LANCAR</span>
                <span>${rp(totalAset)}</span>
              </div>
              <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-950 mt-2">
                <strong>Catatan Kontrol Internal:</strong> Setiap transaksi di kasir otomatis menjurnal <em>Debit Kas/Bank &rarr; Kredit Penjualan</em> sekaligus <em>Debit HPP &rarr; Kredit Persediaan</em> secara real-time.
              </div>
            </div>
          </div>
        </div>

        <div class="card-surface p-5 space-y-3">
          <h3 class="text-sm font-bold text-stone-900">Jurnal Umum Otomatis (Double-Entry)</h3>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b border-stone-200 text-[11px] uppercase text-stone-500 bg-stone-50">
                  <th class="py-2.5 px-3">Waktu &amp; Ref</th>
                  <th class="py-2.5 px-3">Keterangan</th>
                  <th class="py-2.5 px-3">Akun Debit (D)</th>
                  <th class="py-2.5 px-3">Akun Kredit (K)</th>
                  <th class="py-2.5 px-3 text-right">Nominal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-100">
                ${state.journals.slice(0, 30).map(j => `
                  <tr class="hover:bg-stone-50">
                    <td class="py-2.5 px-3">
                      <div class="font-mono font-bold text-stone-800">${escapeHtml(j.ref)}</div>
                      <div class="text-[10px] text-stone-400">${fmtDateTime(j.date)}</div>
                    </td>
                    <td class="py-2.5 px-3 text-stone-700">${escapeHtml(j.desc)}</td>
                    <td class="py-2.5 px-3 font-semibold text-emerald-800">${escapeHtml(j.debitAcc)}</td>
                    <td class="py-2.5 px-3 font-semibold text-blue-800">${escapeHtml(j.creditAcc)}</td>
                    <td class="py-2.5 px-3 text-right font-extrabold text-stone-900">${rp(j.amount)}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function bindAccountingEvents() {
    const expBtn = document.getElementById('openExpenseModalBtn');
    if (expBtn) expBtn.addEventListener('click', openExpenseModal);

    const exportBtn = document.getElementById('exportJournalCsvBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        exportCSV(
          'Haebah_Jurnal_ERP_PSAK_EMKM.csv',
          ['Tanggal', 'Referensi', 'Keterangan', 'Akun Debit', 'Akun Kredit', 'Nominal (Rp)', 'Petugas'],
          state.journals.map(j => [fmtDateTime(j.date), j.ref, j.desc, j.debitAcc, j.creditAcc, j.amount, j.actor])
        );
      });
    }

    const resetBtn = document.getElementById('resetDemoDataBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        const keepTheme = state.theme;
        const keepOwnerPin = state.ownerPin;
        const keepStaffPin = state.staffPin;
        const keepCollapsed = state.sidebarCollapsed;
        state = createSeedState();
        state.theme = keepTheme;
        state.ownerPin = keepOwnerPin;
        state.staffPin = keepStaffPin;
        state.sidebarCollapsed = keepCollapsed;
        saveState();
        renderAll();
        showToast('Data demo Haebah Official Store berhasil direset ke kondisi awal');
      });
    }
  }

  // =========================================================================
  // 13. MODALS LOGIC (ROLE, RECEIPT, PRODUCT + PHOTO, STOCK, EXPENSE)
  // =========================================================================
  function openRoleModal() {
    modalSelectedRole = state.role;
    document.getElementById('rolePinInput').value = '';
    document.getElementById('rolePinError').classList.add('hidden');
    document.getElementById('staffNameInput').value = state.staffName;
    const pinSettings = document.getElementById('ownerPinSettingsBox');
    if (pinSettings) {
      if (state.role === 'owner') {
        pinSettings.classList.remove('hidden');
        document.getElementById('newOwnerPinInput').value = '';
        document.getElementById('newStaffPinInput').value = '';
      } else {
        pinSettings.classList.add('hidden');
      }
    }
    const fillBtn = document.getElementById('fillDemoPinBtn');
    if (fillBtn) {
      const isDefault = state.ownerPin === '1234' && state.staffPin === '0000';
      fillBtn.classList.toggle('hidden', !isDefault);
    }
    updateRoleModalCards();
    const m = document.getElementById('roleModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closeRoleModal() {
    const m = document.getElementById('roleModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function updateRoleModalCards() {
    const ownerCard = document.getElementById('selectOwnerCard');
    const staffCard = document.getElementById('selectStaffCard');
    const staffWrap = document.getElementById('staffNameWrap');
    if (modalSelectedRole === 'owner') {
      ownerCard.className = 'role-choice-card text-left p-4 rounded-xl border-2 border-amber-500 bg-amber-50/70 transition';
      staffCard.className = 'role-choice-card text-left p-4 rounded-xl border-2 border-stone-200 bg-white hover:border-stone-300 transition';
      staffWrap.classList.add('hidden');
    } else {
      ownerCard.className = 'role-choice-card text-left p-4 rounded-xl border-2 border-stone-200 bg-white hover:border-stone-300 transition';
      staffCard.className = 'role-choice-card text-left p-4 rounded-xl border-2 border-emerald-600 bg-emerald-50/70 transition';
      staffWrap.classList.remove('hidden');
    }
  }

  function openReceiptModal(tx) {
    currentReceiptTx = tx;
    const isCredit = (tx.remainingDue || 0) > 0;
    const lines = [
      `<div class="text-center border-b border-dashed border-stone-400 pb-2.5 mb-2">`,
      `<img src="./logo-icon-192.png" alt="HAEBAH" class="w-10 h-10 rounded-lg mx-auto mb-1.5 object-cover border border-stone-300" />`,
      `<div class="font-extrabold text-sm tracking-wider">HAEBAH OFFICIAL STORE</div>`,
      `<div class="text-[10px]">Wear Your Dignity &bull; Pasuruan</div>`,
      `<div class="text-[10px] mt-1">${escapeHtml(tx.id)}</div>`,
      `</div>`,
      `<div class="text-[11px] space-y-0.5 mb-2 border-b border-dashed border-stone-400 pb-2">`,
      `<div>Tanggal : ${fmtDateTime(tx.date)}</div>`,
      `<div>Kasir   : ${escapeHtml(tx.cashier)}</div>`,
      `<div>Pembeli : ${escapeHtml(tx.customer)}</div>`,
      `<div>Tier    : ${tierLabel(tx.tier)} (${escapeHtml(tx.payment)})</div>`,
      `<div>Status  : <strong>${isCredit ? 'BELUM LUNAS / KASBON' : 'LUNAS'}</strong></div>`,
      `</div>`,
      `<div class="space-y-1.5 border-b border-dashed border-stone-400 pb-2 mb-2">`,
      ...tx.items.map(i => `
        <div>
          <div class="font-bold">${escapeHtml(i.name)}</div>
          <div class="flex justify-between">
            <span>${i.qty} x ${rp(i.unitPrice)}</span>
            <span class="font-bold">${rp(i.qty * i.unitPrice)}</span>
          </div>
        </div>
      `),
      `</div>`,
      `<div class="space-y-1 text-xs">`,
      (tx.discountAmount || 0) > 0 ? `<div class="flex justify-between"><span>Subtotal</span><span>${rp(tx.subtotal || tx.total + tx.discountAmount)}</span></div>` : '',
      (tx.discountAmount || 0) > 0 ? `<div class="flex justify-between"><span>Diskon${tx.voucherCode ? ' (' + escapeHtml(tx.voucherCode) + ')' : ''}</span><span>-${rp(tx.discountAmount)}</span></div>` : '',
      `<div class="flex justify-between font-extrabold text-sm"><span>TOTAL</span><span>${rp(tx.total)}</span></div>`,
      isCredit
        ? `<div class="flex justify-between"><span>Sudah Dibayar / DP</span><span>${rp(tx.paidAmount || 0)}</span></div><div class="flex justify-between font-extrabold"><span>SISA PIUTANG</span><span>${rp(tx.remainingDue || 0)}</span></div>${tx.dueDate ? `<div class="flex justify-between text-[10px]"><span>Jatuh Tempo</span><span>${escapeHtml(tx.dueDate)}</span></div>` : ''}`
        : `<div class="flex justify-between"><span>Bayar (${escapeHtml(tx.payment)})</span><span>${rp(tx.cashReceived)}</span></div><div class="flex justify-between"><span>Kembalian</span><span>${rp(tx.change)}</span></div>`,
      `</div>`,
      `<div class="text-center text-[10px] text-stone-500 mt-3 pt-2 border-t border-dashed border-stone-400">Jazakumullahu Khairan<br/>Terima kasih telah berbelanja di Haebah!</div>`
    ].filter(Boolean).join('');

    document.getElementById('receiptPrintArea').innerHTML = lines;
    const waInp = document.getElementById('receiptWaPhoneInput');
    if (waInp) waInp.value = tx.customerPhone || '';
    const m = document.getElementById('receiptModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closeReceiptModal() {
    const m = document.getElementById('receiptModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function openProductModal(prod) {
    document.getElementById('productModalTitle').textContent = prod ? 'Edit Produk, Foto & 3 Harga' : 'Tambah Produk Baru';
    document.getElementById('prodId').value = prod ? prod.id : '';
    document.getElementById('prodSku').value = prod ? prod.sku : `HBH-PRD-${String(state.products.length + 1).padStart(3, '0')}`;
    document.getElementById('prodBarcode').value = prod ? (prod.barcode || prod.sku || '') : '';
    document.getElementById('prodCategory').value = prod ? prod.category : 'Kopyah / Peci';
    document.getElementById('prodName').value = prod ? prod.name : '';
    document.getElementById('prodHpp').value = prod ? prod.hpp : '';
    document.getElementById('prodRetail').value = prod ? prod.retail : '';
    document.getElementById('prodReseller').value = prod ? prod.reseller : '';
    document.getElementById('prodWholesale').value = prod ? prod.wholesale : '';
    document.getElementById('prodStock').value = prod ? prod.stock : 20;
    document.getElementById('prodMinStock').value = prod ? prod.minStock : 15;

    const img = prod?.image || '';
    document.getElementById('prodImageData').value = img;
    document.getElementById('prodImageUrlInput').value = img.startsWith('http') ? img : '';
    document.getElementById('prodPhotoFile').value = '';
    updatePhotoPreview(img);

    const m = document.getElementById('productModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closeProductModal() {
    const m = document.getElementById('productModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function openStockModal() {
    const sel = document.getElementById('stockProdSelect');
    sel.innerHTML = state.products.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (Stok: ${p.stock})</option>`).join('');
    document.getElementById('stockMoveQty').value = 20;
    document.getElementById('stockMoveNote').value = '';
    const m = document.getElementById('stockModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closeStockModal() {
    const m = document.getElementById('stockModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function openExpenseModal() {
    document.getElementById('expAmount').value = '';
    document.getElementById('expNote').value = '';
    const m = document.getElementById('expenseModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closeExpenseModal() {
    const m = document.getElementById('expenseModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  function openPayDebtModal(tx) {
    document.getElementById('payDebtTxId').value = tx.id;
    document.getElementById('payDebtSubtitle').textContent = tx.id;
    document.getElementById('payDebtCustomer').textContent = tx.customer;
    document.getElementById('payDebtTotal').textContent = rp(tx.total);
    document.getElementById('payDebtRemaining').textContent = rp(tx.remainingDue || 0);
    document.getElementById('payDebtAmountInput').value = tx.remainingDue || 0;
    document.getElementById('payDebtAmountInput').max = tx.remainingDue || 0;
    document.getElementById('payDebtNote').value = `Cicilan ke-${(tx.payments?.length || 0) + 1}`;
    const m = document.getElementById('payDebtModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
  }

  function closePayDebtModal() {
    const m = document.getElementById('payDebtModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  async function openScannerModal() {
    const m = document.getElementById('scannerModal');
    m.classList.remove('hidden');
    m.classList.add('flex');
    document.getElementById('manualBarcodeInput').value = '';
    const statusEl = document.getElementById('scannerStatusText');
    if (statusEl) {
      statusEl.innerHTML = `<i data-lucide="camera" class="w-8 h-8 mx-auto text-amber-300/70"></i><div>Mengaktifkan kamera scanner...</div>`;
    }
    if (typeof lucide !== 'undefined') lucide.createIcons({ nodes: [m] });

    if (typeof Html5Qrcode === 'undefined') {
      if (statusEl) statusEl.innerHTML = `<div>Library scanner tidak tersedia offline. Gunakan input kode SKU manual di bawah.</div>`;
      return;
    }

    try {
      await stopQrScanner();
      qrScannerInstance = new Html5Qrcode('barcodeReaderBox');
      await qrScannerInstance.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 140 } },
        decodedText => {
          const now = Date.now();
          if (decodedText === lastScannedCode && now - lastScannedTime < 1400) return;
          lastScannedCode = decodedText;
          lastScannedTime = now;
          addProductByCode(decodedText);
        },
        () => {}
      );
    } catch (err) {
      const box = document.getElementById('barcodeReaderBox');
      if (box) {
        box.innerHTML = `<div class="p-4 text-center text-stone-300 text-xs space-y-1.5">
          <div class="font-bold text-amber-300">Kamera tidak dapat diakses / belum diizinkan</div>
          <div>Izinkan akses kamera di browser atau ketik / scan kode SKU di kolom bawah ini.</div>
        </div>`;
      }
    }
  }

  async function stopQrScanner() {
    if (qrScannerInstance) {
      try {
        if (qrScannerInstance.isScanning) await qrScannerInstance.stop();
        qrScannerInstance.clear();
      } catch (e) {}
      qrScannerInstance = null;
    }
  }

  async function closeScannerModal() {
    await stopQrScanner();
    const box = document.getElementById('barcodeReaderBox');
    if (box) {
      box.innerHTML = `<div id="scannerStatusText" class="text-center px-4 space-y-2"><i data-lucide="camera" class="w-8 h-8 mx-auto text-amber-300/70"></i><div>Menyiapkan kamera scanner...</div></div>`;
    }
    const m = document.getElementById('scannerModal');
    m.classList.add('hidden');
    m.classList.remove('flex');
  }

  // =========================================================================
  // 14. RENDER ENGINE & GLOBAL LISTENERS
  // =========================================================================
  function renderMainOnly() {
    destroyCharts();
    const main = document.getElementById('mainContent');
    switch (state.activeTab) {
      case 'pos':
        main.innerHTML = renderPOSView();
        bindPOSEvents();
        break;
      case 'price_recap':
        main.innerHTML = renderPriceRecapView();
        bindPriceRecapEvents();
        break;
      case 'debts':
        main.innerHTML = renderDebtsView();
        bindDebtsEvents();
        break;
      case 'history':
        main.innerHTML = renderHistoryView();
        bindHistoryEvents();
        break;
      case 'stock_view':
        main.innerHTML = renderStockView();
        bindStockEvents();
        break;
      case 'dashboard':
        main.innerHTML = renderDashboardView();
        bindDashboardCharts();
        break;
      case 'products':
        main.innerHTML = renderProductsView();
        bindProductsEvents();
        break;
      case 'accounting':
        main.innerHTML = renderAccountingView();
        bindAccountingEvents();
        break;
      default:
        main.innerHTML = renderPOSView();
        bindPOSEvents();
    }
    updateMobileCartUI();
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function renderAll() {
    renderSidebar();
    renderMainOnly();
  }

  function openMobileSidebar() {
    document.getElementById('sidebar').classList.remove('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.remove('hidden');
  }
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.add('-translate-x-full');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  }

  function initGlobalListeners() {
    document.getElementById('openSidebarBtn').addEventListener('click', openMobileSidebar);
    document.getElementById('closeSidebarBtn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.getElementById('desktopSidebarToggleBtn').addEventListener('click', toggleDesktopSidebar);
    document.getElementById('collapseSidebarBtn').addEventListener('click', toggleDesktopSidebar);
    document.getElementById('sidebarLogoBtn').addEventListener('click', () => {
      if (window.innerWidth >= 1024) toggleDesktopSidebar();
    });

    document.getElementById('topThemeToggleBtn').addEventListener('click', toggleTheme);
    document.getElementById('sidebarThemeBtn').addEventListener('click', toggleTheme);
    document.getElementById('loginThemeToggleBtn').addEventListener('click', toggleTheme);

    document.getElementById('sidebarLogoutBtn').addEventListener('click', lockAndLogout);
    document.getElementById('topLogoutBtn').addEventListener('click', lockAndLogout);

    // Login Cover & Pop-up Modal listeners
    document.getElementById('openLoginPopupBtn').addEventListener('click', openLoginPopup);
    document.getElementById('closeLoginPopupBtn').addEventListener('click', closeLoginPopup);
    document.getElementById('loginPopupBackdrop').addEventListener('click', closeLoginPopup);

    document.getElementById('loginRoleOwnerBtn').addEventListener('click', () => {
      loginSelectedRole = 'owner';
      loginPinBuffer = '';
      document.getElementById('loginPinError').classList.add('hidden');
      updateLoginUI();
    });
    document.getElementById('loginRoleStaffBtn').addEventListener('click', () => {
      loginSelectedRole = 'staff';
      loginPinBuffer = '';
      document.getElementById('loginPinError').classList.add('hidden');
      updateLoginUI();
    });
    document.querySelectorAll('[data-pin-key]').forEach(btn => {
      btn.addEventListener('click', () => pushLoginPinDigit(btn.dataset.pinKey));
    });
    document.getElementById('loginPinClearBtn').addEventListener('click', () => {
      loginPinBuffer = '';
      document.getElementById('loginPinError').classList.add('hidden');
      renderLoginPinDots(false);
    });
    document.getElementById('loginPinBackBtn').addEventListener('click', () => {
      loginPinBuffer = loginPinBuffer.slice(0, -1);
      document.getElementById('loginPinError').classList.add('hidden');
      renderLoginPinDots(false);
    });
    document.getElementById('loginSubmitBtn').addEventListener('click', attemptLoginSubmit);

    document.getElementById('openMobileCartBtn').addEventListener('click', openMobileCartDrawer);
    document.getElementById('closeMobileCartBtn').addEventListener('click', closeMobileCartDrawer);
    document.getElementById('mobileCartDrawerBackdrop').addEventListener('click', closeMobileCartDrawer);

    document.getElementById('openRoleModalBtn').addEventListener('click', openRoleModal);
    document.getElementById('topRoleSwitchBtn').addEventListener('click', openRoleModal);
    document.getElementById('closeRoleModalBtn').addEventListener('click', closeRoleModal);

    document.getElementById('selectOwnerCard').addEventListener('click', () => { modalSelectedRole = 'owner'; updateRoleModalCards(); });
    document.getElementById('selectStaffCard').addEventListener('click', () => { modalSelectedRole = 'staff'; updateRoleModalCards(); });
    document.getElementById('fillDemoPinBtn').addEventListener('click', () => {
      document.getElementById('rolePinInput').value = getExpectedPin(modalSelectedRole);
      document.getElementById('rolePinError').classList.add('hidden');
    });

    document.getElementById('confirmRoleSwitchBtn').addEventListener('click', () => {
      const pin = document.getElementById('rolePinInput').value.trim();
      const expected = getExpectedPin(modalSelectedRole);
      if (pin !== expected) {
        document.getElementById('rolePinError').textContent = 'PIN salah! Masukkan PIN keamanan yang sesuai.';
        document.getElementById('rolePinError').classList.remove('hidden');
        return;
      }
      state.role = modalSelectedRole;
      if (modalSelectedRole === 'staff') {
        const sName = document.getElementById('staffNameInput').value.trim();
        if (sName) state.staffName = sName;
      }
      saveState();
      setStoredSession(state.role, state.staffName);
      closeRoleModal();
      renderAll();
      showToast(state.role === 'owner' ? 'Mode Owner aktif (Akses ERP Penuh)' : `Mode Karyawan aktif (${state.staffName})`);
    });

    document.getElementById('saveCustomPinsBtn').addEventListener('click', () => {
      if (state.role !== 'owner') return;
      const newOwner = document.getElementById('newOwnerPinInput').value.trim();
      const newStaff = document.getElementById('newStaffPinInput').value.trim();
      if (!newOwner && !newStaff) {
        showToast('Isi PIN baru Owner dan/atau Kasir terlebih dahulu (4–6 angka).', 'warning');
        return;
      }
      if (newOwner && !/^\d{4,6}$/.test(newOwner)) {
        showToast('PIN Owner harus berupa 4 hingga 6 digit angka!', 'error');
        return;
      }
      if (newStaff && !/^\d{4,6}$/.test(newStaff)) {
        showToast('PIN Kasir harus berupa 4 hingga 6 digit angka!', 'error');
        return;
      }
      if (newOwner) state.ownerPin = newOwner;
      if (newStaff) state.staffPin = newStaff;
      saveState();
      document.getElementById('newOwnerPinInput').value = '';
      document.getElementById('newStaffPinInput').value = '';
      closeRoleModal();
      showToast('PIN keamanan baru berhasil disimpan!');
    });

    // Receipt modal
    document.getElementById('closeReceiptModalBtn').addEventListener('click', closeReceiptModal);
    document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());
    document.getElementById('sendWaReceiptBtn').addEventListener('click', () => {
      if (!currentReceiptTx) return;
      const phone = document.getElementById('receiptWaPhoneInput')?.value.trim() || currentReceiptTx.customerPhone || '';
      if (phone) {
        currentReceiptTx.customerPhone = phone;
        saveState();
      }
      openWhatsApp(phone, buildWaReceiptText(currentReceiptTx));
    });

    // Scanner modal
    document.getElementById('closeScannerModalBtn').addEventListener('click', closeScannerModal);
    document.getElementById('manualBarcodeSubmitBtn').addEventListener('click', () => {
      const inp = document.getElementById('manualBarcodeInput');
      const code = inp.value.trim();
      if (!code) return;
      if (addProductByCode(code)) {
        inp.value = '';
      }
    });
    document.getElementById('manualBarcodeInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('manualBarcodeSubmitBtn').click();
      }
    });

    // Pay Debt / Kasbon modal
    document.getElementById('closePayDebtModalBtn').addEventListener('click', closePayDebtModal);
    document.getElementById('cancelPayDebtModalBtn').addEventListener('click', closePayDebtModal);
    document.getElementById('payDebtFullBtn').addEventListener('click', () => {
      const txId = document.getElementById('payDebtTxId').value;
      const tx = state.transactions.find(t => t.id === txId);
      if (tx) document.getElementById('payDebtAmountInput').value = tx.remainingDue || 0;
    });
    document.getElementById('payDebtForm').addEventListener('submit', e => {
      e.preventDefault();
      const txId = document.getElementById('payDebtTxId').value;
      const tx = state.transactions.find(t => t.id === txId);
      if (!tx) return;
      const maxRem = tx.remainingDue || 0;
      const payAmt = Math.min(maxRem, Math.max(1000, Number(document.getElementById('payDebtAmountInput').value) || 0));
      const method = document.getElementById('payDebtMethod').value;
      const note = document.getElementById('payDebtNote').value.trim() || 'Cicilan piutang';
      const actor = state.role === 'owner' ? state.userName : state.staffName;
      const now = new Date().toISOString();

      tx.paidAmount = (tx.paidAmount || 0) + payAmt;
      tx.remainingDue = Math.max(0, tx.total - tx.paidAmount);
      tx.paymentStatus = tx.remainingDue === 0 ? 'paid' : 'partial';
      if (!Array.isArray(tx.payments)) tx.payments = [];
      tx.payments.push({ date: now, amount: payAmt, method, note, actor });

      const cashAcc = method === 'Tunai' ? '1-101 Kas Toko' : '1-102 Bank / QRIS';
      state.journals.unshift({
        id: 'JRN-DEBT-' + Date.now().toString().slice(-4),
        date: now,
        ref: tx.id,
        desc: `Pelunasan/Cicilan Piutang (${tx.customer}) - ${note}`,
        debitAcc: cashAcc,
        creditAcc: '1-103 Piutang Usaha',
        amount: payAmt,
        actor
      });

      saveState();
      closePayDebtModal();
      renderAll();
      showToast(tx.remainingDue === 0
        ? `Piutang ${tx.customer} (${tx.id}) LUNAS!`
        : `Cicilan ${rp(payAmt)} tercatat. Sisa: ${rp(tx.remainingDue)}`);
    });
    document.getElementById('copyReceiptBtn').addEventListener('click', () => {
      const text = document.getElementById('receiptPrintArea').innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Teks struk disalin ke clipboard!'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast('Teks struk disalin!');
      }
    });

    // Product modal & Photo upload handlers
    document.getElementById('closeProductModalBtn').addEventListener('click', closeProductModal);
    document.getElementById('cancelProductModalBtn').addEventListener('click', closeProductModal);

    document.getElementById('prodCategory').addEventListener('change', () => {
      if (!document.getElementById('prodImageData').value) {
        updatePhotoPreview('');
      }
    });

    document.getElementById('prodPhotoFile').addEventListener('change', async e => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const compressed = await compressImageFile(file, 420, 0.78);
        document.getElementById('prodImageData').value = compressed;
        document.getElementById('prodImageUrlInput').value = '';
        updatePhotoPreview(compressed);
        showToast('Foto produk siap disimpan!');
      } catch (err) {
        showToast('Gagal memuat foto produk', 'error');
      }
    });

    document.getElementById('prodImageUrlInput').addEventListener('input', e => {
      const url = e.target.value.trim();
      document.getElementById('prodImageData').value = url;
      updatePhotoPreview(url);
    });

    document.getElementById('clearProdPhotoBtn').addEventListener('click', () => {
      document.getElementById('prodImageData').value = '';
      document.getElementById('prodImageUrlInput').value = '';
      document.getElementById('prodPhotoFile').value = '';
      updatePhotoPreview('');
    });

    document.getElementById('productForm').addEventListener('submit', e => {
      e.preventDefault();
      const id = document.getElementById('prodId').value;
      const skuVal = document.getElementById('prodSku').value.trim();
      const barcodeVal = document.getElementById('prodBarcode').value.trim() || skuVal;
      const payload = {
        id: id || 'p_' + Date.now(),
        sku: skuVal,
        barcode: barcodeVal,
        category: document.getElementById('prodCategory').value,
        name: document.getElementById('prodName').value.trim(),
        hpp: Number(document.getElementById('prodHpp').value) || 0,
        retail: Number(document.getElementById('prodRetail').value) || 0,
        reseller: Number(document.getElementById('prodReseller').value) || 0,
        wholesale: Number(document.getElementById('prodWholesale').value) || 0,
        stock: Number(document.getElementById('prodStock').value) || 0,
        minStock: Number(document.getElementById('prodMinStock').value) || 10,
        image: document.getElementById('prodImageData').value.trim()
      };
      if (id) {
        const idx = state.products.findIndex(p => p.id === id);
        if (idx >= 0) state.products[idx] = payload;
        showToast(`Produk "${payload.name}" diperbarui`);
      } else {
        state.products.unshift(payload);
        showToast(`Produk baru "${payload.name}" ditambahkan`);
      }
      saveState();
      closeProductModal();
      renderMainOnly();
    });

    // Stock modal
    document.getElementById('closeStockModalBtn').addEventListener('click', closeStockModal);
    document.getElementById('cancelStockModalBtn').addEventListener('click', closeStockModal);
    document.getElementById('stockForm').addEventListener('submit', e => {
      e.preventDefault();
      const prodId = document.getElementById('stockProdSelect').value;
      const type = document.getElementById('stockMoveType').value;
      const qty = Math.max(1, Number(document.getElementById('stockMoveQty').value) || 1);
      const note = document.getElementById('stockMoveNote').value.trim();
      const prod = state.products.find(p => p.id === prodId);
      if (!prod) return;

      const actor = state.role === 'owner' ? state.userName : state.staffName;
      if (type === 'IN') {
        prod.stock += qty;
        state.journals.unshift({
          id: 'JRN-STK-' + Date.now().toString().slice(-4),
          date: new Date().toISOString(),
          ref: 'RST-' + prod.sku,
          desc: `Restock ${qty} pcs ${prod.name} (${note})`,
          debitAcc: '1-201 Persediaan Barang Dagang',
          creditAcc: '1-101 Kas Toko',
          amount: qty * prod.hpp,
          actor
        });
      } else {
        prod.stock = Math.max(0, prod.stock - qty);
      }

      state.stockLogs.unshift({
        id: 'STK-' + Date.now().toString().slice(-5),
        date: new Date().toISOString(),
        sku: prod.sku,
        productName: prod.name,
        type,
        qty,
        note,
        actor
      });

      saveState();
      closeStockModal();
      renderMainOnly();
      showToast(`Mutasi stok ${type === 'IN' ? '+' : '-'}${qty} pcs (${prod.name}) tercatat!`);
    });

    // Expense modal
    document.getElementById('closeExpenseModalBtn').addEventListener('click', closeExpenseModal);
    document.getElementById('cancelExpenseModalBtn').addEventListener('click', closeExpenseModal);
    document.getElementById('expenseForm').addEventListener('submit', e => {
      e.preventDefault();
      const account = document.getElementById('expAccount').value;
      const amount = Math.max(1000, Number(document.getElementById('expAmount').value) || 0);
      const source = document.getElementById('expSource').value;
      const note = document.getElementById('expNote').value.trim();
      const id = 'EXP-' + String(state.expenses.length + 1).padStart(3, '0');
      const now = new Date().toISOString();
      const actor = state.userName;

      state.expenses.unshift({ id, date: now, account, source, amount, note, actor });
      state.journals.unshift({
        id: 'JRN-' + id,
        date: now,
        ref: id,
        desc: note,
        debitAcc: account,
        creditAcc: source,
        amount,
        actor
      });

      saveState();
      closeExpenseModal();
      renderMainOnly();
      showToast(`Beban ${rp(amount)} berhasil dicatat ke Jurnal PSAK EMKM!`);
    });

    // Keyboard shortcuts: Open login popup / PIN typing when locked; "/", Ctrl+B, Esc when unlocked
    document.addEventListener('keydown', e => {
      if (!isAuthenticated) {
        if (!loginPopupOpen) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openLoginPopup();
          }
          return;
        }
        const activeTag = document.activeElement?.tagName;
        if (activeTag === 'INPUT' && document.activeElement?.id === 'loginStaffNameInput') {
          if (e.key === 'Enter') {
            e.preventDefault();
            document.activeElement.blur();
          }
          return;
        }
        if (/^\d$/.test(e.key)) {
          e.preventDefault();
          pushLoginPinDigit(e.key);
        } else if (e.key === 'Backspace') {
          e.preventDefault();
          loginPinBuffer = loginPinBuffer.slice(0, -1);
          document.getElementById('loginPinError').classList.add('hidden');
          renderLoginPinDots(false);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          attemptLoginSubmit();
        } else if (e.key === 'Escape') {
          closeLoginPopup();
        }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        if (window.innerWidth >= 1024) toggleDesktopSidebar();
        return;
      }
      if (e.key === '/' && state.activeTab === 'pos' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
        e.preventDefault();
        const inp = document.getElementById('posSearchInput');
        if (inp) inp.focus();
      } else if (e.key === 'Escape') {
        closeMobileCartDrawer();
        closeRoleModal();
        closeReceiptModal();
        closeProductModal();
        closeStockModal();
        closeExpenseModal();
        closePayDebtModal();
        closeScannerModal();
      }
    });

    // Live clock (topbar & login screen)
    function updateClock() {
      const now = new Date();
      const span = document.querySelector('#liveClock span');
      if (span) {
        span.textContent = now.toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
      }
      const loginClock = document.getElementById('loginClock');
      if (loginClock) {
        loginClock.textContent = now.toLocaleString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
      }
    }
    updateClock();
    setInterval(updateClock, 30000);
  }

  // Boot (Enforce sessionStorage login gate on every new browser/tab session)
  applyTheme(state.theme);
  applySidebarCollapsed(state.sidebarCollapsed);
  initGlobalListeners();
  const activeSession = getStoredSession();
  if (activeSession && (activeSession.role === 'owner' || activeSession.role === 'staff')) {
    state.role = activeSession.role;
    if (activeSession.staffName) state.staffName = activeSession.staffName;
    enterAppAfterAuth();
  } else {
    showLoginScreen();
  }
})();
