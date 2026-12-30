const OUTLETS = [
  { code: 'CKX-AMD-01', label: 'CKX-AMD-01 · Ahmedabad — Navrangpura' },
  { code: 'CKX-AMD-02', label: 'CKX-AMD-02 · Ahmedabad — SG Highway' },
  { code: 'CKX-SRT-03', label: 'CKX-SRT-03 · Surat — Vesu' },
  { code: 'CKX-VAD-04', label: 'CKX-VAD-04 · Vadodara — Alkapuri' },
  { code: 'CKX-MUM-05', label: 'CKX-MUM-05 · Mumbai — Andheri West' },
  { code: 'CKX-MUM-06', label: 'CKX-MUM-06 · Mumbai — Powai' },
  { code: 'CKX-PUN-07', label: 'CKX-PUN-07 · Pune — Baner' },
  { code: 'CKX-DEL-08', label: 'CKX-DEL-08 · New Delhi — Hauz Khas' },
  { code: 'CKX-GUR-09', label: 'CKX-GUR-09 · Gurugram — Cyber City' },
  { code: 'CKX-JAI-10', label: 'CKX-JAI-10 · Jaipur — Malviya Nagar' },
  { code: 'CKX-BLR-11', label: 'CKX-BLR-11 · Bengaluru — Indiranagar' },
  { code: 'CKX-HYD-12', label: 'CKX-HYD-12 · Hyderabad — Hitech City' },
];

