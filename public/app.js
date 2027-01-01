const FALLBACK_OUTLETS = [
  { code: 'CKX-AMD-01', name: 'Kathiyawadi Spice Kitchen', city: 'Ahmedabad', state: 'Gujarat', label: 'Kathiyawadi Spice Kitchen (Ahmedabad)' },
  { code: 'CKX-AMD-02', name: 'Saffron Tandoor House', city: 'Ahmedabad', state: 'Gujarat', label: 'Saffron Tandoor House (Ahmedabad)' },
  { code: 'CKX-SRT-03', name: 'Surti Zayka Cloud Kitchen', city: 'Surat', state: 'Gujarat', label: 'Surti Zayka Cloud Kitchen (Surat)' },
  { code: 'CKX-VAD-04', name: 'Royal Thali Express', city: 'Vadodara', state: 'Gujarat', label: 'Royal Thali Express (Vadodara)' },
  { code: 'CKX-MUM-05', name: 'Bombay Curry Co.', city: 'Mumbai', state: 'Maharashtra', label: 'Bombay Curry Co. (Mumbai)' },
  { code: 'CKX-MUM-06', name: 'Coastal Flame Bistro', city: 'Mumbai', state: 'Maharashtra', label: 'Coastal Flame Bistro (Mumbai)' },
  { code: 'CKX-PUN-07', name: 'Deccan Bowl Kitchen', city: 'Pune', state: 'Maharashtra', label: 'Deccan Bowl Kitchen (Pune)' },
  { code: 'CKX-DEL-08', name: 'Dilli Darbar Kitchens', city: 'New Delhi', state: 'Delhi', label: 'Dilli Darbar Kitchens (New Delhi)' },
  { code: 'CKX-GUR-09', name: 'Urban Kebabs & Bowls', city: 'Gurugram', state: 'Haryana', label: 'Urban Kebabs & Bowls (Gurugram)' },
  { code: 'CKX-JAI-10', name: 'Rajwada Spice Trail', city: 'Jaipur', state: 'Rajasthan', label: 'Rajwada Spice Trail (Jaipur)' },
  { code: 'CKX-BLR-11', name: 'Filter Kaapi & Dosa Lab', city: 'Bengaluru', state: 'Karnataka', label: 'Filter Kaapi & Dosa Lab (Bengaluru)' },
  { code: 'CKX-HYD-12', name: 'Nizam Biryani House', city: 'Hyderabad', state: 'Telangana', label: 'Nizam Biryani House (Hyderabad)' },
];

