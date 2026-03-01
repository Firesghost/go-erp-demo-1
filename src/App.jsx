import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, Users, FileText, CheckSquare, Package, 
  UserCircle, Settings, Bell, Search, Menu, Plus, Filter, 
  Download, ChevronRight, MoreVertical, Sparkles, TrendingUp,
  TrendingDown, AlertCircle, CheckCircle2, Clock, Calendar, Mail, 
  Phone, X, PlusCircle, MinusCircle, Globe, MessageCircle, Send, 
  LogOut, Lock, Shield, Landmark, Banknote, CreditCard, ArrowRight,
  Sun, Moon, BarChart3
} from 'lucide-react';

// --- TRANSLATIONS (EN / TR) ---
const translations = {
  en: {
    // Login
    welcomeBack: 'Welcome Back',
    loginDesc: 'Select an account role to view the demo',
    email: 'Email Address',
    password: 'Password',
    signIn: 'Sign In',
    adminLogin: 'Admin (Kaan)',
    workerLogin: 'Worker',
    clientLogin: 'Client',
    // Nav
    dashboard: 'Dashboard',
    clientDesk: 'ClientDesk',
    invoiceTrack: 'InvoiceTrack',
    financeLedger: 'Finance & Ledger',
    taskBoard: 'TaskBoard',
    stockVault: 'StockVault',
    teamTrack: 'TeamTrack',
    settings: 'System Settings',
    logout: 'Logout',
    // Topbar
    search: 'Search globally...',
    // Dashboard
    overview: 'Overview',
    welcomeMsg: "Here's your real-time business snapshot.",
    aiReportBtn: 'Generate AI Report',
    totRev: 'Total Revenue',
    totExp: 'Total Expenses',
    netProfit: 'Net Profit',
    actClients: 'Active Clients',
    penTasks: 'Pending Tasks',
    lowStockItems: 'Low Stock Items',
    myInvoices: 'My Unpaid Invoices',
    myTasks: 'My Active Tasks',
    live: 'Live',
    actionNeeded: 'Action Needed',
    allGood: 'All Good',
    exchangeRates: 'Exchange Rates (TRY Base)',
    quickActions: 'Quick Actions',
    financialOverview: 'Financial Overview (Cash Flow)',
    revenue: 'Revenue',
    expenses: 'Expenses',
    // AI Insights
    liveAiInsights: 'Live AI Insights',
    invReminder: 'Invoice Reminder',
    invReminderDesc: 'You have overdue invoice(s). Would you like to draft follow-up emails?',
    invHealthy: 'Invoices Healthy',
    invHealthyDesc: 'All current invoices are paid or pending. Great job!',
    invAlert: 'Inventory Alert',
    invAlertDesc: 'item(s) are below threshold. Consider generating supplier POs.',
    resourceCheck: 'Resource Check',
    resourceCheckDesc: 'Review team workloads in TeamTrack to ensure optimal task distribution.',
    recentCrm: 'Recent CRM Activity',
    noClientsYet: 'No clients added yet.',
    // ClientDesk
    cdDesc: 'Manage relationships and sales pipeline.',
    list: 'List',
    pipeline: 'Pipeline',
    addClient: 'Add Client',
    company: 'Company',
    primaryContact: 'Primary Contact',
    status: 'Status',
    pipeStage: 'Pipeline Stage',
    tags: 'Tags',
    moveTo: 'Move to:',
    saveClient: 'Save Client',
    // InvoiceTrack
    itDesc: 'Generate and track client invoices.',
    createInvoice: 'Create Invoice',
    invId: 'Invoice ID',
    client: 'Client',
    amount: 'Amount',
    issueDate: 'Issue Date',
    actions: 'Actions',
    selectClient: 'Select Client',
    initialStatus: 'Initial Status',
    genInvoice: 'Generate Invoice',
    readOnlyInfo: 'Read Only View',
    // FinanceLedger
    flDesc: 'Track operational expenses and company cash flow.',
    addExpense: 'Add Expense',
    expenseDesc: 'Description',
    category: 'Category',
    date: 'Date',
    saveExpense: 'Record Expense',
    // TaskBoard
    tbDesc: 'Project and task management.',
    newTask: 'New Task',
    taskTitle: 'Task Title',
    assignTo: 'Assign To',
    priority: 'Priority',
    dueDate: 'Due Date',
    createTask: 'Create Task',
    // StockVault
    svDesc: 'Lightweight inventory management.',
    addItem: 'Add Item',
    sku: 'SKU',
    itemName: 'Item Name',
    quantity: 'Quantity',
    minThresh: 'Min Threshold',
    addToVault: 'Add to Vault',
    // TeamTrack
    ttDesc: 'Internal team operations and AI profiling.',
    inviteMember: 'Invite Member',
    taskLoad: 'Task Load Estimation',
    skills: 'Skills',
    fullName: 'Full Name',
    role: 'Role',
    sendInvite: 'Send Invitation',
    // Chatbot
    chatTitle: 'GO Assistant',
    chatPlaceholder: 'Ask GO anything...',
    chatDemoReply: "I'm GO, your AI assistant! This is a demo, but I'm ready to help you analyze data, draft emails, or manage tasks.",
    // AI Responses
    aiGreeting: 'Hello! How can I assist you with GO ERP today?',
    aiInvoices: 'I can help you with invoices! You can view them in the InvoiceTrack module. Would you like me to generate a report on unpaid invoices?',
    aiTasks: 'Tasks are managed in the TaskBoard. You can assign, move, and complete tasks there.',
    aiStock: 'For inventory queries, check the StockVault. I can also alert you if items fall below their minimum threshold.',
    aiGuide: 'Here is a quick guide to GO ERP:\n• ClientDesk: Add and manage your customers/leads.\n• InvoiceTrack: Create and track billing.\n• Finance: Log your company expenses.\n• TaskBoard: Manage projects via Kanban.\n• StockVault: Track inventory limits.',
    aiDefault: "I'm not exactly sure how to answer that yet, as I'm just a demo AI. Try asking me about 'guide', 'invoices', 'tasks', or 'stock'!",
    // Notifications & Search
    notifications: 'Notifications',
    markAllRead: 'Mark all as read',
    noNotifications: 'No new notifications',
    searchResults: 'Search Results',
    noResults: 'No results found',
    clients: 'Clients',
    tasks: 'Tasks',
    inventory: 'Inventory',
    // Settings
    settingsTitle: 'System Settings',
    settingsDesc: 'Manage your account, locale, and application preferences.',
    profileSettings: 'Profile Settings',
    prefSettings: 'System Preferences',
    saveChanges: 'Save Changes',
    savedSuccess: 'Settings saved successfully!',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    baseCurrency: 'Base Currency',
    // AI Report
    aiReportTitle: 'AI Executive Summary',
    generatingReport: 'Analyzing business data...',
    financialHealth: 'Financial Health',
    operationalStatus: 'Operational Status',
    keyRecommendations: 'Key Recommendations',
    finDescSolid: 'Net profit is currently tracking at',
    finDescOverdue: 'There are overdue invoices requiring attention to improve cash flow.',
    finDescGood: 'Cash flow is positive and invoices are up to date.',
    opDesc1: 'Currently managing',
    opDesc2: 'active clients and',
    opDesc3: 'pending tasks. Team operations are stable.',
    recStock: 'Restock inventory items below minimum thresholds.',
    recInv: 'Follow up on overdue invoices.',
    recTask: 'Review high-priority pending tasks.',
    // Dynamic Values mapping
    Active: 'Active', Lead: 'Lead', Inactive: 'Inactive',
    Paid: 'Paid', Pending: 'Pending', Overdue: 'Overdue',
    'To Do': 'To Do', 'In Progress': 'In Progress', Done: 'Done',
    High: 'High', Medium: 'Medium', Low: 'Low',
    Negotiation: 'Negotiation', Onboarding: 'Onboarding', 'Closed Won': 'Closed Won', Lost: 'Lost'
  },
  tr: {
    // Login
    welcomeBack: 'Tekrar Hoş Geldiniz',
    loginDesc: 'Demoyu görüntülemek için bir hesap rolü seçin',
    email: 'E-posta Adresi',
    password: 'Şifre',
    signIn: 'Giriş Yap',
    adminLogin: 'Yönetici (Kaan)',
    workerLogin: 'Çalışan',
    clientLogin: 'Müşteri',
    // Nav
    dashboard: 'Kontrol Paneli',
    clientDesk: 'Müşteri Masası',
    invoiceTrack: 'Fatura Takibi',
    financeLedger: 'Finans & Muhasebe',
    taskBoard: 'Görev Panosu',
    stockVault: 'Stok Kasası',
    teamTrack: 'Ekip Takibi',
    settings: 'Sistem Ayarları',
    logout: 'Çıkış Yap',
    // Topbar
    search: 'Genel arama...',
    // Dashboard
    overview: 'Genel Bakış',
    welcomeMsg: "İşte işletmenizin anlık özeti.",
    aiReportBtn: 'YZ Raporu Oluştur',
    totRev: 'Toplam Gelir',
    totExp: 'Toplam Gider',
    netProfit: 'Net Kar',
    actClients: 'Aktif Müşteriler',
    penTasks: 'Bekleyen Görevler',
    lowStockItems: 'Azalan Stoklar',
    myInvoices: 'Ödenmemiş Faturalarım',
    myTasks: 'Aktif Görevlerim',
    live: 'Canlı',
    actionNeeded: 'Eylem Gerekli',
    allGood: 'Her Şey Yolunda',
    exchangeRates: 'Döviz Kurları (TRY Bazlı)',
    quickActions: 'Hızlı İşlemler',
    financialOverview: 'Finansal Genel Bakış (Nakit Akışı)',
    revenue: 'Gelir',
    expenses: 'Gider',
    // AI Insights
    liveAiInsights: 'Canlı YZ Analizleri',
    invReminder: 'Fatura Hatırlatıcısı',
    invReminderDesc: 'Gecikmiş fatura(lar)ınız var. Takip e-postaları taslağı oluşturmak ister misiniz?',
    invHealthy: 'Faturalar Düzenli',
    invHealthyDesc: 'Tüm mevcut faturalar ödendi veya bekliyor. Harika iş!',
    invAlert: 'Stok Uyarısı',
    invAlertDesc: 'ürün sınırın altında. Tedarikçi siparişi oluşturmayı düşünün.',
    resourceCheck: 'Kaynak Kontrolü',
    resourceCheckDesc: 'Optimum görev dağılımı için Ekip Takibi\'ndeki iş yüklerini inceleyin.',
    recentCrm: 'Son CRM Aktiviteleri',
    noClientsYet: 'Henüz müşteri eklenmedi.',
    // ClientDesk
    cdDesc: 'Müşteri ilişkilerini ve satış hunisini yönetin.',
    list: 'Liste',
    pipeline: 'Huni',
    addClient: 'Müşteri Ekle',
    company: 'Şirket',
    primaryContact: 'Ana İletişim',
    status: 'Durum',
    pipeStage: 'Huni Aşaması',
    tags: 'Etiketler',
    moveTo: 'Şuraya Taşı:',
    saveClient: 'Müşteriyi Kaydet',
    // InvoiceTrack
    itDesc: 'Müşteri faturalarını oluşturun ve takip edin.',
    createInvoice: 'Fatura Oluştur',
    invId: 'Fatura No',
    client: 'Müşteri',
    amount: 'Tutar',
    issueDate: 'Veriliş Tarihi',
    actions: 'İşlemler',
    selectClient: 'Müşteri Seçin',
    initialStatus: 'Başlangıç Durumu',
    genInvoice: 'Fatura Üret',
    readOnlyInfo: 'Sadece Görüntüleme',
    // FinanceLedger
    flDesc: 'Operasyonel giderleri ve şirket nakit akışını takip edin.',
    addExpense: 'Gider Ekle',
    expenseDesc: 'Açıklama',
    category: 'Kategori',
    date: 'Tarih',
    saveExpense: 'Gideri Kaydet',
    // TaskBoard
    tbDesc: 'Proje ve görev yönetimi.',
    newTask: 'Yeni Görev',
    taskTitle: 'Görev Başlığı',
    assignTo: 'Atanan Kişi',
    priority: 'Öncelik',
    dueDate: 'Son Tarih',
    createTask: 'Görev Oluştur',
    // StockVault
    svDesc: 'Hafifletilmiş stok yönetimi.',
    addItem: 'Ürün Ekle',
    sku: 'Stok Kodu (SKU)',
    itemName: 'Ürün Adı',
    quantity: 'Miktar',
    minThresh: 'Min. Sınır',
    addToVault: 'Kasaya Ekle',
    // TeamTrack
    ttDesc: 'İç ekip operasyonları ve YZ profilleme.',
    inviteMember: 'Üye Davet Et',
    taskLoad: 'İş Yükü Tahmini',
    skills: 'Yetenekler',
    fullName: 'Ad Soyad',
    role: 'Rol',
    sendInvite: 'Davetiye Gönder',
    // Chatbot
    chatTitle: 'GO Asistan',
    chatPlaceholder: 'GO\'ya bir şey sorun...',
    chatDemoReply: "Ben GO, senin YZ asistanınım! Bu bir demo ama verileri analiz etmene, e-posta yazmana veya görevleri yönetmene yardım etmeye hazırım.",
    // AI Responses
    aiGreeting: 'Merhaba! Bugün GO ERP ile size nasıl yardımcı olabilirim?',
    aiInvoices: 'Faturalar konusunda yardımcı olabilirim! Onları Fatura Takibi modülünde görebilirsiniz. Ödenmemiş faturalar için bir rapor oluşturmamı ister misiniz?',
    aiTasks: 'Görevler Görev Panosu\'nda yönetilir. Orada görev atayabilir, taşıyabilir ve tamamlayabilirsiniz.',
    aiStock: 'Stok sorguları için Stok Kasası\'na göz atın. Ürünler minimum sınırın altına düşerse sizi uyarabilirim.',
    aiGuide: 'İşte GO ERP hızlı rehberi:\n• Müşteri Masası: Müşteri ve adayları yönetin.\n• Fatura Takibi: Faturalandırmayı izleyin.\n• Finans: Şirket giderlerini kaydedin.\n• Görev Panosu: Projeleri yönetin.\n• Stok Kasası: Envanter limitlerini izleyin.',
    aiDefault: "Henüz sadece bir demo YZ olduğum için buna nasıl cevap vereceğimi tam olarak bilmiyorum. Bana 'rehber', 'faturalar', 'görevler' veya 'stok' hakkında bir şeyler sormayı deneyin!",
    // Notifications & Search
    notifications: 'Bildirimler',
    markAllRead: 'Tümünü okundu işaretle',
    noNotifications: 'Yeni bildirim yok',
    searchResults: 'Arama Sonuçları',
    noResults: 'Sonuç bulunamadı',
    clients: 'Müşteriler',
    tasks: 'Görevler',
    inventory: 'Stok',
    // Settings
    settingsTitle: 'Sistem Ayarları',
    settingsDesc: 'Hesap, yerel dil ve uygulama tercihlerinizi yönetin.',
    profileSettings: 'Profil Ayarları',
    prefSettings: 'Sistem Tercihleri',
    saveChanges: 'Değişiklikleri Kaydet',
    savedSuccess: 'Ayarlar başarıyla kaydedildi!',
    theme: 'Tema',
    light: 'Açık',
    dark: 'Koyu',
    language: 'Dil',
    baseCurrency: 'Para Birimi',
    // AI Report
    aiReportTitle: 'YZ Yönetici Özeti',
    generatingReport: 'İş verileri analiz ediliyor...',
    financialHealth: 'Finansal Durum',
    operationalStatus: 'Operasyonel Durum',
    keyRecommendations: 'Temel Öneriler',
    finDescSolid: 'Net kar şu anda şu seviyede:',
    finDescOverdue: 'Nakit akışını iyileştirmek için dikkat gerektiren gecikmiş faturalar bulunuyor.',
    finDescGood: 'Nakit akışı pozitif ve tüm faturalar güncel.',
    opDesc1: 'Şu anda',
    opDesc2: 'aktif müşteri ve',
    opDesc3: 'bekleyen görev yönetiliyor. Ekip operasyonları stabil.',
    recStock: 'Minimum sınırın altındaki stokları yenileyin.',
    recInv: 'Gecikmiş faturalar için takibe geçin.',
    recTask: 'Yüksek öncelikli bekleyen görevleri gözden geçirin.',
    // Dynamic Values mapping
    Active: 'Aktif', Lead: 'Aday', Inactive: 'Pasif',
    Paid: 'Ödendi', Pending: 'Bekliyor', Overdue: 'Gecikmiş',
    'To Do': 'Yapılacak', 'In Progress': 'Devam Ediyor', Done: 'Tamamlandı',
    High: 'Yüksek', Medium: 'Orta', Low: 'Düşük',
    Negotiation: 'Müzakere', Onboarding: 'İşe Alım', 'Closed Won': 'Kazanıldı', Lost: 'Kaybedildi'
  }
};

