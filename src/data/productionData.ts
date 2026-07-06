export const ADMIN_ROLES = [
  {
    id: 'super_admin',
    name: { ar: 'المدير العام', en: 'Super Admin' },
    description: { ar: 'تحكم كامل في المنصة، الأقسام، المستخدمين، المدفوعات وقاعدة البيانات.', en: 'Full control over platform, hubs, users, payments, and database.' },
    permissions: ['all:read', 'all:write', 'finance:approve', 'security:manage']
  },
  {
    id: 'content_manager',
    name: { ar: 'مدير المحتوى', en: 'Content Manager' },
    description: { ar: 'إدارة الصور، الخدمات، الدورات، المقالات، والعروض.', en: 'Manage images, services, courses, content, and offers.' },
    permissions: ['content:read', 'content:write', 'media:manage']
  },
  {
    id: 'finance_manager',
    name: { ar: 'مدير المالية', en: 'Finance Manager' },
    description: { ar: 'إدارة العمولات، المدفوعات، الضمانات، والاسترجاعات.', en: 'Manage commissions, payments, deposits, and refunds.' },
    permissions: ['finance:read', 'finance:write', 'refunds:approve']
  },
  {
    id: 'support_agent',
    name: { ar: 'دعم العملاء', en: 'Support Agent' },
    description: { ar: 'إدارة المحادثات، الشكاوى، وتذاكر الدعم.', en: 'Manage chats, complaints, and support tickets.' },
    permissions: ['tickets:read', 'tickets:write', 'chat:manage']
  },
  {
    id: 'provider_reviewer',
    name: { ar: 'مراجع مقدمي الخدمات', en: 'Provider Reviewer' },
    description: { ar: 'التحقق من البائعين، المؤجرين، ومزودي الخدمات.', en: 'Verify sellers, lessors, and service providers.' },
    permissions: ['providers:read', 'providers:approve', 'kyc:review']
  }
];

export const PAYMENT_METHODS = [
  { id: 'edahabia', name: 'Edahabia / CIB', status: 'sandbox', fee: '1.2%', settlement: 'T+2', enabled: true },
  { id: 'baridimob', name: 'BaridiMob', status: 'manual_review', fee: '0.8%', settlement: 'T+1', enabled: true },
  { id: 'cod', name: 'Cash on Delivery', status: 'active', fee: '0%', settlement: 'On delivery', enabled: true },
  { id: 'bank_transfer', name: 'Bank Transfer', status: 'active', fee: '0%', settlement: 'T+1', enabled: true }
];

export const DELIVERY_PARTNERS = [
  {
    id: 'yalidine',
    name: 'Yalidine Express',
    type: { ar: 'شركة توصيل وطنية', en: 'National delivery company' },
    coverage: { ar: '58 ولاية', en: '58 wilayas' },
    baseFee: 650,
    cod: true,
    tracking: true,
    pickup: true,
    status: 'active'
  },
  {
    id: 'zr_express',
    name: 'ZR Express',
    type: { ar: 'توصيل سريع ومتاجر إلكترونية', en: 'Fast delivery and ecommerce logistics' },
    coverage: { ar: 'معظم الولايات', en: 'Most wilayas' },
    baseFee: 700,
    cod: true,
    tracking: true,
    pickup: true,
    status: 'active'
  },
  {
    id: 'maystro',
    name: 'Maystro Delivery',
    type: { ar: 'توصيل حضري وسريع', en: 'Urban and fast delivery' },
    coverage: { ar: 'المدن الكبرى', en: 'Major cities' },
    baseFee: 500,
    cod: true,
    tracking: true,
    pickup: true,
    status: 'active'
  },
  {
    id: 'yassir_express',
    name: 'Yassir Express',
    type: { ar: 'توصيل حضري عند الطلب', en: 'On-demand urban delivery' },
    coverage: { ar: 'ولايات مختارة', en: 'Selected wilayas' },
    baseFee: 450,
    cod: false,
    tracking: true,
    pickup: true,
    status: 'sandbox'
  },
  {
    id: 'local_office',
    name: 'مكتب توصيل محلي / Local Office',
    type: { ar: 'مكاتب توصيل محلية قابلة للإضافة', en: 'Custom local delivery offices' },
    coverage: { ar: 'حسب الولاية والبلدية', en: 'By wilaya and commune' },
    baseFee: 400,
    cod: true,
    tracking: false,
    pickup: true,
    status: 'custom'
  }
];