const UI_STRINGS = {
  en: {
    heroBadge: 'Kitchen Dashboard',
    heroEyebrow: 'FOR BUSY CLOUD KITCHENS',
    heroHeadline: 'Simple tools for every shift.',
    heroCopy:
      'Take counter orders, track dishes from cooking to pickup, and keep stock updated — all in your preferred language.',
    pillar1: 'Fast order entry at the counter with automatic totals',
    pillar2: 'Clear step-by-step kitchen board with new-order chime alerts',
    pillar3: 'Switch anytime between English, Hindi, and Gujarati',
    backHome: '← Back to Home',
    signInTab: 'Sign In',
    customerTab: 'Sign Up',
    branchTab: 'Register Outlet',
    loginTitle: 'Sign in to your kitchen',
    loginHint: 'Enter your work email and password to start your shift.',
    staffAccountNote: "Need a staff account? Ask your outlet's Owner / Admin to add you under Team.",
    customerSignUpTitle: 'Customer Sign Up',
    customerSignUpHint: 'Create a customer account to browse dishes, order food, and track your delivery live.',
    customerEmailLabel: 'Email',
    customerSignUpBtn: 'Sign Up to Order',
    switchRestaurantLabel: 'Order From',
    partnerPrompt: 'Own a cloud kitchen or restaurant?',
    registerOutletAction: 'Register Outlet →',
    backToSignIn: '← Back to Sign In',
    emailLabel: 'Work Email',
    passwordLabel: 'Password',
    outletLabel: 'Restaurant',
    chooseRestaurantLink: 'Need to pick a restaurant?',
    hideRestaurantLink: 'Hide restaurant list',
    signInBtn: 'Sign In',
    signingInBtn: 'Signing in...',
    demoTitle: 'Quick Demo Sign-In',
    demoBadge: 'Demo Mode',
    roleAdmin: 'Owner / Admin',
    roleManager: 'Manager',
    roleChef: 'Kitchen Staff',
    roleCashier: 'Cashier',
    roleCustomer: 'Customer',
    registerBranchTitle: 'Register Outlet & Owner Account',
    registerBranchHint: 'Create a new kitchen outlet along with its Owner / Admin account.',
    branchCodeLabel: 'Short Code',
    branchNameLabel: 'Restaurant Name',
    cityLabel: 'City',
    stateLabel: 'State',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    defaultLangLabel: 'Default Language',
    branchAdminSection: 'Owner Account',
    adminNameLabel: 'Owner Full Name',
    adminEmailLabel: 'Owner Email',
    registerBranchBtn: 'Register Outlet & Create Account',
    themeDark: 'Dark',
    themeLight: 'Light',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    activeBranchLabel: 'YOUR KITCHEN',
    orderingFromLabel: 'ORDERING FROM',
    changeRestaurantBtn: 'Change Restaurant',
    tabRestaurants: 'Restaurants',
    restaurantsTitle: 'Choose a Restaurant to Order From',
    restaurantsSubtitle: 'Pick any cloud kitchen below to browse its menu and place your order.',
    allCities: 'All Cities',
    selectedRestaurantBadge: 'Selected',
    browseMenuOrderBtn: 'View Menu & Order →',
    emptyRestaurants: 'No restaurants match your filter.',
    logout: 'Sign Out',
    tabOverview: 'Overview',
    tabNewOrder: 'New Order',
    tabKitchenBoard: 'Kitchen Board',
    tabMenu: 'Menu',
    tabInventory: 'Stock',
    tabStaff: 'Team',
    refreshBtn: 'Refresh',
    kpiActiveOrders: 'Active Orders',
    kpiReadyOrders: 'Ready for Pickup',
    kpiMenuItems: 'Menu Dishes',
    kpiLowStock: 'Running Low',
    overviewActiveTitle: 'Orders in Progress',
    openKitchenBoardBtn: 'Open Kitchen Board',
    overviewLowStockTitle: 'Ingredients Running Low',
    viewAllStockBtn: 'View All Stock',
    allStockHealthy: 'All stock levels look good right now.',
    placeOrderTitle: 'Take a New Order',
    posTag: 'Auto Total',
    customerNameLabel: 'Customer Name',
    channelLabel: 'Order Source',
    channelDirect: 'Walk-in / Direct',
    channelPhone: 'Phone Call',
    quantityLabel: 'Quantity',
    selectItemLabel: 'Choose Dish',
    notesLabel: 'Note for Kitchen (Optional)',
    estimatedTotal: 'Order Total',
    createOrderBtn: 'Send Order to Kitchen',
    recentOrdersTitle: 'Recent Orders',
    myOrdersTitle: 'My Orders',
    allStatuses: 'All Statuses',
    statusNew: 'New',
    statusConfirmed: 'Confirmed',
    statusCooking: 'Cooking',
    statusReady: 'Ready',
    statusDone: 'Completed',
    statusCancelled: 'Cancelled',
    kitchenBoardHint: 'Tap a button on any ticket to move it to the next stage.',
    showHistoryLabel: 'Show completed & cancelled',
    colNewOrders: 'New Orders',
    colConfirmed: 'Confirmed',
    colCooking: 'Cooking',
    colReady: 'Ready for Pickup',
    completedCancelledTitle: 'Completed & Cancelled Orders',
    actAccept: 'Accept Order',
    actStartCooking: 'Start Cooking',
    actMarkReady: 'Mark Ready',
    actComplete: 'Handed Over',
    cancelOrder: 'Cancel Order',
    pendingApprovalsTitle: 'Customer Orders Waiting Approval',
    approveOrderBtn: 'Approve Order',
    rejectOrderBtn: 'Reject',
    rejectionReasonPlaceholder: 'Reason if rejecting (optional)',
    approvalWaiting: 'Waiting for Approval',
    approvalAccepted: 'Accepted',
    approvalRejected: 'Rejected',
    rejectionReasonPrefix: 'Reason:',
    menuItemsTitle: 'Kitchen Menu',
    allCategories: 'All Categories',
    allDietary: 'All Food Types',
    dietVeg: 'Veg',
    dietJain: 'Jain',
    dietVegan: 'Vegan',
    dietEgg: 'Egg',
    dietNonVeg: 'Non-Veg',
    addItemBtn: '+ Add Dish',
    categoryLabel: 'Category',
    priceRupeesLabel: 'Price (₹)',
    dietaryLabel: 'Food Type',
    prepMinsLabel: 'Cooking Time (min)',
    imageUrlLabel: 'Food Photo URL (Optional)',
    orderNowBtn: 'Order This Dish',
    saveItemBtn: 'Save Dish',
    inventoryTitle: 'Kitchen Stock',
    lowStockOnlyLabel: 'Show Running Low Only',
    staffTitle: 'Kitchen Team',
    addStaffBtn: '+ Add Staff',
    staffNameLabel: 'Full Name',
    roleLabel: 'Role',
    preferredLangLabel: 'Preferred Language',
    saveStaffBtn: 'Add to Team',
    loadingText: 'Loading...',
    retryBtn: 'Try Again',
    errorLoadFailed: 'Could not load this section right now.',
    emptyOrders: 'No orders waiting right now.',
    emptyColumn: 'No tickets here.',
    emptyMenu: 'No dishes match your filter.',
    emptyStock: 'No stock items found.',
    emptyStaff: 'No team members found.',
    newOrderArrived: 'New order arrived in the kitchen!',
    available: 'Available',
    unavailable: 'Sold Out',
    toggleAvailability: 'Mark Sold Out / Available',
    lowStock: 'Running Low',
    inStock: 'In Stock',
    deleteStaff: 'Remove',
    colSku: 'Item Code',
    colItem: 'Ingredient',
    colStock: 'On Hand',
    colReorder: 'Alert Below',
    colStatus: 'Status',
    colActions: 'Update Stock',
    colMember: 'Team Member',
    colRole: 'Role',
    colLocale: 'Language',
    searchPlaceholder: 'Search...',
    expandSidebar: 'Expand sidebar',
    minimizeSidebar: 'Minimize sidebar',
    noDishesAvailable: 'No available dishes to order',
  },
  hi: {
    heroBadge: 'किचन डैशबोर्ड',
    heroEyebrow: 'व्यस्त क्लाउड किचन के लिए',
    heroHeadline: 'हर शिफ्ट के लिए आसान टूल्स।',
    heroCopy:
      'काउंटर पर जल्दी ऑर्डर लें, पकाने से पिकअप तक हर डिश ट्रैक करें और स्टॉक अपडेट रखें — अपनी पसंदीदा भाषा में।',
    pillar1: 'काउंटर पर तेज़ ऑर्डर एंट्री और अपने आप कुल हिसाब',
    pillar2: 'नए ऑर्डर की घंटी और आसान स्टेप-बाय-स्टेप किचन बोर्ड',
    pillar3: 'कभी भी अंग्रेज़ी, हिन्दी या गुजराती में बदलें',
    backHome: '← होम पर वापस जाएं',
    signInTab: 'साइन इन',
    customerTab: 'साइन अप',
    branchTab: 'आउटलेट रजिस्टर करें',
    loginTitle: 'अपने किचन में साइन इन करें',
    loginHint: 'अपनी शिफ्ट शुरू करने के लिए ईमेल और पासवर्ड दर्ज करें।',
    staffAccountNote: 'स्टाफ अकाउंट चाहिए? अपने आउटलेट के मालिक / एडमिन से टीम सेक्शन में जोड़ने के लिए कहें।',
    customerSignUpTitle: 'ग्राहक साइन अप',
    customerSignUpHint: 'खाना ऑर्डर करने और अपना ऑर्डर लाइव ट्रैक करने के लिए ग्राहक खाता बनाएं।',
    customerEmailLabel: 'ईमेल',
    customerSignUpBtn: 'ऑर्डर करने के लिए साइन अप करें',
    switchRestaurantLabel: 'रेस्टोरेंट चुनें',
    partnerPrompt: 'क्या आपका क्लाउड किचन या रेस्टोरेंट है?',
    registerOutletAction: 'आउटलेट रजिस्टर करें →',
    backToSignIn: '← साइन इन पर वापस जाएं',
    emailLabel: 'कार्य ईमेल',
    passwordLabel: 'पासवर्ड',
    outletLabel: 'रेस्टोरेंट',
    chooseRestaurantLink: 'क्या रेस्टोरेंट चुनना है?',
    hideRestaurantLink: 'रेस्टोरेंट सूची छिपाएं',
    signInBtn: 'साइन इन करें',
    signingInBtn: 'साइन इन हो रहा है...',
    demoTitle: 'त्वरित डेमो साइन-इन',
    demoBadge: 'डेमो मोड',
    roleAdmin: 'मालिक / एडमिन',
    roleManager: 'मैनेजर',
    roleChef: 'किचन स्टाफ',
    roleCashier: 'कैशियर',
    roleCustomer: 'ग्राहक',
    registerBranchTitle: 'नया आउटलेट और मालिक खाता बनाएं',
    registerBranchHint: 'अपने मालिक / एडमिन खाते के साथ नया किचन आउटलेट पंजीकृत करें।',
    branchCodeLabel: 'छोटा कोड',
    branchNameLabel: 'रेस्टोरेंट का नाम',
    cityLabel: 'शहर',
    stateLabel: 'राज्य',
    addressLabel: 'पता',
    phoneLabel: 'फ़ोन नंबर',
    defaultLangLabel: 'डिफ़ॉल्ट भाषा',
    branchAdminSection: 'मालिक का खाता',
    adminNameLabel: 'मालिक का पूरा नाम',
    adminEmailLabel: 'मालिक ईमेल',
    registerBranchBtn: 'आउटलेट रजिस्टर करें और खाता बनाएं',
    themeDark: 'डार्क',
    themeLight: 'लाइट',
    soundOn: 'आवाज़ चालू',
    soundOff: 'म्यूट',
    activeBranchLabel: 'आपका किचन',
    orderingFromLabel: 'ऑर्डर रेस्टोरेंट',
    changeRestaurantBtn: 'रेस्टोरेंट बदलें',
    tabRestaurants: 'रेस्टोरेंट',
    restaurantsTitle: 'ऑर्डर करने के लिए रेस्टोरेंट चुनें',
    restaurantsSubtitle: 'मेन्यू देखने और ऑर्डर देने के लिए नीचे कोई भी क्लाउड किचन चुनें।',
    allCities: 'सभी शहर',
    selectedRestaurantBadge: 'चयनित',
    browseMenuOrderBtn: 'मेन्यू देखें और ऑर्डर करें →',
    emptyRestaurants: 'फ़िल्टर के अनुसार कोई रेस्टोरेंट नहीं मिला।',
    logout: 'साइन आउट',
    tabOverview: 'सारांश',
    tabNewOrder: 'नया ऑर्डर',
    tabKitchenBoard: 'किचन बोर्ड',
    tabMenu: 'मेन्यू',
    tabInventory: 'स्टॉक',
    tabStaff: 'टीम',
    refreshBtn: 'रीफ्रेश',
    kpiActiveOrders: 'सक्रिय ऑर्डर',
    kpiReadyOrders: 'पिकअप के लिए तैयार',
    kpiMenuItems: 'मेन्यू डिश',
    kpiLowStock: 'कम स्टॉक',
    overviewActiveTitle: 'चल रहे ऑर्डर',
    openKitchenBoardBtn: 'किचन बोर्ड खोलें',
    overviewLowStockTitle: 'कम हो रही सामग्री',
    viewAllStockBtn: 'सारा स्टॉक देखें',
    allStockHealthy: 'अभी सारा स्टॉक पर्याप्त है।',
    placeOrderTitle: 'नया ऑर्डर लें',
    posTag: 'अपने आप कुल',
    customerNameLabel: 'ग्राहक का नाम',
    channelLabel: 'ऑर्डर माध्यम',
    channelDirect: 'वॉक-इन / सीधा',
    channelPhone: 'फ़ोन कॉल',
    quantityLabel: 'मात्रा',
    selectItemLabel: 'डिश चुनें',
    notesLabel: 'किचन के लिए नोट (वैकल्पिक)',
    estimatedTotal: 'कुल राशि',
    createOrderBtn: 'किचन में ऑर्डर भेजें',
    recentOrdersTitle: 'हाल के ऑर्डर',
    myOrdersTitle: 'मेरे ऑर्डर',
    allStatuses: 'सभी स्थितियाँ',
    statusNew: 'नया',
    statusConfirmed: 'पुष्ट',
    statusCooking: 'पक रहा है',
    statusReady: 'तैयार',
    statusDone: 'पूर्ण',
    statusCancelled: 'रद्द',
    kitchenBoardHint: 'ऑर्डर को अगले चरण में ले जाने के लिए टिकट पर बटन दबाएं।',
    showHistoryLabel: 'पूर्ण और रद्द ऑर्डर दिखाएं',
    colNewOrders: 'नए ऑर्डर',
    colConfirmed: 'पुष्ट',
    colCooking: 'पक रहा है',
    colReady: 'पिकअप के लिए तैयार',
    completedCancelledTitle: 'पूर्ण और रद्द ऑर्डर',
    actAccept: 'ऑर्डर स्वीकार करें',
    actStartCooking: 'पकाना शुरू करें',
    actMarkReady: 'तैयार चिह्नित करें',
    actComplete: 'सौंप दिया गया',
    cancelOrder: 'ऑर्डर रद्द करें',
    pendingApprovalsTitle: 'स्वीकृति के लिए ग्राहक ऑर्डर',
    approveOrderBtn: 'ऑर्डर स्वीकार करें',
    rejectOrderBtn: 'अस्वीकार करें',
    rejectionReasonPlaceholder: 'अस्वीकार करने का कारण (वैकल्पिक)',
    approvalWaiting: 'स्वीकृति की प्रतीक्षा',
    approvalAccepted: 'स्वीकृत',
    approvalRejected: 'अस्वीकृत',
    rejectionReasonPrefix: 'कारण:',
    menuItemsTitle: 'किचन मेन्यू',
    allCategories: 'सभी श्रेणियाँ',
    allDietary: 'सभी प्रकार',
    dietVeg: 'शाकाहारी',
    dietJain: 'जैन',
    dietVegan: 'वीगन',
    dietEgg: 'अंडा',
    dietNonVeg: 'मांसाहारी',
    addItemBtn: '+ डिश जोड़ें',
    categoryLabel: 'श्रेणी',
    priceRupeesLabel: 'मूल्य (₹)',
    dietaryLabel: 'भोजन प्रकार',
    prepMinsLabel: 'पकने का समय (मिनट)',
    imageUrlLabel: 'डिश फ़ोटो लिंक (वैकल्पिक)',
    orderNowBtn: 'यह डिश ऑर्डर करें',
    saveItemBtn: 'डिश सहेजें',
    inventoryTitle: 'किचन स्टॉक',
    lowStockOnlyLabel: 'केवल कम स्टॉक दिखाएं',
    staffTitle: 'किचन टीम',
    addStaffBtn: '+ स्टाफ जोड़ें',
    staffNameLabel: 'पूरा नाम',
    roleLabel: 'भूमिका',
    preferredLangLabel: 'पसंदीदा भाषा',
    saveStaffBtn: 'टीम में जोड़ें',
    loadingText: 'लोड हो रहा है...',
    retryBtn: 'फिर कोशिश करें',
    errorLoadFailed: 'यह भाग अभी लोड नहीं हो सका।',
    emptyOrders: 'अभी कोई ऑर्डर प्रतीक्षा में नहीं है।',
    emptyColumn: 'यहाँ कोई टिकट नहीं है।',
    emptyMenu: 'फ़िल्टर के अनुसार कोई डिश नहीं मिली।',
    emptyStock: 'कोई स्टॉक आइटम नहीं मिला।',
    emptyStaff: 'कोई टीम सदस्य नहीं मिला।',
    newOrderArrived: 'किचन में नया ऑर्डर आया है!',
    available: 'उपलब्ध',
    unavailable: 'खत्म',
    toggleAvailability: 'उपलब्धता बदलें',
    lowStock: 'कम स्टॉक',
    inStock: 'पर्याप्त',
    deleteStaff: 'हटाएं',
    colSku: 'कोड',
    colItem: 'सामग्री',
    colStock: 'उपलब्ध मात्रा',
    colReorder: 'न्यूनतम स्तर',
    colStatus: 'स्थिति',
    colActions: 'स्टॉक बदलें',
    colMember: 'टीम सदस्य',
    colRole: 'भूमिका',
    colLocale: 'भाषा',
    searchPlaceholder: 'खोजें...',
    expandSidebar: 'साइडबार खोलें',
    minimizeSidebar: 'साइडबार छोटा करें',
    noDishesAvailable: 'ऑर्डर के लिए कोई उपलब्ध डिश नहीं है',
  },
  gu: {
    heroBadge: 'કિચન ડેશબોર્ડ',
    heroEyebrow: 'વ્યસ્ત ક્લાઉડ કિચન માટે',
    heroHeadline: 'દરેક શિફ્ટ માટે સરળ સાધનો.',
    heroCopy:
      'કાઉન્ટર પર ઝડપથી ઓર્ડર લો, રસોઈથી પિકઅપ સુધી દરેક વાનગી ટ્રૅક કરો અને સ્ટોક અપડેટ રાખો — તમારી પસંદગીની ભાષામાં.',
    pillar1: 'કાઉન્ટર પર ઝડપી ઓર્ડર એન્ટ્રી અને આપમેળે કુલ રકમ',
    pillar2: 'નવા ઓર્ડરની ઘંટડી અને સરળ સ્ટેપ-બાય-સ્ટેપ કિચન બોર્ડ',
    pillar3: 'કોઈપણ સમયે અંગ્રેજી, હિન્દી કે ગુજરાતીમાં બદલો',
    backHome: '← હોમ પર પાછા જાઓ',
    signInTab: 'સાઇન ઇન',
    customerTab: 'સાઇન અપ',
    branchTab: 'આઉટલેટ રજીસ્ટર કરો',
    loginTitle: 'તમારા કિચનમાં સાઇન ઇન કરો',
    loginHint: 'તમારી શિફ્ટ શરૂ કરવા માટે ઇમેઇલ અને પાસવર્ડ દાખલ કરો.',
    staffAccountNote: 'સ્ટાફ એકાઉન્ટ જોઈએ છે? તમારા આઉટલેટના માલિક / એડમિનને ટીમ વિભાગમાં ઉમેરવા કહો.',
    customerSignUpTitle: 'ગ્રાહક સાઇન અપ',
    customerSignUpHint: 'વાનગીઓ જોવા, ઓર્ડર આપવા અને લાઇવ ટ્રૅક કરવા માટે ગ્રાહક ખાતું બનાવો.',
    customerEmailLabel: 'ઇમેઇલ',
    customerSignUpBtn: 'ઓર્ડર માટે સાઇન અપ કરો',
    switchRestaurantLabel: 'રેસ્ટોરન્ટ પસંદ કરો',
    partnerPrompt: 'શું તમારું ક્લાઉડ કિચન કે રેસ્ટોરન્ટ છે?',
    registerOutletAction: 'આઉટલેટ રજીસ્ટર કરો →',
    backToSignIn: '← સાઇન ઇન પર પાછા જાઓ',
    emailLabel: 'કાર્ય ઇમેઇલ',
    passwordLabel: 'પાસવર્ડ',
    outletLabel: 'રેસ્ટોરન્ટ',
    chooseRestaurantLink: 'શું રેસ્ટોરન્ટ પસંદ કરવું છે?',
    hideRestaurantLink: 'રેસ્ટોરન્ટ યાદી છુપાવો',
    signInBtn: 'સાઇન ઇન કરો',
    signingInBtn: 'સાઇન ઇન થઈ રહ્યું છે...',
    demoTitle: 'ઝડપી ડેમો સાઇન-ઇન',
    demoBadge: 'ડેમો મોડ',
    roleAdmin: 'માલિક / એડમિન',
    roleManager: 'મેનેજર',
    roleChef: 'કિચન સ્ટાફ',
    roleCashier: 'કેશિયર',
    roleCustomer: 'ગ્રાહક',
    registerBranchTitle: 'નવું આઉટલેટ અને માલિક એકાઉન્ટ બનાવો',
    registerBranchHint: 'પોતાના માલિક / એડમિન ખાતા સાથે નવું કિચન આઉટલેટ નોંધાવો.',
    branchCodeLabel: 'ટૂંકો કોડ',
    branchNameLabel: 'રેસ્ટોરન્ટનું નામ',
    cityLabel: 'શહેર',
    stateLabel: 'રાજ્ય',
    addressLabel: 'સરનામું',
    phoneLabel: 'ફોન નંબર',
    defaultLangLabel: 'ડિફોલ્ટ ભાષા',
    branchAdminSection: 'માલિકનું ખાતું',
    adminNameLabel: 'માલિકનું પૂરું નામ',
    adminEmailLabel: 'માલિક ઇમેઇલ',
    registerBranchBtn: 'આઉટલેટ રજીસ્ટર કરો અને એકાઉન્ટ બનાવો',
    themeDark: 'ડાર્ક',
    themeLight: 'લાઇટ',
    soundOn: 'અવાજ ચાલુ',
    soundOff: 'મ્યૂટ',
    activeBranchLabel: 'તમારું કિચન',
    orderingFromLabel: 'ઓર્ડર રેસ્ટોરન્ટ',
    changeRestaurantBtn: 'રેસ્ટોરન્ટ બદલો',
    tabRestaurants: 'રેસ્ટોરન્ટ્સ',
    restaurantsTitle: 'ઓર્ડર કરવા માટે રેસ્ટોરન્ટ પસંદ કરો',
    restaurantsSubtitle: 'મેનુ જોવા અને ઓર્ડર આપવા માટે નીચેનું કોઈપણ ક્લાઉડ કિચન પસંદ કરો.',
    allCities: 'બધા શહેરો',
    selectedRestaurantBadge: 'પસંદ કરેલ',
    browseMenuOrderBtn: 'મેનુ જુઓ અને ઓર્ડર કરો →',
    emptyRestaurants: 'ફિલ્ટર મુજબ કોઈ રેસ્ટોરન્ટ મળ્યું નથી.',
    logout: 'સાઇન આઉટ',
    tabOverview: 'સારાંશ',
    tabNewOrder: 'નવો ઓર્ડર',
    tabKitchenBoard: 'કિચન બોર્ડ',
    tabMenu: 'મેનુ',
    tabInventory: 'સ્ટોક',
    tabStaff: 'ટીમ',
    refreshBtn: 'રિફ્રેશ',
    kpiActiveOrders: 'સક્રિય ઓર્ડર્સ',
    kpiReadyOrders: 'પિકઅપ માટે તૈયાર',
    kpiMenuItems: 'મેનુ વાનગીઓ',
    kpiLowStock: 'ઓછો સ્ટોક',
    overviewActiveTitle: 'ચાલુ ઓર્ડર્સ',
    openKitchenBoardBtn: 'કિચન બોર્ડ ખોલો',
    overviewLowStockTitle: 'ઓછી થઈ રહેલી સામગ્રી',
    viewAllStockBtn: 'બધો સ્ટોક જુઓ',
    allStockHealthy: 'હાલમાં બધો સ્ટોક પૂરતો છે.',
    placeOrderTitle: 'નવો ઓર્ડર લો',
    posTag: 'આપમેળે કુલ',
    customerNameLabel: 'ગ્રાહકનું નામ',
    channelLabel: 'ઓર્ડર સ્ત્રોત',
    channelDirect: 'વોક-ઇન / સીધો',
    channelPhone: 'ફોન કોલ',
    quantityLabel: 'જથ્થો',
    selectItemLabel: 'વાનગી પસંદ કરો',
    notesLabel: 'કિચન માટે નોંધ (વૈકલ્પિક)',
    estimatedTotal: 'કુલ રકમ',
    createOrderBtn: 'કિચનમાં ઓર્ડર મોકલો',
    recentOrdersTitle: 'તાજેતરના ઓર્ડર્સ',
    myOrdersTitle: 'મારા ઓર્ડર્સ',
    allStatuses: 'બધી સ્થિતિઓ',
    statusNew: 'નવો',
    statusConfirmed: 'પુષ્ટિ',
    statusCooking: 'રંધાઈ રહ્યું છે',
    statusReady: 'તૈયાર',
    statusDone: 'પૂર્ણ',
    statusCancelled: 'રદ',
    kitchenBoardHint: 'ઓર્ડરને આગલા તબક્કામાં લઈ જવા ટિકિટ પરનું બટન દબાવો.',
    showHistoryLabel: 'પૂર્ણ અને રદ ઓર્ડર્સ બતાવો',
    colNewOrders: 'નવા ઓર્ડર્સ',
    colConfirmed: 'પુષ્ટિ થયેલ',
    colCooking: 'રંધાઈ રહ્યું છે',
    colReady: 'પિકઅપ માટે તૈયાર',
    completedCancelledTitle: 'પૂર્ણ અને રદ થયેલા ઓર્ડર્સ',
    actAccept: 'ઓર્ડર સ્વીકારો',
    actStartCooking: 'રસોઈ શરૂ કરો',
    actMarkReady: 'તૈયાર માર્ક કરો',
    actComplete: 'સોંપી દીધો',
    cancelOrder: 'ઓર્ડર રદ કરો',
    pendingApprovalsTitle: 'મંજૂરી માટે ગ્રાહક ઓર્ડર્સ',
    approveOrderBtn: 'ઓર્ડર મંજૂર કરો',
    rejectOrderBtn: 'નામંજૂર',
    rejectionReasonPlaceholder: 'નામંજૂર કરવાનું કારણ (વૈકલ્પિક)',
    approvalWaiting: 'મંજૂરીની રાહમાં',
    approvalAccepted: 'સ્વીકૃત',
    approvalRejected: 'નામંજૂર',
    rejectionReasonPrefix: 'કારણ:',
    menuItemsTitle: 'કિચન મેનુ',
    allCategories: 'બધી કેટેગરીઝ',
    allDietary: 'બધા પ્રકાર',
    dietVeg: 'શાકાહારી',
    dietJain: 'જૈન',
    dietVegan: 'વીગન',
    dietEgg: 'ઈંડા',
    dietNonVeg: 'માંસાહારી',
    addItemBtn: '+ વાનગી ઉમેરો',
    categoryLabel: 'કેટેગરી',
    priceRupeesLabel: 'કિંમત (₹)',
    dietaryLabel: 'આહાર પ્રકાર',
    prepMinsLabel: 'રસોઈ સમય (મિનિટ)',
    imageUrlLabel: 'વાનગી ફોટો લિંક (વૈકલ્પિક)',
    orderNowBtn: 'આ વાનગી ઓર્ડર કરો',
    saveItemBtn: 'વાનગી સાચવો',
    inventoryTitle: 'કિચન સ્ટોક',
    lowStockOnlyLabel: 'ફક્ત ઓછો સ્ટોક બતાવો',
    staffTitle: 'કિચન ટીમ',
    addStaffBtn: '+ સ્ટાફ ઉમેરો',
    staffNameLabel: 'પૂરું નામ',
    roleLabel: 'ભૂમિકા',
    preferredLangLabel: 'પસંદગીની ભાષા',
    saveStaffBtn: 'ટીમમાં ઉમેરો',
    loadingText: 'લોડ થઈ રહ્યું છે...',
    retryBtn: 'ફરી પ્રયાસ કરો',
    errorLoadFailed: 'આ વિભાગ હાલમાં લોડ થઈ શક્યો નથી.',
    emptyOrders: 'હાલમાં કોઈ ઓર્ડર રાહ જોઈ રહ્યો નથી.',
    emptyColumn: 'અહીં કોઈ ટિકિટ નથી.',
    emptyMenu: 'ફિલ્ટર મુજબ કોઈ વાનગી મળી નથી.',
    emptyStock: 'કોઈ સ્ટોક આઇટમ મળી નથી.',
    emptyStaff: 'કોઈ ટીમ સભ્ય મળ્યો નથી.',
    newOrderArrived: 'કિચનમાં નવો ઓર્ડર આવ્યો છે!',
    available: 'ઉપલબ્ધ',
    unavailable: 'ખૂટી ગયું',
    toggleAvailability: 'ઉપલબ્ધતા બદલો',
    lowStock: 'ઓછો સ્ટોક',
    inStock: 'સ્ટોકમાં છે',
    deleteStaff: 'દૂર કરો',
    colSku: 'કોડ',
    colItem: 'સામગ્રી',
    colStock: 'ઉપલબ્ધ જથ્થો',
    colReorder: 'ઓછા સ્ટોક મર્યાદા',
    colStatus: 'સ્થિતિ',
    colActions: 'સ્ટોક અપડેટ',
    colMember: 'ટીમ સભ્ય',
    colRole: 'ભૂમિકા',
    colLocale: 'ભાષા',
    searchPlaceholder: 'શોધો...',
    expandSidebar: 'સાઇડબાર ખોલો',
    minimizeSidebar: 'સાઇડબાર નાનું કરો',
    noDishesAvailable: 'ઓર્ડર માટે કોઈ ઉપલબ્ધ વાનગી નથી',
  },
};