const UI_STRINGS = {
  en: {
    heroBadge: 'Multi-Tenant Kitchen OS',
    heroEyebrow: '12 BRANCHES · ONE SHARED DATABASE',
    heroHeadline: 'Every outlet isolated. Every kitchen in sync.',
    heroCopy:
      'Sign in to any branch across India with strict JWT tenant boundaries, role-based access control, and instant English, Hindi, and Gujarati localization.',
    metricOutlets: 'Active Outlets',
    metricRoles: 'RBAC Roles',
    metricLangs: 'Languages',
    checkHealthBtn: 'Check API & DB Status',
    backHome: '← Landing Page',
    openDocs: 'Open Swagger Docs →',
    openDocsShort: 'Swagger / OpenAPI',
    loginTitle: 'Sign in to your outlet',
    loginHint: 'Choose a branch and role preset below — demo credentials fill automatically.',
    outletLabel: 'Cloud Kitchen Branch',
    quickRoleLabel: 'Quick Role Preset',
    roleAdmin: 'Admin',
    roleManager: 'Manager',
    roleChef: 'Kitchen',
    roleCashier: 'Cashier',
    emailLabel: 'Work Email',
    passwordLabel: 'Password',
    signInBtn: 'Sign In to Console',
    activeBranchLabel: 'ACTIVE BRANCH',
    logout: 'Sign Out',
    tabOrders: 'Orders & Kitchen',
    tabMenu: 'Menu & Categories',
    tabInventory: 'Inventory',
    tabStaff: 'Branch Staff',
    testIsolationBtn: '🛡️ Test Isolation',
    refreshBtn: '↻ Refresh',
    isolationVerifiedTitle: 'Tenant Isolation Verified (HTTP 403)',
    kpiOrders: 'Branch Orders',
    kpiMenuItems: 'Menu Items',
    kpiCategories: 'Categories',
    kpiLowStock: 'Low Stock Alerts',
    placeOrderTitle: 'Quick POS Order',
    posTag: 'Server-Calculated Total',
    customerNameLabel: 'Customer Name',
    channelLabel: 'Order Channel',
    quantityLabel: 'Quantity',
    selectItemLabel: 'Menu Item',
    notesLabel: 'Kitchen Notes (Optional)',
    estimatedTotal: 'Estimated Total',
    createOrderBtn: 'Place Order',
    ordersListTitle: 'Live Kitchen Orders',
    allStatuses: 'All Statuses',
    menuItemsTitle: 'Branch Menu Catalog',
    allCategories: 'All Categories',
    allDietary: 'All Dietary',
    addItemBtn: '+ Add Item',
    categoryLabel: 'Category',
    priceRupeesLabel: 'Price (₹)',
    dietaryLabel: 'Dietary',
    prepMinsLabel: 'Prep Time (min)',
    saveItemBtn: 'Save Menu Item',
    inventoryTitle: 'Branch Inventory & Stock',
    lowStockOnlyLabel: 'Low Stock Only',
    staffTitle: 'Branch Team & Roles',
    addStaffBtn: '+ Add Staff',
    staffNameLabel: 'Full Name',
    roleLabel: 'Role',
    preferredLangLabel: 'Preferred Language',
    saveStaffBtn: 'Create Staff',
    emptyState: 'No records found for this branch.',
    available: 'Available',
    unavailable: 'Unavailable',
    toggleAvailability: 'Toggle Stock',
    lowStock: 'Low Stock',
    inStock: 'Healthy',
    stockUnit: 'In stock',
    reorderAt: 'Reorder at',
    nextStatus: 'Move to',
    cancelOrder: 'Cancel',
    restockPlus5: '+5',
    consumeMinus1: '-1',
    deleteStaff: 'Remove',
  },
  hi: {
    heroBadge: 'मल्टी-टेनेंट किचन ओएस',
    heroEyebrow: '12 शाखाएँ · एक साझा डेटाबेस',
    heroHeadline: 'हर आउटलेट सुरक्षित। हर किचन सिंक में।',
    heroCopy:
      'सख्त JWT टेनेंट आइसोलेशन, भूमिका-आधारित अनुमतियों और अंग्रेज़ी, हिन्दी व गुजराती सपोर्ट के साथ किसी भी शाखा में साइन इन करें।',
    metricOutlets: 'सक्रिय आउटलेट',
    metricRoles: 'RBAC भूमिकाएँ',
    metricLangs: 'भाषाएँ',
    checkHealthBtn: 'API और DB स्थिति जांचें',
    backHome: '← लैंडिंग पेज',
    openDocs: 'स्वैगर डॉक्स खोलें →',
    openDocsShort: 'स्वैगर / OpenAPI',
    loginTitle: 'अपने आउटलेट में साइन इन करें',
    loginHint: 'नीचे शाखा और भूमिका चुनें — डेमो क्रेडेंशियल अपने आप भर जाएंगे।',
    outletLabel: 'क्लाउड किचन शाखा',
    quickRoleLabel: 'भूमिका प्रीसेट',
    roleAdmin: 'एडमिन',
    roleManager: 'मैनेजर',
    roleChef: 'किचन',
    roleCashier: 'कैशियर',
    emailLabel: 'कार्य ईमेल',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'कंसोल में साइन इन करें',
    activeBranchLabel: 'सक्रिय शाखा',
    logout: 'साइन आउट',
    tabOrders: 'ऑर्डर और किचन',
    tabMenu: 'मेन्यू और श्रेणियाँ',
    tabInventory: 'इन्वेंट्री',
    tabStaff: 'शाखा स्टाफ',
    testIsolationBtn: '🛡️ आइसोलेशन जांचें',
    refreshBtn: '↻ रीफ्रेश',
    isolationVerifiedTitle: 'टेनेंट आइसोलेशन सत्यापित (HTTP 403)',
    kpiOrders: 'शाखा ऑर्डर',
    kpiMenuItems: 'मेन्यू आइटम',
    kpiCategories: 'श्रेणियाँ',
    kpiLowStock: 'कम स्टॉक अलर्ट',
    placeOrderTitle: 'त्वरित POS ऑर्डर',
    posTag: 'सर्वर-गणित कुल',
    customerNameLabel: 'ग्राहक का नाम',
    channelLabel: 'ऑर्डर चैनल',
    quantityLabel: 'मात्रा',
    selectItemLabel: 'मेन्यू आइटम',
    notesLabel: 'किचन नोट्स (वैकल्पिक)',
    estimatedTotal: 'अनुमानित कुल',
    createOrderBtn: 'ऑर्डर बनाएं',
    ordersListTitle: 'लाइव किचन ऑर्डर',
    allStatuses: 'सभी स्थितियाँ',
    menuItemsTitle: 'शाखा मेन्यू कैटलॉग',
    allCategories: 'सभी श्रेणियाँ',
    allDietary: 'सभी आहार',
    addItemBtn: '+ आइटम जोड़ें',
    categoryLabel: 'श्रेणी',
    priceRupeesLabel: 'मूल्य (₹)',
    dietaryLabel: 'आहार प्रकार',
    prepMinsLabel: 'तैयारी समय (मिनट)',
    saveItemBtn: 'मेन्यू आइटम सहेजें',
    inventoryTitle: 'शाखा इन्वेंट्री और स्टॉक',
    lowStockOnlyLabel: 'केवल कम स्टॉक',
    staffTitle: 'शाखा टीम और भूमिकाएँ',
    addStaffBtn: '+ स्टाफ जोड़ें',
    staffNameLabel: 'पूरा नाम',
    roleLabel: 'भूमिका',
    preferredLangLabel: 'पसंदीदा भाषा',
    saveStaffBtn: 'स्टाफ बनाएं',
    emptyState: 'इस शाखा के लिए कोई रिकॉर्ड नहीं मिला।',
    available: 'उपलब्ध',
    unavailable: 'अनुपलब्ध',
    toggleAvailability: 'स्थिति बदलें',
    lowStock: 'कम स्टॉक',
    inStock: 'पर्याप्त',
    stockUnit: 'स्टॉक',
    reorderAt: 'रीऑर्डर स्तर',
    nextStatus: 'आगे बढ़ाएं',
    cancelOrder: 'रद्द करें',
    restockPlus5: '+5',
    consumeMinus1: '-1',
    deleteStaff: 'हटाएं',
  },
  gu: {
    heroBadge: 'મલ્ટી-ટેનન્ટ કિચન OS',
    heroEyebrow: '12 શાખાઓ · એક સહિયારો ડેટાબેઝ',
    heroHeadline: 'દરેક આઉટલેટ સુરક્ષિત. દરેક કિચન સિંકમાં.',
    heroCopy:
      'સખત JWT ટેનન્ટ આઇસોલેશન, રોલ-આધારિત પરવાનગીઓ અને અંગ્રેજી, હિન્દી અને ગુજરાતી ભાષા સપોર્ટ સાથે કોઈપણ શાખામાં સાઇન ઇન કરો.',
    metricOutlets: 'સક્રિય આઉટલેટ્સ',
    metricRoles: 'RBAC ભૂમિકાઓ',
    metricLangs: 'ભાષાઓ',
    checkHealthBtn: 'API અને DB સ્થિતિ તપાસો',
    backHome: '← લેન્ડિંગ પેજ',
    openDocs: 'સ્વેગર ડોક્સ ખોલો →',
    openDocsShort: 'સ્વેગર / OpenAPI',
    loginTitle: 'તમારા આઉટલેટમાં સાઇન ઇન કરો',
    loginHint: 'નીચે શાખા અને ભૂમિકા પસંદ કરો — ડેમો વિગતો આપમેળે ભરાઈ જશે.',
    outletLabel: 'ક્લાઉડ કિચન શાખા',
    quickRoleLabel: 'ઝડપી ભૂમિકા',
    roleAdmin: 'એડમિન',
    roleManager: 'મેનેજર',
    roleChef: 'કિચન',
    roleCashier: 'કેશિયર',
    emailLabel: 'કાર્ય ઇમેઇલ',
    passwordLabel: 'પાસવર્ડ',
    signInBtn: 'કન્સોલમાં સાઇન ઇન કરો',
    activeBranchLabel: 'સક્રિય શાખા',
    logout: 'સાઇન આઉટ',
    tabOrders: 'ઓર્ડર્સ અને કિચન',
    tabMenu: 'મેનુ અને કેટેગરીઝ',
    tabInventory: 'ઇન્વેન્ટરી',
    tabStaff: 'શાખા સ્ટાફ',
    testIsolationBtn: '🛡️ આઇસોલેશન તપાસો',
    refreshBtn: '↻ રિફ્રેશ',
    isolationVerifiedTitle: 'ટેનન્ટ આઇસોલેશન ચકાસાયેલ (HTTP 403)',
    kpiOrders: 'શાખા ઓર્ડર્સ',
    kpiMenuItems: 'મેનુ આઇટમ્સ',
    kpiCategories: 'કેટેગરીઝ',
    kpiLowStock: 'ઓછા સ્ટોક એલર્ટ',
    placeOrderTitle: 'ઝડપી POS ઓર્ડર',
    posTag: 'સર્વર-ગણતરી કુલ',
    customerNameLabel: 'ગ્રાહકનું નામ',
    channelLabel: 'ઓર્ડર ચેનલ',
    quantityLabel: 'જથ્થો',
    selectItemLabel: 'મેનુ આઇટમ',
    notesLabel: 'કિચન નોંધ (વૈકલ્પિક)',
    estimatedTotal: 'અંદાજિત કુલ',
    createOrderBtn: 'ઓર્ડર મૂકો',
    ordersListTitle: 'લાઇવ કિચન ઓર્ડર્સ',
    allStatuses: 'બધી સ્થિતિઓ',
    menuItemsTitle: 'શાખા મેનુ કેટલોગ',
    allCategories: 'બધી કેટેગરીઝ',
    allDietary: 'બધા આહાર',
    addItemBtn: '+ આઇટમ ઉમેરો',
    categoryLabel: 'કેટેગરી',
    priceRupeesLabel: 'કિંમત (₹)',
    dietaryLabel: 'આહાર પ્રકાર',
    prepMinsLabel: 'તૈયારી સમય (મિનિટ)',
    saveItemBtn: 'મેનુ આઇટમ સાચવો',
    inventoryTitle: 'શાખા ઇન્વેન્ટરી અને સ્ટોક',
    lowStockOnlyLabel: 'ફક્ત ઓછો સ્ટોક',
    staffTitle: 'શાખા ટીમ અને ભૂમિકાઓ',
    addStaffBtn: '+ સ્ટાફ ઉમેરો',
    staffNameLabel: 'પૂરું નામ',
    roleLabel: 'ભૂમિકા',
    preferredLangLabel: 'પસંદગીની ભાષા',
    saveStaffBtn: 'સ્ટાફ બનાવો',
    emptyState: 'આ શાખા માટે કોઈ રેકોર્ડ મળ્યો નથી.',
    available: 'ઉપલબ્ધ',
    unavailable: 'અનુપલબ્ધ',
    toggleAvailability: 'સ્થિતિ બદલો',
    lowStock: 'ઓછો સ્ટોક',
    inStock: 'પૂરતો સ્ટોક',
    stockUnit: 'સ્ટોક',
    reorderAt: 'રીઓર્ડર સ્તર',
    nextStatus: 'આગળ વધારો',
    cancelOrder: 'રદ કરો',
    restockPlus5: '+5',
    consumeMinus1: '-1',
    deleteStaff: 'દૂર કરો',
  },
};

