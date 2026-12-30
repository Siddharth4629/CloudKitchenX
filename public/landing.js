const OUTLETS = [
  { code: 'CKX-AMD-01', name: 'Navrangpura', city: 'Ahmedabad, Gujarat', locale: 'GU' },
  { code: 'CKX-AMD-02', name: 'SG Highway', city: 'Ahmedabad, Gujarat', locale: 'GU' },
  { code: 'CKX-SRT-03', name: 'Vesu', city: 'Surat, Gujarat', locale: 'GU' },
  { code: 'CKX-VAD-04', name: 'Alkapuri', city: 'Vadodara, Gujarat', locale: 'GU' },
  { code: 'CKX-MUM-05', name: 'Andheri West', city: 'Mumbai, Maharashtra', locale: 'EN' },
  { code: 'CKX-MUM-06', name: 'Powai', city: 'Mumbai, Maharashtra', locale: 'EN' },
  { code: 'CKX-PUN-07', name: 'Baner', city: 'Pune, Maharashtra', locale: 'EN' },
  { code: 'CKX-DEL-08', name: 'Hauz Khas', city: 'New Delhi, Delhi', locale: 'HI' },
  { code: 'CKX-GUR-09', name: 'Cyber City', city: 'Gurugram, Haryana', locale: 'HI' },
  { code: 'CKX-JAI-10', name: 'Malviya Nagar', city: 'Jaipur, Rajasthan', locale: 'HI' },
  { code: 'CKX-BLR-11', name: 'Indiranagar', city: 'Bengaluru, Karnataka', locale: 'EN' },
  { code: 'CKX-HYD-12', name: 'Hitech City', city: 'Hyderabad, Telangana', locale: 'EN' },
];

