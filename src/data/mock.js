// =====================================================================
// ParkKing — Mock data layer (in lieu of a backend API)
// Mirrors entities from the SRS: Parking, Vehicle, Reservation, Session,
// Payment/Debt, Activity, Violation, User.
// =====================================================================

export const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

// Convert latin digits in a string to Persian digits
export const fa = (val) =>
  String(val).replace(/\d/g, (d) => PERSIAN_DIGITS[+d]);

// Format an amount as toman with thousands separators + persian digits
export const toman = (n) => fa(Number(n).toLocaleString('en-US')) + ' تومان';

// -------------------- USER --------------------
export const user = {
  firstName: 'محمد رضا',
  lastName: 'احمدی',
  fullName: 'محمد رضا احمدی',
  phone: '0912 123 4567',
  email: 'm.ahmadi@email.com',
  avatar: null,
  memberSince: '۱۴۰۳',
  stats: {
    vehicles: 2,
    debt: 250000,
    totalReservations: 18,
    activeReservations: 1,
  },
};

// -------------------- VEHICLES --------------------
export const vehicles = [
  {
    id: 'v1',
    title: 'ماشین شخصی',
    model: 'پژو ۲۰۶',
    plate: { p1: '66', letter: 'ب', p2: '745', region: '12' },
    color: 'سفید',
    isDefault: true,
  },
  {
    id: 'v2',
    title: 'ماشین کار',
    model: 'هیوندای النترا',
    plate: { p1: '11', letter: 'ج', p2: '789', region: '23' },
    color: 'مشکی',
    isDefault: false,
  },
  {
    id: 'v3',
    title: 'وانت نیسان',
    model: 'نیسان زامیاد',
    plate: { p1: '66', letter: 'د', p2: '456', region: '78' },
    color: 'آبی',
    isDefault: false,
  },
];

