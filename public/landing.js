const OUTLETS = [
  { code: 'CKX-AMD-01', name: 'Kathiyawadi Spice Kitchen', city: 'Ahmedabad, Gujarat', locale: 'GU' },
  { code: 'CKX-AMD-02', name: 'Saffron Tandoor House', city: 'Ahmedabad, Gujarat', locale: 'GU' },
  { code: 'CKX-SRT-03', name: 'Surti Zayka Cloud Kitchen', city: 'Surat, Gujarat', locale: 'GU' },
  { code: 'CKX-VAD-04', name: 'Royal Thali Express', city: 'Vadodara, Gujarat', locale: 'GU' },
  { code: 'CKX-MUM-05', name: 'Bombay Curry Co.', city: 'Mumbai, Maharashtra', locale: 'EN' },
  { code: 'CKX-MUM-06', name: 'Coastal Flame Bistro', city: 'Mumbai, Maharashtra', locale: 'EN' },
  { code: 'CKX-PUN-07', name: 'Deccan Bowl Kitchen', city: 'Pune, Maharashtra', locale: 'EN' },
  { code: 'CKX-DEL-08', name: 'Dilli Darbar Kitchens', city: 'New Delhi, Delhi', locale: 'HI' },
  { code: 'CKX-GUR-09', name: 'Urban Kebabs & Bowls', city: 'Gurugram, Haryana', locale: 'HI' },
  { code: 'CKX-JAI-10', name: 'Rajwada Spice Trail', city: 'Jaipur, Rajasthan', locale: 'HI' },
  { code: 'CKX-BLR-11', name: 'Filter Kaapi & Dosa Lab', city: 'Bengaluru, Karnataka', locale: 'EN' },
  { code: 'CKX-HYD-12', name: 'Nizam Biryani House', city: 'Hyderabad, Telangana', locale: 'EN' },
];

