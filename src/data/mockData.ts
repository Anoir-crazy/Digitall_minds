export interface Product {
  id: string;
  title: { ar: string; en: string };
  category: string;
  description: { ar: string; en: string };
  specs: { ar: string; en: string }[];
  pricePerDay?: number;
  pricePerWeek?: number;
  pricePerMonth?: number;
  buyPrice?: number;
  type: 'rent' | 'buy' | 'both';
  wilaya: string;
  wilayaName: { ar: string; en: string };
  images: string[];
  rating: number;
  reviewsCount: number;
  featured?: boolean;
  instantBooking?: boolean;
  securityDeposit: number;
  seller: {
    name: string;
    phone: string;
    avatar: string;
    badge: { ar: string; en: string };
    memberSince: string;
    verified: boolean;
  };
  reviews: {
    id: string;
    author: string;
    rating: number;
    date: string;
    text: { ar: string; en: string };
  }[];
}

export interface HubItem {
  id: string;
  hub: 'creative' | 'tech' | 'business' | 'learning';
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  icon: string;
  image: string;
  features: { ar: string; en: string }[];
  price?: number; // DZD
  duration?: { ar: string; en: string };
  rating: number;
  reviewsCount: number;
  instructorOrAgency?: {
    name: { ar: string; en: string };
    avatar: string;
    role: { ar: string; en: string };
  };
  tags: { ar: string; en: string }[];
}

export interface InvestmentProject {
  id: string;
  title: { ar: string; en: string };
  category: { ar: string; en: string };
  description: { ar: string; en: string };
  targetAmount: number; // DZD
  raisedAmount: number; // DZD
  investorsCount: number;
  equityOffered: string; // e.g. "15%"
  minInvestment: number; // DZD
  founder: {
    name: { ar: string; en: string };
    role: { ar: string; en: string };
    avatar: string;
    verified: boolean;
  };
  image: string;
  roiExpected: string; // e.g. "25% - 35%"
  pitchDeckUrl: string;
}

export interface Course {
  id: string;
  title: { ar: string; en: string };
  category: { ar: string; en: string };
  description: { ar: string; en: string };
  lessonsCount: number;
  durationHours: number;
  level: { ar: string; en: string };
  price: number; // 0 for free
  instructor: {
    name: { ar: string; en: string };
    bio: { ar: string; en: string };
    avatar: string;
  };
  image: string;
  rating: number;
  studentsCount: number;
}

export interface MysteryGuess {
  id: string;
  name: string;
  guess: string;
  date: string;
  status: 'pending' | 'correct' | 'incorrect';
}

export interface Wilaya {
  code: string;
  name: { ar: string; en: string };
}

export const WILAYAS: Wilaya[] = [
  { code: '16', name: { ar: 'الجزائر العاصمة', en: 'Algiers' } },
  { code: '31', name: { ar: 'وهران', en: 'Oran' } },
  { code: '25', name: { ar: 'قسنطينة', en: 'Constantine' } },
  { code: '23', name: { ar: 'عنابة', en: 'Annaba' } },
  { code: '09', name: { ar: 'البليدة', en: 'Blida' } },
  { code: '15', name: { ar: 'تيزي وزو', en: 'Tizi Ouzou' } },
  { code: '30', name: { ar: 'ورقلة', en: 'Ouargla' } },
  { code: '05', name: { ar: 'باتنة', en: 'Batna' } },
  { code: '13', name: { ar: 'تلمسان', en: 'Tlemcen' } },
  { code: '19', name: { ar: 'سطيف', en: 'Setif' } },
  { code: '47', name: { ar: 'غرداية', en: 'Ghardaia' } },
  { code: '35', name: { ar: 'بومرداس', en: 'Boumerdes' } },
];

