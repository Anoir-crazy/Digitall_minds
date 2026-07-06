export interface DbTable {
  name: string;
  purpose: { ar: string; en: string };
  columns: string[];
  relations: string[];
}

export const DB_TABLES: DbTable[] = [
  {
    name: 'platform_settings',
    purpose: { ar: 'إعدادات المنصة العامة، الهوية، الصور الرئيسية، وحالة الأقسام', en: 'Global platform settings, branding, hero images, and section visibility' },
    columns: ['id', 'platform_name', 'store_name', 'logo_url', 'hero_image_url', 'primary_color', 'maintenance_mode', 'created_at'],
    relations: ['Used by all frontend sections']
  },
  {
    name: 'users',
    purpose: { ar: 'حسابات المستخدمين، العملاء، المستثمرين، والمديرين', en: 'Users, clients, investors, and admins' },
    columns: ['id', 'full_name', 'email', 'phone', 'role', 'wilaya', 'kyc_status', 'avatar_url', 'created_at'],
    relations: ['orders.user_id', 'service_requests.user_id', 'investments.user_id']
  },
  {
    name: 'hubs',
    purpose: { ar: 'الأقسام الرئيسية: الإبداع، التقنية، الاستثمار، التعليم', en: 'Main hubs: creative, tech, business, learning' },
    columns: ['id', 'slug', 'title_ar', 'title_en', 'description_ar', 'description_en', 'is_active', 'sort_order'],
    relations: ['services.hub_id', 'courses.hub_id']
  },
  {
    name: 'services',
    purpose: { ar: 'الخدمات الرقمية والإبداعية والتقنية مع صورها وأسعارها', en: 'Digital, creative, and tech services with images and prices' },
    columns: ['id', 'hub_id', 'title_ar', 'title_en', 'description_ar', 'description_en', 'image_url', 'price_dzd', 'status', 'created_at'],
    relations: ['hubs.id', 'service_requests.service_id']
  },
  {
    name: 'marketplace_products',
    purpose: { ar: 'منتجات متجر Tajeer Dz التابع للمنصة', en: 'Products of Tajeer Dz, the official platform store' },
    columns: ['id', 'seller_id', 'title_ar', 'title_en', 'category', 'images', 'rent_price_day', 'buy_price', 'deposit', 'wilaya', 'status'],
    relations: ['users.id as seller_id', 'orders.product_id']
  },
  {
    name: 'orders',
    purpose: { ar: 'طلبات التأجير والشراء والفواتير والضمان المالي', en: 'Rental/buy orders, invoices, and security deposits' },
    columns: ['id', 'user_id', 'product_id', 'type', 'days', 'total_amount', 'deposit_amount', 'payment_status', 'delivery_status'],
    relations: ['users.id', 'marketplace_products.id', 'contracts.order_id']
  },
  {
    name: 'investment_projects',
    purpose: { ar: 'المشاريع الناشئة المعروضة للاستثمار', en: 'Startup projects listed for investment' },
    columns: ['id', 'founder_id', 'title_ar', 'title_en', 'target_amount', 'raised_amount', 'equity', 'pitch_deck_url', 'approval_status'],
    relations: ['users.id as founder_id', 'investments.project_id']
  },
  {
    name: 'investments',
    purpose: { ar: 'ربط المستثمرين بالمشاريع وتسجيل المبالغ والحصص', en: 'Investor-project matching, amounts, and equity records' },
    columns: ['id', 'user_id', 'project_id', 'amount_dzd', 'equity_percent', 'status', 'created_at'],
    relations: ['users.id', 'investment_projects.id']
  },
  {
    name: 'courses',
    purpose: { ar: 'الدورات التكوينية والماستر كلاس', en: 'Training courses and masterclasses' },
    columns: ['id', 'hub_id', 'instructor_id', 'title_ar', 'title_en', 'image_url', 'price_dzd', 'duration_hours', 'status'],
    relations: ['hubs.id', 'users.id as instructor_id', 'course_enrollments.course_id']
  },
  {
    name: 'ai_logs',
    purpose: { ar: 'سجل طلبات الذكاء الاصطناعي وتحليلات التوجيه والاقتراحات', en: 'AI prompts, routing analysis, and generated recommendations' },
    columns: ['id', 'user_id', 'prompt', 'intent', 'recommended_hub', 'confidence_score', 'created_at'],
    relations: ['users.id']
  },
  {
    name: 'contracts',
    purpose: { ar: 'العقود الرقمية والفواتير القانونية المرتبطة بالطلبات', en: 'Digital contracts and legal invoices linked to orders' },
    columns: ['id', 'order_id', 'contract_number', 'pdf_url', 'signed_by_client', 'signed_by_provider', 'created_at'],
    relations: ['orders.id']
  },
  {
    name: 'service_requests',
    purpose: { ar: 'طلبات الخدمات الإبداعية والتقنية مع مراحل التنفيذ', en: 'Creative and tech service requests with delivery workflow' },
    columns: ['id', 'user_id', 'service_id', 'brief', 'budget_dzd', 'deadline', 'status', 'attachments', 'created_at'],
    relations: ['users.id', 'services.id']
  },
  {
    name: 'course_enrollments',
    purpose: { ar: 'تسجيلات المستخدمين في الدورات ومتابعة التقدم', en: 'Course enrollments and learning progress' },
    columns: ['id', 'user_id', 'course_id', 'progress_percent', 'certificate_url', 'status', 'created_at'],
    relations: ['users.id', 'courses.id']
  },
  {
    name: 'payments',
    purpose: { ar: 'المدفوعات، العمولات، الضمانات والاسترجاعات', en: 'Payments, commissions, deposits, and refunds' },
    columns: ['id', 'order_id', 'method', 'amount_dzd', 'platform_fee', 'escrow_status', 'transaction_ref', 'status', 'created_at'],
    relations: ['orders.id']
  },
  {
    name: 'reviews',
    purpose: { ar: 'تقييمات الخدمات والمنتجات ومقدمي الخدمات', en: 'Reviews for services, products, and providers' },
    columns: ['id', 'user_id', 'target_type', 'target_id', 'rating', 'comment', 'status', 'created_at'],
    relations: ['users.id']
  },
  {
    name: 'notifications',
    purpose: { ar: 'إشعارات المستخدمين داخل المنصة', en: 'In-app user notifications' },
    columns: ['id', 'user_id', 'title', 'body', 'type', 'read_at', 'created_at'],
    relations: ['users.id']
  },
  {
    name: 'support_tickets',
    purpose: { ar: 'تذاكر الدعم والشكاوى والنزاعات', en: 'Support tickets, complaints, and disputes' },
    columns: ['id', 'user_id', 'order_id', 'subject', 'priority', 'status', 'assigned_to', 'created_at'],
    relations: ['users.id', 'orders.id']
  },
  {
    name: 'blog_posts',
    purpose: { ar: 'المدونة وSEO والمحتوى التسويقي', en: 'Blog, SEO, and marketing content' },
    columns: ['id', 'author_id', 'slug', 'title_ar', 'title_en', 'excerpt_ar', 'excerpt_en', 'cover_url', 'seo_keywords', 'status'],
    relations: ['users.id as author_id']
  },
  {
    name: 'coupons',
    purpose: { ar: 'أكواد الخصم والعروض التسويقية', en: 'Coupons and promotional offers' },
    columns: ['id', 'code', 'discount_type', 'discount_value', 'max_uses', 'used_count', 'expires_at', 'is_active'],
    relations: ['orders.coupon_id optional']
  },
  {
    name: 'affiliate_links',
    purpose: { ar: 'نظام التسويق بالعمولة', en: 'Affiliate marketing system' },
    columns: ['id', 'user_id', 'code', 'commission_rate', 'clicks', 'conversions', 'earned_dzd'],
    relations: ['users.id']
  },
  {
    name: 'api_keys',
    purpose: { ar: 'مفاتيح API للتكاملات الخارجية', en: 'API keys for external integrations' },
    columns: ['id', 'owner_id', 'name', 'key_hash', 'scopes', 'last_used_at', 'revoked_at'],
    relations: ['users.id as owner_id']
  },
  {
    name: 'fraud_events',
    purpose: { ar: 'كشف الاحتيال والنشاطات المشبوهة', en: 'Fraud detection and suspicious activity events' },
    columns: ['id', 'user_id', 'event_type', 'risk_score', 'details', 'review_status', 'created_at'],
    relations: ['users.id']
  }
];