// -------------------- PARKINGS --------------------
export const parkings = [
  {
    id: 'p1',
    name: 'پارکینگ کیانپارس',
    address: 'اهواز، کیانپارس، خیابان اصلی، بین خیابان ۷ و ۸',
    distanceKm: 0.8,
    totalCapacity: 80,
    freeSpots: 23,
    status: 'free', // free | medium | crowded | closed
    hourlyRate: 40000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / روباز',
    features: ['secure', 'reservable', 'ev'],
    favorite: true,
    pin: { lat: 31.3419, lng: 48.6683, label: '15+', tone: 'navy' }, // کیانپارس
    rating: 4.6,
  },
  {
    id: 'p2',
    name: 'پارکینگ مجتمع تجاری کیان',
    address: 'اهواز، خیابان نادری، نبش خیابان سلمان فارسی',
    distanceKm: 1.2,
    totalCapacity: 120,
    freeSpots: 42,
    status: 'medium',
    hourlyRate: 45000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered', 'cctv'],
    favorite: false,
    pin: { lat: 31.3269, lng: 48.6853, label: '23+', tone: 'navy' }, // نادری / کیان
    rating: 4.4,
  },
  {
    id: 'p3',
    name: 'پارکینگ بازار عبدالحمید',
    address: 'اهواز، خیابان امام خمینی، بازار عبدالحمید',
    distanceKm: 2.1,
    totalCapacity: 60,
    freeSpots: 3,
    status: 'crowded',
    hourlyRate: 35000,
    workingHours: '۶ صبح تا ۱۲ شب',
    type: 'عمومی / روباز',
    features: ['cctv'],
    favorite: false,
    pin: { lat: 31.3203, lng: 48.6812, label: '3', tone: 'danger' }, // بازار عبدالحمید
    rating: 4.0,
  },
  {
    id: 'p4',
    name: 'پارکینگ بلوار ساحلی',
    address: 'اهواز، بلوار ساحلی، کنار رود کارون',
    distanceKm: 3.4,
    totalCapacity: 200,
    freeSpots: 88,
    status: 'free',
    hourlyRate: 50000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered', 'cctv', 'ev'],
    favorite: true,
    pin: { lat: 31.3305, lng: 48.6660, label: '10+', tone: 'navy' }, // بلوار ساحلی غربی
    rating: 4.8,
  },
  {
    id: 'p5',
    name: 'پارکینگ امانیه',
    address: 'اهواز، امانیه، خیابان انقلاب',
    distanceKm: 1.9,
    totalCapacity: 50,
    freeSpots: 0,
    status: 'closed',
    hourlyRate: 42000,
    workingHours: 'تعطیل',
    type: 'اختصاصی',
    features: [],
    favorite: false,
    pin: { lat: 31.3222, lng: 48.6666, label: '', tone: 'muted' }, // امانیه
    rating: 3.9,
  },
  {
    id: 'p6',
    name: 'پارکینگ زیتون کارمندی',
    address: 'اهواز، زیتون کارمندی، خیابان زیتون، نبش زمزم',
    distanceKm: 4.2,
    totalCapacity: 90,
    freeSpots: 31,
    status: 'free',
    hourlyRate: 38000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / روباز',
    features: ['secure', 'reservable', 'cctv'],
    favorite: false,
    pin: { lat: 31.3585, lng: 48.7061, label: '31', tone: 'navy' }, // زیتون کارمندی
    rating: 4.3,
  },
  {
    id: 'p7',
    name: 'پارکینگ بلوار گلستان',
    address: 'اهواز، گلستان، بلوار گلستان، جنب پارک دانشجو',
    distanceKm: 5.6,
    totalCapacity: 150,
    freeSpots: 64,
    status: 'free',
    hourlyRate: 36000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered', 'cctv', 'ev'],
    favorite: false,
    pin: { lat: 31.3021, lng: 48.6367, label: '20+', tone: 'navy' }, // گلستان
    rating: 4.5,
  },
  {
    id: 'p8',
    name: 'پارکینگ پادادشهر',
    address: 'اهواز، پادادشهر، خیابان ۱۰ اصلی',
    distanceKm: 6.1,
    totalCapacity: 70,
    freeSpots: 12,
    status: 'medium',
    hourlyRate: 32000,
    workingHours: '۶ صبح تا ۱۲ شب',
    type: 'عمومی / روباز',
    features: ['reservable', 'cctv'],
    favorite: false,
    pin: { lat: 31.2946, lng: 48.6544, label: '12', tone: 'primary' }, // پادادشهر
    rating: 4.1,
  },
  {
    id: 'p9',
    name: 'پارکینگ کوی ملت',
    address: 'اهواز، کوی ملت، خیابان اقبال، فاز ۲',
    distanceKm: 4.8,
    totalCapacity: 110,
    freeSpots: 47,
    status: 'free',
    hourlyRate: 34000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / روباز',
    features: ['secure', 'reservable'],
    favorite: false,
    pin: { lat: 31.3568, lng: 48.7226, label: '15+', tone: 'navy' }, // کوی ملت
    rating: 4.2,
  },
  {
    id: 'p10',
    name: 'پارکینگ سلمان فارسی',
    address: 'اهواز، خیابان سلمان فارسی (نادری)، روبروی پاساژ اروند',
    distanceKm: 1.5,
    totalCapacity: 95,
    freeSpots: 6,
    status: 'crowded',
    hourlyRate: 48000,
    workingHours: '۷ صبح تا ۱۱ شب',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'covered', 'cctv'],
    favorite: false,
    pin: { lat: 31.3237, lng: 48.6788, label: '6', tone: 'danger' }, // سلمان فارسی
    rating: 4.4,
  },
  {
    id: 'p11',
    name: 'پارکینگ چهارشیر',
    address: 'اهواز، میدان چهارشیر، ابتدای اتوبان آیت‌الله بهبهانی',
    distanceKm: 7.3,
    totalCapacity: 130,
    freeSpots: 58,
    status: 'free',
    hourlyRate: 30000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / روباز',
    features: ['reservable', 'cctv', 'ev'],
    favorite: false,
    pin: { lat: 31.3153, lng: 48.7052, label: '18+', tone: 'navy' }, // چهارشیر
    rating: 4.0,
  },
  {
    id: 'p12',
    name: 'پارکینگ لشکرآباد',
    address: 'اهواز، لشکرآباد، خیابان انقلاب، نبش خیابان دز',
    distanceKm: 2.7,
    totalCapacity: 65,
    freeSpots: 9,
    status: 'medium',
    hourlyRate: 44000,
    workingHours: '۵ عصر تا ۲ بامداد',
    type: 'عمومی / روباز',
    features: ['secure', 'cctv'],
    favorite: false,
    pin: { lat: 31.3283, lng: 48.6551, label: '9', tone: 'primary' }, // لشکرآباد
    rating: 4.7,
  },
  {
    id: 'p13',
    name: 'پارکینگ کیان‌آباد',
    address: 'اهواز، کیان‌آباد، بین خیابان ۱۶ و ۱۷ شرقی',
    distanceKm: 3.1,
    totalCapacity: 85,
    freeSpots: 27,
    status: 'free',
    hourlyRate: 40000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered'],
    favorite: false,
    pin: { lat: 31.3535, lng: 48.6608, label: '27', tone: 'navy' }, // کیان‌آباد
    rating: 4.3,
  },
];

