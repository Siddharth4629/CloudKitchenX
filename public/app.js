const OUTLETS = [
  { code: 'CKX-AMD-01', label: 'Kathiyawadi Spice Kitchen (Ahmedabad)' },
  { code: 'CKX-AMD-02', label: 'Saffron Tandoor House (Ahmedabad)' },
  { code: 'CKX-SRT-03', label: 'Surti Zayka Cloud Kitchen (Surat)' },
  { code: 'CKX-VAD-04', label: 'Royal Thali Express (Vadodara)' },
  { code: 'CKX-MUM-05', label: 'Bombay Curry Co. (Mumbai)' },
  { code: 'CKX-MUM-06', label: 'Coastal Flame Bistro (Mumbai)' },
  { code: 'CKX-PUN-07', label: 'Deccan Bowl Kitchen (Pune)' },
  { code: 'CKX-DEL-08', label: 'Dilli Darbar Kitchens (New Delhi)' },
  { code: 'CKX-GUR-09', label: 'Urban Kebabs & Bowls (Gurugram)' },
  { code: 'CKX-JAI-10', label: 'Rajwada Spice Trail (Jaipur)' },
  { code: 'CKX-BLR-11', label: 'Filter Kaapi & Dosa Lab (Bengaluru)' },
  { code: 'CKX-HYD-12', label: 'Nizam Biryani House (Hyderabad)' },
];