export const CATEGORIES = [
  { id: 'vehicles', name: { ar: 'السيارات والمركبات', en: 'Vehicles & Cars' }, icon: 'Car', description: { ar: 'سيارات فاخرة، اقتصادية، ونقل', en: 'Luxury, economy, and transport vehicles' }, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80' },
  { id: 'real-estate', name: { ar: 'العقارات والمقرات', en: 'Real Estate & Venues' }, icon: 'Home', description: { ar: 'شقق فاخرة، فيلات، ومكاتب', en: 'Luxury apartments, villas, and offices' }, image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80' },
  { id: 'machinery', name: { ar: 'المعدات والأشغال', en: 'Machinery & Tools' }, icon: 'Wrench', description: { ar: 'معدات البناء، الحفر، والأدوات', en: 'Construction, drilling, and power tools' }, image: 'https://images.unsplash.com/photo-1541888946425-d0fcb156763a?auto=format&fit=crop&w=800&q=80' },
  { id: 'electronics', name: { ar: 'الإلكترونيات والتصوير', en: 'Electronics & Cameras' }, icon: 'Camera', description: { ar: 'كاميرات، طائرات درون، وأجهزة', en: 'Professional cameras, drones, and audio' }, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80' },
  { id: 'events', name: { ar: 'الأعراس والمناسبات', en: 'Weddings & Events' }, icon: 'Sparkles', description: { ar: 'خيام، إضاءة، وديكورات الحفلات', en: 'Royal tents, lighting, and event decor' }, image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80' },
  { id: 'camping', name: { ar: 'التخييم والمغامرات', en: 'Camping & Outdoor' }, icon: 'Tent', description: { ar: 'خيام، حقائب، ومعدات تسلق', en: 'Camping tents, gear, and backpacks' }, image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80' }
];

// 1. Creative & Media Hub Data
export const CREATIVE_SERVICES: HubItem[] = [
  {
    id: 'cr-1',
    hub: 'creative',
    title: { ar: 'باقة الهوية البصرية الشاملة (Branding Premium)', en: 'Premium Brand Identity Package' },
    subtitle: { ar: 'تصميم شعار احترافي، دليل هوية، وتصاميم السوشيال ميديا للشركات', en: 'Professional logo, brand guidelines, and social media kit' },
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: '3 نماذج شعارات احترافية مبتكرة', en: '3 innovative professional logo concepts' },
      { ar: 'دليل الهوية البصرية الكامل (Brand Guidelines)', en: 'Full brand guidelines document (PDF)' },
      { ar: '12 تصميم لمنصات التواصل الاجتماعي', en: '12 social media ready post designs' },
      { ar: 'تسليم الملفات المصدرية المفتوحة (AI, PSD, SVG)', en: 'Source files included (AI, PSD, SVG)' }
    ],
    price: 45000,
    duration: { ar: '5 أيام عمل', en: '5 working days' },
    rating: 4.9,
    reviewsCount: 38,
    instructorOrAgency: {
      name: { ar: 'وكالة ديزيه كرييتف', en: 'DZ Creative Studio' },
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'وكالة إبداعية معتمدة', en: 'Certified Creative Agency' }
    },
    tags: [{ ar: 'تصميم جرافيك', en: 'Graphic Design' }, { ar: 'هوية بصرية', en: 'Branding' }]
  },
  {
    id: 'cr-2',
    hub: 'creative',
    title: { ar: 'تصوير إعلاني سينمائي ومونتاج احترافي', en: 'Cinematic Commercial Video & Editing' },
    subtitle: { ar: 'فيديو إعلاني ترويجي بجودة 4K مخصص للمتاجر والمؤسسات', en: '4K promotional video for stores and enterprises' },
    icon: 'Clapperboard',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: 'تصوير بكاميرات سينمائية سوني FX3 ودرون', en: 'Shooting with Sony FX3 cinema line & Drones' },
      { ar: 'إضاءة احترافية وتوجيه الممثلين / المنتجات', en: 'Professional studio lighting & art direction' },
      { ar: 'مونتاج متقدم، تلوين سينمائي، ومؤثرات صوتية', en: 'Advanced editing, color grading & SFX' },
      { ar: 'نسخة لليوتيوب + نسختين للريلز والتيك توك', en: 'YT version + 2 Reels/TikTok short formats' }
    ],
    price: 85000,
    duration: { ar: '7 أيام عمل', en: '7 working days' },
    rating: 5.0,
    reviewsCount: 42,
    instructorOrAgency: {
      name: { ar: 'ستوديو طاسيلي للإنتاج', en: 'Tassili Production Studio' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'دار إنتاج مرخصة', en: 'Licensed Production House' }
    },
    tags: [{ ar: 'إنتاج مرئي', en: 'Video Production' }, { ar: 'مونتاج', en: 'Editing' }]
  },
  {
    id: 'cr-3',
    hub: 'creative',
    title: { ar: 'إدارة السوشيال ميديا والحملات الممولة (Meta & TikTok)', en: 'Social Media Management & Paid Ads' },
    subtitle: { ar: 'إدارة شهرية للصفحات، صناعة المحتوى، وإطلاق إعلانات مستهدفة', en: 'Monthly page management, content creation, and targeted ads' },
    icon: 'Megaphone',
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: 'نشر 20 منشور و 8 ريلز شهرياً', en: 'Publishing 20 posts and 8 Reels monthly' },
      { ar: 'إدارة الميزانية الإعلانية وتحسين الاستهداف (ROAS)', en: 'Ad budget management and target optimization' },
      { ar: 'تقرير شهري مفصل للأداء والوصول', en: 'Detailed monthly performance & reach report' }
    ],
    price: 60000,
    duration: { ar: 'شهر كامل (تجديد شهري)', en: '1 Month (Renewable)' },
    rating: 4.8,
    reviewsCount: 29,
    instructorOrAgency: {
      name: { ar: 'ميديا ماركتينغ ديزيه', en: 'Media Marketing DZ' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'خبير تسويق رقمي', en: 'Digital Marketing Expert' }
    },
    tags: [{ ar: 'تسويق رقمي', en: 'Digital Marketing' }, { ar: 'سوشيال ميديا', en: 'Social Media' }]
  }
];