const LANDING_STRINGS = {
  en: {
    brandSub: 'Multi-Tenant Kitchen API',
    navArchitecture: 'Architecture',
    navOutlets: '12 Outlets',
    navLiveApi: 'Live API',
    navDocs: 'Swagger Docs',
    launchConsole: 'Launch Console →',
    checkingStatus: 'Checking live MongoDB & API status...',
    heroTitle: 'One shared database. Twelve completely isolated cloud kitchens.',
    heroDesc:
      'CloudKitchenX is a multi-tenant Food & Beverage REST API engineered with strict per-branch data boundaries, JWT role-based permissions, OpenAPI 3.0 documentation, and native English, Hindi, and Gujarati localization from day one.',
    ctaConsole: 'Open Operations Console',
    ctaSwagger: 'Explore Swagger UI',
    statOutlets: 'Cloud Kitchens',
    statTests: 'Automated Tests',
    statRoles: 'RBAC Roles',
    statLocales: 'Locales (EN/HI/GU)',
    pipe1Title: 'Signed JWT Claims',
    pipe1Desc: 'Extracts userId, role & outletId exclusively from verified token.',
    pipe2Title: 'Cross-Tenant Override Guard',
    pipe2Desc: 'Forged X-Outlet-Id headers or query overrides return HTTP 403 immediately.',
    pipe3Title: 'TenantRepository Auto-Scoping',
    pipe3Desc: 'Every MongoDB read, write, update & delete binds { outletId } automatically.',
    pipe4Title: 'Zero Cross-Branch Leakage',
    pipe4Desc: 'Foreign IDs always return localized 404 NOT_FOUND without leaking existence.',
    featEyebrow: 'STAGE 2 · API & DATA LAYER',
    featTitle: 'Engineered for multi-tenant reliability from day one',
    featSub:
      'Every layer — database migrations, validation, authentication, localization, and API docs — works together seamlessly.',
    f1Title: '4-Layer Tenant Isolation',
    f1Desc:
      'Immutable outletId fields, MongoDB $jsonSchema validation, tenant-first compound indexes, and automated repository scoping proven across all 12 branches.',
    f2Title: 'JWT Auth & 4-Role RBAC',
    f2Desc:
      'Strict access/refresh token separation with granular permissions for Outlet Admin, Kitchen Manager, Kitchen Staff, and Cashier roles.',
    f3Title: 'English, Hindi & Gujarati i18n',
    f3Desc:
      'Zero hard-coded user-facing strings. Every error, validation rule, dietary badge, menu item, and order status responds in EN, HI, or GU.',
    f4Title: 'Complete OpenAPI 3.0 & Pagination',
    f4Desc:
      'Interactive Swagger UI, exported openapi.yaml, Zod input validation, consistent error responses, and full pagination metadata on every collection.',
    outletsEyebrow: '12 SEEDED CLOUD KITCHENS',
    outletsTitle: 'Jump straight into any branch console',
    outletsSub:
      "Click any outlet below to open the operations console pre-configured for that branch's isolated workspace.",
    openBranch: 'Open Branch Console →',
    playEyebrow: 'LIVE DIAGNOSTICS',
    playTitle: 'Test localized API responses live',
    playSub:
      'Call the live backend with Accept-Language headers in English, Hindi, or Gujarati and inspect the real JSON payload.',
    footerTag: 'Multi-tenant REST API — Food & Beverage (Stage 2)',
    footerConsole: 'Operations Console',
    footerDocs: 'Swagger UI',
  },
  hi: {
    brandSub: 'मल्टी-टेनेंट किचन API',
    navArchitecture: 'आर्किटेक्चर',
    navOutlets: '12 आउटलेट्स',
    navLiveApi: 'लाइव API',
    navDocs: 'स्वैगर डॉक्स',
    launchConsole: 'कंसोल खोलें →',
    checkingStatus: 'लाइव MongoDB और API स्थिति जांची जा रही है...',
    heroTitle: 'एक साझा डेटाबेस। बारह पूरी तरह से सुरक्षित क्लाउड किचन।',
    heroDesc:
      'CloudKitchenX एक मल्टी-टेनेंट फूड और बेवरेज REST API है जिसे सख्त ब्रांच डेटा आइसोलेशन, JWT भूमिका अनुमतियों, OpenAPI 3.0 डॉक्यूमेंटेशन और अंग्रेज़ी, हिन्दी व गुजराती लोकलाइज़ेशन के साथ बनाया गया है।',
    ctaConsole: 'ऑपरेशंस कंसोल खोलें',
    ctaSwagger: 'स्वैगर UI देखें',
    statOutlets: 'क्लाउड किचन',
    statTests: 'ऑटोमेटेड टेस्ट',
    statRoles: 'RBAC भूमिकाएँ',
    statLocales: 'भाषाएँ (EN/HI/GU)',
    pipe1Title: 'सत्यापित JWT टोकन',
    pipe1Desc: 'userId, भूमिका और outletId केवल हस्ताक्षरित टोकन से प्राप्त होते हैं।',
    pipe2Title: 'क्रॉस-टेनेंट गार्ड',
    pipe2Desc: 'नकली X-Outlet-Id हेडर या क्वेरी प्रयास तुरंत HTTP 403 लौटाते हैं।',
    pipe3Title: 'TenantRepository ऑटो-स्कोपिंग',
    pipe3Desc: 'हर MongoDB क्वेरी अपने आप { outletId } से सीमित रहती है।',
    pipe4Title: 'शून्य डेटा लीकेज',
    pipe4Desc: 'अन्य शाखाओं की ID हमेशा लोकलाइज़्ड 404 NOT_FOUND लौटाती हैं।',
    featEyebrow: 'स्टेज 2 · API और डेटा लेयर',
    featTitle: 'पहले दिन से मल्टी-टेनेंट सुरक्षा के लिए निर्मित',
    featSub: 'डेटाबेस माइग्रेशन, सत्यापन, प्रमाणीकरण, लोकलाइज़ेशन और API डॉक्स एक साथ काम करते हैं।',
    f1Title: '4-स्तरीय टेनेंट आइसोलेशन',
    f1Desc: 'अपरिवर्तनीय outletId, MongoDB $jsonSchema वैलिडेशन, कंपाउंड इंडेक्स और 12 शाखाओं में परीक्षित आइसोलेशन।',
    f2Title: 'JWT प्रमाणीकरण और 4-रोल RBAC',
    f2Desc: 'एडमिन, किचन मैनेजर, किचन स्टाफ और कैशियर के लिए अलग एक्सेस और रिफ्रेश टोकन व अनुमतियाँ।',
    f3Title: 'अंग्रेज़ी, हिन्दी और गुजराती सपोर्ट',
    f3Desc: 'कोई हार्ड-कोडेड टेक्स्ट नहीं। हर त्रुटि, मेन्यू आइटम और ऑर्डर स्थिति तीनों भाषाओं में उपलब्ध है।',
    f4Title: 'OpenAPI 3.0 और पेजिनेशन',
    f4Desc: 'इंटरैक्टिव स्वैगर UI, openapi.yaml, Zod वैलिडेशन और सभी लिस्ट APIs पर पेजिनेशन।',
    outletsEyebrow: '12 सक्रिय क्लाउड किचन',
    outletsTitle: 'किसी भी शाखा के कंसोल में सीधे प्रवेश करें',
    outletsSub: 'उस शाखा के अलग वर्कस्पेस में लॉग इन करने के लिए नीचे किसी भी आउटलेट पर क्लिक करें।',
    openBranch: 'शाखा कंसोल खोलें →',
    playEyebrow: 'लाइव जांच',
    playTitle: 'लोकलाइज़्ड API प्रतिक्रियाएं लाइव आज़माएँ',
    playSub: 'अंग्रेज़ी, हिन्दी या गुजराती में लाइव बैकएंड कॉल करें और वास्तविक JSON आउटपुट देखें।',
    footerTag: 'मल्टी-टेनेंट REST API — फूड और बेवरेज (स्टेज 2)',
    footerConsole: 'ऑपरेशंस कंसोल',
    footerDocs: 'स्वैगर UI',
  },
  gu: {
    brandSub: 'મલ્ટી-ટેનન્ટ કિચન API',
    navArchitecture: 'આર્કિટેક્ચર',
    navOutlets: '12 આઉટલેટ્સ',
    navLiveApi: 'લાઇવ API',
    navDocs: 'સ્વેગર ડોક્સ',
    launchConsole: 'કન્સોલ ખોલો →',
    checkingStatus: 'લાઇવ MongoDB અને API સ્થિતિ તપાસી રહ્યા છીએ...',
    heroTitle: 'એક સહિયારો ડેટાબેઝ. બાર સંપૂર્ણપણે સુરક્ષિત ક્લાઉડ કિચન.',
    heroDesc:
      'CloudKitchenX એ મલ્ટી-ટેનન્ટ ફૂડ અને બેવરેજ REST API છે જે સખત શાખા ડેટા આઇસોલેશન, JWT રોલ-આધારિત પરવાનગીઓ, OpenAPI 3.0 ડોક્યુમેન્ટેશન અને અંગ્રેજી, હિન્દી અને ગુજરાતી સપોર્ટ સાથે બનાવવામાં આવ્યું છે.',
    ctaConsole: 'ઓપરેશન્સ કન્સોલ ખોલો',
    ctaSwagger: 'સ્વેગર UI જુઓ',
    statOutlets: 'ક્લાઉડ કિચન',
    statTests: 'ઓટોમેટેડ ટેસ્ટ',
    statRoles: 'RBAC ભૂમિકાઓ',
    statLocales: 'ભાષાઓ (EN/HI/GU)',
    pipe1Title: 'ચકાસાયેલ JWT ટોકન',
    pipe1Desc: 'userId, ભૂમિકા અને outletId માત્ર સહી કરેલા ટોકનમાંથી જ લેવામાં આવે છે.',
    pipe2Title: 'ક્રોસ-ટેનન્ટ ગાર્ડ',
    pipe2Desc: 'ખોટા X-Outlet-Id હેડર અથવા ક્વેરી પ્રયાસ તરત જ HTTP 403 આપે છે.',
    pipe3Title: 'TenantRepository ઓટો-સ્કોપિંગ',
    pipe3Desc: 'દરેક MongoDB ક્વેરી આપમેળે { outletId } થી મર્યાદિત રહે છે.',
    pipe4Title: 'શૂન્ય ડેટા લીકેજ',
    pipe4Desc: 'અન્ય શાખાઓની ID હંમેશા લોકલાઇઝ્ડ 404 NOT_FOUND પરત કરે છે.',
    featEyebrow: 'સ્ટેજ 2 · API અને ડેટા લેયર',
    featTitle: 'પહેલા દિવસથી મલ્ટી-ટેનન્ટ વિશ્વસનીયતા માટે બનાવેલ',
    featSub: 'ડેટાબેઝ માઇગ્રેશન, વેલિડેશન, પ્રમાણીકરણ, લોકલાઇઝેશન અને API ડોક્સ એકસાથે કામ કરે છે.',
    f1Title: '4-સ્તરીય ટેનન્ટ આઇસોલેશન',
    f1Desc: 'અપરિવર્તનીય outletId, MongoDB $jsonSchema વેલિડેશન, કમ્પાઉન્ડ ઇન્ડેક્સ અને 12 શાખાઓમાં ચકાસાયેલ આઇસોલેશન.',
    f2Title: 'JWT પ્રમાણીકરણ અને 4-રોલ RBAC',
    f2Desc: 'એડમિન, કિચન મેનેજર, કિચન સ્ટાફ અને કેશિયર માટે અલગ ઍક્સેસ અને રિફ્રેશ ટોકન તથા પરવાનગીઓ.',
    f3Title: 'અંગ્રેજી, હિન્દી અને ગુજરાતી સપોર્ટ',
    f3Desc: 'કોઈ હાર્ડ-કોડેડ લખાણ નથી. દરેક ભૂલ, મેનુ આઇટમ અને ઓર્ડર સ્થિતિ ત્રણેય ભાષાઓમાં ઉપલબ્ધ છે.',
    f4Title: 'OpenAPI 3.0 અને પેજિનેશન',
    f4Desc: 'ઇન્ટરેક્ટિવ સ્વેગર UI, openapi.yaml, Zod વેલિડેશન અને બધા લિસ્ટ APIs પર પેજિનેશન.',
    outletsEyebrow: '12 સક્રિય ક્લાઉડ કિચન',
    outletsTitle: 'કોઈપણ શાખાના કન્સોલમાં સીધા પ્રવેશ કરો',
    outletsSub: 'તે શાખાના અલગ વર્કસ્પેસમાં લોગ ઇન કરવા માટે નીચેના કોઈપણ આઉટલેટ પર ક્લિક કરો.',
    openBranch: 'શાખા કન્સોલ ખોલો →',
    playEyebrow: 'લાઇવ ડાયગ્નોસ્ટિક્સ',
    playTitle: 'લોકલાઇઝ્ડ API પ્રતિસાદો લાઇવ તપાસો',
    playSub: 'અંગ્રેજી, હિન્દી અથવા ગુજરાતીમાં લાઇવ બેકએન્ડ કોલ કરો અને વાસ્તવિક JSON આઉટપુટ જુઓ.',
    footerTag: 'મલ્ટી-ટેનન્ટ REST API — ફૂડ અને બેવરેજ (સ્ટેજ 2)',
    footerConsole: 'ઓપરેશન્સ કન્સોલ',
    footerDocs: 'સ્વેગર UI',
  },
};