const ROLE_LABEL_KEYS = {
  OUTLET_ADMIN: 'roleAdmin',
  KITCHEN_MANAGER: 'roleManager',
  KITCHEN_STAFF: 'roleChef',
  CASHIER: 'roleCashier',
  CUSTOMER: 'roleCustomer',
};

const ROLE_NAV_ACCESS = {
  OUTLET_ADMIN: ['overview', 'new-order', 'kitchen-board', 'menu', 'inventory', 'staff'],
  KITCHEN_MANAGER: ['overview', 'kitchen-board', 'menu', 'inventory'],
  KITCHEN_STAFF: ['kitchen-board', 'menu', 'inventory'],
  CASHIER: ['new-order', 'kitchen-board', 'menu'],
  CUSTOMER: ['restaurants', 'menu', 'new-order'],
};

const ROLE_DEFAULT_HOME = {
  OUTLET_ADMIN: 'overview',
  KITCHEN_MANAGER: 'overview',
  KITCHEN_STAFF: 'kitchen-board',
  CASHIER: 'new-order',
  CUSTOMER: 'restaurants',
};

const NEXT_STEP_CONFIG = {
  PENDING: { next: 'CONFIRMED', labelKey: 'actAccept' },
  CONFIRMED: { next: 'PREPARING', labelKey: 'actStartCooking' },
  PREPARING: { next: 'READY', labelKey: 'actMarkReady' },
  READY: { next: 'COMPLETED', labelKey: 'actComplete' },
};