// 2. Tech & Development Hub Data
export const TECH_SERVICES: HubItem[] = [
  {
    id: 'tc-1',
    hub: 'tech',
    title: { ar: 'تطوير متجر إلكتروني متقدم متكامل مع بريدي موب و Yassir', en: 'Advanced Ecommerce Store with BaridiMob & Yassir' },
    subtitle: { ar: 'متجر فائق السرعة مبني بـ React & Node.js مع إدارة المخزون وتتبع الطلبات', en: 'Lightning-fast React & Node.js store with inventory & order tracking' },
    icon: 'Globe',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: 'تصميم زجاجي عصري متجاوب 100% مع الهواتف', en: 'Modern glassmorphism UI 100% mobile responsive' },
      { ar: 'ربط مباشر مع بوابة SATIM وبريدي موب و Yassir Express', en: 'Direct SATIM, BaridiMob & Yassir Express integration' },
      { ar: 'لوحة تحكم إدارية كاملة لإدارة الطلبات والمبيعات', en: 'Full admin dashboard for orders & analytics' },
      { ar: 'استضافة سحابية مجانية لمدة عام مع شهادة SSL', en: '1 Year free cloud hosting with SSL certificate' }
    ],
    price: 180000,
    duration: { ar: '14 يوم عمل', en: '14 working days' },
    rating: 5.0,
    reviewsCount: 65,
    instructorOrAgency: {
      name: { ar: 'تيك ديزيه سوليوشنز', en: 'Tech DZ Solutions' },
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'شركة تطوير برمجيات', en: 'Software Development Firm' }
    },
    tags: [{ ar: 'تطوير ويب', en: 'Web Dev' }, { ar: 'متجر إلكتروني', en: 'Ecommerce' }]
  },
  {
    id: 'tc-2',
    hub: 'tech',
    title: { ar: 'تطبيق هاتف ذكي احترافي (iOS & Android - Flutter)', en: 'Professional Mobile App (iOS & Android - Flutter)' },
    subtitle: { ar: 'تطبيق هجين سريع ومستقر مع إشعارات حية ولوحة تحكم متقدمة', en: 'Fast, stable cross-platform app with push notifications & dashboard' },
    icon: 'Smartphone',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: 'مبني بتقنية Flutter الأحدث للأداء العالي', en: 'Built with latest Flutter for high performance' },
      { ar: 'إشعارات لحظية (Push Notifications) ودردشة حية', en: 'Realtime push notifications & in-app chat' },
      { ar: 'النشر على متجري Google Play و Apple App Store', en: 'Publishing on Google Play & Apple App Store' }
    ],
    price: 290000,
    duration: { ar: '25 يوم عمل', en: '25 working days' },
    rating: 4.9,
    reviewsCount: 34,
    instructorOrAgency: {
      name: { ar: 'نور الدين ق.', en: 'Noureddine K.' },
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'مهندس تطبيقات أول', en: 'Senior Mobile Engineer' }
    },
    tags: [{ ar: 'تطبيق هاتف', en: 'Mobile App' }, { ar: 'Flutter', en: 'Flutter' }]
  },
  {
    id: 'tc-3',
    hub: 'tech',
    title: { ar: 'نظام إدارة موارد المؤسسات السحابي (Cloud ERP & CRM)', en: 'Cloud Enterprise Resource Planning (ERP & CRM)' },
    subtitle: { ar: 'رقمنة كاملة لإدارة الفواتير، الموظفين، المخزون، والعملاء', en: 'Full digitalization of invoicing, HR, inventory, and CRM' },
    icon: 'Database',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    features: [
      { ar: 'متوافق مع القوانين الضريبية والمحاسبية الجزائرية', en: 'Compliant with Algerian tax & accounting laws' },
      { ar: 'تعدد المستخدمين مع صلاحيات وصول مخصصة', en: 'Multi-user access with role-based permissions' },
      { ar: 'دعم فني وتدريب للموظفين لمدة 3 أشهر مجاناً', en: 'Free support and staff onboarding for 3 months' }
    ],
    price: 450000,
    duration: { ar: '30 يوم عمل', en: '30 working days' },
    rating: 5.0,
    reviewsCount: 19,
    instructorOrAgency: {
      name: { ar: 'سيستمز كورب ديزيه', en: 'Systems Corp DZ' },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      role: { ar: 'خبير أنظمة مؤسسات', en: 'Enterprise Systems Architect' }
    },
    tags: [{ ar: 'ERP / CRM', en: 'ERP / CRM' }, { ar: 'أنظمة سحابية', en: 'SaaS Systems' }]
  }
];