const ORDER_STEPS = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED'];
const NEXT_ORDER_STEP = {
  PENDING: 'CONFIRMED',
  CONFIRMED: 'PREPARING',
  PREPARING: 'READY',
  READY: 'COMPLETED',
};

const state = {
  locale: 'en',
  activeTab: 'orders',
  selectedRolePreset: 'admin',
  selectedCategoryId: '',
  token: null,
  user: null,
  outlet: null,
  categories: [],
  menuItems: [],
};

let toastTimer = null;

function t(key) {
  return (UI_STRINGS[state.locale] && UI_STRINGS[state.locale][key]) || UI_STRINGS.en[key] || key;
}

function showToast(message, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className = `toast ${isError ? 'err' : 'ok'}`;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 4200);
}

function formatRupees(paise) {
  return `₹${(paise / 100).toFixed(2)}`;
}

function initialsOf(name) {
  return String(name || 'CK')
    .split(/\s+/)
    .slice(0, 2)
    .map((s) => s[0] || '')
    .join('')
    .toUpperCase();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === state.locale);
  });
  updateHeaderTitle();
}

function updateHeaderTitle() {
  const titleMap = {
    orders: 'tabOrders',
    menu: 'tabMenu',
    inventory: 'tabInventory',
    staff: 'tabStaff',
  };
  const titleEl = document.getElementById('pageTitle');
  if (titleEl) titleEl.textContent = t(titleMap[state.activeTab] || 'tabOrders');
  if (state.outlet && state.user) {
    document.getElementById('pageSubtitle').textContent =
      `${state.outlet.name} (${state.outlet.code}) · ${state.user.email}`;
  }
}