const UI_STRINGS = {
  en: {
    heroBadge: 'Enterprise Operations Console',
    heroEyebrow: '12 OUTLETS · STRICT TENANT ISOLATION',
    heroHeadline: 'Branch-scoped kitchen operations, secured by JWT.',
    heroCopy:
      'Sign in to any of the 12 cloud-kitchen outlets across India. Every session enforces strict tenant boundaries, role-based permissions, and live English, Hindi, and Gujarati localization.',
    pillar1: 'Zero cross-branch reads, mutations, or ID leaks (HTTP 403 / 404)',
    pillar2: '4-role RBAC across Admin, Manager, Kitchen Staff, and Cashier',
    pillar3: 'Full Accept-Language localization in English, Hindi, and Gujarati',
    checkHealthBtn: 'Verify API & MongoDB',
    backHome: '← Overview',
    openDocs: 'Swagger Docs →',
    openDocsShort: 'OpenAPI / Swagger',
    loginTitle: 'Sign in to branch console',
    loginHint: 'Select an outlet and role preset below — demo credentials populate automatically.',
    signInTab: 'Sign In',
    branchTab: 'New Branch',
    registerBranchTitle: 'Register as a new branch',
    registerBranchHint: 'Launch a new isolated cloud-kitchen outlet with its own Outlet Admin workspace.',
    branchCodeLabel: 'Branch Code',
    branchNameLabel: 'Branch Name',
    cityLabel: 'City',
    stateLabel: 'State',
    addressLabel: 'Branch Address',
    phoneLabel: 'Phone',
    defaultLangLabel: 'Default Language',
    branchAdminSection: 'Initial Outlet Admin',
    adminNameLabel: 'Admin Full Name',
    adminEmailLabel: 'Admin Email',
    registerBranchBtn: 'Register Branch & Sign In',
    registerNewBranchOption: '+ Register as a new branch...',
    outletLabel: 'Restaurant / Branch',
    quickRoleLabel: 'Select Role',
    roleAdminFull: 'Outlet Admin (OUTLET_ADMIN)',
    roleManagerFull: 'Kitchen Manager (KITCHEN_MANAGER)',
    roleChefFull: 'Kitchen Staff (KITCHEN_STAFF)',
    roleCashierFull: 'Cashier (CASHIER)',
    emailLabel: 'Work Email',
    passwordLabel: 'Password',
    signInBtn: 'Sign In',
    themeDark: 'Dark',
    themeLight: 'Light',
    activeBranchLabel: 'ACTIVE TENANT',
    logout: 'Sign Out',
    tabOrders: 'Orders & Kitchen',
    tabMenu: 'Menu Catalog',
    tabInventory: 'Inventory',
    tabStaff: 'Team & Roles',
    testIsolationBtn: 'Verify Isolation',
    refreshBtn: 'Refresh',
    isolationVerifiedTitle: 'Tenant Isolation Verified (HTTP 403)',
    kpiOrders: 'Branch Orders',
    kpiMenuItems: 'Menu Items',
    kpiCategories: 'Categories',
    kpiLowStock: 'Low Stock Alerts',
    placeOrderTitle: 'Create Order (POS)',
    posTag: 'Server-Priced',
    customerNameLabel: 'Customer Name',
    channelLabel: 'Channel',
    quantityLabel: 'Quantity',
    selectItemLabel: 'Menu Item',
    notesLabel: 'Kitchen Notes',
    estimatedTotal: 'Estimated Total',
    createOrderBtn: 'Submit Order',
    ordersListTitle: 'Kitchen Order Queue',
    allStatuses: 'All Statuses',
    menuItemsTitle: 'Branch Menu Catalog',
    allCategories: 'All Categories',
    allDietary: 'All Dietary',
    addItemBtn: '+ Add Item',
    categoryLabel: 'Category',
    priceRupeesLabel: 'Price (₹)',
    dietaryLabel: 'Dietary',
    prepMinsLabel: 'Prep Time (min)',
    saveItemBtn: 'Save Item',
    inventoryTitle: 'Branch Inventory',
    lowStockOnlyLabel: 'Low Stock Only',
    staffTitle: 'Branch Team & Roles',
    addStaffBtn: '+ Add Member',
    staffNameLabel: 'Full Name',
    roleLabel: 'Role',
    preferredLangLabel: 'Preferred Language',
    saveStaffBtn: 'Create Member',
    emptyState: 'No matching records found for this branch.',
    available: 'Available',
    unavailable: 'Unavailable',
    toggleAvailability: 'Toggle Availability',
    lowStock: 'Low Stock',
    inStock: 'Healthy',
    nextStatus: 'Move to',
    cancelOrder: 'Cancel',
    deleteStaff: 'Remove',
    colSku: 'SKU',
    colItem: 'Item',
    colStock: 'Stock Level',
    colReorder: 'Reorder At',
    colStatus: 'Status',
    colActions: 'Actions',
    colMember: 'Member',
    colRole: 'Role',
    colLocale: 'Locale',
    searchPlaceholder: 'Search current view...',
  },
  hi: {
    heroBadge: 'एंटरप्राइज ऑपरेशंस कंसोल',
    heroEyebrow: '12 आउटलेट्स · सख्त टेनेंट आइसोलेशन',
    heroHeadline: 'JWT से सुरक्षित शाखा-आधारित किचन संचालन।',
    heroCopy:
      'भारत के किसी भी 12 क्लाउड-किचन आउटलेट में साइन इन करें। प्रत्येक सत्र सख्त टेनेंट सीमा, भूमिका अनुमतियाँ और अंग्रेज़ी, हिन्दी व गुजराती सपोर्ट लागू करता है।',
    pillar1: 'अन्य शाखा का डेटा पढ़ना या बदलना पूरी तरह अवरुद्ध (HTTP 403 / 404)',
    pillar2: 'एडमिन, मैनेजर, किचन स्टाफ और कैशियर के लिए 4-रोल RBAC',
    pillar3: 'अंग्रेज़ी, हिन्दी और गुजराती में पूर्ण Accept-Language लोकलाइज़ेशन',
    checkHealthBtn: 'API और MongoDB जांचें',
    backHome: '← होम',
    openDocs: 'स्वैगर डॉक्स →',
    openDocsShort: 'OpenAPI / स्वैगर',
    loginTitle: 'शाखा कंसोल में साइन इन करें',
    loginHint: 'नीचे आउटलेट और भूमिका चुनें — डेमो क्रेडेंशियल अपने आप भर जाएंगे।',
    signInTab: 'साइन इन',
    branchTab: 'नई शाखा',
    registerBranchTitle: 'नई शाखा के रूप में पंजीकरण करें',
    registerBranchHint: 'अपने अलग आउटलेट एडमिन वर्कस्पेस के साथ एक नई क्लाउड-किचन शाखा शुरू करें।',
    branchCodeLabel: 'शाखा कोड',
    branchNameLabel: 'शाखा का नाम',
    cityLabel: 'शहर',
    stateLabel: 'राज्य',
    addressLabel: 'शाखा का पता',
    phoneLabel: 'फ़ोन नंबर',
    defaultLangLabel: 'डिफ़ॉल्ट भाषा',
    branchAdminSection: 'प्रारंभिक आउटलेट एडमिन',
    adminNameLabel: 'एडमिन का पूरा नाम',
    adminEmailLabel: 'एडमिन ईमेल',
    registerBranchBtn: 'शाखा पंजीकृत करें और साइन इन करें',
    registerNewBranchOption: '+ नई शाखा के रूप में पंजीकरण करें...',
    outletLabel: 'रेस्टोरेंट / शाखा',
    quickRoleLabel: 'भूमिका चुनें',
    roleAdminFull: 'आउटलेट एडमिन (OUTLET_ADMIN)',
    roleManagerFull: 'किचन मैनेजर (KITCHEN_MANAGER)',
    roleChefFull: 'किचन स्टाफ (KITCHEN_STAFF)',
    roleCashierFull: 'कैशियर (CASHIER)',
    emailLabel: 'कार्य ईमेल',
    passwordLabel: 'पासवर्ड',
    signInBtn: 'साइन इन करें',
    themeDark: 'डार्क',
    themeLight: 'लाइट',
    activeBranchLabel: 'सक्रिय टेनेंट',
    logout: 'साइन आउट',
    tabOrders: 'ऑर्डर और किचन',
    tabMenu: 'मेन्यू कैटलॉग',
    tabInventory: 'इन्वेंट्री',
    tabStaff: 'टीम और भूमिकाएँ',
    testIsolationBtn: 'आइसोलेशन जांचें',
    refreshBtn: 'रीफ्रेश',
    isolationVerifiedTitle: 'टेनेंट आइसोलेशन सत्यापित (HTTP 403)',
    kpiOrders: 'शाखा ऑर्डर',
    kpiMenuItems: 'मेन्यू आइटम',
    kpiCategories: 'श्रेणियाँ',
    kpiLowStock: 'कम स्टॉक अलर्ट',
    placeOrderTitle: 'ऑर्डर बनाएं (POS)',
    posTag: 'सर्वर-गणित',
    customerNameLabel: 'ग्राहक का नाम',
    channelLabel: 'चैनल',
    quantityLabel: 'मात्रा',
    selectItemLabel: 'मेन्यू आइटम',
    notesLabel: 'किचन नोट्स',
    estimatedTotal: 'अनुमानित कुल',
    createOrderBtn: 'ऑर्डर सबमिट करें',
    ordersListTitle: 'किचन ऑर्डर कतार',
    allStatuses: 'सभी स्थितियाँ',
    menuItemsTitle: 'शाखा मेन्यू कैटलॉग',
    allCategories: 'सभी श्रेणियाँ',
    allDietary: 'सभी आहार',
    addItemBtn: '+ आइटम जोड़ें',
    categoryLabel: 'श्रेणी',
    priceRupeesLabel: 'मूल्य (₹)',
    dietaryLabel: 'आहार प्रकार',
    prepMinsLabel: 'तैयारी समय (मिनट)',
    saveItemBtn: 'आइटम सहेजें',
    inventoryTitle: 'शाखा इन्वेंट्री',
    lowStockOnlyLabel: 'केवल कम स्टॉक',
    staffTitle: 'शाखा टीम और भूमिकाएँ',
    addStaffBtn: '+ सदस्य जोड़ें',
    staffNameLabel: 'पूरा नाम',
    roleLabel: 'भूमिका',
    preferredLangLabel: 'पसंदीदा भाषा',
    saveStaffBtn: 'सदस्य बनाएं',
    emptyState: 'इस शाखा के लिए कोई रिकॉर्ड नहीं मिला।',
    available: 'उपलब्ध',
    unavailable: 'अनुपलब्ध',
    toggleAvailability: 'उपलब्धता बदलें',
    lowStock: 'कम स्टॉक',
    inStock: 'पर्याप्त',
    nextStatus: 'आगे बढ़ाएं',
    cancelOrder: 'रद्द करें',
    deleteStaff: 'हटाएं',
    colSku: 'SKU',
    colItem: 'आइटम',
    colStock: 'स्टॉक स्तर',
    colReorder: 'रीऑर्डर स्तर',
    colStatus: 'स्थिति',
    colActions: 'क्रियाएँ',
    colMember: 'सदस्य',
    colRole: 'भूमिका',
    colLocale: 'भाषा',
    searchPlaceholder: 'खोजें...',
  },
  gu: {
    heroBadge: 'એન્ટરપ્રાઇઝ ઓપરેશન્સ કન્સોલ',
    heroEyebrow: '12 આઉટલેટ્સ · સખત ટેનન્ટ આઇસોલેશન',
    heroHeadline: 'JWT થી સુરક્ષિત શાખા-આધારિત કિચન સંચાલન.',
    heroCopy:
      'ભારતના કોઈપણ 12 ક્લાઉડ-કિચન આઉટલેટમાં સાઇન ઇન કરો. દરેક સત્ર સખત ટેનન્ટ સીમા, રોલ-આધારિત પરવાનગીઓ અને અંગ્રેજી, હિન્દી તથા ગુજરાતી સપોર્ટ લાગુ કરે છે.',
    pillar1: 'અન્ય શાખાનો ડેટા વાંચવો કે બદલવો સંપૂર્ણ અવરોધિત (HTTP 403 / 404)',
    pillar2: 'એડમિન, મેનેજર, કિચન સ્ટાફ અને કેશિયર માટે 4-રોલ RBAC',
    pillar3: 'અંગ્રેજી, હિન્દી અને ગુજરાતીમાં સંપૂર્ણ Accept-Language સપોર્ટ',
    checkHealthBtn: 'API અને MongoDB તપાસો',
    backHome: '← હોમ',
    openDocs: 'સ્વેગર ડોક્સ →',
    openDocsShort: 'OpenAPI / સ્વેગર',
    loginTitle: 'શાખા કન્સોલમાં સાઇન ઇન કરો',
    loginHint: 'નીચે આઉટલેટ અને ભૂમિકા પસંદ કરો — ડેમો વિગતો આપમેળે ભરાઈ જશે.',
    signInTab: 'સાઇન ઇન',
    branchTab: 'નવી શાખા',
    registerBranchTitle: 'નવી શાખા તરીકે નોંધણી કરો',
    registerBranchHint: 'પોતાના અલગ આઉટલેટ એડમિન વર્કસ્પેસ સાથે નવી ક્લાઉડ-કિચન શાખા શરૂ કરો.',
    branchCodeLabel: 'શાખા કોડ',
    branchNameLabel: 'શાખાનું નામ',
    cityLabel: 'શહેર',
    stateLabel: 'રાજ્ય',
    addressLabel: 'શાખાનું સરનામું',
    phoneLabel: 'ફોન નંબર',
    defaultLangLabel: 'ડિફોલ્ટ ભાષા',
    branchAdminSection: 'પ્રારંભિક આઉટલેટ એડમિન',
    adminNameLabel: 'એડમિનનું પૂરું નામ',
    adminEmailLabel: 'એડમિન ઇમેઇલ',
    registerBranchBtn: 'શાખા નોંધો અને સાઇન ઇન કરો',
    registerNewBranchOption: '+ નવી શાખા તરીકે નોંધણી કરો...',
    outletLabel: 'રેસ્ટોરન્ટ / શાખા',
    quickRoleLabel: 'ભૂમિકા પસંદ કરો',
    roleAdminFull: 'આઉટલેટ એડમિન (OUTLET_ADMIN)',
    roleManagerFull: 'કિચન મેનેજર (KITCHEN_MANAGER)',
    roleChefFull: 'કિચન સ્ટાફ (KITCHEN_STAFF)',
    roleCashierFull: 'કેશિયર (CASHIER)',
    emailLabel: 'કાર્ય ઇમેઇલ',
    passwordLabel: 'પાસવર્ડ',
    signInBtn: 'સાઇન ઇન કરો',
    themeDark: 'ડાર્ક',
    themeLight: 'લાઇટ',
    activeBranchLabel: 'સક્રિય ટેનન્ટ',
    logout: 'સાઇન આઉટ',
    tabOrders: 'ઓર્ડર્સ અને કિચન',
    tabMenu: 'મેનુ કેટલોગ',
    tabInventory: 'ઇન્વેન્ટરી',
    tabStaff: 'ટીમ અને ભૂમિકાઓ',
    testIsolationBtn: 'આઇસોલેશન તપાસો',
    refreshBtn: 'રિફ્રેશ',
    isolationVerifiedTitle: 'ટેનન્ટ આઇસોલેશન ચકાસાયેલ (HTTP 403)',
    kpiOrders: 'શાખા ઓર્ડર્સ',
    kpiMenuItems: 'મેનુ આઇટમ્સ',
    kpiCategories: 'કેટેગરીઝ',
    kpiLowStock: 'ઓછા સ્ટોક એલર્ટ',
    placeOrderTitle: 'નવો ઓર્ડર (POS)',
    posTag: 'સર્વર-ગણતરી',
    customerNameLabel: 'ગ્રાહકનું નામ',
    channelLabel: 'ચેનલ',
    quantityLabel: 'જથ્થો',
    selectItemLabel: 'મેનુ આઇટમ',
    notesLabel: 'કિચન નોંધ',
    estimatedTotal: 'અંદાજિત કુલ',
    createOrderBtn: 'ઓર્ડર સબમિટ કરો',
    ordersListTitle: 'કિચન ઓર્ડર કતાર',
    allStatuses: 'બધી સ્થિતિઓ',
    menuItemsTitle: 'શાખા મેનુ કેટલોગ',
    allCategories: 'બધી કેટેગરીઝ',
    allDietary: 'બધા આહાર',
    addItemBtn: '+ આઇટમ ઉમેરો',
    categoryLabel: 'કેટેગરી',
    priceRupeesLabel: 'કિંમત (₹)',
    dietaryLabel: 'આહાર પ્રકાર',
    prepMinsLabel: 'તૈયારી સમય (મિનિટ)',
    saveItemBtn: 'આઇટમ સાચવો',
    inventoryTitle: 'શાખા ઇન્વેન્ટરી',
    lowStockOnlyLabel: 'ફક્ત ઓછો સ્ટોક',
    staffTitle: 'શાખા ટીમ અને ભૂમિકાઓ',
    addStaffBtn: '+ સભ્ય ઉમેરો',
    staffNameLabel: 'પૂરું નામ',
    roleLabel: 'ભૂમિકા',
    preferredLangLabel: 'પસંદગીની ભાષા',
    saveStaffBtn: 'સભ્ય બનાવો',
    emptyState: 'આ શાખા માટે કોઈ રેકોર્ડ મળ્યો નથી.',
    available: 'ઉપલબ્ધ',
    unavailable: 'અનુપલબ્ધ',
    toggleAvailability: 'ઉપલબ્ધતા બદલો',
    lowStock: 'ઓછો સ્ટોક',
    inStock: 'પૂરતો સ્ટોક',
    nextStatus: 'આગળ વધારો',
    cancelOrder: 'રદ કરો',
    deleteStaff: 'દૂર કરો',
    colSku: 'SKU',
    colItem: 'આઇટમ',
    colStock: 'સ્ટોક સ્તર',
    colReorder: 'રીઓર્ડર સ્તર',
    colStatus: 'સ્થિતિ',
    colActions: 'ક્રિયાઓ',
    colMember: 'સભ્ય',
    colRole: 'ભૂમિકા',
    colLocale: 'ભાષા',
    searchPlaceholder: 'શોધો...',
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
  theme: localStorage.getItem('ckx-theme') === 'dark' ? 'dark' : 'light',
  sidebarCollapsed: localStorage.getItem('ckx-sidebar-collapsed') === 'true',
  allowPublicBranchRegistration: false,
  activeTab: 'orders',
  selectedRolePreset: 'admin',
  selectedCategoryId: '',
  searchQuery: '',
  token: null,
  user: null,
  outlet: null,
  outlets: OUTLETS.slice(),
  categories: [],
  menuItems: [],
};

let toastTimer = null;

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function renderEmptyBox(container, message) {
  container.replaceChildren(createEl('div', 'empty-box', message));
}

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

function updateHeaderTitle() {
  const titleMap = {
    orders: 'tabOrders',
    menu: 'tabMenu',
    inventory: 'tabInventory',
    staff: 'tabStaff',
  };
  document.getElementById('pageTitle').textContent = t(titleMap[state.activeTab] || 'tabOrders');
  if (state.outlet && state.user) {
    document.getElementById('breadcrumbText').textContent =
      `CloudKitchenX / ${state.outlet.code} / ${state.user.role}`;
  }
}

function applySidebarState() {
  const shell = document.getElementById('appView');
  const btn = document.getElementById('sidebarToggleBtn');
  if (!shell) return;
  shell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
  if (btn) {
    const label = state.sidebarCollapsed ? 'Expand sidebar' : 'Minimize sidebar';
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.querySelector('.icon-moon').classList.toggle('hidden', state.theme === 'dark');
    btn.querySelector('.icon-sun').classList.toggle('hidden', state.theme !== 'dark');
    const label = btn.querySelector('[data-theme-label]');
    if (label) {
      label.textContent = state.theme === 'dark' ? t('themeLight') : t('themeDark');
    }
  });
}