// 3. Business & Growth Hub (Investment Projects & Growth)
export const INVESTMENT_PROJECTS: InvestmentProject[] = [
  {
    id: 'inv-1',
    title: { ar: 'منصة شحن وتوصيل ذكية بالذكاء الاصطناعي (LogiTech DZ)', en: 'AI Smart Logistics & Delivery Platform (LogiTech DZ)' },
    category: { ar: 'تكنولوجيا النقل واللوجستيات', en: 'Logistics & Transportation Tech' },
    description: {
      ar: 'منصة لوجستية تربط أصحاب المتاجر الإلكترونية بسائقي التوصيل المستقلين في 58 ولاية باستخدام خوارزميات ذكية لتحسين خطوط السير وتقليل التكاليف بنسبة 40%.',
      en: 'Logistics platform connecting ecommerce stores with freelance drivers across 58 wilayas using AI algorithms to optimize routes and reduce costs by 40%.'
    },
    targetAmount: 15000000, // 15M DZD
    raisedAmount: 9500000, // 9.5M DZD
    investorsCount: 14,
    equityOffered: '20%',
    minInvestment: 500000, // 500K DZD
    founder: {
      name: { ar: 'يوسف بن علي', en: 'Youssef Benali' },
      role: { ar: 'رئيس تنفيذي ومؤسس', en: 'CEO & Founder' },
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      verified: true
    },
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    roiExpected: '35% - 45% سنوياً',
    pitchDeckUrl: '#'
  },
  {
    id: 'inv-2',
    title: { ar: 'مزارع ذكية مائية مستدامة (AgriTech Oasis)', en: 'Sustainable Hydroponic Smart Farms (AgriTech Oasis)' },
    category: { ar: 'الزراعة التكنولوجية المستدامة', en: 'AgriTech & Sustainability' },
    description: {
      ar: 'مشروع زراعة مائية حديثة في الصحراء الجزائرية يوفر 90% من استهلاك المياه وينتج خضروات عضوية على مدار العام بجودة تصديرية عالية.',
      en: 'Modern hydroponic farming project in the Algerian Sahara saving 90% of water and producing export-quality organic vegetables year-round.'
    },
    targetAmount: 25000000, // 25M DZD
    raisedAmount: 18000000, // 18M DZD
    investorsCount: 22,
    equityOffered: '25%',
    minInvestment: 1000000, // 1M DZD
    founder: {
      name: { ar: 'د. ليلى منصوري', en: 'Dr. Leyla Mansouri' },
      role: { ar: 'دكتوراه في الهندسة الزراعية', en: 'PhD in Agri-Engineering' },
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      verified: true
    },
    image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=800&q=80',
    roiExpected: '28% - 38% سنوياً',
    pitchDeckUrl: '#'
  },
  {
    id: 'inv-3',
    title: { ar: 'منصة سحابية للتعليم الطبي عن بعد (MedEd DZ)', en: 'Cloud Medical eLearning Platform (MedEd DZ)' },
    category: { ar: 'تكنولوجيا الصحة والتعليم', en: 'EdTech & HealthTech' },
    description: {
      ar: 'منصة تدريب تفاعلية للأطباء وطلبة الطب في الجزائر تحتوي على محاكاة واقع افتراضي للعمليات الجراحية ومكتبة ضخمة من الحالات السريرية.',
      en: 'Interactive training platform for doctors and medical students in Algeria featuring VR surgery simulations and clinical case libraries.'
    },
    targetAmount: 10000000,
    raisedAmount: 4200000,
    investorsCount: 8,
    equityOffered: '15%',
    minInvestment: 500000,
    founder: {
      name: { ar: 'طارق غيلاس', en: 'Tarek Ghilas' },
      role: { ar: 'جراح ومطور برمجيات', en: 'Surgeon & Tech Lead' },
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      verified: true
    },
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    roiExpected: '40% - 50% سنوياً',
    pitchDeckUrl: '#'
  }
];