const LANDING_STRINGS = {
  en: {
    brandSub: 'Multi-Tenant API Platform',
    navArchitecture: 'Architecture',
    navRbac: 'RBAC Matrix',
    navOutlets: '12 Branches',
    navLiveApi: 'Live API',
    navDocs: 'API Reference',
    launchConsole: 'Sign In',
    themeDark: 'Dark',
    themeLight: 'Light',
    checkingStatus: 'Checking live database and API status...',
    heroTitle: 'Multi-tenant cloud kitchen infrastructure, isolated by design.',
    heroDesc:
      'A production-grade Food & Beverage REST API serving 12 cloud-kitchen outlets on a shared MongoDB database — with strict per-branch query scoping, JWT role-based permissions, OpenAPI 3.0 documentation, and native English, Hindi, and Gujarati localization.',
    ctaConsole: 'Sign In',
    ctaSwagger: 'View OpenAPI / Swagger',
    statOutlets: 'Isolated Outlets',
    statTests: 'Automated Tests',
    statRoles: 'RBAC Roles',
    statLocales: 'Supported Locales',
    pipe1Title: 'Verified JWT Claims',
    pipe1Desc: 'Extracts userId, role, and outletId exclusively from cryptographically signed access tokens.',
    pipe2Title: 'Cross-Tenant Override Guard',
    pipe2Desc: 'Rejects mismatched outletId values in headers, query strings, or request payloads immediately.',
    pipe3Title: 'Repository Auto-Scoping',
    pipe3Desc: 'Every MongoDB read, count, create, update, and delete unconditionally injects the active tenant filter.',
    pipe4Title: 'Non-Leaking Cross-Branch Lookups',
    pipe4Desc: 'Requests targeting foreign branch IDs return localized 404 NOT_FOUND without disclosing existence.',
    featEyebrow: 'CORE ARCHITECTURE',
    featTitle: 'Built for strict multi-tenant data governance',
    featSub:
      'Schema-level validation, tenant-first compound indexes, role-based access control, and day-one localization engineered as a cohesive backend layer.',
    f1Title: '4-Layer Tenant Isolation',
    f1Desc:
      'Immutable outletId schema constraints, MongoDB $jsonSchema validators, compound indexes, and TenantRepository query binding proven across all 12 branches.',
    f2Title: 'JWT Authentication & RBAC',
    f2Desc:
      'Strict tokenType separation between access and refresh tokens with granular permissions across Outlet Admin, Kitchen Manager, Kitchen Staff, and Cashier roles.',
    f3Title: 'Day-One EN / HI / GU Localization',
    f3Desc:
      'Zero hard-coded user-facing strings. Every error envelope, validation message, dietary badge, menu item, and order status responds in English, Hindi, or Gujarati.',
    f4Title: 'OpenAPI 3.0 & Postman Ready',
    f4Desc:
      'Interactive Swagger UI at /docs, exported openapi.yaml, importable Postman v2.1 collection, Zod request validation, and standardized pagination metadata.',
    rbacEyebrow: 'ACCESS CONTROL',
    rbacTitle: 'Role-based permission matrix',
    rbacSub:
      'Every protected endpoint checks both tenant ownership and fine-grained role capabilities before executing a query.',
    colCapability: 'API Capability',
    capStaff: 'Staff Directory & Management',
    capMenu: 'Menu Categories & Items',
    capOrders: 'Order Placement (POS)',
    capKitchen: 'Kitchen Order Transitions',
    capInventory: 'Branch Inventory & Restock',
    outletsEyebrow: '12-BRANCH NETWORK',
    outletsTitle: 'Launch directly into any isolated outlet',
    outletsSub:
      "Select a branch below to open the Operations Console pre-configured for that outlet's credentials and locale.",
    filterAll: 'All (12)',
    openBranch: 'Open Branch Console →',
    playEyebrow: 'LIVE API INSPECTOR',
    playTitle: 'Inspect localized payloads in real time',
    playSub:
      'Query the running Express + MongoDB server with different Accept-Language headers to verify response envelopes and error formatting.',
    footerTag: 'Multi-Tenant Food & Beverage REST API Platform',
    footerConsole: 'Operations Console',
    footerDocs: 'Swagger UI',
  },
  hi: {
    brandSub: 'मल्टी-टेनेंट API प्लेटफ़ॉर्म',
    navArchitecture: 'आर्किटेक्चर',
    navRbac: 'RBAC मैट्रिक्स',
    navOutlets: '12 शाखाएँ',
    navLiveApi: 'लाइव API',
    navDocs: 'API संदर्भ',
    launchConsole: 'साइन इन',
    themeDark: 'डार्क',
    themeLight: 'लाइट',
    checkingStatus: 'लाइव डेटाबेस और API स्थिति जांची जा रही है...',
    heroTitle: 'मल्टी-टेनेंट क्लाउड किचन इन्फ्रास्ट्रक्चर, पूरी तरह आइसोलेटेड।',
    heroDesc:
      'साझा MongoDB डेटाबेस पर 12 क्लाउड-किचन आउटलेट्स के लिए प्रोडक्शन-ग्रेड REST API — सख्त ब्रांच स्कोपिंग, JWT भूमिका अनुमतियाँ, OpenAPI 3.0 डॉक्यूमेंटेशन और अंग्रेज़ी, हिन्दी व गुजराती सपोर्ट के साथ।',
    ctaConsole: 'साइन इन',
    ctaSwagger: 'OpenAPI / स्वैगर देखें',
    statOutlets: 'आइसोलेटेड आउटलेट्स',
    statTests: 'ऑटोमेटेड टेस्ट',
    statRoles: 'RBAC भूमिकाएँ',
    statLocales: 'समर्थित भाषाएँ',
    pipe1Title: 'सत्यापित JWT टोकन',
    pipe1Desc: 'userId, भूमिका और outletId केवल हस्ताक्षरित एक्सेस टोकन से प्राप्त होते हैं।',
    pipe2Title: 'क्रॉस-टेनेंट ओवरराइड गार्ड',
    pipe2Desc: 'हेडर, क्वेरी या बॉडी में गलत outletId तुरंत HTTP 403 के साथ अस्वीकार किया जाता है।',
    pipe3Title: 'रिपॉजिटरी ऑटो-स्कोपिंग',
    pipe3Desc: 'हर MongoDB क्वेरी अपने आप सक्रिय आउटलेट फ़िल्टर लागू करती है।',
    pipe4Title: 'शून्य डेटा लीकेज',
    pipe4Desc: 'अन्य शाखाओं की ID हमेशा लोकलाइज़्ड 404 NOT_FOUND लौटाती हैं।',
    featEyebrow: 'मुख्य आर्किटेक्चर',
    featTitle: 'सख्त मल्टी-टेनेंट डेटा सुरक्षा के लिए निर्मित',
    featSub: 'स्कीमा सत्यापन, कंपाउंड इंडेक्स, RBAC और पहले दिन से तीन भाषाओं का सपोर्ट।',
    f1Title: '4-स्तरीय टेनेंट आइसोलेशन',
    f1Desc: 'अपरिवर्तनीय outletId, MongoDB $jsonSchema वैलिडेशन और 12 शाखाओं में परीक्षित आइसोलेशन।',
    f2Title: 'JWT प्रमाणीकरण और RBAC',
    f2Desc: 'एडमिन, किचन मैनेजर, किचन स्टाफ और कैशियर के लिए अलग एक्सेस/रिफ्रेश टोकन व अनुमतियाँ।',
    f3Title: 'EN / HI / GU लोकलाइज़ेशन',
    f3Desc: 'कोई हार्ड-कोडेड टेक्स्ट नहीं। हर त्रुटि, मेन्यू आइटम और ऑर्डर स्थिति तीनों भाषाओं में उपलब्ध है।',
    f4Title: 'OpenAPI 3.0 और पोस्टमैन रेडी',
    f4Desc: 'स्वैगर UI, openapi.yaml, पोस्टमैन v2.1 कलेक्शन, Zod वैलिडेशन और पेजिनेशन।',
    rbacEyebrow: 'एक्सेस कंट्रोल',
    rbacTitle: 'भूमिका-आधारित अनुमति मैट्रिक्स',
    rbacSub: 'प्रत्येक सुरक्षित एंडपॉइंट टेनेंट स्वामित्व और भूमिका अनुमति दोनों की जांच करता है।',
    colCapability: 'API क्षमता',
    capStaff: 'स्टाफ प्रबंधन',
    capMenu: 'मेन्यू श्रेणियाँ और आइटम',
    capOrders: 'ऑर्डर प्लेसमेंट (POS)',
    capKitchen: 'किचन ऑर्डर स्थिति बदलाव',
    capInventory: 'शाखा इन्वेंट्री और रीस्टॉक',
    outletsEyebrow: '12-शाखा नेटवर्क',
    outletsTitle: 'किसी भी शाखा कंसोल में सीधे प्रवेश करें',
    outletsSub: 'उस शाखा के क्रेडेंशियल के साथ ऑपरेशंस कंसोल खोलने के लिए नीचे किसी आउटलेट को चुनें।',
    filterAll: 'सभी (12)',
    openBranch: 'शाखा कंसोल खोलें →',
    playEyebrow: 'लाइव API इंस्पेक्टर',
    playTitle: 'लोकलाइज़्ड प्रतिक्रियाएं लाइव जांचें',
    playSub: 'विभिन्न Accept-Language हेडर के साथ लाइव Express + MongoDB सर्वर कॉल करें।',
    footerTag: 'मल्टी-टेनेंट फूड और बेवरेज REST API प्लेटफ़ॉर्म',
    footerConsole: 'ऑपरेशंस कंसोल',
    footerDocs: 'स्वैगर UI',
  },
  gu: {
    brandSub: 'મલ્ટી-ટેનન્ટ API પ્લેટફોર્મ',
    navArchitecture: 'આર્કિટેક્ચર',
    navRbac: 'RBAC મેટ્રિક્સ',
    navOutlets: '12 શાખાઓ',
    navLiveApi: 'લાઇવ API',
    navDocs: 'API રેફરન્સ',
    launchConsole: 'સાઇન ઇન',
    themeDark: 'ડાર્ક',
    themeLight: 'લાઇટ',
    checkingStatus: 'લાઇવ ડેટાબેઝ અને API સ્થિતિ તપાસી રહ્યા છીએ...',
    heroTitle: 'મલ્ટી-ટેનન્ટ ક્લાઉડ કિચન ઇન્ફ્રાસ્ટ્રક્ચર, સંપૂર્ણપણે આઇસોલેટેડ.',
    heroDesc:
      'સહિયારા MongoDB ડેટાબેઝ પર 12 ક્લાઉડ-કિચન આઉટલેટ્સ માટે પ્રોડક્શન-ગ્રેડ REST API — સખત શાખા સ્કોપિંગ, JWT રોલ-આધારિત પરવાનગીઓ, OpenAPI 3.0 ડોક્સ અને અંગ્રેજી, હિન્દી અને ગુજરાતી સપોર્ટ સાથે.',
    ctaConsole: 'સાઇન ઇન',
    ctaSwagger: 'OpenAPI / સ્વેગર જુઓ',
    statOutlets: 'આઇસોલેટેડ આઉટલેટ્સ',
    statTests: 'ઓટોમેટેડ ટેસ્ટ',
    statRoles: 'RBAC ભૂમિકાઓ',
    statLocales: 'સમર્થિત ભાષાઓ',
    pipe1Title: 'ચકાસાયેલ JWT ટોકન',
    pipe1Desc: 'userId, ભૂમિકા અને outletId માત્ર સહી કરેલા એક્સેસ ટોકનમાંથી જ લેવાય છે.',
    pipe2Title: 'ક્રોસ-ટેનન્ટ ગાર્ડ',
    pipe2Desc: 'હેડર, ક્વેરી અથવા બોડીમાં ખોટું outletId તરત જ HTTP 403 સાથે અટકાવાય છે.',
    pipe3Title: 'રિપોઝિટરી ઓટો-સ્કોપિંગ',
    pipe3Desc: 'દરેક MongoDB ક્વેરી આપમેળે સક્રિય આઉટલેટ ફિલ્ટર લાગુ કરે છે.',
    pipe4Title: 'શૂન્ય ડેટા લીકેજ',
    pipe4Desc: 'અન્ય શાખાની ID હંમેશા લોકલાઇઝ્ડ 404 NOT_FOUND પરત કરે છે.',
    featEyebrow: 'મુખ્ય આર્કિટેક્ચર',
    featTitle: 'સખત મલ્ટી-ટેનન્ટ ડેટા સુરક્ષા માટે નિર્મિત',
    featSub: 'સ્કીમા વેલિડેશન, કમ્પાઉન્ડ ઇન્ડેક્સ, RBAC અને પહેલા દિવસથી ત્રણ ભાષાઓનો સપોર્ટ.',
    f1Title: '4-સ્તરીય ટેનન્ટ આઇસોલેશન',
    f1Desc: 'અપરિવર્તનીય outletId, MongoDB $jsonSchema વેલિડેશન અને 12 શાખાઓમાં ચકાસાયેલ આઇસોલેશન.',
    f2Title: 'JWT પ્રમાણીકરણ અને RBAC',
    f2Desc: 'એડમિન, કિચન મેનેજર, કિચન સ્ટાફ અને કેશિયર માટે અલગ એક્સેસ/રિફ્રેશ ટોકન અને પરવાનગીઓ.',
    f3Title: 'EN / HI / GU લોકલાઇઝેશન',
    f3Desc: 'કોઈ હાર્ડ-કોડેડ લખાણ નથી. દરેક ભૂલ, મેનુ આઇટમ અને ઓર્ડર સ્થિતિ ત્રણેય ભાષાઓમાં ઉપલબ્ધ છે.',
    f4Title: 'OpenAPI 3.0 અને પોસ્ટમેન રેડી',
    f4Desc: 'સ્વેગર UI, openapi.yaml, પોસ્ટમેન v2.1 કલેક્શન, Zod વેલિડેશન અને પેજિનેશન.',
    rbacEyebrow: 'ઍક્સેસ કંટ્રોલ',
    rbacTitle: 'ભૂમિકા-આધારિત પરવાનગી મેટ્રિક્સ',
    rbacSub: 'દરેક સુરક્ષિત એન્ડપોઇન્ટ ટેનન્ટ માલિકી અને ભૂમિકા પરવાનગી બંનેની ચકાસણી કરે છે.',
    colCapability: 'API ક્ષમતા',
    capStaff: 'સ્ટાફ વ્યવસ્થાપન',
    capMenu: 'મેનુ કેટેગરીઝ અને આઇટમ્સ',
    capOrders: 'ઓર્ડર પ્લેસમેન્ટ (POS)',
    capKitchen: 'કિચન ઓર્ડર સ્થિતિ બદલાવ',
    capInventory: 'શાખા ઇન્વેન્ટરી અને રીસ્ટોક',
    outletsEyebrow: '12-શાખા નેટવર્ક',
    outletsTitle: 'કોઈપણ શાખા કન્સોલમાં સીધા પ્રવેશ કરો',
    outletsSub: 'તે શાખાના લોગિન સાથે ઓપરેશન્સ કન્સોલ ખોલવા માટે નીચે કોઈપણ આઉટલેટ પસંદ કરો.',
    filterAll: 'બધા (12)',
    openBranch: 'શાખા કન્સોલ ખોલો →',
    playEyebrow: 'લાઇવ API ઇન્સ્પેક્ટર',
    playTitle: 'લોકલાઇઝ્ડ પ્રતિસાદો લાઇવ તપાસો',
    playSub: 'વિવિધ Accept-Language હેડર્સ સાથે લાઇવ Express + MongoDB સર્વરને કોલ કરો.',
    footerTag: 'મલ્ટી-ટેનન્ટ ફૂડ અને બેવરેજ REST API પ્લેટફોર્મ',
    footerConsole: 'ઓપરેશન્સ કન્સોલ',
    footerDocs: 'સ્વેગર UI',
  },
};