// --- DEMO ACCOUNTS ---
const DEMO_ACCOUNTS = {
  admin: { email: 'kaan@go-erp.com', password: 'admin', role: 'admin', name: 'Kaan', initials: 'KA' },
  worker1: { email: 'alice@go-erp.com', password: 'worker', role: 'worker', name: 'Alice M.', initials: 'AM' },
  worker2: { email: 'bob@go-erp.com', password: 'worker', role: 'worker', name: 'Bob T.', initials: 'BT' },
  client1: { email: 'globex@go-erp.com', password: 'client', role: 'client', name: 'Globex Inc', initials: 'GL' },
  client2: { email: 'initech@go-erp.com', password: 'client', role: 'client', name: 'Initech', initials: 'IN' }
};

// --- EXCHANGE RATES (Base TRY) ---
const EXCHANGE_RATES = {
  TRY: 1,
  USD: 35.15,
  GBP: 45.24,
  EUR: 38.40
};

// --- BRANDING ---
const GoLogo = ({ className = "w-24" }) => (
  <svg viewBox="0 0 150 80" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 34 h20 l-4 6 h-20 z" />
    <path d="M0 44 h28 l-4 6 h-28 z" />
    <path d="M16 54 h14 l-4 6 h-14 z" />
    <text x="32" y="64" fontFamily="Arial, system-ui, sans-serif" fontWeight="900" fontStyle="italic" fontSize="54" letterSpacing="-1">GO</text>
  </svg>
);

// --- CURRENCY UTILITY ---
// Data is stored in TRY. This converts it to the user's selected base currency.
const formatMoney = (amountInTRY, currencyCode, lang) => {
  const rate = EXCHANGE_RATES[currencyCode] || 1;
  const convertedAmount = amountInTRY / rate;
  const locale = lang === 'tr' ? 'tr-TR' : 'en-US';
  return new Intl.NumberFormat(locale, { style: 'currency', currency: currencyCode }).format(convertedAmount);
};