export const FEATURE_LABELS = {
  secure: 'دارای امنیت',
  reservable: 'قابل رزرو',
  covered: 'سرپوشیده',
  cctv: 'دوربین مداربسته',
  ev: 'شارژ خودرو برقی',
};

export const STATUS_LABELS = {
  free: { label: 'خلوت', tone: 'success' },
  medium: { label: 'ظرفیت مناسب', tone: 'primary' },
  crowded: { label: 'شلوغ', tone: 'danger' },
  closed: { label: 'تکمیل', tone: 'muted' },
};

// -------------------- RESERVATIONS --------------------
export const reservations = [
  {
    id: 'RZ-10241',
    parkingId: 'p2',
    parkingName: 'پارکینگ مجتمع تجاری کیان',
    vehicleId: 'v1',
    type: 'short', // short | recurring | long
    typeLabel: 'کوتاه‌مدت',
    status: 'active', // active | upcoming | done | cancelled
    date: 'امروز',
    startTime: '۱۰:۰۰',
    durationHours: 3,
    spot: 'B-۱۲',
    amount: 140000,
    code: 'AQ2410',
  },
  {
    id: 'RZ-10219',
    parkingId: 'p1',
    parkingName: 'پارکینگ کیانپارس',
    vehicleId: 'v2',
    type: 'recurring',
    typeLabel: 'هفتگی',
    status: 'upcoming',
    date: 'شنبه ۲۵ خرداد',
    startTime: '۰۸:۳۰',
    durationHours: 4,
    spot: 'A-۰۵',
    amount: 160000,
    code: 'ML2519',
  },
  {
    id: 'RZ-10188',
    parkingId: 'p4',
    parkingName: 'پارکینگ بلوار ساحلی',
    vehicleId: 'v1',
    type: 'long',
    typeLabel: 'ماهانه',
    status: 'done',
    date: '۱ تا ۳۱ اردیبهشت',
    startTime: '—',
    durationHours: 0,
    spot: 'C-۳۲',
    amount: 1850000,
    code: 'MD0188',
  },
  {
    id: 'RZ-10142',
    parkingId: 'p3',
    parkingName: 'پارکینگ بازار عبدالحمید',
    vehicleId: 'v3',
    type: 'short',
    typeLabel: 'کوتاه‌مدت',
    status: 'done',
    date: '۱۸ اردیبهشت',
    startTime: '۱۴:۰۰',
    durationHours: 2,
    spot: 'D-۰۹',
    amount: 70000,
    code: 'BZ1042',
  },
  {
    id: 'RZ-10099',
    parkingId: 'p1',
    parkingName: 'پارکینگ کیانپارس',
    vehicleId: 'v1',
    type: 'short',
    typeLabel: 'کوتاه‌مدت',
    status: 'cancelled',
    date: '۱۰ اردیبهشت',
    startTime: '۰۹:۰۰',
    durationHours: 1,
    spot: '—',
    amount: 40000,
    code: 'ML1099',
  },
];