const state = {
  locale: 'en',
  theme: localStorage.getItem('ckx-theme') === 'dark' ? 'dark' : 'light',
  sidebarCollapsed: localStorage.getItem('ckx-sidebar-collapsed') === 'true',
  soundMuted: localStorage.getItem('ckx-sound-muted') === 'true',
  allowPublicBranchRegistration: false,
  demoMode: false,
  authMode: 'signin',
  outletPickerOpen: false,
  activeTab: 'overview',
  selectedCity: '',
  selectedCategoryId: '',
  searchQuery: '',
  token: null,
  user: null,
  outlet: null,
  outlets: FALLBACK_OUTLETS.slice(),
  categories: [],
  menuItems: [],
  orders: [],
  inventory: [],
  knownOrderIds: new Set(),
  ordersInitialized: false,
  highlightedOrderIds: new Set(),
  pollTimer: null,
};

let toastTimer = null;

const DISH_PLACEHOLDER_IMG = '/ui/images/dish-placeholder.svg';

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function buildStatusBadge(variant, label) {
  const badge = createEl('span', `tag tag-${variant}`);
  const dot = createEl('span', 'badge-dot');
  dot.setAttribute('aria-hidden', 'true');
  badge.appendChild(dot);
  badge.appendChild(createEl('span', '', label));
  return badge;
}

function orderStatusVariant(status) {
  if (status === 'PENDING') return 'warn';
  if (status === 'CONFIRMED') return 'info';
  if (status === 'PREPARING') return 'cooking';
  if (status === 'READY' || status === 'COMPLETED') return 'ok';
  if (status === 'CANCELLED') return 'danger';
  return 'info';
}

function dietaryVariant(dietaryType) {
  if (dietaryType === 'VEG' || dietaryType === 'VEGAN' || dietaryType === 'JAIN') return 'ok';
  if (dietaryType === 'EGG') return 'warn';
  if (dietaryType === 'NON_VEG') return 'danger';
  return 'info';
}

function t(key) {
  return (UI_STRINGS[state.locale] && UI_STRINGS[state.locale][key]) || UI_STRINGS.en[key] || key;
}

function friendlyRole(role) {
  const key = ROLE_LABEL_KEYS[role];
  return key ? t(key) : role;
}

function friendlyChannel(channel) {
  if (channel === 'DIRECT') return t('channelDirect');
  if (channel === 'PHONE') return t('channelPhone');
  return channel;
}

function showToast(message, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.className = `toast ${isError ? 'err' : 'ok'}`;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 4200);
}

function renderLoadingBox(container) {
  const box = createEl('div', 'state-box');
  box.appendChild(createEl('div', 'spinner'));
  box.appendChild(createEl('span', '', t('loadingText')));
  container.replaceChildren(box);
}

function renderEmptyBox(container, message) {
  container.replaceChildren(createEl('div', 'state-box', message));
}

function renderErrorBox(container, message, onRetry) {
  const box = createEl('div', 'state-box error');
  box.appendChild(createEl('span', '', message || t('errorLoadFailed')));
  if (typeof onRetry === 'function') {
    const btn = createEl('button', 'btn btn-secondary btn-sm', t('retryBtn'));
    btn.type = 'button';
    btn.addEventListener('click', () => void onRetry());
    box.appendChild(btn);
  }
  container.replaceChildren(box);
}

function playNewOrderChime() {
  if (state.soundMuted) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [659.25, 880];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.14 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.3);
    });
    setTimeout(() => void ctx.close(), 700);
  } catch {
    // Browser blocked autoplay audio before user gesture
  }
}

function highlightNewOrder(orderId) {
  state.highlightedOrderIds.add(orderId);
  setTimeout(() => {
    state.highlightedOrderIds.delete(orderId);
    document.querySelectorAll(`[data-order-id="${orderId}"]`).forEach((node) => {
      node.classList.remove('order-card-new');
    });
  }, 8000);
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
    restaurants: 'tabRestaurants',
    overview: 'tabOverview',
    'new-order': 'tabNewOrder',
    'kitchen-board': 'tabKitchenBoard',
    menu: 'tabMenu',
    inventory: 'tabInventory',
    staff: 'tabStaff',
  };
  document.getElementById('pageTitle').textContent = t(titleMap[state.activeTab] || 'tabOverview');
  if (state.outlet && state.user) {
    document.getElementById('breadcrumbText').textContent =
      `${state.outlet.name} · ${friendlyRole(state.user.role)}`;
  }
}