// --- INITIAL MOCK DATA (All amounts in TRY) ---
// Dates spread out over recent months for better chart visualization
const INITIAL_DATA = {
  clients: [
    { id: 1, name: 'Acme Corp', contact: 'Sarah Jenkins', email: 'sarah@acme.com', status: 'Active', pipeline: 'Closed Won', tags: ['Enterprise', 'SaaS'] },
    { id: 2, name: 'Globex Inc', contact: 'Mike Ross', email: 'mike@globex.com', status: 'Lead', pipeline: 'Negotiation', tags: ['Retail'] },
    { id: 3, name: 'Initech', contact: 'Bill Lumbergh', email: 'bill@initech.com', status: 'Active', pipeline: 'Onboarding', tags: ['Tech', 'Priority'] },
  ],
  invoices: [
    { id: 'INV-2024-001', client: 'Acme Corp', amount: 125000.00, date: '2024-06-15', status: 'Paid' },
    { id: 'INV-2024-002', client: 'Globex Inc', amount: 80000.00, date: '2024-07-28', status: 'Paid' },
    { id: 'INV-2024-003', client: 'Initech', amount: 95000.00, date: '2024-08-10', status: 'Paid' },
    { id: 'INV-2024-004', client: 'Acme Corp', amount: 155000.00, date: '2024-09-05', status: 'Paid' },
    { id: 'INV-2024-005', client: 'Globex Inc', amount: 45000.50, date: '2024-10-15', status: 'Pending' },
    { id: 'INV-2024-006', client: 'Initech', amount: 85000.00, date: '2024-10-22', status: 'Overdue' },
  ],
  expenses: [
    { id: 'EXP-001', desc: 'Office Rent (Nicosia)', amount: 25000.00, date: '2024-06-01', category: 'Real Estate' },
    { id: 'EXP-002', desc: 'Server Hosting (AWS)', amount: 4500.00, date: '2024-06-05', category: 'IT & Software' },
    { id: 'EXP-003', desc: 'Marketing Campaign', amount: 15000.00, date: '2024-07-12', category: 'Marketing' },
    { id: 'EXP-004', desc: 'Office Rent (Nicosia)', amount: 25000.00, date: '2024-08-01', category: 'Real Estate' },
    { id: 'EXP-005', desc: 'Server Hosting (AWS)', amount: 4800.00, date: '2024-09-05', category: 'IT & Software' },
    { id: 'EXP-006', desc: 'Office Rent (Nicosia)', amount: 25000.00, date: '2024-10-01', category: 'Real Estate' },
  ],
  tasks: [
    { id: 1, title: 'Finalize Q4 Marketing Deck', assignee: 'Alice M.', clientTarget: 'Acme Corp', status: 'In Progress', priority: 'High', due: 'Tomorrow' },
    { id: 2, title: 'Client Onboarding', assignee: 'Bob T.', clientTarget: 'Globex Inc', status: 'To Do', priority: 'Medium', due: 'Next Week' },
    { id: 3, title: 'Update server infrastructure', assignee: 'Charlie D.', clientTarget: 'Internal', status: 'Done', priority: 'High', due: 'Yesterday' },
  ],
  inventory: [
    { id: 'SKU-101', name: 'Office Chairs', category: 'Furniture', qty: 45, threshold: 10 },
    { id: 'SKU-102', name: 'MacBook Pro 16"', category: 'Electronics', qty: 3, threshold: 5 },
  ],
  team: [
    { id: 1, name: 'Alice M.', role: 'Project Manager', load: '85%', skills: ['Agile', 'Client Comms'], aiMatch: 'High Match for "Globex Onboarding"' },
    { id: 2, name: 'Bob T.', role: 'Account Exec', load: '60%', skills: ['Sales', 'Negotiation'], aiMatch: 'Recommended for Winback' },
  ]
};

// --- UTILITY COMPONENTS ---
const Badge = ({ children, type, t }) => {
  const styles = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800',
    warning: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800',
    danger: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800',
    info: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800',
    neutral: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700'
  };
  return (
    <span className={`px-2.5 py-1 text-xs font-medium border rounded-full ${styles[type] || styles.neutral}`}>
      {t ? t[children] || children : children}
    </span>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-gray-900/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] border border-gray-200 dark:border-gray-700">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center sticky top-0 bg-white dark:bg-gray-800">
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">{title}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            <X className="w-5 h-5"/>
          </button>
        </div>
        <div className="p-5 overflow-y-auto custom-scrollbar">
          {children}
        </div>
      </div>
    </div>
  );
};

const InputStyles = "w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors";
const LabelStyles = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