// 4. Learning & Community Hub Data
export const COURSES_DATA: Course[] = [
  {
    id: 'edu-1',
    title: { ar: 'دورة البرمجة الشاملة والتطوير السحابي (Full-Stack Bootcamp)', en: 'Full-Stack Web Dev & Cloud Bootcamp' },
    category: { ar: 'البرمجة والتطوير', en: 'Software Engineering' },
    description: {
      ar: 'معسكر تدريبي مكثف من الصفر للاحتراف في React 19, TypeScript, Node.js وقواعد البيانات مع بناء 5 مشاريع حقيقية وشهادة معتمدة.',
      en: 'Intensive zero-to-hero bootcamp in React 19, TS, Node.js with 5 real-world capstone projects and certified diploma.'
    },
    lessonsCount: 84,
    durationHours: 120,
    level: { ar: 'من المبتدئ إلى المتقدم', en: 'Beginner to Advanced' },
    price: 35000,
    instructor: {
      name: { ar: 'أ. رياض بوعبد الله', en: 'Prof. Riad Bouabdallah' },
      bio: { ar: 'كبير مهندسين سابق في شركات عالمية', en: 'Former Senior Architect at Big Tech' },
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
    },
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    studentsCount: 340
  },
  {
    id: 'edu-2',
    title: { ar: 'ماستر كلاس التجارة الإلكترونية والتسويق الرقمي', en: 'Ecommerce & Digital Marketing Masterclass' },
    category: { ar: 'التجارة والتسويق', en: 'Ecommerce & Marketing' },
    description: {
      ar: 'تعلم أسرار إطلاق المتاجر الإلكترونية، اختيار المنتجات الرابحة في الجزائر، إطلاق الحملات الإعلانية الناجحة، وإدارة التوصيل.',
      en: 'Learn secrets of launching online stores, winning products in Algeria, paid ads optimization, and logistics management.'
    },
    lessonsCount: 52,
    durationHours: 65,
    level: { ar: 'متوسط', en: 'Intermediate' },
    price: 25000,
    instructor: {
      name: { ar: 'سمير دراجي', en: 'Samir Derradji' },
      bio: { ar: 'مؤسس 3 متاجر إلكترونية رائدة', en: 'Founder of 3 leading ecommerce brands' },
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
    },
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    studentsCount: 512
  },
  {
    id: 'edu-3',
    title: { ar: 'صناعة المحتوى والمونتاج السينمائي بالذكاء الاصطناعي', en: 'AI-Powered Content Creation & Video Editing' },
    category: { ar: 'الإعلام والذكاء الاصطناعي', en: 'Media & Artificial Intelligence' },
    description: {
      ar: 'كيفية استخدام أحدث أدوات الذكاء الاصطناعي في كتابة السكريبتات، توليد الصور والفيديوهات، المونتاج السريع بـ CapCut و Premiere Pro.',
      en: 'Mastering AI tools for scriptwriting, image/video generation, and rapid editing with CapCut & Premiere Pro.'
    },
    lessonsCount: 40,
    durationHours: 45,
    level: { ar: 'جميع المستويات', en: 'All Levels' },
    price: 18000,
    instructor: {
      name: { ar: 'سارة شريف', en: 'Sarah Cherif' },
      bio: { ar: 'صانعة محتوى ومخرجة إبداعية', en: 'Content Creator & Creative Director' },
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    studentsCount: 280
  }
];

// 5. Marketplace Products (Tajeer Dz Store - official store of Digital Mind Hub)
export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    title: { ar: 'سيارة مرسيدس بنز جي كلاس 2024', en: 'Mercedes-Benz G-Class 2024' },
    category: 'vehicles',
    description: { 
      ar: 'سيارة مرسيدس جي كلاس الفاخرة للإيجار اليومي أو الشهري. مثالية لحفلات الزفاف، رجال الأعمال، والمناسبات الخاصة. مجهزة بكامل الإضافات وتأمين شامل.', 
      en: 'Luxury Mercedes G-Class for daily or monthly rent. Perfect for weddings, VIP business trips, and special occasions. Fully loaded with premium insurance.' 
    },
    specs: [
      { ar: 'المحرك: V8 بي توربو 585 حصان', en: 'Engine: V8 Biturbo 585 HP' },
      { ar: 'ناقل الحركة: أوتوماتيكي 9 سرعات', en: 'Transmission: 9-Speed Automatic' },
      { ar: 'المقاعد: 5 مقاعد جلدية فاخرة', en: 'Seats: 5 Premium Leather Seats' }
    ],
    pricePerDay: 45000,
    pricePerWeek: 290000,
    pricePerMonth: 1100000,
    buyPrice: 32000000,
    type: 'both',
    wilaya: '16',
    wilayaName: { ar: 'الجزائر العاصمة', en: 'Algiers' },
    images: [
      'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
    ],
    rating: 4.9,
    reviewsCount: 38,
    featured: true,
    instantBooking: true,
    securityDeposit: 100000,
    seller: {
      name: 'كريم ديزيه موتورز',
      phone: '+213 555 12 34 56',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      badge: { ar: 'مؤجر ذهبي معتمد', en: 'Certified Gold Lessor' },
      memberSince: '2021',
      verified: true
    },
    reviews: [
      {
        id: 'rev-1',
        author: 'أحمد ب.',
        rating: 5,
        date: '2025-02-10',
        text: { ar: 'خدمة خرافية والسيارة في قمة النظافة والفخامة.', en: 'Amazing service and the car is pristine.' }
      }
    ]
  },
  {
    id: 'prod-2',
    title: { ar: 'فيلا فاخرة بمسبح وإطلالة بحرية', en: 'Luxury Villa with Pool & Sea View' },
    category: 'real-estate',
    description: { 
      ar: 'فيلا عصرية في عين الترك بوهران مع مسبح خاص وحديقة واسعة وإطلالة بانورامية على البحر الأبيض المتوسط. مجهزة بإنترنت عالي السرعة وتكييف مركزي.', 
      en: 'Modern villa in Ain El Turk, Oran with a private pool, spacious garden, and panoramic views of the Mediterranean.' 
    },
    specs: [
      { ar: 'الغرف: 5 غرف نوم ماستر', en: 'Rooms: 5 Master Bedrooms' },
      { ar: 'المساحة: 450 متر مربع', en: 'Area: 450 sq meters' },
      { ar: 'المرافق: مسبح خاص، شواء، كراج', en: 'Amenities: Private pool, BBQ, garage' }
    ],
    pricePerDay: 35000,
    pricePerWeek: 220000,
    pricePerMonth: 800000,
    type: 'rent',
    wilaya: '31',
    wilayaName: { ar: 'وهران', en: 'Oran' },
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80'
    ],
    rating: 4.8,
    reviewsCount: 24,
    featured: true,
    instantBooking: true,
    securityDeposit: 50000,
    seller: {
      name: 'مؤسسة الأندلس للعقارات',
      phone: '+213 661 98 76 54',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      badge: { ar: 'وكالة عقارية معتمدة', en: 'Certified Real Estate Agency' },
      memberSince: '2019',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-3',
    title: { ar: 'كاميرا سينمائية Sony FX3 مع عدسة 24-70mm', en: 'Sony FX3 Cinema Camera + 24-70mm Lens' },
    category: 'electronics',
    description: { 
      ar: 'كاميرا سوني السينمائية الشهيرة FX3 مع عدسة جي ماستر الاحترافية. مثالية لصناع المحتوى، مخرجي الإعلانات، وتصوير الفيديو الموسيقي بدقة 4K 120fps.', 
      en: 'The renowned Sony FX3 Cinema Line camera with G-Master professional lens. Perfect for content creators and ad directors.' 
    },
    specs: [
      { ar: 'الدقة: 4K 120p / FHD 240p', en: 'Resolution: 4K 120p / FHD 240p' },
      { ar: 'المستشعر: الإطار الكامل Full Frame', en: 'Sensor: Full Frame CMOS' }
    ],
    pricePerDay: 8500,
    pricePerWeek: 50000,
    buyPrice: 650000,
    type: 'both',
    wilaya: '16',
    wilayaName: { ar: 'الجزائر العاصمة', en: 'Algiers' },
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80'
    ],
    rating: 4.9,
    reviewsCount: 45,
    featured: true,
    instantBooking: true,
    securityDeposit: 30000,
    seller: {
      name: 'ديزيه كاميرا رنتال',
      phone: '+213 550 11 22 33',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      badge: { ar: 'شريك تقني موثوق', en: 'Trusted Tech Partner' },
      memberSince: '2022',
      verified: true
    },
    reviews: []
  },
  {
    id: 'prod-4',
    title: { ar: 'حفارة هيدروليكية CAT 320D للأشغال الكبرى', en: 'CAT 320D Hydraulic Excavator' },
    category: 'machinery',
    description: { 
      ar: 'حفارة كاتربيلر 320D بحالة ممتازة للإيجار مع أو بدون سائق. مخصصة لأعمال الحفر العميقة، شق الطرق، وتجهيز الأراضي.', 
      en: 'Caterpillar 320D excavator in excellent condition for rent with or without operator.' 
    },
    specs: [
      { ar: 'قوة المحرك: 140 حصان', en: 'Engine Power: 140 HP' },
      { ar: 'الوزن التشغيلي: 21.5 طن', en: 'Operating Weight: 21.5 Tons' }
    ],
    pricePerDay: 28000,
    pricePerWeek: 180000,
    type: 'rent',
    wilaya: '09',
    wilayaName: { ar: 'البليدة', en: 'Blida' },
    images: [
      'https://images.unsplash.com/photo-1541888946425-d0fcb156763a?auto=format&fit=crop&w=1200&q=80'
    ],
    rating: 4.8,
    reviewsCount: 15,
    featured: false,
    instantBooking: false,
    securityDeposit: 150000,
    seller: {
      name: 'شركة متيجة للأشغال العمومية',
      phone: '+213 770 55 44 33',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      badge: { ar: 'شركة كبرى معتمدة', en: 'Certified Major Enterprise' },
      memberSince: '2018',
      verified: true
    },
    reviews: []
  }
];