export const AI_MODULES = [
  {
    id: 'smart_assistant',
    name: { ar: 'المساعد الذكي', en: 'Smart Assistant' },
    purpose: { ar: 'توجيه المستخدم نحو الخدمة أو المتجر أو التعليم أو الاستثمار.', en: 'Routes users to service, store, learning, or investment.' },
    status: 'active',
    accuracy: '94%'
  },
  {
    id: 'content_generator',
    name: { ar: 'مولد المحتوى', en: 'AI Content Generator' },
    purpose: { ar: 'توليد أفكار محتوى، سكريبتات، وإعلانات.', en: 'Generates content ideas, scripts, and ads.' },
    status: 'active',
    accuracy: '91%'
  },
  {
    id: 'business_analyzer',
    name: { ar: 'محلل الأعمال', en: 'AI Business Analyzer' },
    purpose: { ar: 'تحليل مشاريع المستخدمين وتقديم خطة تطوير.', en: 'Analyzes user projects and creates a growth roadmap.' },
    status: 'active',
    accuracy: '89%'
  },
  {
    id: 'matching_system',
    name: { ar: 'نظام المطابقة', en: 'AI Matching System' },
    purpose: { ar: 'ربط المستثمرين بالمشاريع والعميل بالخدمة المناسبة.', en: 'Matches investors with projects and clients with services.' },
    status: 'training',
    accuracy: '86%'
  }
];

export const STORAGE_BUCKETS = [
  { id: 'avatars', name: 'User Avatars', privacy: 'public', maxSize: '2 MB', retention: 'Permanent' },
  { id: 'services', name: 'Service Images', privacy: 'public', maxSize: '8 MB', retention: 'Permanent' },
  { id: 'products', name: 'Marketplace Products', privacy: 'public', maxSize: '10 MB', retention: 'Permanent' },
  { id: 'contracts', name: 'Contracts PDF', privacy: 'private', maxSize: '5 MB', retention: '10 years' },
  { id: 'pitch_decks', name: 'Investment Pitch Decks', privacy: 'private', maxSize: '25 MB', retention: '5 years' }
];

export const AUDIT_LOGS = [
  { id: 'log-1', action: 'content.update', actor: 'Content Manager', target: 'Creative Hub hero image', risk: 'low', time: '10:42' },
  { id: 'log-2', action: 'payment.refund', actor: 'Finance Manager', target: 'Order DZ-98213', risk: 'medium', time: '11:05' },
  { id: 'log-3', action: 'provider.approve', actor: 'Provider Reviewer', target: 'DZ Creative Studio', risk: 'medium', time: '11:40' },
  { id: 'log-4', action: 'security.rls_policy', actor: 'Super Admin', target: 'orders table', risk: 'high', time: '12:12' }
];

export const COMPLIANCE_CHECKLIST = [
  { id: 'ssl', label: { ar: 'شهادة SSL و HTTPS', en: 'SSL Certificate & HTTPS' }, done: true },
  { id: 'rls', label: { ar: 'سياسات حماية الصفوف RLS', en: 'Row Level Security Policies' }, done: true },
  { id: 'backup', label: { ar: 'نسخ احتياطي يومي لقاعدة البيانات', en: 'Daily Database Backups' }, done: true },
  { id: 'audit', label: { ar: 'سجل تدقيق لكل عمليات الإدارة', en: 'Admin Audit Logging' }, done: true },
  { id: 'kyc', label: { ar: 'توثيق هوية المستخدمين ومقدمي الخدمات', en: 'User & Provider KYC' }, done: true },
  { id: 'escrow', label: { ar: 'سياسة ضمان مالي واسترجاع واضحة', en: 'Clear Escrow & Refund Policy' }, done: true },
  { id: 'privacy', label: { ar: 'سياسة خصوصية وشروط استخدام', en: 'Privacy Policy & Terms' }, done: true },
  { id: 'monitoring', label: { ar: 'مراقبة أداء وأخطاء النظام', en: 'Performance & Error Monitoring' }, done: true }
];

export const SERVICE_PIPELINE = [
  { id: 'new', label: { ar: 'جديد', en: 'New' }, count: 18, color: '#60a5fa' },
  { id: 'review', label: { ar: 'قيد المراجعة', en: 'In Review' }, count: 9, color: '#a78bfa' },
  { id: 'in_progress', label: { ar: 'قيد التنفيذ', en: 'In Progress' }, count: 22, color: '#f59e0b' },
  { id: 'waiting_client', label: { ar: 'بانتظار العميل', en: 'Waiting Client' }, count: 6, color: '#fb7185' },
  { id: 'completed', label: { ar: 'مكتمل', en: 'Completed' }, count: 74, color: '#34d399' }
];