// --- DYNAMIC FINANCIAL CHART COMPONENT ---
const FinanceChart = ({ invoices, expenses, currency, lang, t }) => {
  const rate = EXCHANGE_RATES[currency] || 1;
  const monthNamesEN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthNamesTR = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const mNames = lang === 'tr' ? monthNamesTR : monthNamesEN;

  // Collect all unique YYYY-MM dates from both invoices and expenses
  const allDates = [
    ...invoices.filter(i => i.status === 'Paid').map(i => i.date), 
    ...expenses.map(e => e.date)
  ].sort();
  
  let uniqueMonths = [...new Set(allDates.map(d => d.slice(0, 7)))];
  
  // Fallback if no data exists at all
  if (uniqueMonths.length === 0) {
    const today = new Date();
    uniqueMonths = [`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}`];
  }

  // Get up to the last 6 active months found in data
  const monthsToShow = uniqueMonths.slice(-6);

  const dataMap = {};
  monthsToShow.forEach(mStr => {
    const mIdx = parseInt(mStr.split('-')[1]) - 1;
    dataMap[mStr] = { rev: 0, exp: 0, label: mNames[mIdx] };
  });

  // Tally Revenue (Stored in TRY internally)
  invoices.forEach(inv => {
    if (inv.status !== 'Paid') return;
    const mStr = inv.date.slice(0, 7);
    if (dataMap[mStr]) dataMap[mStr].rev += inv.amount; 
  });

  // Tally Expenses (Stored in TRY internally)
  expenses.forEach(exp => {
    const mStr = exp.date.slice(0, 7);
    if (dataMap[mStr]) dataMap[mStr].exp += exp.amount;
  });

  const data = Object.values(dataMap);
  // Find highest single bar to scale chart correctly (min 1 to avoid divide-by-zero)
  const maxVal = Math.max(...data.map(d => Math.max(d.rev, d.exp)), 1); 

  return (
    <div className="flex flex-col w-full h-56 pt-2">
      <div className="flex justify-end gap-4 mb-2 text-xs font-medium text-gray-600 dark:text-gray-300 px-2">
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> {t.revenue}</div>
        <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500"></span> {t.expenses}</div>
      </div>
      <div className="flex-1 flex items-end gap-2 sm:gap-4 px-2 pt-4">
        {data.map((d, i) => {
          const revPct = Math.max((d.rev / maxVal) * 100, 2); // Minimum 2% height so empty months still show a tiny tick
          const expPct = Math.max((d.exp / maxVal) * 100, 2);
          return (
            <div key={i} className="flex-1 flex flex-col justify-end items-center group relative h-full">
              <div className="w-full flex justify-center gap-1 sm:gap-2 items-end h-full">
                {/* Tooltip */}
                <div className="absolute -top-14 bg-gray-900 dark:bg-gray-700 text-white text-xs p-2.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none text-left">
                   <div className="font-bold mb-1 border-b border-gray-700 pb-1 text-gray-300">{d.label} Overview</div>
                   <div className="text-emerald-400 font-semibold">{t.revenue}: {formatMoney(d.rev, currency, lang)}</div>
                   <div className="text-red-400 font-semibold">{t.expenses}: {formatMoney(d.exp, currency, lang)}</div>
                </div>
                {/* Visual Bars */}
                <div style={{height: `${revPct}%`}} className="w-full max-w-[28px] bg-emerald-500 dark:bg-emerald-600 rounded-t-md transition-all duration-500 hover:opacity-80"></div>
                <div style={{height: `${expPct}%`}} className="w-full max-w-[28px] bg-red-500 dark:bg-red-600 rounded-t-md transition-all duration-500 hover:opacity-80"></div>
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-3 font-medium">{d.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  );
}

// --- LOGIN PAGE ---
const Login = ({ setAuth, lang, setLang, theme, setTheme, setCurrentUser }) => {
  const t = translations[lang];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    let user = DEMO_ACCOUNTS.admin; 
    const lowerEmail = email.toLowerCase();
    if (lowerEmail.includes('alice')) user = DEMO_ACCOUNTS.worker1;
    else if (lowerEmail.includes('bob')) user = DEMO_ACCOUNTS.worker2;
    else if (lowerEmail.includes('worker')) user = DEMO_ACCOUNTS.worker1;
    else if (lowerEmail.includes('globex')) user = DEMO_ACCOUNTS.client1;
    else if (lowerEmail.includes('initech')) user = DEMO_ACCOUNTS.client2;
    else if (lowerEmail.includes('client')) user = DEMO_ACCOUNTS.client1;

    setCurrentUser(user);
    setAuth(true);
  };

  const autoFill = (accountKey) => {
    setEmail(DEMO_ACCOUNTS[accountKey].email);
    setPassword(DEMO_ACCOUNTS[accountKey].password);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 transition-colors">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="flex bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <button onClick={() => setLang('en')} className={`px-3 py-1.5 text-xs font-medium ${lang === 'en' ? 'bg-indigo-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>EN</button>
          <button onClick={() => setLang('tr')} className={`px-3 py-1.5 text-xs font-medium ${lang === 'tr' ? 'bg-indigo-600 text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>TR</button>
        </div>
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-1.5 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-8 transition-colors">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center gap-2">
            <GoLogo className="w-28 h-auto text-[#1a433f] dark:text-emerald-400 shrink-0" />
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight mt-1">ERP</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">{t.loginDesc}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <button onClick={() => autoFill('admin')} className="py-2 px-3 border border-indigo-100 dark:border-indigo-900/50 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-lg text-xs font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors flex items-center gap-1.5">
            <Shield className="w-4 h-4" /> Kaan (Admin)
          </button>
          <button onClick={() => autoFill('worker1')} className="py-2 px-3 border border-emerald-100 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-semibold hover:bg-emerald-100 dark:hover:bg-emerald-900/40 transition-colors flex items-center gap-1.5">
            <UserCircle className="w-4 h-4" /> Alice (Worker)
          </button>
          <button onClick={() => autoFill('client1')} className="py-2 px-3 border border-amber-100 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 rounded-lg text-xs font-semibold hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors flex items-center gap-1.5">
            <Globe className="w-4 h-4" /> Globex (Client)
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className={LabelStyles}>{t.email}</label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="kaan@go-erp.com" className={InputStyles + " pl-10"} />
            </div>
          </div>
          <div>
            <label className={LabelStyles}>{t.password}</label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className={InputStyles + " pl-10"} />
            </div>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-4 shadow-md shadow-indigo-200 dark:shadow-none">
            {t.signIn}
          </button>
        </form>
      </div>
    </div>
  );
}

// --- FLOATING AI CHATBOT ---
const Chatbot = ({ lang, currentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const t = translations[lang];
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => { scrollToBottom(); }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsgs = [...messages, { text: input, isUser: true }];
    setMessages(newMsgs);
    const currentInput = input;
    setInput('');

    setTimeout(() => {
      let reply = t.aiDefault || "I'm not exactly sure how to answer that yet...";
      const lowerInput = currentInput.toLowerCase();
      
      if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('merhaba') || lowerInput.includes('selam')) {
        reply = `${t.aiGreeting || 'Hello!'} (${currentUser?.name || ''})`;
      } else if (lowerInput.includes('guide') || lowerInput.includes('help') || lowerInput.includes('how to') || lowerInput.includes('rehber') || lowerInput.includes('yardım') || lowerInput.includes('nasıl')) {
        reply = t.aiGuide || 'Here is a quick guide to using GO ERP...';
      } else if (lowerInput.includes('invoice') || lowerInput.includes('fatura') || lowerInput.includes('pay') || lowerInput.includes('ödeme')) {
        reply = t.aiInvoices || 'I can help you with invoices!';
      } else if (lowerInput.includes('task') || lowerInput.includes('görev') || lowerInput.includes('work') || lowerInput.includes('iş')) {
        reply = t.aiTasks || 'Tasks are managed in the TaskBoard.';
      } else if (lowerInput.includes('stock') || lowerInput.includes('inventory') || lowerInput.includes('stok') || lowerInput.includes('item') || lowerInput.includes('ürün')) {
        reply = t.aiStock || 'For inventory queries, check the StockVault.';
      }

      setMessages([...newMsgs, { text: reply, isUser: false }]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col transition-all duration-300 origin-bottom-right" style={{ height: '400px' }}>
          <div className="bg-[#1a433f] text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <GoLogo className="w-14 h-auto text-white" />
              <span className="font-bold mt-1">Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50/50 dark:bg-gray-900/50 space-y-3 custom-scrollbar">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 dark:text-gray-500 space-y-2">
                <Sparkles className="w-8 h-8 opacity-50" />
                <p className="text-sm">Hi! How can I help you today?</p>
              </div>
            ) : (
              messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${msg.isUser ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-100 rounded-tl-none shadow-sm'}`}>
                    {msg.text}
                  </div>
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} className="p-3 bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex gap-2">
            <input 
              type="text" 
              value={input} 
              onChange={e => setInput(e.target.value)}
              placeholder={t.chatPlaceholder}
              className="flex-1 bg-gray-100 dark:bg-gray-900 border-transparent focus:bg-white dark:focus:bg-gray-800 focus:border-[#1a433f] dark:focus:border-emerald-500 focus:ring-2 focus:ring-[#1a433f]/20 rounded-full px-4 py-2 text-sm text-gray-900 dark:text-white transition-all outline-none"
            />
            <button type="submit" className="w-10 h-10 bg-[#1a433f] dark:bg-emerald-600 text-white rounded-full flex items-center justify-center hover:bg-[#13302d] dark:hover:bg-emerald-700 transition-colors shrink-0">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 ${isOpen ? 'bg-gray-800 dark:bg-gray-700 text-white' : 'bg-[#1a433f] dark:bg-emerald-600 text-white'}`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
};

// --- MODULE COMPONENTS ---

const SettingsModule = ({ currentUser, setCurrentUser, lang, setLang, currency, setCurrency, theme, setTheme, t }) => {
  const [formData, setFormData] = useState({ name: currentUser.name, email: currentUser.email });
  const [localLang, setLocalLang] = useState(lang);
  const [localCurr, setLocalCurr] = useState(currency);
  const [localTheme, setLocalTheme] = useState(theme);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const namePart = formData.name.trim() || 'User';
    setCurrentUser({
      ...currentUser,
      name: namePart,
      email: formData.email,
      initials: namePart.substring(0, 2).toUpperCase()
    });
    setLang(localLang);
    setCurrency(localCurr);
    setTheme(localTheme);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.settingsTitle}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t.settingsDesc}</p>
        </div>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSave} className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-gray-700">{t.profileSettings}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={LabelStyles}>{t.fullName}</label>
                <input required type="text" className={InputStyles} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className={LabelStyles}>{t.email}</label>
                <input required type="email" className={InputStyles} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-gray-700">{t.prefSettings}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={LabelStyles}>{t.language}</label>
                <select className={InputStyles} value={localLang} onChange={e => setLocalLang(e.target.value)}>
                  <option value="en">English (EN)</option>
                  <option value="tr">Türkçe (TR)</option>
                </select>
              </div>
              <div>
                <label className={LabelStyles}>{t.baseCurrency}</label>
                <select className={InputStyles} value={localCurr} onChange={e => setLocalCurr(e.target.value)}>
                  <option value="TRY">TRY - Turkish Lira (₺)</option>
                  <option value="GBP">GBP - British Pound (£)</option>
                  <option value="EUR">EUR - Euro (€)</option>
                  <option value="USD">USD - US Dollar ($)</option>
                </select>
              </div>
              <div>
                <label className={LabelStyles}>{t.theme}</label>
                <select className={InputStyles} value={localTheme} onChange={e => setLocalTheme(e.target.value)}>
                  <option value="light">{t.light}</option>
                  <option value="dark">{t.dark}</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-sm">
              {t.saveChanges}
            </button>
            {saved && (
              <span className="text-emerald-600 dark:text-emerald-400 text-sm font-medium flex items-center">
                <CheckCircle2 className="w-4 h-4 mr-1" /> {t.savedSuccess}
              </span>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
};

const Dashboard = ({ data, t, lang, currency, currentUser, setActiveModule }) => {
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const isAdmin = currentUser.role === 'admin';
  const isClient = currentUser.role === 'client';

  const relevantInvoices = isClient ? data.invoices.filter(i => i.client === currentUser.name) : data.invoices;
  const relevantTasks = isClient ? data.tasks.filter(t => t.clientTarget === currentUser.name) : data.tasks;

  const totalRevenue = relevantInvoices.filter(i => i.status === 'Paid').reduce((sum, inv) => sum + inv.amount, 0);
  const totalExpenses = data.expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const netProfit = totalRevenue - totalExpenses;
  const pendingTasks = relevantTasks.filter(tk => tk.status !== 'Done').length;
  
  const stats = [];

  if (isAdmin || currentUser.role === 'worker') {
    stats.push({ label: t.totRev, value: formatMoney(totalRevenue, currency, lang), trend: t.live, icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900/40' });
    if (isAdmin) {
      stats.push({ label: t.totExp, value: formatMoney(totalExpenses, currency, lang), trend: t.live, icon: TrendingDown, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900/40' });
      stats.push({ label: t.netProfit, value: formatMoney(netProfit, currency, lang), trend: t.live, icon: Landmark, color: 'text-indigo-600', bg: 'bg-indigo-100 dark:bg-indigo-900/40' });
      stats.push({ label: t.actClients, value: data.clients.filter(c => c.status === 'Active').length.toString(), trend: t.live, icon: Users, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/40' });
    }
    stats.push({ label: t.penTasks, value: pendingTasks.toString(), trend: t.live, icon: CheckSquare, color: 'text-amber-600', bg: 'bg-amber-100 dark:bg-amber-900/40' });
    
    if (isAdmin) {
      const lowStockItems = data.inventory.filter(i => i.qty <= i.threshold).length;
      stats.push({ label: t.lowStockItems, value: lowStockItems.toString(), trend: lowStockItems > 0 ? t.actionNeeded : t.allGood, icon: AlertCircle, color: lowStockItems > 0 ? 'text-red-600' : 'text-emerald-600', bg: lowStockItems > 0 ? 'bg-red-100 dark:bg-red-900/40' : 'bg-emerald-100 dark:bg-emerald-900/40' });
    }
  } else if (isClient) {
    const unpaidInv = relevantInvoices.filter(i => i.status !== 'Paid').length;
    stats.push({ label: t.myInvoices, value: unpaidInv.toString(), trend: unpaidInv > 0 ? t.actionNeeded : t.allGood, icon: FileText, color: unpaidInv > 0 ? 'text-red-600' : 'text-emerald-600', bg: unpaidInv > 0 ? 'bg-red-100 dark:bg-red-900/40' : 'bg-emerald-100 dark:bg-emerald-900/40' });
    stats.push({ label: t.myTasks, value: pendingTasks.toString(), trend: t.live, icon: CheckSquare, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900/40' });
  }

  const overdueInvoices = relevantInvoices.filter(i => i.status === 'Overdue');

  const forexRates = [
    { pair: 'GBP/TRY', rate: EXCHANGE_RATES.GBP.toFixed(2), change: '+0.42%', up: true },
    { pair: 'USD/TRY', rate: EXCHANGE_RATES.USD.toFixed(2), change: '+0.15%', up: true },
    { pair: 'EUR/TRY', rate: EXCHANGE_RATES.EUR.toFixed(2), change: '-0.21%', up: false },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.overview}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Hello, {currentUser.name}. {t.welcomeMsg}</p>
        </div>
        {isAdmin && (
          <button onClick={() => { setIsReportOpen(true); setIsGenerating(true); setTimeout(() => setIsGenerating(false), 1500); }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <Sparkles className="w-4 h-4 mr-2" />
            {t.aiReportBtn}
          </button>
        )}
      </div>

      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${isAdmin ? 3 : stats.length < 4 ? stats.length : 4} gap-4`}>
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.color} dark:text-opacity-90`} />
              </div>
              <span className={`text-xs font-semibold ${stat.color === 'text-red-600' ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                {stat.trend}
              </span>
            </div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
          </Card>
        ))}
      </div>

      {isAdmin && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-2 p-5 border-indigo-100 dark:border-indigo-900/50">
            <div className="flex items-center gap-2 mb-2 pb-3 border-b border-gray-100 dark:border-gray-700">
              <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-semibold text-gray-900 dark:text-white">{t.financialOverview}</h3>
            </div>
            <FinanceChart invoices={data.invoices} expenses={data.expenses} currency={currency} lang={lang} t={t} />
          </Card>

          <Card className="lg:col-span-1 p-5">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100 dark:border-gray-700">
              <Globe className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              <h3 className="font-semibold text-gray-900 dark:text-white">{t.exchangeRates}</h3>
            </div>
            <div className="space-y-4">
              {forexRates.map((fx, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{fx.pair}</span>
                  <div className="text-right">
                    <div className="font-bold text-gray-900 dark:text-white">₺{fx.rate}</div>
                    <div className={`text-xs font-medium flex items-center justify-end ${fx.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                      {fx.up ? <TrendingUp className="w-3 h-3 mr-1"/> : <TrendingDown className="w-3 h-3 mr-1"/>}
                      {fx.change}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Quick Actions inserted beneath Forex for layout balance */}
            <div className="mt-8 border-t border-gray-100 dark:border-gray-700 pt-5">
               <span className="font-bold text-indigo-900 dark:text-indigo-300 text-sm block mb-3">{t.quickActions}</span>
               <div className="space-y-2">
                 <button onClick={() => setActiveModule('invoicing')} className="w-full py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-800/50 transition-colors flex items-center justify-center"><Plus className="w-3 h-3 mr-1"/> {t.createInvoice}</button>
                 <button onClick={() => setActiveModule('finance')} className="w-full py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs font-medium rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-800/50 transition-colors flex items-center justify-center"><Plus className="w-3 h-3 mr-1"/> {t.addExpense}</button>
               </div>
            </div>
          </Card>
        </div>
      )}

      {isAdmin && (
        <Card>
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
            <h3 className="font-semibold text-gray-900 dark:text-white">{t.recentCrm}</h3>
            <button onClick={() => setActiveModule('crm')} className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center">View All <ArrowRight className="w-4 h-4 ml-1"/></button>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {data.clients.slice(-4).reverse().map((client, i) => (
              <div key={i} className="p-5 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold">
                    {client.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{client.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{client.contact}</p>
                  </div>
                </div>
                <Badge type={client.pipeline === 'Closed Won' ? 'success' : 'info'} t={t}>
                  {client.pipeline}
                </Badge>
              </div>
            ))}
            {data.clients.length === 0 && <div className="p-5 text-gray-500 dark:text-gray-400 text-sm text-center">{t.noClientsYet}</div>}
          </div>
        </Card>
      )}

      {isAdmin && (
        <Modal isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} title={t.aiReportTitle}>
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-4">
              <div className="w-10 h-10 border-4 border-indigo-200 dark:border-gray-700 border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin"></div>
              <p className="text-gray-500 dark:text-gray-400 font-medium animate-pulse">{t.generatingReport}</p>
            </div>
          ) : (
            <div className="space-y-6 pb-2">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> {t.financialHealth}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg border border-emerald-100 dark:border-emerald-800">
                  {t.finDescSolid} <strong>{formatMoney(netProfit, currency, lang)}</strong>.
                  {' '}
                  {overdueInvoices.length > 0 ? <span className="text-red-600 dark:text-red-400 font-medium">{t.finDescOverdue}</span> : <span className="text-emerald-700 dark:text-emerald-400">{t.finDescGood}</span>}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-blue-600 dark:text-blue-400" /> {t.operationalStatus}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800">
                  {t.opDesc1} <strong>{data.clients.length}</strong> {t.opDesc2} <strong>{pendingTasks}</strong> {t.opDesc3}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> {t.keyRecommendations}
                </h4>
                <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-2 bg-indigo-50/50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-100 dark:border-indigo-800 list-disc list-inside">
                  {data.inventory.filter(i => i.qty <= i.threshold).length > 0 && <li>{t.recStock}</li>}
                  {overdueInvoices.length > 0 && <li>{t.recInv}</li>}
                  <li>{t.recTask}</li>
                </ul>
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}

const FinanceLedger = ({ expenses, setExpenses, invoices, currency, lang, t }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ desc: '', amount: '', date: '', category: 'Operations' });

  const categories = ['Operations', 'Real Estate', 'Marketing', 'IT & Software', 'Payroll', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    const rate = EXCHANGE_RATES[currency] || 1;
    const amountInTRY = parseFloat(formData.amount) * rate;

    const newExp = {
      id: `EXP-${Math.floor(1000 + Math.random() * 9000)}`,
      desc: formData.desc,
      amount: amountInTRY,
      date: formData.date || new Date().toISOString().split('T')[0],
      category: formData.category
    };
    setExpenses([newExp, ...expenses]);
    setIsModalOpen(false);
    setFormData({ desc: '', amount: '', date: '', category: 'Operations' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.financeLedger}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t.flDesc}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> {t.addExpense}
        </button>
      </div>

      <Card className="p-5 mb-6 border-indigo-100 dark:border-indigo-900/50">
        <div className="flex items-center gap-2 mb-2 pb-3 border-b border-gray-100 dark:border-gray-700">
          <BarChart3 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">{t.financialOverview}</h3>
        </div>
        <FinanceChart invoices={invoices} expenses={expenses} currency={currency} lang={lang} t={t} />
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="p-4 font-medium">ID</th>
                <th className="p-4 font-medium">{t.expenseDesc}</th>
                <th className="p-4 font-medium">{t.category}</th>
                <th className="p-4 font-medium">{t.date}</th>
                <th className="p-4 font-medium text-right">{t.amount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {expenses.map((exp, idx) => (
                <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="p-4 font-medium text-gray-500 dark:text-gray-400 text-sm">{exp.id}</td>
                  <td className="p-4 text-gray-900 dark:text-white font-medium">{exp.desc}</td>
                  <td className="p-4"><Badge type="neutral">{exp.category}</Badge></td>
                  <td className="p-4 text-gray-600 dark:text-gray-300 text-sm">{exp.date}</td>
                  <td className="p-4 font-bold text-red-600 dark:text-red-400 text-right">-{formatMoney(exp.amount, currency, lang)}</td>
                </tr>
              ))}
              {expenses.length === 0 && <tr><td colSpan="5" className="p-8 text-center text-gray-500 dark:text-gray-400">{t.noResults}</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.addExpense}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.expenseDesc}</label>
            <input required type="text" className={InputStyles} value={formData.desc} onChange={e => setFormData({...formData, desc: e.target.value})} placeholder="e.g. Office Rent" />
          </div>
          <div>
            <label className={LabelStyles}>{t.amount} ({currency})</label>
            <input required type="number" step="0.01" min="0" className={InputStyles} value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} />
          </div>
          <div>
            <label className={LabelStyles}>{t.category}</label>
            <select className={InputStyles} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={LabelStyles}>{t.date}</label>
            <input type="date" className={InputStyles} value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.saveExpense}
          </button>
        </form>
      </Modal>
    </div>
  );
};

const ClientDesk = ({ clients, setClients, t }) => {
  const [view, setView] = useState('list');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', contact: '', email: '', status: 'Lead', pipeline: 'Lead', tags: '' });
  
  const pipelineStages = ['Lead', 'Negotiation', 'Onboarding', 'Closed Won', 'Lost'];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newClient = {
      id: Date.now(),
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    setClients([...clients, newClient]);
    setIsModalOpen(false);
    setFormData({ name: '', contact: '', email: '', status: 'Lead', pipeline: 'Lead', tags: '' });
  };

  const updatePipelineStage = (id, newStage) => {
    setClients(clients.map(c => c.id === id ? { ...c, pipeline: newStage, status: newStage === 'Closed Won' ? 'Active' : newStage === 'Lost' ? 'Inactive' : 'Lead' } : c));
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.clientDesk}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t.cdDesc}</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-gray-100 dark:bg-gray-800 p-1 rounded-lg flex border border-gray-200 dark:border-gray-700">
            <button onClick={() => setView('list')} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'list' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>{t.list}</button>
            <button onClick={() => setView('pipeline')} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${view === 'pipeline' ? 'bg-white dark:bg-gray-700 shadow-sm text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>{t.pipeline}</button>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" /> {t.addClient}
          </button>
        </div>
      </div>

      {view === 'list' ? (
        <Card className="flex-1">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  <th className="p-4 font-medium">{t.company}</th>
                  <th className="p-4 font-medium">{t.primaryContact}</th>
                  <th className="p-4 font-medium">{t.status}</th>
                  <th className="p-4 font-medium">{t.pipeStage}</th>
                  <th className="p-4 font-medium">{t.tags}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {clients.map(client => (
                  <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                    <td className="p-4 font-medium text-gray-900 dark:text-white">{client.name}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-300">
                      <div className="flex items-center gap-2">
                        <UserCircle className="w-4 h-4 text-gray-400 dark:text-gray-500" /> {client.contact}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge type={client.status === 'Active' ? 'success' : client.status === 'Lead' ? 'warning' : 'neutral'} t={t}>
                        {client.status}
                      </Badge>
                    </td>
                    <td className="p-4">
                      <select 
                        value={client.pipeline} 
                        onChange={(e) => updatePipelineStage(client.id, e.target.value)}
                        className="text-sm bg-transparent border-none text-gray-600 dark:text-gray-300 cursor-pointer focus:ring-0 [&>option]:dark:bg-gray-800"
                      >
                        {pipelineStages.map(s => <option key={s} value={s}>{t[s] || s}</option>)}
                      </select>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-1 flex-wrap">
                        {client.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded border border-gray-200 dark:border-gray-600">{tag}</span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
                {clients.length === 0 && <tr><td colSpan="5" className="p-8 text-center text-gray-500 dark:text-gray-400">{t.noClientsYet}</td></tr>}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
          {pipelineStages.map(stage => (
            <div key={stage} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 min-w-[300px] flex-1 flex flex-col border border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-700 dark:text-gray-300">{t[stage] || stage}</h3>
                <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium">
                  {clients.filter(c => c.pipeline === stage).length}
                </span>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
                {clients.filter(c => c.pipeline === stage).map(client => (
                  <div key={client.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">{client.name}</h4>
                      <Badge type={client.status === 'Active' ? 'success' : 'neutral'} t={t}>{client.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 flex items-center gap-1"><UserCircle className="w-3 h-3"/> {client.contact}</p>
                    <select 
                      value={client.pipeline} 
                      onChange={(e) => updatePipelineStage(client.id, e.target.value)}
                      className="w-full text-xs border border-gray-200 dark:border-gray-700 rounded p-1 bg-gray-50 dark:bg-gray-900 dark:text-gray-300"
                    >
                      {pipelineStages.map(s => <option key={s} value={s}>{t.moveTo} {t[s] || s}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.addClient}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.company}</label>
            <input required type="text" className={InputStyles} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Acme Corp" />
          </div>
          <div>
            <label className={LabelStyles}>{t.primaryContact}</label>
            <input required type="text" className={InputStyles} value={formData.contact} onChange={e => setFormData({...formData, contact: e.target.value})} placeholder="John Doe" />
          </div>
          <div>
            <label className={LabelStyles}>{t.email}</label>
            <input required type="email" className={InputStyles} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@acme.com" />
          </div>
          <div>
            <label className={LabelStyles}>{t.tags}</label>
            <input type="text" className={InputStyles} value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} placeholder="Enterprise, Tech, VIP" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.saveClient}
          </button>
        </form>
      </Modal>
    </div>
  );
};

const InvoiceTrack = ({ invoices, setInvoices, clients, currentUser, currency, lang, t }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ client: '', amount: '', status: 'Pending' });

  const isReadonly = currentUser.role === 'client';
  const displayInvoices = isReadonly ? invoices.filter(i => i.client === currentUser.name) : invoices;

  const handleSubmit = (e) => {
    e.preventDefault();
    const rate = EXCHANGE_RATES[currency] || 1;
    const amountInTRY = parseFloat(formData.amount) * rate;

    const newInv = {
      id: `INV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      client: formData.client || (clients[0] ? clients[0].name : 'Unknown'),
      amount: amountInTRY,
      date: new Date().toISOString().split('T')[0],
      status: formData.status
    };
    setInvoices([newInv, ...invoices]);
    setIsModalOpen(false);
    setFormData({ client: '', amount: '', status: 'Pending' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.invoiceTrack}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {t.itDesc} {isReadonly && <span className="ml-2 text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-800">[{t.readOnlyInfo}]</span>}
          </p>
        </div>
        {!isReadonly && (
          <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" /> {t.createInvoice}
          </button>
        )}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="p-4 font-medium">{t.invId}</th>
                <th className="p-4 font-medium">{t.client}</th>
                <th className="p-4 font-medium">{t.amount}</th>
                <th className="p-4 font-medium">{t.issueDate}</th>
                <th className="p-4 font-medium">{t.status}</th>
                <th className="p-4 font-medium">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {displayInvoices.map((inv, idx) => (
                <tr key={inv.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="p-4 font-medium text-indigo-600 dark:text-indigo-400">{inv.id}</td>
                  <td className="p-4 text-gray-900 dark:text-white">{inv.client}</td>
                  <td className="p-4 font-bold text-gray-900 dark:text-white">{formatMoney(inv.amount, currency, lang)}</td>
                  <td className="p-4 text-gray-600 dark:text-gray-300">{inv.date}</td>
                  <td className="p-4">
                    {isReadonly ? (
                       <Badge type={inv.status === 'Paid' ? 'success' : inv.status === 'Overdue' ? 'danger' : 'warning'} t={t}>{inv.status}</Badge>
                    ) : (
                      <select 
                        value={inv.status}
                        onChange={(e) => {
                          const newInvoices = [...invoices];
                          const realIndex = invoices.findIndex(realInv => realInv.id === inv.id);
                          newInvoices[realIndex].status = e.target.value;
                          setInvoices(newInvoices);
                        }}
                        className={`text-xs font-medium bg-transparent border-none cursor-pointer focus:ring-0 p-0 [&>option]:dark:bg-gray-800 ${inv.status === 'Paid' ? 'text-emerald-600 dark:text-emerald-400' : inv.status === 'Overdue' ? 'text-red-600 dark:text-red-400' : 'text-amber-600 dark:text-amber-400'}`}
                      >
                        <option value="Paid">{t.Paid}</option>
                        <option value="Pending">{t.Pending}</option>
                        <option value="Overdue">{t.Overdue}</option>
                      </select>
                    )}
                  </td>
                  <td className="p-4">
                    <button className="text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center text-sm font-medium transition-colors">
                      <Download className="w-4 h-4 mr-1" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
              {displayInvoices.length === 0 && <tr><td colSpan="6" className="p-8 text-center text-gray-500 dark:text-gray-400">{t.noResults}</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.createInvoice}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.selectClient}</label>
            <select required className={InputStyles} value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})}>
              <option value="">-- {t.selectClient} --</option>
              {clients.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className={LabelStyles}>{t.amount} ({currency})</label>
            <input required type="number" step="0.01" min="0" className={InputStyles} value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} placeholder="1500.00" />
          </div>
          <div>
            <label className={LabelStyles}>{t.initialStatus}</label>
            <select className={InputStyles} value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
              <option value="Pending">{t.Pending}</option>
              <option value="Paid">{t.Paid}</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.genInvoice}
          </button>
        </form>
      </Modal>
    </div>
  );
};

const TaskBoard = ({ tasks, setTasks, team, currentUser, t }) => {
  const columns = ['To Do', 'In Progress', 'Done'];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', assignee: '', priority: 'Medium', due: '' });

  const isReadonly = currentUser.role === 'client';
  const displayTasks = isReadonly ? tasks.filter(tk => tk.clientTarget === currentUser.name) : tasks;

  const handleSubmit = (e) => {
    e.preventDefault();
    setTasks([...tasks, { 
      id: Date.now(), 
      status: 'To Do',
      title: formData.title,
      assignee: formData.assignee || (team[0] ? team[0].name : 'Unassigned'),
      clientTarget: 'Internal',
      priority: formData.priority,
      due: formData.due || 'No date'
    }]);
    setIsModalOpen(false);
    setFormData({ title: '', assignee: '', priority: 'Medium', due: '' });
  };

  const updateTaskStatus = (id, newStatus) => {
    if (isReadonly) return;
    setTasks(tasks.map(tk => tk.id === id ? { ...tk, status: newStatus } : tk));
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.taskBoard}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {t.tbDesc} {isReadonly && <span className="ml-2 text-indigo-600 dark:text-indigo-400 font-medium bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded border border-indigo-100 dark:border-indigo-800">[{t.readOnlyInfo}]</span>}
          </p>
        </div>
        {!isReadonly && (
          <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
            <Plus className="w-4 h-4 mr-2" /> {t.newTask}
          </button>
        )}
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {columns.map(col => (
          <div key={col} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 min-w-[300px] flex-1 flex flex-col border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-700 dark:text-gray-300">{t[col] || col}</h3>
              <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full font-medium">
                {displayTasks.filter(tk => tk.status === col).length}
              </span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar">
              {displayTasks.filter(tk => tk.status === col).map(task => (
                <div key={task.id} className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <Badge type={task.priority === 'High' ? 'danger' : task.priority === 'Medium' ? 'warning' : 'info'} t={t}>
                      {task.priority}
                    </Badge>
                  </div>
                  <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-3">{task.title}</h4>
                  <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold">
                        {task.assignee.charAt(0)}
                      </div>
                      <span>{task.assignee}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {task.due}
                    </div>
                  </div>
                  {!isReadonly && (
                    <select 
                      value={task.status} 
                      onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                      className="w-full text-xs border border-gray-200 dark:border-gray-700 rounded p-1 bg-gray-50 dark:bg-gray-900 dark:text-gray-300 [&>option]:dark:bg-gray-800"
                    >
                      {columns.map(c => <option key={c} value={c}>{t.moveTo} {t[c] || c}</option>)}
                    </select>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.newTask}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.taskTitle}</label>
            <input required type="text" className={InputStyles} value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
          </div>
          <div>
            <label className={LabelStyles}>{t.assignTo}</label>
            <select required className={InputStyles} value={formData.assignee} onChange={e => setFormData({...formData, assignee: e.target.value})}>
              <option value="">-- {t.assignTo} --</option>
              {team.map(m => <option key={m.id} value={m.name}>{m.name}</option>)}
            </select>
          </div>
          <div>
            <label className={LabelStyles}>{t.priority}</label>
            <select className={InputStyles} value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})}>
              <option value="Low">{t.Low}</option>
              <option value="Medium">{t.Medium}</option>
              <option value="High">{t.High}</option>
            </select>
          </div>
          <div>
            <label className={LabelStyles}>{t.dueDate}</label>
            <input type="text" className={InputStyles} value={formData.due} onChange={e => setFormData({...formData, due: e.target.value})} placeholder="e.g., Oct 30" />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.createTask}
          </button>
        </form>
      </Modal>
    </div>
  );
};

const StockVault = ({ inventory, setInventory, t }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', category: '', qty: '', threshold: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setInventory([...inventory, {
      id: formData.id || `SKU-${Math.floor(Math.random() * 1000)}`,
      name: formData.name,
      category: formData.category,
      qty: parseInt(formData.qty),
      threshold: parseInt(formData.threshold)
    }]);
    setIsModalOpen(false);
    setFormData({ id: '', name: '', category: '', qty: '', threshold: '' });
  };

  const updateQty = (id, delta) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        return { ...item, qty: Math.max(0, item.qty + delta) };
      }
      return item;
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.stockVault}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t.svDesc}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> {t.addItem}
        </button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                <th className="p-4 font-medium">{t.sku}</th>
                <th className="p-4 font-medium">{t.itemName}</th>
                <th className="p-4 font-medium">{t.category}</th>
                <th className="p-4 font-medium">{t.quantity}</th>
                <th className="p-4 font-medium">{t.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {inventory.map(item => {
                const isLow = item.qty <= item.threshold;
                return (
                  <tr key={item.id} className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${isLow ? 'bg-red-50/20 dark:bg-red-900/10' : ''}`}>
                    <td className="p-4 font-medium text-gray-600 dark:text-gray-400 text-sm">{item.id}</td>
                    <td className="p-4 font-medium text-gray-900 dark:text-white">{item.name}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-300 text-sm">{item.category}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <button onClick={() => updateQty(item.id, -1)} className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"><MinusCircle className="w-4 h-4"/></button>
                        <span className={`font-semibold w-6 text-center ${isLow ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-white'}`}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"><PlusCircle className="w-4 h-4"/></button>
                        <span className="text-xs text-gray-400 ml-2">/ Min {item.threshold}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge type={isLow ? 'danger' : 'success'}>
                        {isLow ? t.actionNeeded : t.allGood}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.addItem}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.itemName}</label>
            <input required type="text" className={InputStyles} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className={LabelStyles}>{t.sku}</label>
            <input type="text" className={InputStyles} value={formData.id} onChange={e => setFormData({...formData, id: e.target.value})} placeholder="Auto-generate" />
          </div>
          <div>
            <label className={LabelStyles}>{t.category}</label>
            <input required type="text" className={InputStyles} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} />
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className={LabelStyles}>{t.quantity}</label>
              <input required type="number" min="0" className={InputStyles} value={formData.qty} onChange={e => setFormData({...formData, qty: e.target.value})} />
            </div>
            <div className="flex-1">
              <label className={LabelStyles}>{t.minThresh}</label>
              <input required type="number" min="0" className={InputStyles} value={formData.threshold} onChange={e => setFormData({...formData, threshold: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.addToVault}
          </button>
        </form>
      </Modal>
    </div>
  );
};

const TeamTrack = ({ team, setTeam, t }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', role: '', skills: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setTeam([...team, {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      load: '0%', 
      skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
      aiMatch: 'New member - analyzing optimal project fits...'
    }]);
    setIsModalOpen(false);
    setFormData({ name: '', role: '', skills: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{t.teamTrack}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{t.ttDesc}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm">
          <Plus className="w-4 h-4 mr-2" /> {t.inviteMember}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map(member => (
          <Card key={member.id} className="p-5 flex flex-col h-full">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center font-bold text-lg">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">{member.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{member.role}</p>
                </div>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500 dark:text-gray-400 font-medium">{t.taskLoad}</span>
                <span className={parseInt(member.load) > 90 ? 'text-red-600 dark:text-red-400 font-bold' : 'text-gray-900 dark:text-white font-medium'}>{member.load}</span>
              </div>
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${parseInt(member.load) > 90 ? 'bg-red-500 dark:bg-red-600' : 'bg-indigo-500 dark:bg-indigo-600'}`} 
                  style={{ width: member.load }}
                ></div>
              </div>
            </div>

            <div className="mb-4">
               <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold mb-2">{t.skills}</p>
               <div className="flex gap-2 flex-wrap">
                 {member.skills.map(skill => (
                   <span key={skill} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-md">{skill}</span>
                 ))}
               </div>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
               <div className="flex items-start gap-2 text-sm bg-indigo-50/50 dark:bg-indigo-900/20 p-3 rounded-lg border border-indigo-100/50 dark:border-indigo-800/50">
                 <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 mt-0.5 shrink-0" />
                 <span className="text-indigo-900 dark:text-indigo-300 font-medium leading-tight">{member.aiMatch}</span>
               </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={t.inviteMember}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LabelStyles}>{t.fullName}</label>
            <input required type="text" className={InputStyles} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div>
            <label className={LabelStyles}>{t.role}</label>
            <input required type="text" className={InputStyles} value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} />
          </div>
          <div>
            <label className={LabelStyles}>{t.skills}</label>
            <input type="text" className={InputStyles} value={formData.skills} onChange={e => setFormData({...formData, skills: e.target.value})} placeholder="React, Node.js, vs." />
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors mt-2">
            {t.sendInvite}
          </button>
        </form>
      </Modal>
    </div>
  );
};

// --- MAIN APPLICATION ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(DEMO_ACCOUNTS.admin);
  const [lang, setLang] = useState('en');
  const [baseCurrency, setBaseCurrency] = useState('TRY');
  const [theme, setTheme] = useState('light');
  
  const [activeModule, setActiveModule] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Notifications & Search State
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Invoice', desc: 'INV-2024-003 generated for Initech', time: '5m', unread: true, targetRole: 'client', targetUser: 'Initech' },
    { id: 2, title: 'Low Stock Alert', desc: 'MacBook Pro 16" below threshold', time: '1h', unread: true, targetRole: 'admin', targetUser: 'all' },
    { id: 3, title: 'New Task Assigned', desc: 'Client Onboarding assigned to you', time: '2h', unread: true, targetRole: 'worker', targetUser: 'Bob T.' },
    { id: 4, title: 'Invoice Paid', desc: 'Acme Corp paid INV-2024-001', time: '1d', unread: false, targetRole: 'admin', targetUser: 'all' },
    { id: 5, title: 'Project Update', desc: 'Marketing Deck is now In Progress', time: '2d', unread: false, targetRole: 'worker', targetUser: 'Alice M.' }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState({ clients: [], tasks: [], inventory: [] });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef(null);
  const notifRef = useRef(null);

  // Global State 
  const [clients, setClients] = useState(INITIAL_DATA.clients);
  const [invoices, setInvoices] = useState(INITIAL_DATA.invoices);
  const [expenses, setExpenses] = useState(INITIAL_DATA.expenses);
  const [tasks, setTasks] = useState(INITIAL_DATA.tasks);
  const [inventory, setInventory] = useState(INITIAL_DATA.inventory);
  const [team, setTeam] = useState(INITIAL_DATA.team);

  const globalData = { clients, invoices, expenses, tasks, inventory, team };
  const t = translations[lang];

  // Apply dark mode class to HTML element for Tailwind
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const checkScreen = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    checkScreen();
    window.addEventListener('resize', checkScreen);

    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) setIsSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target)) setShowNotifications(false);
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('resize', checkScreen);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (!query.trim()) {
      setIsSearchOpen(false);
      return;
    }
    setIsSearchOpen(true);
    const q = query.toLowerCase();
    
    // RBAC Filter Search Results
    const allowedClients = currentUser.role === 'admin' ? clients.filter(c => c.name.toLowerCase().includes(q)) : [];
    const allowedTasks = currentUser.role === 'client' 
        ? tasks.filter(tk => tk.clientTarget === currentUser.name && tk.title.toLowerCase().includes(q))
        : tasks.filter(tk => tk.title.toLowerCase().includes(q));
    const allowedInventory = currentUser.role !== 'client' ? inventory.filter(i => i.name.toLowerCase().includes(q)) : [];

    setSearchResults({
      clients: allowedClients,
      tasks: allowedTasks,
      inventory: allowedInventory
    });
  };

  const visibleNotifications = notifications.filter(n => {
    if (currentUser.role === 'admin') return true;
    return n.targetRole === currentUser.role && (n.targetUser === 'all' || n.targetUser === currentUser.name);
  });

  const unreadCount = visibleNotifications.filter(n => n.unread).length;

  if (!isAuthenticated) {
    return <Login setAuth={setIsAuthenticated} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} setCurrentUser={setCurrentUser} />;
  }

  // RBAC Navigation Logic
  let navigation = [{ id: 'dashboard', label: t.dashboard, icon: LayoutDashboard }];
  
  if (currentUser.role === 'admin') {
    navigation.push(
      { id: 'crm', label: t.clientDesk, icon: Users },
      { id: 'invoicing', label: t.invoiceTrack, icon: FileText },
      { id: 'finance', label: t.financeLedger, icon: Landmark },
      { id: 'tasks', label: t.taskBoard, icon: CheckSquare },
      { id: 'inventory', label: t.stockVault, icon: Package },
      { id: 'hr', label: t.teamTrack, icon: UserCircle }
    );
  } else if (currentUser.role === 'worker') {
    navigation.push(
      { id: 'tasks', label: t.taskBoard, icon: CheckSquare },
      { id: 'inventory', label: t.stockVault, icon: Package },
      { id: 'hr', label: t.teamTrack, icon: UserCircle }
    );
  } else if (currentUser.role === 'client') {
    navigation.push(
      { id: 'invoicing', label: t.invoiceTrack, icon: FileText },
      { id: 'tasks', label: t.taskBoard, icon: CheckSquare }
    );
  }

  const renderModule = () => {
    switch(activeModule) {
      case 'dashboard': return <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
      case 'crm': return currentUser.role === 'admin' ? <ClientDesk clients={clients} setClients={setClients} t={t} /> : <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
      case 'invoicing': return <InvoiceTrack invoices={invoices} setInvoices={setInvoices} clients={clients} currentUser={currentUser} currency={baseCurrency} lang={lang} t={t} />;
      case 'finance': return currentUser.role === 'admin' ? <FinanceLedger expenses={expenses} setExpenses={setExpenses} invoices={invoices} currency={baseCurrency} lang={lang} t={t} /> : <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
      case 'tasks': return <TaskBoard tasks={tasks} setTasks={setTasks} team={team} currentUser={currentUser} t={t} />;
      case 'inventory': return currentUser.role !== 'client' ? <StockVault inventory={inventory} setInventory={setInventory} t={t} /> : <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
      case 'hr': return currentUser.role !== 'client' ? <TeamTrack team={team} setTeam={setTeam} t={t} /> : <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
      case 'settings': return <SettingsModule currentUser={currentUser} setCurrentUser={setCurrentUser} lang={lang} setLang={setLang} currency={baseCurrency} setCurrency={setBaseCurrency} theme={theme} setTheme={setTheme} t={t} />;
      default: return <Dashboard data={globalData} t={t} lang={lang} currency={baseCurrency} currentUser={currentUser} setActiveModule={setActiveModule} />;
    }
  };

  return (
    <div className={`min-h-screen font-sans text-gray-900 dark:text-gray-100 flex overflow-hidden bg-gray-50/50 dark:bg-gray-900 transition-colors ${theme === 'dark' ? 'dark' : ''}`}>
      {isMobile && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-900/50 dark:bg-black/60 z-20 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${!isSidebarOpen && !isMobile ? 'lg:w-20' : 'lg:w-64'}`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 dark:border-gray-700 shrink-0">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <GoLogo className="w-16 h-auto text-[#1a433f] dark:text-emerald-400 shrink-0" />
            <span className={`font-black text-2xl tracking-tight whitespace-nowrap transition-opacity duration-300 mt-2 ${!isSidebarOpen && !isMobile ? 'opacity-0 w-0' : 'opacity-100'}`}>
              <span className="text-gray-400 dark:text-gray-500">ERP</span>
            </span>
          </div>
          {isMobile && (
            <button onClick={() => setIsSidebarOpen(false)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
              <ChevronRight className="w-5 h-5 rotate-180" />
            </button>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
          {navigation.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveModule(item.id);
                  if (isMobile) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive 
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-medium' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                }`}
                title={(!isSidebarOpen && !isMobile) ? item.label : ''}
              >
                <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`} />
                <span className={`whitespace-nowrap transition-opacity duration-300 ${!isSidebarOpen && !isMobile ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700 shrink-0 space-y-1">
          {currentUser.role === 'admin' && (
            <button 
              onClick={() => { setActiveModule('settings'); if (isMobile) setIsSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${activeModule === 'settings' ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-medium' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'}`} 
              title={t.settings}
            >
              <Settings className={`w-5 h-5 shrink-0 ${activeModule === 'settings' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500'}`} />
              <span className={`whitespace-nowrap transition-opacity duration-300 ${!isSidebarOpen && !isMobile ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>
                {t.settings}
              </span>
            </button>
          )}
          <button onClick={() => { setIsAuthenticated(false); setActiveModule('dashboard'); }} className={`w-full flex items-center gap-3 px-3 py-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-700 dark:hover:text-red-300 rounded-lg transition-colors`} title={t.logout}>
            <LogOut className="w-5 h-5 shrink-0 text-red-400 dark:text-red-500" />
            <span className={`whitespace-nowrap transition-opacity duration-300 ${!isSidebarOpen && !isMobile ? 'opacity-0 w-0 hidden' : 'opacity-100'}`}>
              {t.logout}
            </span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 shrink-0 transition-colors">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white focus:outline-none p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex relative w-64" ref={searchRef}>
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={handleSearch}
                onFocus={() => searchQuery.trim() && setIsSearchOpen(true)}
                placeholder={t.search} 
                className="w-full pl-9 pr-4 py-1.5 text-sm bg-gray-100 dark:bg-gray-900 border-transparent rounded-lg focus:bg-white dark:focus:bg-gray-800 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-gray-900 dark:text-white transition-all outline-none"
              />
              {/* Search Dropdown */}
              {isSearchOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50 max-h-96 overflow-y-auto">
                  <div className="p-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700">{t.searchResults}</div>
                  
                  {searchResults.clients.length > 0 && (
                    <div className="py-2">
                      <div className="px-3 text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">{t.clients}</div>
                      {searchResults.clients.map(c => (
                        <div key={c.id} onClick={() => { setActiveModule('crm'); setIsSearchOpen(false); }} className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer text-sm">
                          <div className="font-medium text-gray-900 dark:text-white">{c.name}</div>
                          <div className="text-gray-500 dark:text-gray-400 text-xs">{c.pipeline} • {c.status}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchResults.tasks.length > 0 && (
                    <div className="py-2 border-t border-gray-50 dark:border-gray-700">
                      <div className="px-3 text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">{t.tasks}</div>
                      {searchResults.tasks.map(tk => (
                        <div key={tk.id} onClick={() => { setActiveModule('tasks'); setIsSearchOpen(false); }} className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer text-sm">
                          <div className="font-medium text-gray-900 dark:text-white">{tk.title}</div>
                          <div className="text-gray-500 dark:text-gray-400 text-xs">{tk.status} • {tk.assignee}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {searchResults.inventory.length > 0 && (
                    <div className="py-2 border-t border-gray-50 dark:border-gray-700">
                      <div className="px-3 text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-1">{t.inventory}</div>
                      {searchResults.inventory.map(i => (
                        <div key={i.id} onClick={() => { setActiveModule('inventory'); setIsSearchOpen(false); }} className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer text-sm">
                          <div className="font-medium text-gray-900 dark:text-white">{i.name}</div>
                          <div className="text-gray-500 dark:text-gray-400 text-xs">Qty: {i.qty}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {(searchResults.clients.length === 0 && searchResults.tasks.length === 0 && searchResults.inventory.length === 0) && (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">{t.noResults}</div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex bg-gray-100 dark:bg-gray-900 rounded-lg p-0.5 border border-gray-200 dark:border-gray-700">
              <button onClick={() => setLang('en')} className={`px-2 py-1 text-xs font-bold rounded-md ${lang === 'en' ? 'bg-white dark:bg-gray-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>EN</button>
              <button onClick={() => setLang('tr')} className={`px-2 py-1 text-xs font-bold rounded-md ${lang === 'tr' ? 'bg-white dark:bg-gray-700 shadow-sm text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}>TR</button>
            </div>

            {/* Theme Toggle */}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            
            <div className="relative" ref={notifRef}>
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                  <div className="p-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <span className="font-semibold text-gray-900 dark:text-white text-sm">{t.notifications}</span>
                    <button 
                      onClick={() => {
                        setNotifications(notifications.map(n => 
                          visibleNotifications.find(vn => vn.id === n.id) ? { ...n, unread: false } : n
                        ));
                      }}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium"
                    >
                      {t.markAllRead}
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto custom-scrollbar">
                    {visibleNotifications.length > 0 ? (
                      visibleNotifications.map(n => (
                        <div key={n.id} className={`p-3 border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer ${n.unread ? 'bg-indigo-50/30 dark:bg-indigo-900/20' : ''}`}>
                          <div className="flex justify-between items-start mb-1">
                            <span className={`text-sm font-medium ${n.unread ? 'text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>{n.title}</span>
                            <span className="text-xs text-gray-400 dark:text-gray-500">{n.time}</span>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{n.desc}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 text-center text-gray-500 dark:text-gray-400 text-sm">{t.noNotifications}</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700 hidden sm:block"></div>
            
            <div className="flex items-center gap-2 px-1">
              <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-medium text-sm shadow-sm shrink-0">
                {currentUser.initials}
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-sm font-medium text-gray-900 dark:text-white leading-tight">{currentUser.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 capitalize leading-tight">{currentUser.role}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar relative">
          <div className="max-w-7xl mx-auto pb-10">
            {renderModule()}
          </div>
        </div>
      </main>

      <Chatbot lang={lang} currentUser={currentUser} />

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; height: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #64748b; }
      `}} />
    </div>
  );
}