// FAQs Data
export const FAQS = [
  {
    q: { ar: 'ما هي منصة Digital Mind Hub؟ وما علاقة متجر Tajeer Dz بها؟', en: 'What is Digital Mind Hub and how is Tajeer Dz connected to it?' },
    a: { 
      ar: 'Digital Mind Hub هي المنصة الأم الأولى من نوعها في الجزائر بمستوى شركة ناشئة متكاملة، تجمع بين الإبداع والإعلام، التطوير التقني، الأعمال والاستثمار، التعليم والمجتمع. أما Tajeer Dz فهو المتجر الرسمي التابع للمنصة والمخصص للتأجير والبيع والخدمات الرقمية.', 
      en: 'Digital Mind Hub is Algeria’s first startup-level parent platform uniting Creative & Media, Tech & Dev, Business & Investment, and Learning & Community. Tajeer Dz is its official store dedicated to renting, buying, and digital services.' 
    }
  },
  {
    q: { ar: 'كيف تعمل ميزة ربط المستثمرين بالمشاريع (AI Matching System)؟', en: 'How does the AI Matching System for investors work?' },
    a: { 
      ar: 'يقوم الذكاء الاصطناعي بتحليل الملف التعريفي للمستثمر (الميزانية المتاحة، القطاعات المفضلة، مستوى المخاطرة) ومقارنتها بالمشاريع الناشئة المدرجة في المنصة لتقديم أفضل التوصيات الاستثمارية وتسهيل عقد الشراكات.', 
      en: 'The AI analyzes the investor profile (budget, preferred sectors, risk level) and matches it with listed startups to provide top investment recommendations and facilitate partnerships.' 
    }
  },
  {
    q: { ar: 'ما هو القسم المجهول (Mystery Section) وكيف أحصل على الخدمة المجانية؟', en: 'What is the Mystery Section and how to get the free service?' },
    a: { 
      ar: 'هو قسم تفاعلي غامض أعددناه خصيصاً للجنة المناقشة والجمهور! يمكنكم تقديم تخميناتكم حول التوسع القادم للمنصة. صاحب التوقع الصحيح سيحصل على خدمة برمجية أو إبداعية أو إعلانية مجانية بالكامل 100%!', 
      en: 'It is a gamified mystery section designed for the defense jury and audience! You can submit guesses for our next expansion. The correct guesser wins a 100% free premium tech or creative service!' 
    }
  },
  {
    q: { ar: 'هل يمكنني إدارة مشروعي ومتابعة طلباتي من مكان واحد؟', en: 'Can I manage my projects and orders from one place?' },
    a: { 
      ar: 'نعم! تتيح لوحة تحكم المستخدم (User Dashboard) متابعة طلبات الشراء، الخدمات التقنية المطلوبة، الدورات التعليمية المسجل بها، واستثماراتك المالية في صفحة واحدة بكل وضوح وأمان.', 
      en: 'Yes! The User Dashboard allows you to track your orders, requested tech services, enrolled courses, and financial investments all in one secure place.' 
    }
  }
];