function applySidebarState() {
  const shell = document.getElementById('appView');
  const btn = document.getElementById('sidebarToggleBtn');
  if (!shell) return;
  shell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
  if (btn) {
    const label = state.sidebarCollapsed ? t('expandSidebar') : t('minimizeSidebar');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
}

function applySoundState() {
  const btn = document.getElementById('soundToggleBtn');
  if (!btn) return;
  btn.querySelector('.icon-sound-on').classList.toggle('hidden', state.soundMuted);
  btn.querySelector('.icon-sound-off').classList.toggle('hidden', !state.soundMuted);
  const label = document.getElementById('soundToggleLabel');
  if (label) {
    label.textContent = state.soundMuted ? t('soundOff') : t('soundOn');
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

function applyOutletPickerVisibility() {
  const wrap = document.getElementById('outletFieldWrap');
  const toggleBtn = document.getElementById('toggleOutletPickerBtn');
  wrap.classList.toggle('hidden', !state.outletPickerOpen);
  toggleBtn.textContent = state.outletPickerOpen
    ? t('hideRestaurantLink')
    : t('chooseRestaurantLink');
}

function applyAuthConfig() {
  const demoBox = document.getElementById('demoModeBox');
  if (demoBox) {
    demoBox.classList.toggle('hidden', !state.demoMode);
  }
  if (!state.allowPublicBranchRegistration && state.authMode === 'branch') {
    setAuthMode('signin');
    return;
  }
  const banner = document.getElementById('registerOutletBanner');
  if (banner) {
    banner.classList.toggle(
      'hidden',
      !state.allowPublicBranchRegistration || state.authMode === 'branch'
    );
  }
}

function populateOutletSelects(preferredCode) {
  const outletSelect = document.getElementById('outletSelect');
  const demoOutletSelect = document.getElementById('demoOutletSelect');
  const switchOutletSelect = document.getElementById('customerSwitchOutletSelect');
  const orderOutletSelect = document.getElementById('orderOutletSelect');
  const prevLogin = preferredCode || outletSelect.value;
  const prevDemo = preferredCode || demoOutletSelect.value;
  const prevSwitch =
    (state.outlet && state.outlet.code) ||
    preferredCode ||
    (switchOutletSelect ? switchOutletSelect.value : '');

  outletSelect.replaceChildren();
  const autoOpt = createEl('option', '', '—');
  autoOpt.value = '';
  outletSelect.appendChild(autoOpt);

  demoOutletSelect.replaceChildren();
  if (switchOutletSelect) switchOutletSelect.replaceChildren();
  if (orderOutletSelect) orderOutletSelect.replaceChildren();

  state.outlets.forEach((o) => {
    const opt1 = createEl('option', '', o.label);
    opt1.value = o.code;
    outletSelect.appendChild(opt1);

    const opt2 = createEl('option', '', o.label);
    opt2.value = o.code;
    demoOutletSelect.appendChild(opt2);

    if (switchOutletSelect) {
      const opt3 = createEl('option', '', o.label);
      opt3.value = o.code;
      switchOutletSelect.appendChild(opt3);
    }
    if (orderOutletSelect) {
      const opt4 = createEl('option', '', o.label);
      opt4.value = o.code;
      orderOutletSelect.appendChild(opt4);
    }
  });

  if (prevLogin && state.outlets.some((o) => o.code === prevLogin)) {
    outletSelect.value = prevLogin;
  }
  if (prevDemo && state.outlets.some((o) => o.code === prevDemo)) {
    demoOutletSelect.value = prevDemo;
  }
  if (switchOutletSelect && prevSwitch && state.outlets.some((o) => o.code === prevSwitch)) {
    switchOutletSelect.value = prevSwitch;
  }
  if (orderOutletSelect && prevSwitch && state.outlets.some((o) => o.code === prevSwitch)) {
    orderOutletSelect.value = prevSwitch;
  }

  const badgeEl = document.getElementById('badgeRestaurants');
  if (badgeEl) badgeEl.textContent = String(state.outlets.length);
  renderRestaurantsView();
}

async function switchCustomerOutlet(outletCode, targetTab) {
  if (!state.token || !state.user || state.user.role !== 'CUSTOMER') return;
  if (!outletCode) return;

  if (state.outlet && state.outlet.code === outletCode) {
    if (targetTab) switchTab(targetTab);
    return;
  }

  try {
    const res = await apiFetch('/api/v1/auth/switch-outlet', {
      method: 'POST',
      body: JSON.stringify({ outletCode }),
    });
    state.token = res.data.accessToken;
    state.outlet = res.data.outlet;
    state.selectedCategoryId = '';
    showToast(`${state.outlet.name} (${state.outlet.city})`);
    await refreshDashboard();
    if (targetTab) {
      switchTab(targetTab);
    }
  } catch (err) {
    if (state.outlet) {
      const switchSel = document.getElementById('customerSwitchOutletSelect');
      const orderSel = document.getElementById('orderOutletSelect');
      if (switchSel) switchSel.value = state.outlet.code;
      if (orderSel) orderSel.value = state.outlet.code;
    }
    showToast(err.message, true);
  }
}

function renderRestaurantsView() {
  const chipsEl = document.getElementById('cityFilterChips');
  const gridEl = document.getElementById('restaurantsGrid');
  if (!chipsEl || !gridEl) return;

  const cities = Array.from(new Set(state.outlets.map((o) => o.city).filter(Boolean)));
  chipsEl.replaceChildren();

  const allChip = createEl(
    'button',
    `filter-chip ${state.selectedCity === '' ? 'active' : ''}`,
    t('allCities')
  );
  allChip.type = 'button';
  allChip.addEventListener('click', () => {
    state.selectedCity = '';
    renderRestaurantsView();
  });
  chipsEl.appendChild(allChip);

  cities.forEach((city) => {
    const chip = createEl(
      'button',
      `filter-chip ${state.selectedCity === city ? 'active' : ''}`,
      city
    );
    chip.type = 'button';
    chip.addEventListener('click', () => {
      state.selectedCity = city;
      renderRestaurantsView();
    });
    chipsEl.appendChild(chip);
  });

  const q = state.searchQuery.toLowerCase();
  const filtered = state.outlets.filter((o) => {
    if (state.selectedCity && o.city !== state.selectedCity) return false;
    if (q) {
      const hay = `${o.name || ''} ${o.city || ''} ${o.state || ''} ${o.code}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  gridEl.replaceChildren();
  if (filtered.length === 0) {
    renderEmptyBox(gridEl, t('emptyRestaurants'));
    return;
  }

  filtered.forEach((outletItem) => {
    const isCurrent = Boolean(state.outlet && state.outlet.code === outletItem.code);
    const card = createEl('div', `entity-card restaurant-card${isCurrent ? ' is-selected' : ''}`);

    const topRow = createEl('div', 'row-between');
    topRow.appendChild(createEl('strong', 'menu-card-title', outletItem.name || outletItem.label));
    if (isCurrent) {
      topRow.appendChild(buildStatusBadge('ok', t('selectedRestaurantBadge')));
    } else {
      topRow.appendChild(createEl('span', 'mono', outletItem.code));
    }
    card.appendChild(topRow);

    const locText = outletItem.state
      ? `${outletItem.city}, ${outletItem.state}`
      : outletItem.city || '';
    if (locText) {
      card.appendChild(createEl('div', 'meta-line', locText));
    }

    const actionBtn = createEl(
      'button',
      `btn ${isCurrent ? 'btn-secondary' : 'btn-primary'} full-btn`,
      t('browseMenuOrderBtn')
    );
    actionBtn.type = 'button';
    actionBtn.addEventListener('click', () => void switchCustomerOutlet(outletItem.code, 'menu'));
    card.appendChild(actionBtn);

    gridEl.appendChild(card);
  });
}

async function fetchAuthConfig() {
  try {
    const res = await apiFetch('/api/v1/auth/config');
    state.allowPublicBranchRegistration = Boolean(
      res.data && res.data.allowPublicBranchRegistration
    );
    state.demoMode = Boolean(res.data && res.data.demoMode);
  } catch {
    state.allowPublicBranchRegistration = false;
    state.demoMode = false;
  }
  applyAuthConfig();
}

async function fetchLiveOutlets(preferredCode) {
  try {
    const res = await apiFetch('/api/v1/auth/outlets');
    if (Array.isArray(res.data) && res.data.length > 0) {
      state.outlets = res.data.map((o) => ({
        code: o.code,
        name: o.name,
        city: o.city,
        state: o.state,
        label: `${o.name} (${o.city})`,
      }));
    }
  } catch {
    // Keep fallback list if offline
  }
  populateOutletSelects(preferredCode);
}

function setAuthMode(mode) {
  let effectiveMode = 'signin';
  if (mode === 'customer') {
    effectiveMode = 'customer';
  } else if (mode === 'branch' && state.allowPublicBranchRegistration) {
    effectiveMode = 'branch';
  }
  state.authMode = effectiveMode;
  const isBranch = effectiveMode === 'branch';

  const tabsEl = document.getElementById('authModeTabs');
  if (tabsEl) {
    tabsEl.classList.toggle('hidden', isBranch);
  }
  document.querySelectorAll('.auth-tab').forEach((tBtn) => {
    tBtn.classList.toggle('active', tBtn.getAttribute('data-auth-mode') === effectiveMode);
  });
  document.getElementById('signInPane').classList.toggle('hidden', effectiveMode !== 'signin');
  document.getElementById('customerPane').classList.toggle('hidden', effectiveMode !== 'customer');
  document.getElementById('branchPane').classList.toggle('hidden', !isBranch);

  const banner = document.getElementById('registerOutletBanner');
  if (banner) {
    banner.classList.toggle('hidden', !state.allowPublicBranchRegistration || isBranch);
  }
}

function applyRoleNavigation() {
  if (!state.user) return;
  const allowedTabs = ROLE_NAV_ACCESS[state.user.role] || ['menu'];
  document.querySelectorAll('.nav-item[data-nav]').forEach((btn) => {
    const navKey = btn.getAttribute('data-nav');
    btn.classList.toggle('hidden', !allowedTabs.includes(navKey));
  });
  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    const label = btn.querySelector('.nav-label');
    if (label) btn.setAttribute('title', label.textContent || '');
  });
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
  applyOutletPickerVisibility();
  applySidebarState();
  applySoundState();
  applyTheme();
  if (state.user) {
    document.getElementById('userRole').textContent = friendlyRole(state.user.role);
    const branchLabel = document.getElementById('sidebarBranchLabel');
    if (branchLabel) {
      branchLabel.textContent =
        state.user.role === 'CUSTOMER' ? t('orderingFromLabel') : t('activeBranchLabel');
    }
    applyRoleNavigation();
    if (state.user.role === 'CUSTOMER') {
      renderRestaurantsView();
    }
  }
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
    const errMsg = (body && body.error && body.error.message) || t('errorLoadFailed');
    const errCode = (body && body.error && body.error.code) || 'ERROR';
    const err = new Error(errMsg);
    err.status = res.status;
    err.code = errCode;
    throw err;
  }
  return body;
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
  const listEl = document.getElementById('menuItemsList');
  renderLoadingBox(listEl);

  try {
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

    document.getElementById('kpiMenuItemsVal').textContent = String(itemRes.meta.total);
    document.getElementById('badgeMenu').textContent = String(itemRes.meta.total);

    listEl.replaceChildren();

    const orderSelect = document.getElementById('orderMenuItemSelect');
    const prevSelected = orderSelect.value;
    orderSelect.replaceChildren();

    const availableItems = itemRes.data.filter((item) => item.isAvailable);
    if (availableItems.length === 0) {
      const opt = createEl('option', '', t('noDishesAvailable'));
      opt.value = '';
      orderSelect.appendChild(opt);
    } else {
      availableItems.forEach((item) => {
        const opt = createEl('option', '', `${item.name} — ${formatRupees(item.pricePaise)}`);
        opt.value = item.id;
        orderSelect.appendChild(opt);
      });
    }
    if (prevSelected && availableItems.some((i) => i.id === prevSelected)) {
      orderSelect.value = prevSelected;
    }
    updateOrderPreview();

    if (itemRes.data.length === 0) {
      renderEmptyBox(listEl, t('emptyMenu'));
      return;
    }

    const canManageMenu =
      state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);
    const canPlaceOrders =
      state.user && ['OUTLET_ADMIN', 'CASHIER', 'CUSTOMER'].includes(state.user.role);

    itemRes.data.forEach((item) => {
      const card = createEl('div', `entity-card menu-card${item.isAvailable ? '' : ' is-sold-out'}`);

      const media = createEl('div', 'menu-card-media');
      const img = document.createElement('img');
      img.className = 'menu-card-img';
      img.loading = 'lazy';
      img.alt = item.name;
      img.src = item.imageUrl || DISH_PLACEHOLDER_IMG;
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied === '1') return;
        img.dataset.fallbackApplied = '1';
        img.src = DISH_PLACEHOLDER_IMG;
      });
      media.appendChild(img);
      card.appendChild(media);

      const body = createEl('div', 'menu-card-body');

      const titleRow = createEl('div', 'row-between');
      titleRow.appendChild(createEl('strong', 'menu-card-title', item.name));
      titleRow.appendChild(createEl('span', 'price-tag tabular', formatRupees(item.pricePaise)));
      body.appendChild(titleRow);

      if (item.description) {
        body.appendChild(createEl('div', 'meta-line', item.description));
      }

      const badgesRow = createEl('div', 'row-between');
      badgesRow.appendChild(buildStatusBadge(dietaryVariant(item.dietaryType), item.dietaryLabel));
      badgesRow.appendChild(
        buildStatusBadge(
          item.isAvailable ? 'ok' : 'danger',
          item.isAvailable ? t('available') : t('unavailable')
        )
      );
      body.appendChild(badgesRow);

      const footerRow = createEl('div', 'row-between menu-card-footer');
      footerRow.appendChild(createEl('span', 'mono', `${item.sku} · ${item.prepTimeMins}m`));

      const actionsWrap = createEl('div', 'head-actions');
      if (canPlaceOrders && item.isAvailable) {
        const orderBtn = createEl('button', 'btn btn-primary btn-sm', t('orderNowBtn'));
        orderBtn.type = 'button';
        orderBtn.addEventListener('click', () => {
          const sel = document.getElementById('orderMenuItemSelect');
          if (sel) {
            sel.value = item.id;
            updateOrderPreview();
          }
          switchTab('new-order');
        });
        actionsWrap.appendChild(orderBtn);
      }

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
        actionsWrap.appendChild(toggleBtn);
      }

      footerRow.appendChild(actionsWrap);
      body.appendChild(footerRow);
      card.appendChild(body);
      listEl.appendChild(card);
    });
  } catch (err) {
    renderErrorBox(listEl, err.message, loadMenu);
  }
}

function approvalStatusVariant(approvalStatus) {
  if (approvalStatus === 'PENDING_APPROVAL') return 'warn';
  if (approvalStatus === 'APPROVED') return 'ok';
  if (approvalStatus === 'REJECTED') return 'danger';
  return 'info';
}

function buildApprovalCard(order) {
  const card = createEl('div', 'entity-card approval-card');
  card.setAttribute('data-order-id', order.id);

  const topRow = createEl('div', 'row-between');
  const titleGroup = createEl('div');
  titleGroup.appendChild(createEl('strong', 'mono', order.orderNumber));
  titleGroup.appendChild(createEl('span', 'meta-line', ` · ${order.customerName}`));
  topRow.appendChild(titleGroup);
  topRow.appendChild(
    buildStatusBadge('warn', order.approvalStatusLabel || t('approvalWaiting'))
  );
  card.appendChild(topRow);

  const itemsText = order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ');
  const midRow = createEl('div', 'row-between');
  midRow.appendChild(createEl('span', 'meta-line', itemsText));
  midRow.appendChild(createEl('span', 'price-tag tabular', formatRupees(order.totalPaise)));
  card.appendChild(midRow);

  if (order.notes) {
    card.appendChild(createEl('div', 'ticket-note', order.notes));
  }

  const controls = createEl('div', 'approval-actions');
  const reasonInput = createEl('input', 'approval-reason-input');
  reasonInput.type = 'text';
  reasonInput.maxLength = 300;
  reasonInput.placeholder = t('rejectionReasonPlaceholder');

  const btnGroup = createEl('div', 'head-actions');
  const approveBtn = createEl('button', 'btn btn-primary btn-sm', t('approveOrderBtn'));
  approveBtn.type = 'button';
  approveBtn.addEventListener('click', () => void reviewCustomerOrder(order.id, 'APPROVE'));

  const rejectBtn = createEl('button', 'btn btn-danger-soft btn-sm', t('rejectOrderBtn'));
  rejectBtn.type = 'button';
  rejectBtn.addEventListener('click', () =>
    void reviewCustomerOrder(order.id, 'REJECT', reasonInput.value.trim())
  );

  btnGroup.appendChild(approveBtn);
  btnGroup.appendChild(rejectBtn);
  controls.appendChild(reasonInput);
  controls.appendChild(btnGroup);
  card.appendChild(controls);

  return card;
}

async function reviewCustomerOrder(orderId, decision, reason) {
  try {
    const res = await apiFetch(`/api/v1/orders/${orderId}/approval`, {
      method: 'PATCH',
      body: JSON.stringify({
        decision,
        ...(reason ? { reason } : {}),
      }),
    });
    showToast(res.message);
    await loadOrders(true);
  } catch (err) {
    showToast(err.message, true);
  }
}

function buildCompactOrderCard(order, allowActions) {
  const card = createEl(
    'div',
    `entity-card${state.highlightedOrderIds.has(order.id) ? ' order-card-new' : ''}`
  );
  card.setAttribute('data-order-id', order.id);

  const topRow = createEl('div', 'row-between');
  const titleGroup = createEl('div');
  titleGroup.appendChild(createEl('strong', 'mono', order.orderNumber));
  titleGroup.appendChild(
    createEl('span', 'meta-line', ` · ${order.customerName} · ${friendlyChannel(order.channel)}`)
  );
  topRow.appendChild(titleGroup);

  const badgesWrap = createEl('div', 'head-actions');
  if (order.approvalStatus && order.approvalStatus !== 'NOT_REQUIRED') {
    badgesWrap.appendChild(
      buildStatusBadge(
        approvalStatusVariant(order.approvalStatus),
        order.approvalStatusLabel || order.approvalStatus
      )
    );
  }
  if (order.approvalStatus !== 'PENDING_APPROVAL' && order.approvalStatus !== 'REJECTED') {
    badgesWrap.appendChild(buildStatusBadge(orderStatusVariant(order.status), order.statusLabel));
  }
  topRow.appendChild(badgesWrap);
  card.appendChild(topRow);

  const itemsText = order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ');
  const bottomRow = createEl('div', 'row-between');
  bottomRow.appendChild(createEl('span', 'meta-line', itemsText));
  bottomRow.appendChild(createEl('span', 'price-tag tabular', formatRupees(order.totalPaise)));
  card.appendChild(bottomRow);

  if (order.notes) {
    card.appendChild(createEl('div', 'ticket-note', order.notes));
  }

  if (order.rejectionReason) {
    card.appendChild(
      createEl('div', 'ticket-note rejected', `${t('rejectionReasonPrefix')} ${order.rejectionReason}`)
    );
  }

  const isKitchenReady =
    order.approvalStatus !== 'PENDING_APPROVAL' && order.approvalStatus !== 'REJECTED';
  if (allowActions && isKitchenReady && NEXT_STEP_CONFIG[order.status]) {
    const step = NEXT_STEP_CONFIG[order.status];
    const actions = createEl('div', 'head-actions');
    const nextBtn = createEl('button', 'btn btn-primary btn-sm', t(step.labelKey));
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => void transitionOrder(order.id, step.next));
    actions.appendChild(nextBtn);
    card.appendChild(actions);
  }

  return card;
}

function buildKitchenTicket(order, canUpdateStatus) {
  const card = createEl(
    'div',
    `ticket-card${state.highlightedOrderIds.has(order.id) ? ' order-card-new' : ''}`
  );
  card.setAttribute('data-order-id', order.id);

  const header = createEl('div', 'row-between');
  header.appendChild(createEl('strong', 'mono', order.orderNumber));
  header.appendChild(createEl('span', 'tag tag-info', friendlyChannel(order.channel)));
  card.appendChild(header);

  card.appendChild(createEl('div', 'meta-line', order.customerName));

  const itemsBox = createEl('div', 'ticket-items');
  order.items.forEach((item) => {
    itemsBox.appendChild(createEl('div', '', `${item.quantity}× ${item.name}`));
  });
  card.appendChild(itemsBox);

  if (order.notes) {
    card.appendChild(createEl('div', 'ticket-note', order.notes));
  }

  if (canUpdateStatus && NEXT_STEP_CONFIG[order.status]) {
    const step = NEXT_STEP_CONFIG[order.status];
    const actions = createEl('div', 'ticket-actions');
    const mainBtn = createEl('button', 'btn btn-primary btn-kitchen-action', t(step.labelKey));
    mainBtn.type = 'button';
    mainBtn.addEventListener('click', () => void transitionOrder(order.id, step.next));
    actions.appendChild(mainBtn);

    if (['PENDING', 'CONFIRMED', 'PREPARING'].includes(order.status)) {
      const cancelBtn = createEl('button', 'btn btn-danger-soft btn-sm full-btn', t('cancelOrder'));
      cancelBtn.type = 'button';
      cancelBtn.addEventListener('click', () => void transitionOrder(order.id, 'CANCELLED'));
      actions.appendChild(cancelBtn);
    }
    card.appendChild(actions);
  }

  return card;
}

function renderOrderViews() {
  const orders = state.orders;
  const canUpdateStatus =
    state.user && ['OUTLET_ADMIN', 'KITCHEN_MANAGER', 'KITCHEN_STAFF'].includes(state.user.role);
  const canApproveOrders =
    state.user && ['OUTLET_ADMIN', 'CASHIER'].includes(state.user.role);

  const awaitingApproval = orders.filter((o) => o.approvalStatus === 'PENDING_APPROVAL');
  const kitchenOrders = orders.filter((o) => o.approvalStatus !== 'PENDING_APPROVAL');

  // Render Approval Queue for Cashiers & Outlet Admins only
  const approvalTargets = [
    {
      panelId: 'overviewApprovalPanel',
      listId: 'overviewApprovalList',
      countId: 'overviewApprovalCount',
    },
    {
      panelId: 'newOrderApprovalPanel',
      listId: 'newOrderApprovalList',
      countId: 'newOrderApprovalCount',
    },
  ];
  approvalTargets.forEach(({ panelId, listId, countId }) => {
    const panelEl = document.getElementById(panelId);
    const listEl = document.getElementById(listId);
    const countEl = document.getElementById(countId);
    if (!panelEl || !listEl || !countEl) return;
    const shouldShow = Boolean(canApproveOrders && awaitingApproval.length > 0);
    panelEl.classList.toggle('hidden', !shouldShow);
    countEl.textContent = String(awaitingApproval.length);
    listEl.replaceChildren();
    if (shouldShow) {
      awaitingApproval.forEach((order) => listEl.appendChild(buildApprovalCard(order)));
    }
  });

  const byStatus = {
    PENDING: [],
    CONFIRMED: [],
    PREPARING: [],
    READY: [],
    HISTORY: [],
  };

  // Unapproved customer orders never enter the kitchen board
  kitchenOrders.forEach((order) => {
    if (order.approvalStatus === 'REJECTED') {
      byStatus.HISTORY.push(order);
    } else if (order.status in byStatus) {
      byStatus[order.status].push(order);
    } else {
      byStatus.HISTORY.push(order);
    }
  });

  const activeCount =
    byStatus.PENDING.length +
    byStatus.CONFIRMED.length +
    byStatus.PREPARING.length +
    byStatus.READY.length;

  document.getElementById('kpiActiveOrdersVal').textContent = String(activeCount);
  document.getElementById('kpiReadyOrdersVal').textContent = String(byStatus.READY.length);
  document.getElementById('badgeActiveOrders').textContent = String(activeCount);

  // Kitchen Board columns
  document.getElementById('kitchenBoardState').replaceChildren();
  document.getElementById('kitchenBoardColumns').classList.remove('hidden');

  const colDefs = [
    { key: 'PENDING', bodyId: 'colPending', countId: 'colCountPending' },
    { key: 'CONFIRMED', bodyId: 'colConfirmed', countId: 'colCountConfirmed' },
    { key: 'PREPARING', bodyId: 'colPreparing', countId: 'colCountPreparing' },
    { key: 'READY', bodyId: 'colReady', countId: 'colCountReady' },
  ];

  colDefs.forEach(({ key, bodyId, countId }) => {
    const bodyEl = document.getElementById(bodyId);
    const list = byStatus[key];
    document.getElementById(countId).textContent = String(list.length);
    bodyEl.replaceChildren();
    if (list.length === 0) {
      renderEmptyBox(bodyEl, t('emptyColumn'));
    } else {
      list.forEach((order) => bodyEl.appendChild(buildKitchenTicket(order, canUpdateStatus)));
    }
  });

  // Completed / Cancelled history
  const showHistory = document.getElementById('showHistoryToggle').checked;
  const historySection = document.getElementById('orderHistorySection');
  historySection.classList.toggle('hidden', !showHistory);
  if (showHistory) {
    const historyEl = document.getElementById('orderHistoryList');
    historyEl.replaceChildren();
    if (byStatus.HISTORY.length === 0) {
      renderEmptyBox(historyEl, t('emptyOrders'));
    } else {
      byStatus.HISTORY.forEach((order) =>
        historyEl.appendChild(buildCompactOrderCard(order, false))
      );
    }
  }

  // Recent Orders (Cashier / New Order panel)
  const recentFilter = document.getElementById('recentOrderStatusFilter').value;
  const recentEl = document.getElementById('recentOrdersList');
  recentEl.replaceChildren();
  const filteredRecent = recentFilter
    ? orders.filter((o) => o.status === recentFilter)
    : orders;
  if (filteredRecent.length === 0) {
    renderEmptyBox(recentEl, t('emptyOrders'));
  } else {
    filteredRecent
      .slice(0, 12)
      .forEach((order) => recentEl.appendChild(buildCompactOrderCard(order, canUpdateStatus)));
  }

  // Overview snapshot (Manager / Admin)
  const overviewOrdersEl = document.getElementById('overviewOrdersList');
  overviewOrdersEl.replaceChildren();
  const activeOrders = [
    ...byStatus.PENDING,
    ...byStatus.CONFIRMED,
    ...byStatus.PREPARING,
    ...byStatus.READY,
  ];
  if (activeOrders.length === 0) {
    renderEmptyBox(overviewOrdersEl, t('emptyOrders'));
  } else {
    activeOrders
      .slice(0, 5)
      .forEach((order) => overviewOrdersEl.appendChild(buildCompactOrderCard(order, canUpdateStatus)));
  }
}

async function loadOrders(silent = false) {
  const boardStateEl = document.getElementById('kitchenBoardState');
  const recentEl = document.getElementById('recentOrdersList');
  const overviewOrdersEl = document.getElementById('overviewOrdersList');

  if (!silent) {
    renderLoadingBox(recentEl);
    renderLoadingBox(overviewOrdersEl);
  }

  try {
    const params = new URLSearchParams({ limit: '50' });
    if (state.searchQuery) params.set('search', state.searchQuery);

    const res = await apiFetch(`/api/v1/orders?${params.toString()}`);
    const fetched = res.data || [];

    // Detect brand-new incoming orders after initial load
    let foundNewOrder = false;
    if (state.ordersInitialized) {
      fetched.forEach((order) => {
        if (!state.knownOrderIds.has(order.id)) {
          foundNewOrder = true;
          highlightNewOrder(order.id);
        }
      });
    }
    fetched.forEach((order) => state.knownOrderIds.add(order.id));
    state.ordersInitialized = true;
    state.orders = fetched;

    renderOrderViews();

    if (foundNewOrder && state.user && state.user.role !== 'CUSTOMER') {
      playNewOrderChime();
      showToast(t('newOrderArrived'));
    }
  } catch (err) {
    if (!silent) {
      document.getElementById('kitchenBoardColumns').classList.add('hidden');
      renderErrorBox(boardStateEl, err.message, () => loadOrders(false));
      renderErrorBox(recentEl, err.message, () => loadOrders(false));
      renderErrorBox(overviewOrdersEl, err.message, () => loadOrders(false));
    }
  }
}

async function transitionOrder(orderId, status) {
  try {
    const res = await apiFetch(`/api/v1/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    showToast(`${res.data.orderNumber} → ${res.data.statusLabel}`);
    await loadOrders(true);
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadInventory() {
  if (!state.user || state.user.role === 'CASHIER') return;

  const container = document.getElementById('inventoryContainer');
  const overviewLowEl = document.getElementById('overviewLowStockList');
  renderLoadingBox(container);
  renderLoadingBox(overviewLowEl);

  const lowOnly = document.getElementById('lowStockFilter').checked;
  const params = new URLSearchParams({ limit: '50' });
  if (lowOnly) params.set('lowStockOnly', 'true');
  if (state.searchQuery) params.set('search', state.searchQuery);

  try {
    const res = await apiFetch(`/api/v1/inventory?${params.toString()}`);
    state.inventory = res.data || [];
    const lowItems = state.inventory.filter((i) => i.isLowStock);

    document.getElementById('kpiLowStockVal').textContent = String(lowItems.length);
    document.getElementById('badgeLowStock').textContent = String(lowItems.length);

    const canManage = ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);

    // Overview Low Stock card
    overviewLowEl.replaceChildren();
    if (lowItems.length === 0) {
      renderEmptyBox(overviewLowEl, t('allStockHealthy'));
    } else {
      lowItems.slice(0, 5).forEach((item) => {
        const card = createEl('div', 'entity-card');
        const row = createEl('div', 'row-between');
        row.appendChild(createEl('strong', '', item.name));
        row.appendChild(
          buildStatusBadge('danger', `${t('lowStock')} · ${item.stockQty} ${item.unit}`)
        );
        card.appendChild(row);
        if (canManage) {
          const restockBtn = createEl('button', 'btn btn-primary btn-sm', `+5 ${item.unit}`);
          restockBtn.type = 'button';
          restockBtn.addEventListener('click', () =>
            void adjustStock(item.id, Number((item.stockQty + 5).toFixed(2)))
          );
          card.appendChild(restockBtn);
        }
        overviewLowEl.appendChild(card);
      });
    }

    container.replaceChildren();
    if (state.inventory.length === 0) {
      renderEmptyBox(container, t('emptyStock'));
      return;
    }

    const table = createEl('table', 'data-table');
    const thead = createEl('thead');
    const headRow = createEl('tr');
    const headers = [t('colSku'), t('colItem'), t('colStock'), t('colReorder'), t('colStatus')];
    if (canManage) headers.push(t('colActions'));
    headers.forEach((label) => headRow.appendChild(createEl('th', '', label)));
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = createEl('tbody');
    state.inventory.forEach((item) => {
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
        buildStatusBadge(
          item.isLowStock ? 'danger' : 'ok',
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
          void adjustStock(item.id, Math.max(0, Number((item.stockQty - 1).toFixed(2))))
        );

        const plusBtn = createEl('button', 'btn btn-primary btn-sm tabular', '+5');
        plusBtn.type = 'button';
        plusBtn.addEventListener('click', () =>
          void adjustStock(item.id, Number((item.stockQty + 5).toFixed(2)))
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
    renderErrorBox(container, err.message, loadInventory);
    renderErrorBox(overviewLowEl, err.message, loadInventory);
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
  if (!state.user || state.user.role !== 'OUTLET_ADMIN') return;

  const container = document.getElementById('staffContainer');
  renderLoadingBox(container);
  document.getElementById('toggleAddStaffBtn').classList.remove('hidden');

  const params = new URLSearchParams({ limit: '50' });
  if (state.searchQuery) params.set('search', state.searchQuery);

  try {
    const res = await apiFetch(`/api/v1/staff?${params.toString()}`);
    container.replaceChildren();

    if (res.data.length === 0) {
      renderEmptyBox(container, t('emptyStaff'));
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
      roleTd.appendChild(createEl('span', 'tag tag-info', friendlyRole(member.role)));
      tr.appendChild(roleTd);

      tr.appendChild(createEl('td', 'mono', String(member.preferredLocale || 'en').toUpperCase()));

      const actionTd = createEl('td');
      if (member.id !== state.user.id) {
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
    renderErrorBox(container, err.message, loadStaff);
  }
}

function stopOrderPolling() {
  if (state.pollTimer) {
    clearInterval(state.pollTimer);
    state.pollTimer = null;
  }
}

function startOrderPolling() {
  stopOrderPolling();
  state.pollTimer = setInterval(() => {
    if (state.token) {
      void loadOrders(true);
    }
  }, 12000);
}

async function refreshDashboard() {
  if (!state.token) return;
  document.getElementById('sidebarOutletCitySmall').textContent = state.outlet.city;
  document.getElementById('sidebarOutletName').textContent = state.outlet.name;
  document.getElementById('sidebarOutletCity').textContent =
    `${state.outlet.city}, ${state.outlet.state}`;
  document.getElementById('userAvatar').textContent = initialsOf(state.user.name);
  document.getElementById('userName').textContent = state.user.name;
  document.getElementById('userRole').textContent = friendlyRole(state.user.role);

  applyRoleNavigation();
  updateHeaderTitle();

  const isCustomer = state.user.role === 'CUSTOMER';
  const canManageMenu = ['OUTLET_ADMIN', 'KITCHEN_MANAGER'].includes(state.user.role);
  document.getElementById('toggleAddItemBtn').classList.toggle('hidden', !canManageMenu);
  document.getElementById('orderChannelField').classList.toggle('hidden', isCustomer);
  document.getElementById('soundToggleBtn').classList.toggle('hidden', isCustomer);

  const branchLabel = document.getElementById('sidebarBranchLabel');
  if (branchLabel) {
    branchLabel.textContent = isCustomer ? t('orderingFromLabel') : t('activeBranchLabel');
  }
  const changeOutletBtn = document.getElementById('sidebarChangeOutletBtn');
  if (changeOutletBtn) {
    changeOutletBtn.classList.toggle('hidden', !isCustomer);
  }
  const orderOutletField = document.getElementById('orderOutletField');
  const orderOutletSel = document.getElementById('orderOutletSelect');
  if (orderOutletField) {
    orderOutletField.classList.toggle('hidden', !isCustomer);
  }
  const switchWrap = document.getElementById('customerSwitchOutletWrap');
  const switchSel = document.getElementById('customerSwitchOutletSelect');
  if (switchWrap) {
    switchWrap.classList.toggle('hidden', !isCustomer);
  }
  if (isCustomer && state.outlet) {
    if (switchSel) switchSel.value = state.outlet.code;
    if (orderOutletSel) orderOutletSel.value = state.outlet.code;
    renderRestaurantsView();
  }
  const recentHeading = document.getElementById('recentOrdersHeading');
  if (recentHeading) {
    recentHeading.textContent = isCustomer ? t('myOrdersTitle') : t('recentOrdersTitle');
  }
  if (isCustomer) {
    const custInput = document.getElementById('orderCustomerInput');
    if (custInput && !custInput.value.trim()) {
      custInput.value = state.user.name;
    }
  }

  const tasks = [loadMenu(), loadOrders(false)];
  if (!['CASHIER', 'CUSTOMER'].includes(state.user.role)) tasks.push(loadInventory());
  if (state.user.role === 'OUTLET_ADMIN') tasks.push(loadStaff());
  await Promise.all(tasks);
}

function switchTab(tabName) {
  const allowedTabs = (state.user && ROLE_NAV_ACCESS[state.user.role]) || ['menu'];
  const target = allowedTabs.includes(tabName) ? tabName : allowedTabs[0];
  state.activeTab = target;

  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === target);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('hidden', panel.id !== `tab-${target}`);
  });
  updateHeaderTitle();
}

function setLoggedIn(loggedIn) {
  document.getElementById('loginView').classList.toggle('hidden', loggedIn);
  document.getElementById('appView').classList.toggle('hidden', !loggedIn);
}

async function completeSignIn(authData, welcomeMessage) {
  state.token = authData.accessToken;
  state.user = authData.user;
  state.outlet = authData.outlet;
  state.selectedCategoryId = '';
  state.searchQuery = '';
  state.knownOrderIds = new Set();
  state.ordersInitialized = false;
  state.highlightedOrderIds = new Set();
  document.getElementById('globalSearchInput').value = '';

  const defaultHome = ROLE_DEFAULT_HOME[state.user.role] || 'overview';
  setLoggedIn(true);
  switchTab(defaultHome);
  showToast(welcomeMessage);
  await refreshDashboard();
  startOrderPolling();
}

document.addEventListener('DOMContentLoaded', () => {
  const outletSelect = document.getElementById('outletSelect');
  const demoOutletSelect = document.getElementById('demoOutletSelect');
  const queryParams = new URLSearchParams(window.location.search);
  const preselectedOutlet = queryParams.get('outlet');
  const requestedMode = queryParams.get('mode');
  if (preselectedOutlet) {
    state.outletPickerOpen = true;
  }

  void (async () => {
    await fetchAuthConfig();
    await fetchLiveOutlets(preselectedOutlet);
    if (requestedMode === 'register-outlet' && state.allowPublicBranchRegistration) {
      setAuthMode('branch');
    } else if (requestedMode === 'signup') {
      setAuthMode('customer');
    }
  })();

  document.getElementById('openBranchRegisterBtn').addEventListener('click', () => {
    setAuthMode('branch');
  });
  document.getElementById('backToSignInBtn').addEventListener('click', () => {
    setAuthMode('signin');
  });

  document.getElementById('toggleOutletPickerBtn').addEventListener('click', () => {
    state.outletPickerOpen = !state.outletPickerOpen;
    if (!state.outletPickerOpen) {
      outletSelect.value = '';
    }
    applyOutletPickerVisibility();
  });

  document.querySelectorAll('.auth-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      setAuthMode(tab.getAttribute('data-auth-mode') || 'signin');
    });
  });

  // One-tap demo role buttons (visible ONLY when DEMO_MODE=true)
  document.querySelectorAll('.demo-role-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const rolePrefix = btn.getAttribute('data-demo-role') || 'cashier';
      const outletCode = demoOutletSelect.value || 'CKX-AMD-01';
      const email = `${rolePrefix}@${outletCode.toLowerCase()}.cloudkitchenx.local`;
      btn.disabled = true;
      try {
        const res = await apiFetch('/api/v1/auth/login', {
          method: 'POST',
          body: JSON.stringify({
            outletCode,
            email,
            password: 'CloudKitchen@123',
          }),
        });
        await completeSignIn(res.data, res.message);
      } catch (err) {
        showToast(err.message, true);
      } finally {
        btn.disabled = false;
      }
    });
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('signInSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = t('signingInBtn');

    try {
      const chosenOutlet = state.outletPickerOpen ? outletSelect.value : '';
      const payload = {
        email: document.getElementById('emailInput').value.trim(),
        password: document.getElementById('passwordInput').value,
        ...(chosenOutlet ? { outletCode: chosenOutlet } : {}),
      };
      const res = await apiFetch('/api/v1/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      await completeSignIn(res.data, res.message);
    } catch (err) {
      if (err.code === 'OUTLET_REQUIRED') {
        state.outletPickerOpen = true;
        applyOutletPickerVisibility();
        outletSelect.focus();
      }
      showToast(err.message, true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('signInBtn');
    }
  });

  document.getElementById('customerSignUpForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('customerSignUpBtn');
    submitBtn.disabled = true;
    try {
      const res = await apiFetch('/api/v1/auth/customer-signup', {
        method: 'POST',
        body: JSON.stringify({
          name: document.getElementById('customerNameInput').value.trim(),
          email: document.getElementById('customerEmailInput').value.trim(),
          password: document.getElementById('customerPasswordInput').value,
          preferredLocale: document.getElementById('customerLocaleSelect').value,
        }),
      });
      e.target.reset();
      state.locale = res.data.user.preferredLocale || state.locale;
      applyTranslations();
      await completeSignIn(res.data, res.message);
    } catch (err) {
      showToast(err.message, true);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById('customerSwitchOutletSelect').addEventListener('change', (e) => {
    void switchCustomerOutlet(e.target.value);
  });

  document.getElementById('orderOutletSelect').addEventListener('change', (e) => {
    void switchCustomerOutlet(e.target.value);
  });

  document.getElementById('sidebarChangeOutletBtn').addEventListener('click', () => {
    switchTab('restaurants');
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
      e.target.reset();
      await fetchLiveOutlets(res.data.outlet.code);
      await completeSignIn(res.data, res.message);
    } catch (err) {
      showToast(err.message, true);
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    stopOrderPolling();
    state.token = null;
    state.user = null;
    state.outlet = null;
    state.knownOrderIds = new Set();
    state.ordersInitialized = false;
    setLoggedIn(false);
  });

  document.getElementById('sidebarToggleBtn').addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    localStorage.setItem('ckx-sidebar-collapsed', String(state.sidebarCollapsed));
    applySidebarState();
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.soundMuted = !state.soundMuted;
    localStorage.setItem('ckx-sound-muted', String(state.soundMuted));
    applySoundState();
    if (!state.soundMuted) {
      playNewOrderChime();
    }
  });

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

  document.querySelectorAll('.nav-item[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab') || 'overview'));
  });

  document.getElementById('goKitchenBoardBtn').addEventListener('click', () => {
    switchTab('kitchen-board');
  });
  document.getElementById('goStockBtn').addEventListener('click', () => {
    switchTab('inventory');
  });

  document.getElementById('refreshAllBtn').addEventListener('click', () => void refreshDashboard());
  document.getElementById('dietaryFilter').addEventListener('change', () => void loadMenu());
  document.getElementById('recentOrderStatusFilter').addEventListener('change', () => renderOrderViews());
  document.getElementById('showHistoryToggle').addEventListener('change', () => renderOrderViews());
  document.getElementById('lowStockFilter').addEventListener('change', () => void loadInventory());
  document.getElementById('orderMenuItemSelect').addEventListener('change', updateOrderPreview);
  document.getElementById('orderQtyInput').addEventListener('input', updateOrderPreview);

  document.getElementById('qtyMinusBtn').addEventListener('click', () => {
    const input = document.getElementById('orderQtyInput');
    input.value = String(Math.max(1, Number(input.value || 1) - 1));
    updateOrderPreview();
  });
  document.getElementById('qtyPlusBtn').addEventListener('click', () => {
    const input = document.getElementById('orderQtyInput');
    input.value = String(Math.min(50, Number(input.value || 1) + 1));
    updateOrderPreview();
  });

  document.getElementById('createOrderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const menuItemId = document.getElementById('orderMenuItemSelect').value;
    if (!menuItemId) {
      showToast(t('noDishesAvailable'), true);
      return;
    }
    const submitBtn = document.getElementById('createOrderSubmitBtn');
    submitBtn.disabled = true;
    try {
      const notes = document.getElementById('orderNotesInput').value.trim();
      const res = await apiFetch('/api/v1/orders', {
        method: 'POST',
        body: JSON.stringify({
          channel: document.getElementById('orderChannelSelect').value,
          customerName: document.getElementById('orderCustomerInput').value.trim(),
          ...(notes ? { notes } : {}),
          items: [
            {
              menuItemId,
              quantity: Number(document.getElementById('orderQtyInput').value),
            },
          ],
        }),
      });
      highlightNewOrder(res.data.id);
      if (state.user && state.user.role !== 'CUSTOMER') {
        playNewOrderChime();
      }
      showToast(`${res.message} (${res.data.orderNumber})`);
      document.getElementById('orderCustomerInput').value =
        state.user && state.user.role === 'CUSTOMER' ? state.user.name : '';
      document.getElementById('orderNotesInput').value = '';
      document.getElementById('orderQtyInput').value = '1';
      updateOrderPreview();
      await loadOrders(true);
    } catch (err) {
      showToast(err.message, true);
    } finally {
      submitBtn.disabled = false;
    }
  });

  document.getElementById('toggleAddItemBtn').addEventListener('click', () => {
    document.getElementById('addMenuItemForm').classList.toggle('hidden');
  });

  document.getElementById('addMenuItemForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const priceRupees = Number(document.getElementById('newItemPrice').value);
      const imageUrl = document.getElementById('newItemImageUrl').value.trim();
      const res = await apiFetch('/api/v1/menu-items', {
        method: 'POST',
        body: JSON.stringify({
          categoryId: document.getElementById('newItemCategory').value,
          sku: document.getElementById('newItemSku').value,
          pricePaise: Math.round(priceRupees * 100),
          dietaryType: document.getElementById('newItemDietary').value,
          prepTimeMins: Number(document.getElementById('newItemPrep').value),
          ...(imageUrl ? { imageUrl } : {}),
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
      document.getElementById('addStaffForm').classList.add('hidden');
      await loadStaff();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  applyAuthConfig();
  populateOutletSelects(preselectedOutlet);
  applyTranslations();
});