function applyAuthConfig() {
  const tabsEl = document.getElementById('authModeTabs');
  if (tabsEl) {
    tabsEl.classList.toggle('hidden', !state.allowPublicBranchRegistration);
  }
  if (!state.allowPublicBranchRegistration) {
    setAuthMode('signin');
  }
}

function populateOutletSelects(preferredCode) {
  const outletSelect = document.getElementById('outletSelect');
  const prevLogin = preferredCode || outletSelect.value;

  outletSelect.replaceChildren();
  state.outlets.forEach((o) => {
    const opt = createEl('option', '', o.label);
    opt.value = o.code;
    outletSelect.appendChild(opt);
  });

  if (state.allowPublicBranchRegistration) {
    const addOpt = createEl('option', '', t('registerNewBranchOption'));
    addOpt.value = '__NEW_BRANCH__';
    outletSelect.appendChild(addOpt);
  }

  if (prevLogin && state.outlets.some((o) => o.code === prevLogin)) {
    outletSelect.value = prevLogin;
  }
  syncPresetEmail();
}

async function fetchAuthConfig() {
  try {
    const res = await apiFetch('/api/v1/auth/config');
    state.allowPublicBranchRegistration = Boolean(
      res.data && res.data.allowPublicBranchRegistration
    );
  } catch {
    state.allowPublicBranchRegistration = false;
  }
  applyAuthConfig();
}