// Testimonials Data
export const TESTIMONIALS = [
  {
    id: '1',
    name: { ar: 'أحمد زغواني', en: 'Ahmed Zeghouani' },
    role: { ar: 'مستثمر ورائد أعمال', en: 'Investor & Entrepreneur' },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    text: { 
      ar: 'منصة Digital Mind Hub غيرت قواعد اللعبة في الجزائر. استثمرت في مشروع LogiTech عبر المنصة وطلبت تطبيقاً لشركتي في نفس الوقت، بينما وفر لنا متجر Tajeer Dz المعدات اللازمة بسرعة.', 
      en: 'Digital Mind Hub changed the game in Algeria. I invested in LogiTech through the platform and ordered an app for my company, while Tajeer Dz provided the equipment we needed quickly.' 
    },
    rating: 5
  },
  {
    id: '2',
    name: { ar: 'مريم بن يلس', en: 'Meriem Benyelles' },
    role: { ar: 'مؤسسة علامة أزياء', en: 'Fashion Brand Founder' },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    text: { 
      ar: 'حصلنا على باقة الهوية البصرية وتصوير الفيديو السينمائي من مركز الإبداع. النتيجة كانت مبهرة وساعدت مبيعاتنا على القفز بنسبة 300%.', 
      en: 'We got the branding package and cinematic video from the Creative Hub. The result was stunning and boosted our sales by 300%.' 
    },
    rating: 5
  },
  {
    id: '3',
    name: { ar: 'ياسين ب.', en: 'Yacine B.' },
    role: { ar: 'طالب في الماستر كلاس', en: 'Masterclass Student' },
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    text: { 
      ar: 'الدورات التعليمية في المنصة من أعلى طراز. المدربون خبراء حقيقيون وميزة المساعد الذكي ساعدتني في إنجاز التمارين بكل سهولة.', 
      en: 'The platform courses are top-tier. Instructors are real experts and the AI assistant helped me complete assignments with ease.' 
    },
    rating: 5
  }
];

// Initial Mystery Guesses for Contest
export const INITIAL_MYSTERY_GUESSES: MysteryGuess[] = [
  { id: 'g-1', name: 'أ. د. بن عيسى (عضو اللجنة)', guess: 'منصة ميتافيرس للجامعات الجزائرية', date: '2026-02-18', status: 'pending' },
  { id: 'g-2', name: 'كريم م. (مستثمر)', guess: 'بنك رقمي جزائري 100% (FinTech Hub)', date: '2026-02-19', status: 'pending' },
  { id: 'g-3', name: 'سارة ل. (طالبة)', guess: 'خدمات الطباعة ثلاثية الأبعاد والأقمار الصناعية', date: '2026-02-20', status: 'pending' }
];

// Admin Analytics Mock
export const ADMIN_STATS = {
  totalRevenue: 48500000, // DZD
  totalUsers: 14250,
  activeProjects: 38,
  aiQueries: 124500,
  hubDistribution: [
    { name: 'Creative Hub', value: 30, color: '#a855f7' },
    { name: 'Tech Hub', value: 35, color: '#3b82f6' },
    { name: 'Business Hub', value: 20, color: '#10b981' },
    { name: 'Learning Hub', value: 15, color: '#eab308' }
  ]
};