async function apiFetch(path, options = {}) {
  const headers = {
    'Accept-Language': state.locale,
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(state.token ? { Authorization: `Bearer ${state.token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(path, { ...options, headers });
  const body = await res.json();
  if (!res.ok) {
    const errMsg = (body && body.error && body.error.message) || `HTTP ${res.status}`;
    const errCode = (body && body.error && body.error.code) || 'ERROR';
    const err = new Error(`[${errCode}] ${errMsg}`);
    err.status = res.status;
    err.payload = body;
    throw err;
  }
  return body;
}

function syncPresetEmail() {
  const code = document.getElementById('outletSelect').value.toLowerCase();
  document.getElementById('emailInput').value =
    `${state.selectedRolePreset}@${code}.cloudkitchenx.local`;
}

function updateOrderPreview() {
  const itemId = document.getElementById('orderMenuItemSelect').value;
  const qty = Math.max(1, Number(document.getElementById('orderQtyInput').value || 1));
  const found = state.menuItems.find((i) => i.id === itemId);
  const total = found ? found.pricePaise * qty : 0;
  document.getElementById('orderTotalPreview').textContent = formatRupees(total);
}

function renderCategoryChips() {
  const container = document.getElementById('categoryChips');
  container.innerHTML = '';

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `filter-chip ${state.selectedCategoryId === '' ? 'active' : ''}`;
  allBtn.textContent = t('allCategories');
  allBtn.addEventListener('click', () => {
    state.selectedCategoryId = '';
    void loadMenu();
  });
  container.appendChild(allBtn);

  state.categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-chip ${state.selectedCategoryId === cat.id ? 'active' : ''}`;
    btn.textContent = cat.name;
    btn.addEventListener('click', () => {
      state.selectedCategoryId = cat.id;
      void loadMenu();
    });
    container.appendChild(btn);
  });

  const newItemCatSelect = document.getElementById('newItemCategory');
  const prevVal = newItemCatSelect.value;
  newItemCatSelect.innerHTML = '';
  state.categories.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = cat.name;
    newItemCatSelect.appendChild(opt);
  });
  if (prevVal) newItemCatSelect.value = prevVal;
}