async function fetchLiveOutlets(preferredCode) {
  try {
    const res = await apiFetch('/api/v1/auth/outlets');
    if (Array.isArray(res.data) && res.data.length > 0) {
      state.outlets = res.data.map((o) => ({
        code: o.code,
        label: `${o.name} (${o.city})`,
      }));
    }
  } catch {
    // Keep fallback list if offline
  }
  populateOutletSelects(preferredCode);
}

function setAuthMode(mode) {
  const effectiveMode =
    mode === 'branch' && state.allowPublicBranchRegistration ? 'branch' : 'signin';
  document.querySelectorAll('.auth-tab').forEach((tBtn) => {
    tBtn.classList.toggle('active', tBtn.getAttribute('data-auth-mode') === effectiveMode);
  });
  document.getElementById('signInPane').classList.toggle('hidden', effectiveMode !== 'signin');
  document.getElementById('branchPane').classList.toggle('hidden', effectiveMode !== 'branch');
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('[data-lang-select]').forEach((sel) => {
    sel.value = state.locale;
  });
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) searchInput.placeholder = t('searchPlaceholder');
  document.querySelectorAll('option[value="__NEW_BRANCH__"]').forEach((opt) => {
    opt.textContent = t('registerNewBranchOption');
  });
  applyTheme();
  updateHeaderTitle();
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
    throw err;
  }
  return body;
}