let currentLocale = 'en';

function t(key) {
  return (
    (LANDING_STRINGS[currentLocale] && LANDING_STRINGS[currentLocale][key]) ||
    LANDING_STRINGS.en[key] ||
    key
  );
}

function renderOutlets() {
  const grid = document.getElementById('outletsGrid');
  grid.innerHTML = '';
  OUTLETS.forEach((o) => {
    const a = document.createElement('a');
    a.className = 'outlet-tile';
    a.href = `/ui?outlet=${encodeURIComponent(o.code)}`;
    a.innerHTML = `
      <div class="outlet-top">
        <span class="outlet-code">${o.code}</span>
        <span class="outlet-locale">${o.locale}</span>
      </div>
      <strong>CloudKitchenX ${o.name}</strong>
      <span class="outlet-city">${o.city}</span>
      <span class="outlet-link">${t('openBranch')}</span>
    `;
    grid.appendChild(a);
  });
}

function applyLocale() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLocale);
  });
  renderOutlets();
  void checkLiveHealth();
}

async function checkLiveHealth() {
  const dot = document.getElementById('statusDot');
  const text = document.getElementById('liveStatusText');
  try {
    const res = await fetch(`/api/v1/health?checkDb=true`, {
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

  const is404 = mode === '404';
  const lang = is404 ? currentLocale : mode;
  const url = is404 ? '/api/v1/non-existent-demo' : '/api/v1/health?checkDb=true';

  labelEl.textContent = `GET ${url}  [Accept-Language: ${lang}]`;
  try {
    const res = await fetch(url, { headers: { 'Accept-Language': lang } });
    const data = await res.json();
    badgeEl.textContent = `HTTP ${res.status}`;
    badgeEl.classList.toggle('err', !res.ok);
    outputEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    badgeEl.textContent = 'ERR';
    badgeEl.classList.add('err');
    outputEl.textContent = String(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentLocale = btn.getAttribute('data-lang') || 'en';
      applyLocale();
      void runProbe(currentLocale);
    });
  });

  document.querySelectorAll('[data-probe]').forEach((btn) => {
    btn.addEventListener('click', () => {
      void runProbe(btn.getAttribute('data-probe') || 'en');
    });
  });

  applyLocale();
  void runProbe('en');
});