// -------------------- ACTIVITIES --------------------
export const activities = [
  { id: 'a1', icon: 'car', title: 'ورود خودرو ثبت شد', sub: 'پارکینگ آقتاب • جایگاه B-۱۲', time: 'امروز ۱۰:۰۲', tone: 'primary' },
  { id: 'a2', icon: 'wallet', title: 'پرداخت موفق', sub: 'مبلغ ۱۴۰٬۰۰۰ تومان', time: 'امروز ۰۹:۵۸', tone: 'success' },
  { id: 'a3', icon: 'calendar', title: 'رزرو جدید ثبت شد', sub: 'پارکینگ کیانپارس • هفتگی', time: 'دیروز ۱۸:۳۰', tone: 'primary' },
  { id: 'a4', icon: 'clockPlus', title: 'تمدید رزرو', sub: '+۱ ساعت • پارکینگ بلوار ساحلی', time: '۲ روز پیش', tone: 'warning' },
  { id: 'a5', icon: 'alert', title: 'هشدار اتمام زمان پارک', sub: 'پارکینگ بازار عبدالحمید', time: '۳ روز پیش', tone: 'danger' },
  { id: 'a6', icon: 'star', title: 'پارکینگ به علاقه‌مندی‌ها اضافه شد', sub: 'پارکینگ بلوار ساحلی', time: '۴ روز پیش', tone: 'primary' },
];