async function loadMenu() {
  const dietary = document.getElementById('dietaryFilter').value;
  const params = new URLSearchParams({ limit: '50' });
  if (dietary) params.set('dietaryType', dietary);
  if (state.selectedCategoryId) params.set('categoryId', state.selectedCategoryId);

  const [catRes, itemRes] = await Promise.all([
    apiFetch('/api/v1/categories?limit=50'),
    apiFetch(`/api/v1/menu-items?${params.toString()}`),
  ]);

  state.categories = catRes.data;
  state.menuItems = itemRes.data;
  renderCategoryChips();

  document.getElementById('kpiCategoriesVal').textContent = String(catRes.meta.total);
  document.getElementById('kpiMenuItemsVal').textContent = String(itemRes.meta.total);
  document.getElementById('badgeMenu').textContent = String(itemRes.meta.total);

  const listEl = document.getElementById('menuItemsList');
  listEl.innerHTML = '';

  const orderSelect = document.getElementById('orderMenuItemSelect');
  const prevSelected = orderSelect.value;
  orderSelect.innerHTML = '';

  if (itemRes.data.length === 0) {
    listEl.innerHTML = `<div class="empty-box">${t('emptyState')}</div>`;
    updateOrderPreview();
    return;
  }

  const canManageMenu =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);

  itemRes.data.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'entity-card';
    card.innerHTML = `
      <div class="row-between">
        <strong>${item.name}</strong>
        <span class="price-tag">${formatRupees(item.pricePaise)}</span>
      </div>
      <div class="meta-line">${item.description || ''}</div>
      <div class="row-between">
        <span class="chip chip-info">${item.dietaryLabel}</span>
        <span class="chip ${item.isAvailable ? 'chip-ok' : 'chip-danger'}">
          ${item.isAvailable ? t('available') : t('unavailable')}
        </span>
      </div>
      <div class="row-between">
        <span class="meta-line">${item.sku} · ${item.prepTimeMins} min</span>
      </div>
    `;

    if (canManageMenu) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'btn btn-secondary btn-sm';
      toggleBtn.textContent = t('toggleAvailability');
      toggleBtn.addEventListener('click', async () => {
        try {
          const updated = await apiFetch(`/api/v1/menu-items/${item.id}`, {
            method: 'PATCH',
            body: JSON.stringify({ isAvailable: !item.isAvailable }),
          });
          showToast(updated.message);
          await loadMenu();
        } catch (err) {
          showToast(err.message, true);
        }
      });
      card.querySelector('.row-between:last-child').appendChild(toggleBtn);
    }

    listEl.appendChild(card);

    if (item.isAvailable) {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${item.name} — ${formatRupees(item.pricePaise)}`;
      orderSelect.appendChild(opt);
    }
  });

  if (prevSelected) orderSelect.value = prevSelected;
  updateOrderPreview();
}

async function loadOrders() {
  const statusFilter = document.getElementById('orderStatusFilter').value;
  const params = new URLSearchParams({ limit: '25' });
  if (statusFilter) params.set('status', statusFilter);

  const res = await apiFetch(`/api/v1/orders?${params.toString()}`);
  document.getElementById('kpiOrdersVal').textContent = String(res.meta.total);
  document.getElementById('badgeOrders').textContent = String(res.meta.total);

  const listEl = document.getElementById('ordersList');
  listEl.innerHTML = '';

  if (res.data.length === 0) {
    listEl.innerHTML = `<div class="empty-box">${t('emptyState')}</div>`;
    return;
  }

  const canUpdateStatus =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF'].includes(state.user.role);

  res.data.forEach((order) => {
    const card = document.createElement('div');
    card.className = 'entity-card';
    const nextStep = NEXT_ORDER_STEP[order.status];
    const itemsText = order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ');
    const chipClass =
      order.status === 'COMPLETED'
        ? 'chip-ok'
        : order.status === 'CANCELLED'
          ? 'chip-danger'
          : 'chip-warn';

    const stepIndex = ORDER_STEPS.indexOf(order.status);
    const stepBars = ORDER_STEPS.map((_s, idx) => {
      if (order.status === 'CANCELLED') return '<span class="order-step-dot cancel"></span>';
      if (order.status === 'COMPLETED') return '<span class="order-step-dot complete"></span>';
      return `<span class="order-step-dot ${idx <= stepIndex ? 'done' : ''}"></span>`;
    }).join('');

    card.innerHTML = `
      <div class="row-between">
        <div>
          <strong>${order.orderNumber}</strong>
          <span class="meta-line"> · ${order.customerName} (${order.channel})</span>
        </div>
        <span class="chip ${chipClass}">${order.statusLabel}</span>
      </div>
      <div class="order-steps">${stepBars}</div>
      <div class="row-between">
        <span class="meta-line">${itemsText}</span>
        <span class="price-tag">${formatRupees(order.totalPaise)}</span>
      </div>
    `;

    if (canUpdateStatus && (nextStep || ['PENDING', 'CONFIRMED', 'PREPARING'].includes(order.status))) {
      const actions = document.createElement('div');
      actions.className = 'head-actions';
      if (nextStep) {
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-primary btn-sm';
        nextBtn.textContent = `${t('nextStatus')}: ${nextStep}`;
        nextBtn.addEventListener('click', () => transitionOrder(order.id, nextStep));
        actions.appendChild(nextBtn);
      }
      if (['PENDING', 'CONFIRMED', 'PREPARING'].includes(order.status)) {
        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.className = 'btn btn-danger-soft btn-sm';
        cancelBtn.textContent = t('cancelOrder');
        cancelBtn.addEventListener('click', () => transitionOrder(order.id, 'CANCELLED'));
        actions.appendChild(cancelBtn);
      }
      card.appendChild(actions);
    }

    listEl.appendChild(card);
  });
}

async function transitionOrder(orderId, status) {
  try {
    const res = await apiFetch(`/api/v1/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    showToast(`${res.message} (${res.data.orderNumber} → ${res.data.statusLabel})`);
    await loadOrders();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadInventory() {
  const listEl = document.getElementById('inventoryList');
  listEl.innerHTML = '';
  const lowOnly = document.getElementById('lowStockFilter').checked;
  try {
    const res = await apiFetch(`/api/v1/inventory?limit=50${lowOnly ? '&lowStockOnly=true' : ''}`);
    const lowCount = res.data.filter((i) => i.isLowStock).length;
    document.getElementById('kpiLowStockVal').textContent = String(lowCount);
    document.getElementById('badgeLowStock').textContent = String(lowCount);

    if (res.data.length === 0) {
      listEl.innerHTML = `<div class="empty-box">${t('emptyState')}</div>`;
      return;
    }

    const canManage =
      state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);

    res.data.forEach((item) => {
      const ratio = Math.min(100, Math.round((item.stockQty / Math.max(item.reorderLevel * 3, 1)) * 100));
      const card = document.createElement('div');
      card.className = 'entity-card';
      card.innerHTML = `
        <div class="row-between">
          <div>
            <strong>${item.name}</strong>
            <span class="meta-line"> · ${item.sku}</span>
          </div>
          <span class="chip ${item.isLowStock ? 'chip-danger' : 'chip-ok'}">
            ${item.isLowStock ? t('lowStock') : t('inStock')}
          </span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${item.isLowStock ? 'low' : 'ok'}" style="width: ${ratio}%"></div>
        </div>
        <div class="row-between">
          <span class="meta-line">${t('stockUnit')}: <strong>${item.stockQty} ${item.unit}</strong> · ${t('reorderAt')}: ${item.reorderLevel} ${item.unit}</span>
          <div class="head-actions"></div>
        </div>
      `;

      if (canManage) {
        const actions = card.querySelector('.head-actions');
        const minusBtn = document.createElement('button');
        minusBtn.type = 'button';
        minusBtn.className = 'btn btn-secondary btn-sm';
        minusBtn.textContent = t('consumeMinus1');
        minusBtn.addEventListener('click', () =>
          adjustStock(item.id, Math.max(0, Number((item.stockQty - 1).toFixed(2))))
        );

        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'btn btn-primary btn-sm';
        plusBtn.textContent = t('restockPlus5');
        plusBtn.addEventListener('click', () =>
          adjustStock(item.id, Number((item.stockQty + 5).toFixed(2)))
        );

        actions.appendChild(minusBtn);
        actions.appendChild(plusBtn);
      }

      listEl.appendChild(card);
    });
  } catch (err) {
    document.getElementById('kpiLowStockVal').textContent = '—';
    document.getElementById('badgeLowStock').textContent = '—';
    listEl.innerHTML = `<div class="empty-box">${err.message}</div>`;
  }
}