function syncPresetEmail() {
  const code = document.getElementById('outletSelect').value.toLowerCase();
  if (!code || code === '__new_branch__') return;
  document.getElementById('emailInput').value =
    `${state.selectedRolePreset}@${code}.cloudkitchenx.local`;
}

function updateOrderPreview() {
  const itemId = document.getElementById('orderMenuItemSelect').value;
  const qty = Math.max(1, Number(document.getElementById('orderQtyInput').value || 1));
  const found = state.menuItems.find((i) => i.id === itemId);
  document.getElementById('orderTotalPreview').textContent = formatRupees(
    found ? found.pricePaise * qty : 0
  );
}

function renderCategoryChips() {
  const container = document.getElementById('categoryChips');
  container.replaceChildren();

  const allBtn = createEl(
    'button',
    `filter-chip ${state.selectedCategoryId === '' ? 'active' : ''}`,
    t('allCategories')
  );
  allBtn.type = 'button';
  allBtn.addEventListener('click', () => {
    state.selectedCategoryId = '';
    void loadMenu();
  });
  container.appendChild(allBtn);

  state.categories.forEach((cat) => {
    const btn = createEl(
      'button',
      `filter-chip ${state.selectedCategoryId === cat.id ? 'active' : ''}`,
      cat.name
    );
    btn.type = 'button';
    btn.addEventListener('click', () => {
      state.selectedCategoryId = cat.id;
      void loadMenu();
    });
    container.appendChild(btn);
  });

  const newItemCatSelect = document.getElementById('newItemCategory');
  const prevVal = newItemCatSelect.value;
  newItemCatSelect.replaceChildren();
  state.categories.forEach((cat) => {
    const opt = createEl('option', '', cat.name);
    opt.value = cat.id;
    newItemCatSelect.appendChild(opt);
  });
  if (prevVal) newItemCatSelect.value = prevVal;
}