export const NOTIFICATION_TEMPLATES = [
  { id: 'order_confirmed', title: { ar: 'تم تأكيد طلبك', en: 'Order Confirmed' }, channel: 'in_app + email', active: true },
  { id: 'payment_received', title: { ar: 'تم استلام الدفع', en: 'Payment Received' }, channel: 'in_app + sms', active: true },
  { id: 'delivery_due', title: { ar: 'موعد الإرجاع قريب', en: 'Return Date Reminder' }, channel: 'in_app + whatsapp', active: true },
  { id: 'service_delivered', title: { ar: 'تم تسليم الخدمة', en: 'Service Delivered' }, channel: 'in_app + email', active: true }
];

export const SEO_PAGES = [
  { slug: '/services/logo-design', title: 'Logo Design Algeria', score: 96, status: 'indexed' },
  { slug: '/store/camera-rental-algiers', title: 'Camera Rental Algiers', score: 93, status: 'indexed' },
  { slug: '/courses/full-stack-bootcamp', title: 'Full Stack Bootcamp Algeria', score: 91, status: 'ready' },
  { slug: '/investment/logitech-dz', title: 'Invest in Logistics Algeria', score: 89, status: 'ready' }
];

export const BLOG_POSTS = [
  { id: 'post-1', title: { ar: 'كيف تطلق مشروعك الرقمي في الجزائر؟', en: 'How to Launch a Digital Business in Algeria' }, category: 'Startup', status: 'published', views: 12400 },
  { id: 'post-2', title: { ar: 'دليل التأجير الآمن عبر Tajeer Dz', en: 'Safe Renting Guide with Tajeer Dz' }, category: 'Marketplace', status: 'published', views: 8700 },
  { id: 'post-3', title: { ar: 'كيف تجذب مستثمرين لمشروعك؟', en: 'How to Attract Investors to Your Startup' }, category: 'Investment', status: 'draft', views: 0 }
];

export const COUPONS = [
  { code: 'DMH-FIRST', discount: '15%', uses: 128, limit: 500, active: true },
  { code: 'STUDENT-DZ', discount: '25%', uses: 42, limit: 200, active: true },
  { code: 'TAJEER-VIP', discount: '10,000 DZD', uses: 19, limit: 100, active: true }
];

export const AFFILIATE_STATS = [
  { code: 'CREATOR-01', owner: 'Amina Creator', clicks: 4200, conversions: 126, earned: 186000 },
  { code: 'DEV-RIAD', owner: 'Riad Academy', clicks: 2800, conversions: 77, earned: 124000 },
  { code: 'INVEST-KARIM', owner: 'Karim Investor', clicks: 1650, conversions: 31, earned: 98000 }
];

export const API_ENDPOINTS = [
  { method: 'GET', path: '/api/services', scope: 'services:read', status: 'ready' },
  { method: 'POST', path: '/api/orders', scope: 'orders:write', status: 'ready' },
  { method: 'POST', path: '/api/ai/analyze', scope: 'ai:write', status: 'ready' },
  { method: 'GET', path: '/api/investments', scope: 'investments:read', status: 'ready' }
];

export const FRAUD_RULES = [
  { id: 'multi_failed_payment', name: { ar: 'محاولات دفع فاشلة متكررة', en: 'Multiple Failed Payments' }, risk: 72, action: 'review' },
  { id: 'fake_reviews', name: { ar: 'تقييمات مشبوهة', en: 'Suspicious Reviews' }, risk: 64, action: 'hide' },
  { id: 'deposit_abuse', name: { ar: 'محاولة تلاعب بالضمان', en: 'Deposit Abuse Pattern' }, risk: 81, action: 'block' },
  { id: 'provider_spam', name: { ar: 'نشر خدمات مكررة', en: 'Provider Spam Listings' }, risk: 58, action: 'limit' }
];

export const MOBILE_APP_MODULES = [
  { id: 'auth', label: { ar: 'تسجيل الدخول', en: 'Authentication' }, progress: 100 },
  { id: 'marketplace', label: { ar: 'المتجر', en: 'Marketplace' }, progress: 85 },
  { id: 'chat', label: { ar: 'الدردشة', en: 'Realtime Chat' }, progress: 75 },
  { id: 'push', label: { ar: 'الإشعارات', en: 'Push Notifications' }, progress: 68 },
  { id: 'wallet', label: { ar: 'المحفظة', en: 'Wallet' }, progress: 45 }
];