async function adjustStock(itemId, nextQty) {
  try {
    const res = await apiFetch(`/api/v1/inventory/${itemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ stockQty: nextQty }),
    });
    showToast(res.message);
    await loadInventory();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadStaff() {
  const listEl = document.getElementById('staffList');
  listEl.innerHTML = '';
  const isAdmin = state.user && state.user.role === 'OUTLET_ADMIN';
  document.getElementById('toggleAddStaffBtn').classList.toggle('hidden', !isAdmin);

  try {
    const res = await apiFetch('/api/v1/staff?limit=50');
    res.data.forEach((member) => {
      const card = document.createElement('div');
      card.className = 'entity-card';
      card.innerHTML = `
        <div class="row-between">
          <div class="brand-row">
            <div class="avatar">${initialsOf(member.name)}</div>
            <div>
              <strong>${member.name}</strong>
              <div class="meta-line">${member.email}</div>
            </div>
          </div>
        </div>
        <div class="row-between">
          <span class="chip chip-info">${member.role}</span>
          <span class="meta-line">${member.preferredLocale.toUpperCase()}</span>
        </div>
      `;

      if (isAdmin && member.id !== state.user.id) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-danger-soft btn-sm';
        delBtn.textContent = t('deleteStaff');
        delBtn.addEventListener('click', async () => {
          try {
            const deleted = await apiFetch(`/api/v1/staff/${member.id}`, { method: 'DELETE' });
            showToast(deleted.message);
            await loadStaff();
          } catch (err) {
            showToast(err.message, true);
          }
        });
        card.querySelector('.row-between:last-child').appendChild(delBtn);
      }
      listEl.appendChild(card);
    });
  } catch (err) {
    listEl.innerHTML = `<div class="empty-box">${err.message}</div>`;
  }
}

async function refreshDashboard() {
  if (!state.token) return;
  document.getElementById('sidebarOutletCode').textContent = state.outlet.code;
  document.getElementById('sidebarOutletName').textContent = state.outlet.name;
  document.getElementById('sidebarOutletCity').textContent =
    `${state.outlet.city}, ${state.outlet.state}`;
  document.getElementById('userAvatar').textContent = initialsOf(state.user.name);
  document.getElementById('userName').textContent = state.user.name;
  document.getElementById('userRole').textContent = state.user.role;
  updateHeaderTitle();

  const canManageMenu =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);
  document.getElementById('toggleAddItemBtn').classList.toggle('hidden', !canManageMenu);

  await Promise.all([loadMenu(), loadOrders(), loadInventory(), loadStaff()]);
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
  });
  updateHeaderTitle();
}

function setLoggedIn(loggedIn) {
  document.getElementById('loginView').classList.toggle('hidden', loggedIn);
  document.getElementById('appView').classList.toggle('hidden', !loggedIn);
}

document.addEventListener('DOMContentLoaded', () => {
  const outletSelect = document.getElementById('outletSelect');
  OUTLETS.forEach((o) => {
    const opt = document.createElement('option');
    opt.value = o.code;
    opt.textContent = o.label;
    outletSelect.appendChild(opt);
  });
  const preselectedOutlet = new URLSearchParams(window.location.search).get('outlet');
  if (preselectedOutlet && OUTLETS.some((o) => o.code === preselectedOutlet)) {
    outletSelect.value = preselectedOutlet;
  }
  outletSelect.addEventListener('change', syncPresetEmail);

  document.querySelectorAll('.role-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.selectedRolePreset = pill.getAttribute('data-role') || 'admin';
      document.querySelectorAll('.role-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      syncPresetEmail();
    });
  });

  syncPresetEmail();
  applyTranslations();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      state.locale = btn.getAttribute('data-lang') || 'en';
      applyTranslations();
      if (state.token) {
        await refreshDashboard();
      }
    });
  });

  document.getElementById('healthCheckBtn').addEventListener('click', async () => {
    try {
      const res = await apiFetch('/api/v1/health?checkDb=true');
      document.getElementById('healthText').textContent = res.data.database.message;
      showToast(`${res.message} — ${res.data.database.message}`);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          outletCode: outletSelect.value,
          email: document.getElementById('emailInput').value,
          password: document.getElementById('passwordInput').value,
        }),
      });
      state.token = res.data.accessToken;
      state.user = res.data.user;
      state.outlet = res.data.outlet;
      state.selectedCategoryId = '';
      setLoggedIn(true);
      switchTab('orders');
      showToast(res.message);
      await refreshDashboard();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    state.token = null;
    state.user = null;
    state.outlet = null;
    document.getElementById('isolationResult').classList.add('hidden');
    setLoggedIn(false);
  });

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab') || 'orders'));
  });

  document.getElementById('refreshAllBtn').addEventListener('click', () => refreshDashboard());
  document.getElementById('dietaryFilter').addEventListener('change', () => loadMenu());
  document.getElementById('orderStatusFilter').addEventListener('change', () => loadOrders());
  document.getElementById('lowStockFilter').addEventListener('change', () => loadInventory());
  document.getElementById('orderMenuItemSelect').addEventListener('change', updateOrderPreview);
  document.getElementById('orderQtyInput').addEventListener('input', updateOrderPreview);

  document.getElementById('testIsolationBtn').addEventListener('click', async () => {
    try {
      await apiFetch('/api/v1/outlet/me', {
        headers: { 'X-Outlet-Id': '000000000000000000000000' },
      });
    } catch (err) {
      document.getElementById('isolationResultText').textContent =
        `Sent header X-Outlet-Id: 000000000000000000000000 → Blocked: ${err.message}`;
      document.getElementById('isolationResult').classList.remove('hidden');
    }
  });

  document.getElementById('closeIsolationBtn').addEventListener('click', () => {
    document.getElementById('isolationResult').classList.add('hidden');
  });

  document.getElementById('createOrderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const notes = document.getElementById('orderNotesInput').value.trim();
      const res = await apiFetch('/api/v1/orders', {
        method: 'POST',
        body: JSON.stringify({
          channel: document.getElementById('orderChannelSelect').value,
          customerName: document.getElementById('orderCustomerInput').value,
          ...(notes ? { notes } : {}),
          items: [
            {
              menuItemId: document.getElementById('orderMenuItemSelect').value,
              quantity: Number(document.getElementById('orderQtyInput').value),
            },
          ],
        }),
      });
      showToast(`${res.message} (${res.data.orderNumber})`);
      document.getElementById('orderCustomerInput').value = '';
      document.getElementById('orderNotesInput').value = '';
      document.getElementById('orderQtyInput').value = '1';
      updateOrderPreview();
      await loadOrders();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('toggleAddItemBtn').addEventListener('click', () => {
    document.getElementById('addMenuItemForm').classList.toggle('hidden');
  });

  document.getElementById('addMenuItemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const priceRupees = Number(document.getElementById('newItemPrice').value);
      const res = await apiFetch('/api/v1/menu-items', {
        method: 'POST',
        body: JSON.stringify({
          categoryId: document.getElementById('newItemCategory').value,
          sku: document.getElementById('newItemSku').value,
          pricePaise: Math.round(priceRupees * 100),
          dietaryType: document.getElementById('newItemDietary').value,
          prepTimeMins: Number(document.getElementById('newItemPrep').value),
          nameI18n: {
            en: document.getElementById('newItemEn').value,
            hi: document.getElementById('newItemHi').value,
            gu: document.getElementById('newItemGu').value,
          },
        }),
      });
      showToast(res.message);
      e.target.reset();
      document.getElementById('addMenuItemForm').classList.add('hidden');
      await loadMenu();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('toggleAddStaffBtn').addEventListener('click', () => {
    document.getElementById('addStaffForm').classList.toggle('hidden');
  });

  document.getElementById('addStaffForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/v1/staff', {
        method: 'POST',
        body: JSON.stringify({
          name: document.getElementById('newStaffName').value,
          email: document.getElementById('newStaffEmail').value,
          password: document.getElementById('newStaffPassword').value,
          role: document.getElementById('newStaffRole').value,
          preferredLocale: document.getElementById('newStaffLocale').value,
        }),
      });
      showToast(res.message);
      e.target.reset();
      document.getElementById('newStaffPassword').value = 'CloudKitchen@123';
      document.getElementById('addStaffForm').classList.add('hidden');
      await loadStaff();
    } catch (err) {
      showToast(err.message, true);
    }
  });
});