export const PRODUCTION_SQL = `
create extension if not exists "uuid-ossp";

create table platform_settings (
  id uuid primary key default uuid_generate_v4(),
  platform_name text not null default 'Digital Mind Hub',
  store_name text not null default 'Tajeer Dz',
  logo_url text,
  hero_image_url text,
  primary_color text default '#7c3aed',
  maintenance_mode boolean default false,
  created_at timestamptz default now()
);

create table users (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  email text unique not null,
  phone text,
  role text check (role in ('client','provider','investor','instructor','admin','super_admin')) default 'client',
  wilaya text,
  kyc_status text check (kyc_status in ('pending','verified','rejected')) default 'pending',
  avatar_url text,
  created_at timestamptz default now()
);

create table hubs (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  title_ar text not null,
  title_en text not null,
  description_ar text,
  description_en text,
  is_active boolean default true,
  sort_order int default 0
);

create table services (
  id uuid primary key default uuid_generate_v4(),
  hub_id uuid references hubs(id) on delete cascade,
  title_ar text not null,
  title_en text not null,
  description_ar text,
  description_en text,
  image_url text,
  price_dzd numeric(14,2) default 0,
  status text check (status in ('draft','published','archived')) default 'published',
  created_at timestamptz default now()
);

create table marketplace_products (
  id uuid primary key default uuid_generate_v4(),
  seller_id uuid references users(id),
  title_ar text not null,
  title_en text not null,
  category text not null,
  images jsonb default '[]'::jsonb,
  rent_price_day numeric(14,2),
  buy_price numeric(14,2),
  deposit numeric(14,2) default 0,
  wilaya text,
  status text check (status in ('draft','published','archived')) default 'published'
);

create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  product_id uuid references marketplace_products(id),
  type text check (type in ('rent','buy','service','course')) not null,
  days int default 1,
  total_amount numeric(14,2) not null,
  deposit_amount numeric(14,2) default 0,
  payment_status text check (payment_status in ('pending','paid','failed','refunded')) default 'pending',
  delivery_status text check (delivery_status in ('pending','confirmed','delivered','returned','cancelled')) default 'pending',
  created_at timestamptz default now()
);

create table investment_projects (
  id uuid primary key default uuid_generate_v4(),
  founder_id uuid references users(id),
  title_ar text not null,
  title_en text not null,
  target_amount numeric(14,2) not null,
  raised_amount numeric(14,2) default 0,
  equity text,
  pitch_deck_url text,
  approval_status text check (approval_status in ('pending','approved','rejected')) default 'pending'
);

create table investments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  project_id uuid references investment_projects(id),
  amount_dzd numeric(14,2) not null,
  equity_percent numeric(5,2),
  status text check (status in ('pending','confirmed','cancelled')) default 'pending',
  created_at timestamptz default now()
);

create table courses (
  id uuid primary key default uuid_generate_v4(),
  hub_id uuid references hubs(id),
  instructor_id uuid references users(id),
  title_ar text not null,
  title_en text not null,
  image_url text,
  price_dzd numeric(14,2) default 0,
  duration_hours int default 0,
  status text check (status in ('draft','published','archived')) default 'published'
);

create table ai_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  prompt text not null,
  intent text,
  recommended_hub text,
  confidence_score numeric(5,2),
  created_at timestamptz default now()
);

create table contracts (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id),
  contract_number text unique not null,
  pdf_url text,
  signed_by_client boolean default false,
  signed_by_provider boolean default false,
  created_at timestamptz default now()
);

create table service_requests (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  service_id uuid references services(id),
  brief text not null,
  budget_dzd numeric(14,2),
  deadline date,
  status text check (status in ('new','review','in_progress','waiting_client','delivered','completed','cancelled')) default 'new',
  attachments jsonb default '[]'::jsonb,
  created_at timestamptz default now()
);

create table course_enrollments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  course_id uuid references courses(id),
  progress_percent int default 0,
  certificate_url text,
  status text check (status in ('active','completed','cancelled')) default 'active',
  created_at timestamptz default now()
);

create table payments (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references orders(id),
  method text check (method in ('edahabia','cib','baridimob','cod','bank_transfer')),
  amount_dzd numeric(14,2) not null,
  platform_fee numeric(14,2) default 0,
  escrow_status text check (escrow_status in ('none','held','released','refunded','disputed')) default 'none',
  transaction_ref text,
  status text check (status in ('pending','paid','failed','refunded')) default 'pending',
  created_at timestamptz default now()
);

create table reviews (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  target_type text check (target_type in ('service','product','provider','course')),
  target_id uuid not null,
  rating int check (rating between 1 and 5),
  comment text,
  status text check (status in ('pending','published','hidden')) default 'published',
  created_at timestamptz default now()
);

create table notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  title text not null,
  body text,
  type text default 'info',
  read_at timestamptz,
  created_at timestamptz default now()
);

create table support_tickets (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  order_id uuid references orders(id),
  subject text not null,
  priority text check (priority in ('low','normal','high','urgent')) default 'normal',
  status text check (status in ('open','pending','resolved','closed')) default 'open',
  assigned_to uuid references users(id),
  created_at timestamptz default now()
);

create table blog_posts (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid references users(id),
  slug text unique not null,
  title_ar text not null,
  title_en text not null,
  excerpt_ar text,
  excerpt_en text,
  cover_url text,
  seo_keywords text[],
  status text check (status in ('draft','published','archived')) default 'draft'
);

create table coupons (
  id uuid primary key default uuid_generate_v4(),
  code text unique not null,
  discount_type text check (discount_type in ('percent','fixed')) not null,
  discount_value numeric(14,2) not null,
  max_uses int,
  used_count int default 0,
  expires_at timestamptz,
  is_active boolean default true
);

create table affiliate_links (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  code text unique not null,
  commission_rate numeric(5,2) default 5,
  clicks int default 0,
  conversions int default 0,
  earned_dzd numeric(14,2) default 0
);

create table api_keys (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references users(id),
  name text not null,
  key_hash text not null,
  scopes text[] default '{}',
  last_used_at timestamptz,
  revoked_at timestamptz
);

create table fraud_events (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id),
  event_type text not null,
  risk_score int check (risk_score between 0 and 100),
  details jsonb default '{}'::jsonb,
  review_status text check (review_status in ('new','reviewing','cleared','blocked')) default 'new',
  created_at timestamptz default now()
);
`;