// -------------------- PAYMENTS / DEBTS --------------------
export const payments = [
  { id: 'pm1', type: 'debt', title: 'بدهی معوق پارک', sub: 'پارکینگ بازار عبدالحمید • ۱۸ اردیبهشت', amount: 250000, status: 'unpaid', date: '۱۸ اردیبهشت' },
  { id: 'pm2', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', sub: 'پارکینگ آقتاب', amount: 140000, status: 'paid', date: 'امروز' },
  { id: 'pm3', type: 'payment', title: 'پرداخت رزرو ماهانه', sub: 'پارکینگ بلوار ساحلی', amount: 1850000, status: 'paid', date: '۱ اردیبهشت' },
  { id: 'pm4', type: 'refund', title: 'استرداد وجه (لغو رزرو)', sub: 'پارکینگ کیانپارس', amount: 40000, status: 'refunded', date: '۱۰ اردیبهشت' },
  { id: 'pm5', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', sub: 'پارکینگ بازار عبدالحمید', amount: 70000, status: 'paid', date: '۱۸ اردیبهشت' },
];

// -------------------- BANK CARDS --------------------
export const cards = [
  { id: 'c1', bank: 'بانک ملت', last4: '۶۰۳۷', color: '#e11d48', isDefault: true },
  { id: 'c2', bank: 'بانک سامان', last4: '۶۲۱۹', color: '#0ea5e9', isDefault: false },
];

// -------------------- WEEKDAYS (Persian, starts Saturday) --------------------
export const WEEKDAYS = [
  { key: 'sat', label: 'شنبه', short: 'ش' },
  { key: 'sun', label: 'یکشنبه', short: 'ی' },
  { key: 'mon', label: 'دوشنبه', short: 'د' },
  { key: 'tue', label: 'سه‌شنبه', short: 'س' },
  { key: 'wed', label: 'چهارشنبه', short: 'چ' },
  { key: 'thu', label: 'پنجشنبه', short: 'پ' },
  { key: 'fri', label: 'جمعه', short: 'ج' },
];

// Daily rate derived from the hourly rate (a discounted full-day price)
export const dailyRate = (parking) =>
  Math.round((parking.hourlyRate * 7) / 1000) * 1000;

// Parse a "HH:MM" Persian/latin time string to an hour number
export const parseHour = (t) => {
  const latin = String(t).replace(/[۰-۹]/g, (d) => PERSIAN_DIGITS.indexOf(d));
  return parseInt(latin.split(':')[0], 10) || 0;
};

// =====================================================================
// ADMIN PANEL DATA
// =====================================================================

// -------------------- USERS (admin view) --------------------
export const adminUsers = [
  { id: 'u1', name: 'محمد رضا احمدی', phone: '0912 123 4567', email: 'm.ahmadi@email.com', vehicles: 2, reservations: 18, debt: 250000, status: 'active', joined: '۱۴۰۳/۰۲/۱۵' },
  { id: 'u2', name: 'سارا کریمی', phone: '0935 884 1290', email: 's.karimi@email.com', vehicles: 1, reservations: 7, debt: 0, status: 'active', joined: '۱۴۰۳/۰۴/۰۲' },
  { id: 'u3', name: 'علی محمدی', phone: '0901 552 7733', email: 'ali.m@email.com', vehicles: 3, reservations: 42, debt: 480000, status: 'active', joined: '۱۴۰۲/۱۱/۲۰' },
  { id: 'u4', name: 'مریم رضایی', phone: '0912 998 0011', email: 'maryam.r@email.com', vehicles: 1, reservations: 3, debt: 0, status: 'blocked', joined: '۱۴۰۳/۰۵/۱۸' },
  { id: 'u5', name: 'حسین نوری', phone: '0938 220 5566', email: 'h.nouri@email.com', vehicles: 2, reservations: 25, debt: 120000, status: 'active', joined: '۱۴۰۳/۰۱/۰۹' },
  { id: 'u6', name: 'زهرا اکبری', phone: '0915 443 8821', email: 'z.akbari@email.com', vehicles: 1, reservations: 11, debt: 0, status: 'active', joined: '۱۴۰۳/۰۳/۲۷' },
  { id: 'u7', name: 'رضا قاسمی', phone: '0919 776 1234', email: 'r.ghasemi@email.com', vehicles: 4, reservations: 58, debt: 75000, status: 'active', joined: '۱۴۰۲/۰۹/۱۴' },
];

// -------------------- VIOLATIONS --------------------
export const violations = [
  { id: 'vi1', plate: { p1: '44', letter: 'س', p2: '321', region: '22' }, type: 'پارک در جایگاه رزروی', parkingName: 'پارکینگ کیانپارس', time: 'امروز ۱۱:۲۰', status: 'open', fine: 150000 },
  { id: 'vi2', plate: { p1: '78', letter: 'ل', p2: '654', region: '15' }, type: 'عدم پرداخت هزینه', parkingName: 'پارکینگ بازار عبدالحمید', time: 'امروز ۱۰:۰۵', status: 'open', fine: 200000 },
  { id: 'vi3', plate: { p1: '12', letter: 'ن', p2: '987', region: '33' }, type: 'پارک طولانی‌مدت غیرمجاز', parkingName: 'پارکینگ مجتمع تجاری کیان', time: 'دیروز ۱۸:۴۰', status: 'open', fine: 100000 },
  { id: 'vi4', plate: { p1: '90', letter: 'ب', p2: '112', region: '11' }, type: 'اشغال دو جایگاه', parkingName: 'پارکینگ بلوار ساحلی', time: 'دیروز ۱۴:۱۰', status: 'resolved', fine: 250000 },
  { id: 'vi5', plate: { p1: '55', letter: 'ج', p2: '443', region: '44' }, type: 'پارک غیرمجاز', parkingName: 'پارکینگ کیانپارس', time: '۲ روز پیش ۰۹:۳۰', status: 'resolved', fine: 50000 },
];

// -------------------- LIVE SESSIONS (currently parked) --------------------
export const liveSessions = [
  { id: 's1', plate: { p1: '66', letter: 'ب', p2: '745', region: '12' }, model: 'پژو ۲۰۶', parkingName: 'پارکینگ مجتمع تجاری کیان', spot: 'B-۱۲', entryTime: '۰۹:۵۸', kind: 'رزرو', status: 'parked' },
  { id: 's2', plate: { p1: '33', letter: 'ص', p2: '210', region: '20' }, model: 'سمند', parkingName: 'پارکینگ کیانپارس', spot: 'A-۰۳', entryTime: '۰۸:۳۰', kind: 'حضوری', status: 'parked' },
  { id: 's3', plate: { p1: '21', letter: 'ط', p2: '876', region: '18' }, model: 'تیبا', parkingName: 'پارکینگ بلوار ساحلی', spot: 'C-۱۹', entryTime: '۱۰:۱۵', kind: 'رزرو', status: 'parked' },
  { id: 's4', plate: { p1: '88', letter: 'م', p2: '534', region: '25' }, model: 'کوییک', parkingName: 'پارکینگ مجتمع تجاری کیان', spot: 'B-۰۷', entryTime: '۱۱:۰۲', kind: 'حضوری', status: 'parked' },
  { id: 's5', plate: { p1: '47', letter: 'و', p2: '109', region: '30' }, model: 'هیوندای', parkingName: 'پارکینگ بازار عبدالحمید', spot: 'D-۰۲', entryTime: '۰۷:۴۵', kind: 'حضوری', status: 'parked' },
];

// -------------------- REVENUE (last 7 days, million toman) --------------------
export const revenueSeries = [
  { day: 'شنبه', value: 18.4 },
  { day: 'یکشنبه', value: 21.2 },
  { day: 'دوشنبه', value: 16.8 },
  { day: 'سه‌شنبه', value: 24.6 },
  { day: 'چهارشنبه', value: 22.9 },
  { day: 'پنجشنبه', value: 28.4 },
  { day: 'جمعه', value: 31.5 },
];

// -------------------- FINANCIAL LEDGER (admin, sample data) --------------------
// Fake statement of payments / reservations / fines used to populate the
// admin reports page and the dashboard revenue chart drill-down.
export const adminLedger = [
  { id: 'TX-90411', user: 'سارا کریمی', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', parkingName: 'پارکینگ کیانپارس', amount: 120000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۱۱', time: '۰۹:۴۲', status: 'paid' },
  { id: 'TX-90410', user: 'علی محمدی', type: 'reservation', title: 'رزرو هفتگی + پرداخت آنلاین', parkingName: 'پارکینگ بلوار ساحلی', amount: 640000, method: 'کیف پول', date: '۱۴۰۴/۰۴/۱۱', time: '۰۹:۱۵', status: 'paid' },
  { id: 'TX-90409', user: 'محمد رضا احمدی', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', parkingName: 'پارکینگ مجتمع تجاری کیان', amount: 140000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۱۱', time: '۰۸:۵۸', status: 'paid' },
  { id: 'TX-90408', user: 'حسین نوری', type: 'fine', title: 'جریمه پارک در جایگاه رزروی', parkingName: 'پارکینگ کیانپارس', amount: 150000, method: 'درگاه آنلاین', date: '۱۴۰۴/۰۴/۱۰', time: '۱۹:۳۰', status: 'paid' },
  { id: 'TX-90407', user: 'زهرا اکبری', type: 'reservation', title: 'رزرو ماهانه کیان‌آباد', parkingName: 'پارکینگ کیان‌آباد', amount: 2100000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۱۰', time: '۱۶:۰۵', status: 'paid' },
  { id: 'TX-90406', user: 'رضا قاسمی', type: 'payment', title: 'پرداخت ورودی حضوری', parkingName: 'پارکینگ سلمان فارسی', amount: 96000, method: 'پرداخت در محل', date: '۱۴۰۴/۰۴/۱۰', time: '۱۴:۲۲', status: 'paid' },
  { id: 'TX-90405', user: 'مریم رضایی', type: 'refund', title: 'استرداد وجه لغو رزرو', parkingName: 'پارکینگ زیتون کارمندی', amount: 76000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۰۹', time: '۱۸:۴۰', status: 'refunded' },
  { id: 'TX-90404', user: 'سارا کریمی', type: 'reservation', title: 'رزرو کوتاه‌مدت + پرداخت آنلاین', parkingName: 'پارکینگ لشکرآباد', amount: 88000, method: 'کیف پول', date: '۱۴۰۴/۰۴/۰۹', time: '۲۰:۱۵', status: 'paid' },
  { id: 'TX-90403', user: 'علی محمدی', type: 'debt', title: 'بدهی معوق خروج بدون پرداخت', parkingName: 'پارکینگ بازار عبدالحمید', amount: 105000, method: '—', date: '۱۴۰۴/۰۴/۰۹', time: '۱۳:۰۰', status: 'unpaid' },
  { id: 'TX-90402', user: 'حسین نوری', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', parkingName: 'پارکینگ بلوار گلستان', amount: 108000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۰۸', time: '۱۱:۵۰', status: 'paid' },
  { id: 'TX-90401', user: 'نگار شریفی', type: 'reservation', title: 'رزرو هفتگی کوی ملت', parkingName: 'پارکینگ کوی ملت', amount: 480000, method: 'درگاه آنلاین', date: '۱۴۰۴/۰۴/۰۸', time: '۱۰:۰۸', status: 'paid' },
  { id: 'TX-90400', user: 'کامران عبدی', type: 'payment', title: 'پرداخت ورودی حضوری', parkingName: 'پارکینگ چهارشیر', amount: 60000, method: 'پرداخت در محل', date: '۱۴۰۴/۰۴/۰۸', time: '۰۹:۳۰', status: 'paid' },
  { id: 'TX-90399', user: 'زهرا اکبری', type: 'fine', title: 'جریمه اشغال دو جایگاه', parkingName: 'پارکینگ بلوار ساحلی', amount: 250000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۰۷', time: '۱۷:۴۵', status: 'paid' },
  { id: 'TX-90398', user: 'محمد رضا احمدی', type: 'reservation', title: 'رزرو ماهانه بلوار ساحلی', parkingName: 'پارکینگ بلوار ساحلی', amount: 1850000, method: 'کارت بانکی', date: '۱۴۰۴/۰۴/۰۷', time: '۰۸:۲۰', status: 'paid' },
  { id: 'TX-90397', user: 'رضا قاسمی', type: 'debt', title: 'بدهی تمدید رزرو', parkingName: 'پارکینگ کیانپارس', amount: 75000, method: '—', date: '۱۴۰۴/۰۴/۰۶', time: '۲۱:۱۰', status: 'unpaid' },
  { id: 'TX-90396', user: 'نگار شریفی', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', parkingName: 'پارکینگ امانیه', amount: 84000, method: 'کیف پول', date: '۱۴۰۴/۰۴/۰۶', time: '۱۲:۳۵', status: 'paid' },
];

export const LEDGER_TYPE_META = {
  payment: { label: 'پرداخت', tone: 'success' },
  reservation: { label: 'رزرو', tone: 'primary' },
  fine: { label: 'جریمه', tone: 'warning' },
  refund: { label: 'استرداد', tone: 'muted' },
  debt: { label: 'بدهی', tone: 'danger' },
};

export const VIOLATION_TYPES = [
  'پارک غیرمجاز',
  'پارک در جایگاه رزروی',
  'عدم پرداخت هزینه',
  'پارک طولانی‌مدت غیرمجاز',
  'اشغال دو جایگاه',
];

// helper getters
export const getVehicle = (id) => vehicles.find((v) => v.id === id);
export const getParking = (id) => parkings.find((p) => p.id === id);