async function loadMenu() {
  const dietary = document.getElementById('dietaryFilter').value;
  const params = new URLSearchParams({ limit: '50' });
  if (dietary) params.set('dietaryType', dietary);
  if (state.selectedCategoryId) params.set('categoryId', state.selectedCategoryId);
  if (state.searchQuery) params.set('search', state.searchQuery);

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
  listEl.replaceChildren();

  const orderSelect = document.getElementById('orderMenuItemSelect');
  const prevSelected = orderSelect.value;
  orderSelect.replaceChildren();

  if (itemRes.data.length === 0) {
    renderEmptyBox(listEl, t('emptyState'));
    updateOrderPreview();
    return;
  }

  const canManageMenu =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);

  itemRes.data.forEach((item) => {
    const card = createEl('div', 'entity-card');

    const titleRow = createEl('div', 'row-between');
    titleRow.appendChild(createEl('strong', '', item.name));
    titleRow.appendChild(createEl('span', 'price-tag tabular', formatRupees(item.pricePaise)));
    card.appendChild(titleRow);

    card.appendChild(createEl('div', 'meta-line', item.description || ''));

    const badgesRow = createEl('div', 'row-between');
    badgesRow.appendChild(createEl('span', 'tag tag-info', item.dietaryLabel));
    badgesRow.appendChild(
      createEl(
        'span',
        `tag ${item.isAvailable ? 'tag-ok' : 'tag-danger'}`,
        item.isAvailable ? t('available') : t('unavailable')
      )
    );
    card.appendChild(badgesRow);

    const footerRow = createEl('div', 'row-between');
    footerRow.appendChild(createEl('span', 'mono', `${item.sku} · ${item.prepTimeMins}m`));

    if (canManageMenu) {
      const toggleBtn = createEl('button', 'btn btn-secondary btn-sm', t('toggleAvailability'));
      toggleBtn.type = 'button';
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
      footerRow.appendChild(toggleBtn);
    }

    card.appendChild(footerRow);
    listEl.appendChild(card);

    if (item.isAvailable) {
      const opt = createEl('option', '', `${item.name} — ${formatRupees(item.pricePaise)}`);
      opt.value = item.id;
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
  if (state.searchQuery) params.set('search', state.searchQuery);

  const res = await apiFetch(`/api/v1/orders?${params.toString()}`);
  document.getElementById('kpiOrdersVal').textContent = String(res.meta.total);
  document.getElementById('badgeOrders').textContent = String(res.meta.total);

  const listEl = document.getElementById('ordersList');
  listEl.replaceChildren();

  if (res.data.length === 0) {
    renderEmptyBox(listEl, t('emptyState'));
    return;
  }

  const canUpdateStatus =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF'].includes(state.user.role);

  res.data.forEach((order) => {
    const card = createEl('div', 'entity-card');
    const nextStep = NEXT_ORDER_STEP[order.status];
    const itemsText = order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ');
    const tagClass =
      order.status === 'COMPLETED'
        ? 'tag-ok'
        : order.status === 'CANCELLED'
          ? 'tag-danger'
          : 'tag-warn';

    const topRow = createEl('div', 'row-between');
    const idGroup = createEl('div');
    idGroup.appendChild(createEl('strong', 'mono', order.orderNumber));
    idGroup.appendChild(
      createEl('span', 'meta-line', ` · ${order.customerName} · ${order.channel}`)
    );
    topRow.appendChild(idGroup);
    topRow.appendChild(createEl('span', `tag ${tagClass}`, order.statusLabel));
    card.appendChild(topRow);

    const stepIndex = ORDER_STEPS.indexOf(order.status);
    const stepsEl = createEl('div', 'order-steps');
    ORDER_STEPS.forEach((_s, idx) => {
      let cls = 'step-seg';
      if (order.status === 'CANCELLED') cls = 'step-seg cancel';
      else if (order.status === 'COMPLETED') cls = 'step-seg complete';
      else if (idx <= stepIndex) cls = 'step-seg done';
      stepsEl.appendChild(createEl('span', cls));
    });
    card.appendChild(stepsEl);

    const bottomRow = createEl('div', 'row-between');
    bottomRow.appendChild(createEl('span', 'meta-line', itemsText));
    bottomRow.appendChild(createEl('span', 'price-tag tabular', formatRupees(order.totalPaise)));
    card.appendChild(bottomRow);

    if (
      canUpdateStatus &&
      (nextStep || ['PENDING', 'CONFIRMED', 'PREPARING'].includes(order.status))
    ) {
      const actions = createEl('div', 'head-actions');
      if (nextStep) {
        const nextBtn = createEl('button', 'btn btn-primary btn-sm', `${t('nextStatus')}: ${nextStep}`);
        nextBtn.type = 'button';
        nextBtn.addEventListener('click', () => transitionOrder(order.id, nextStep));
        actions.appendChild(nextBtn);
      }
      if (['PENDING', 'CONFIRMED', 'PREPARING'].includes(order.status)) {
        const cancelBtn = createEl('button', 'btn btn-danger-soft btn-sm', t('cancelOrder'));
        cancelBtn.type = 'button';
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
  const container = document.getElementById('inventoryContainer');
  container.replaceChildren();
  const lowOnly = document.getElementById('lowStockFilter').checked;
  const params = new URLSearchParams({ limit: '50' });
  if (lowOnly) params.set('lowStockOnly', 'true');
  if (state.searchQuery) params.set('search', state.searchQuery);

  try {
    const res = await apiFetch(`/api/v1/inventory?${params.toString()}`);
    const lowCount = res.data.filter((i) => i.isLowStock).length;
    document.getElementById('kpiLowStockVal').textContent = String(lowCount);
    document.getElementById('badgeLowStock').textContent = String(lowCount);

    if (res.data.length === 0) {
      renderEmptyBox(container, t('emptyState'));
      return;
    }

    const canManage =
      state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);

    const table = createEl('table', 'data-table');
    const thead = createEl('thead');
    const headRow = createEl('tr');
    const headers = [t('colSku'), t('colItem'), t('colStock'), t('colReorder'), t('colStatus')];
    if (canManage) headers.push(t('colActions'));
    headers.forEach((label) => headRow.appendChild(createEl('th', '', label)));
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = createEl('tbody');
    res.data.forEach((item) => {
      const ratio = Math.min(
        100,
        Math.round((item.stockQty / Math.max(item.reorderLevel * 3, 1)) * 100)
      );
      const tr = createEl('tr');

      tr.appendChild(createEl('td', 'mono', item.sku));

      const nameTd = createEl('td');
      nameTd.appendChild(createEl('strong', '', item.name));
      tr.appendChild(nameTd);

      const stockTd = createEl('td');
      const meter = createEl('div', 'stock-meter');
      const qtySpan = createEl('span', 'tabular');
      qtySpan.appendChild(createEl('strong', '', String(item.stockQty)));
      qtySpan.appendChild(document.createTextNode(` ${item.unit}`));
      meter.appendChild(qtySpan);

      const track = createEl('div', 'progress-track');
      const fill = createEl('div', `progress-fill ${item.isLowStock ? 'low' : 'ok'}`);
      fill.style.width = `${ratio}%`;
      track.appendChild(fill);
      meter.appendChild(track);
      stockTd.appendChild(meter);
      tr.appendChild(stockTd);

      tr.appendChild(createEl('td', 'tabular meta-line', `${item.reorderLevel} ${item.unit}`));

      const statusTd = createEl('td');
      statusTd.appendChild(
        createEl(
          'span',
          `tag ${item.isLowStock ? 'tag-danger' : 'tag-ok'}`,
          item.isLowStock ? t('lowStock') : t('inStock')
        )
      );
      tr.appendChild(statusTd);

      if (canManage) {
        const td = createEl('td');
        const actions = createEl('div', 'head-actions');

        const minusBtn = createEl('button', 'btn btn-secondary btn-sm tabular', '-1');
        minusBtn.type = 'button';
        minusBtn.addEventListener('click', () =>
          adjustStock(item.id, Math.max(0, Number((item.stockQty - 1).toFixed(2))))
        );

        const plusBtn = createEl('button', 'btn btn-primary btn-sm tabular', '+5');
        plusBtn.type = 'button';
        plusBtn.addEventListener('click', () =>
          adjustStock(item.id, Number((item.stockQty + 5).toFixed(2)))
        );

        actions.appendChild(minusBtn);
        actions.appendChild(plusBtn);
        td.appendChild(actions);
        tr.appendChild(td);
      }

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    container.appendChild(table);
  } catch (err) {
    document.getElementById('kpiLowStockVal').textContent = '—';
    document.getElementById('badgeLowStock').textContent = '—';
    renderEmptyBox(container, err.message);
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
  const container = document.getElementById('staffContainer');
  container.replaceChildren();
  const isAdmin = state.user && state.user.role === 'OUTLET_ADMIN';
  document.getElementById('toggleAddStaffBtn').classList.toggle('hidden', !isAdmin);

  const params = new URLSearchParams({ limit: '50' });
  if (state.searchQuery) params.set('search', state.searchQuery);

  try {
    const res = await apiFetch(`/api/v1/staff?${params.toString()}`);
    if (res.data.length === 0) {
      renderEmptyBox(container, t('emptyState'));
      return;
    }

    const table = createEl('table', 'data-table');
    const thead = createEl('thead');
    const headRow = createEl('tr');
    [t('colMember'), t('colRole'), t('colLocale'), t('colActions')].forEach((label) => {
      headRow.appendChild(createEl('th', '', label));
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = createEl('tbody');
    res.data.forEach((member) => {
      const tr = createEl('tr');

      const memberTd = createEl('td');
      const cellMember = createEl('div', 'cell-member');
      cellMember.appendChild(createEl('div', 'avatar light', initialsOf(member.name)));
      const infoDiv = createEl('div');
      infoDiv.appendChild(createEl('strong', '', member.name));
      infoDiv.appendChild(createEl('div', 'meta-line', member.email));
      cellMember.appendChild(infoDiv);
      memberTd.appendChild(cellMember);
      tr.appendChild(memberTd);

      const roleTd = createEl('td');
      roleTd.appendChild(createEl('span', 'tag tag-info', member.role));
      tr.appendChild(roleTd);

      tr.appendChild(createEl('td', 'mono', String(member.preferredLocale || 'en').toUpperCase()));

      const actionTd = createEl('td');
      if (isAdmin && member.id !== state.user.id) {
        const delBtn = createEl('button', 'btn btn-danger-soft btn-sm', t('deleteStaff'));
        delBtn.type = 'button';
        delBtn.addEventListener('click', async () => {
          try {
            const deleted = await apiFetch(`/api/v1/staff/${member.id}`, { method: 'DELETE' });
            showToast(deleted.message);
            await loadStaff();
          } catch (err) {
            showToast(err.message, true);
          }
        });
        actionTd.appendChild(delBtn);
      } else {
        actionTd.appendChild(createEl('span', 'meta-line', '—'));
      }
      tr.appendChild(actionTd);
      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    container.appendChild(table);
  } catch (err) {
    renderEmptyBox(container, err.message);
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
  const preselectedOutlet = new URLSearchParams(window.location.search).get('outlet');

  void (async () => {
    await fetchAuthConfig();
    await fetchLiveOutlets(preselectedOutlet);
  })();

  outletSelect.addEventListener('change', () => {
    if (outletSelect.value === '__NEW_BRANCH__') {
      outletSelect.value = state.outlets[0] ? state.outlets[0].code : '';
      if (state.allowPublicBranchRegistration) {
        setAuthMode('branch');
      }
      return;
    }
    syncPresetEmail();
  });

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      setAuthMode(tab.getAttribute('data-auth-mode') || 'signin');
    });
  });

  document.getElementById('registerBranchForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/api/v1/auth/register-branch', {
        method: 'POST',
        body: JSON.stringify({
          code: document.getElementById('branchCodeInput').value.trim().toUpperCase(),
          name: document.getElementById('branchNameInput').value.trim(),
          city: document.getElementById('branchCityInput').value.trim(),
          state: document.getElementById('branchStateInput').value.trim(),
          address: document.getElementById('branchAddressInput').value.trim(),
          phone: document.getElementById('branchPhoneInput').value.trim(),
          defaultLocale: document.getElementById('branchLocaleSelect').value,
          adminName: document.getElementById('branchAdminNameInput').value.trim(),
          adminEmail: document.getElementById('branchAdminEmailInput').value.trim(),
          adminPassword: document.getElementById('branchAdminPasswordInput').value,
        }),
      });
      state.token = res.data.accessToken;
      state.user = res.data.user;
      state.outlet = res.data.outlet;
      state.selectedCategoryId = '';
      state.searchQuery = '';
      document.getElementById('globalSearchInput').value = '';
      e.target.reset();
      await fetchLiveOutlets(res.data.outlet.code);
      setLoggedIn(true);
      switchTab('orders');
      showToast(res.message);
      await refreshDashboard();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  const roleSelect = document.getElementById('roleSelect');
  if (roleSelect) {
    roleSelect.addEventListener('change', () => {
      state.selectedRolePreset = roleSelect.value || 'admin';
      syncPresetEmail();
    });
  }

  applyAuthConfig();
  populateOutletSelects(preselectedOutlet);
  applySidebarState();
  applyTranslations();

  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener('click', () => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      localStorage.setItem('ckx-sidebar-collapsed', String(state.sidebarCollapsed));
      applySidebarState();
    });
  }

  document.querySelectorAll('[data-lang-select]').forEach((sel) => {
    sel.addEventListener('change', async () => {
      state.locale = sel.value || 'en';
      applyTranslations();
      if (state.token) {
        await refreshDashboard();
      }
    });
  });

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ckx-theme', state.theme);
      applyTheme();
    });
  });

  let searchTimer = null;
  document.getElementById('globalSearchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.searchQuery = e.target.value.trim();
      void refreshDashboard();
    }, 250);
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
      state.searchQuery = '';
      document.getElementById('globalSearchInput').value = '';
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
        `X-Outlet-Id: 000000000000000000000000  →  ${err.message}`;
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