let liveOutlets = OUTLETS.slice();
let currentLocale = 'en';
let activeOutletFilter = 'ALL';
let currentTheme = localStorage.getItem('ckx-theme') === 'dark' ? 'dark' : 'light';

async function loadLiveOutlets() {
  try {
    const res = await fetch('/api/v1/auth/outlets');
    const body = await res.json();
    if (res.ok && Array.isArray(body.data) && body.data.length > 0) {
      liveOutlets = body.data.map((o) => ({
        code: o.code,
        name: o.name,
        city: `${o.city}, ${o.state}`,
        locale: String(o.defaultLocale || 'en').toUpperCase(),
      }));
      renderOutlets();
    }
  } catch {
    // Keep default list
  }
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', currentTheme);
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.querySelector('.icon-moon').classList.toggle('hidden', currentTheme === 'dark');
    btn.querySelector('.icon-sun').classList.toggle('hidden', currentTheme !== 'dark');
    const label = document.getElementById('themeToggleLabel');
    if (label) {
      label.textContent = currentTheme === 'dark' ? t('themeLight') : t('themeDark');
    }
  }
}

function t(key) {
  return (
    (LANDING_STRINGS[currentLocale] && LANDING_STRINGS[currentLocale][key]) ||
    LANDING_STRINGS.en[key] ||
    key
  );
}

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function renderOutlets() {
  const grid = document.getElementById('outletsGrid');
  grid.replaceChildren();
  const list =
    activeOutletFilter === 'ALL'
      ? liveOutlets
      : liveOutlets.filter((o) => o.locale === activeOutletFilter);

  list.forEach((o) => {
    const a = createEl('a', 'outlet-tile');
    a.href = `/ui?outlet=${encodeURIComponent(o.code)}`;

    const top = createEl('div', 'outlet-top');
    top.appendChild(createEl('span', 'outlet-code', o.code));
    top.appendChild(createEl('span', 'outlet-locale', o.locale));

    a.appendChild(top);
    a.appendChild(createEl('strong', '', o.name));
    a.appendChild(createEl('span', 'outlet-city', o.city));
    a.appendChild(createEl('span', 'outlet-cta', t('openBranch')));
    grid.appendChild(a);
  });
}

function applyLocale() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.value = currentLocale;
  }
  applyTheme();
  renderOutlets();
  void checkLiveHealth();
}

async function checkLiveHealth() {
  const dot = document.getElementById('statusDot');
  const text = document.getElementById('liveStatusText');
  try {
    const res = await fetch('/api/v1/health?checkDb=true', {
      headers: { 'Accept-Language': currentLocale },
    });
    const body = await res.json();
    const ok = res.ok && body.data && body.data.database && body.data.database.status === 'connected';
    dot.classList.toggle('err', !ok);
    text.textContent = ok
      ? `${body.message} · ${body.data.database.message}`
      : (body.data && body.data.database && body.data.database.message) || 'Database offline';
  } catch {
    dot.classList.add('err');
    text.textContent = 'API unreachable';
  }
}

async function runProbe(mode) {
  const labelEl = document.getElementById('probeEndpointLabel');
  const badgeEl = document.getElementById('probeStatusBadge');
  const outputEl = document.getElementById('probeOutput');

  document.querySelectorAll('.probe-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-probe') === mode);
  });

  const is404 = mode === '404';
  const lang = is404 ? currentLocale : mode;
  const url = is404 ? '/api/v1/non-existent-demo' : '/api/v1/health?checkDb=true';

  labelEl.textContent = `GET ${url}  ·  Accept-Language: ${lang}`;
  try {
    const res = await fetch(url, { headers: { 'Accept-Language': lang } });
    const data = await res.json();
    badgeEl.textContent = `${res.status} ${res.ok ? 'OK' : 'ERROR'}`;
    badgeEl.className = `status-code ${res.ok ? 'ok' : 'err'}`;
    outputEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    badgeEl.textContent = 'ERROR';
    badgeEl.className = 'status-code err';
    outputEl.textContent = String(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const langSelect = document.getElementById('langSelect');
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      currentLocale = langSelect.value || 'en';
      applyLocale();
      void runProbe(currentLocale);
    });
  }

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeOutletFilter = pill.getAttribute('data-filter') || 'ALL';
      document.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderOutlets();
    });
  });

  document.querySelectorAll('.probe-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      void runProbe(btn.getAttribute('data-probe') || 'en');
    });
  });

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('ckx-theme', currentTheme);
      applyTheme();
    });
  }

  applyLocale();
  void loadLiveOutlets();
  void runProbe('en');
});
