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
    name: 'پارکینگ ملت',
    address: 'تهران، خیابان ولیعصر، نبش خیابان ملت',
    distanceKm: 0.8,
    totalCapacity: 80,
    freeSpots: 23,
    status: 'free', // free | medium | crowded | closed
    hourlyRate: 40000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / روباز',
    features: ['secure', 'reservable', 'ev'],
    favorite: true,
    pin: { x: 24, y: 36, label: '15+', tone: 'navy' },
    rating: 4.6,
  },
  {
    id: 'p2',
    name: 'پارکینگ مجتمع تجاری آقتاب',
    address: 'تهران، خیابان مطهری، بین سهروردی و قائم مقام',
    distanceKm: 1.2,
    totalCapacity: 120,
    freeSpots: 42,
    status: 'medium',
    hourlyRate: 45000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered', 'cctv'],
    favorite: false,
    pin: { x: 46, y: 50, label: '23+', tone: 'navy' },
    rating: 4.4,
  },
  {
    id: 'p3',
    name: 'پارکینگ مرکزی بازار',
    address: 'تهران، خیابان ۱۵ خرداد، روبروی بازار بزرگ',
    distanceKm: 2.1,
    totalCapacity: 60,
    freeSpots: 3,
    status: 'crowded',
    hourlyRate: 35000,
    workingHours: '۶ صبح تا ۱۲ شب',
    type: 'عمومی / روباز',
    features: ['cctv'],
    favorite: false,
    pin: { x: 67, y: 32, label: '3', tone: 'danger' },
    rating: 4.0,
  },
  {
    id: 'p4',
    name: 'پارکینگ برج میلاد',
    address: 'تهران، بزرگراه شیخ فضل‌الله، برج میلاد',
    distanceKm: 3.4,
    totalCapacity: 200,
    freeSpots: 88,
    status: 'free',
    hourlyRate: 50000,
    workingHours: '۲۴ ساعته',
    type: 'عمومی / سرپوشیده',
    features: ['secure', 'reservable', 'covered', 'cctv', 'ev'],
    favorite: true,
    pin: { x: 64, y: 66, label: '10+', tone: 'navy' },
    rating: 4.8,
  },
  {
    id: 'p5',
    name: 'پارکینگ پلاک طلایی',
    address: 'تهران، میدان ونک، خیابان گاندی',
    distanceKm: 1.9,
    totalCapacity: 50,
    freeSpots: 0,
    status: 'closed',
    hourlyRate: 42000,
    workingHours: 'تعطیل',
    type: 'اختصاصی',
    features: [],
    favorite: false,
    pin: { x: 28, y: 60, label: '', tone: 'muted' },
    rating: 3.9,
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
    parkingName: 'پارکینگ مجتمع تجاری آقتاب',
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
    parkingName: 'پارکینگ ملت',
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
    parkingName: 'پارکینگ برج میلاد',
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
    parkingName: 'پارکینگ مرکزی بازار',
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
    parkingName: 'پارکینگ ملت',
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
  { id: 'a3', icon: 'calendar', title: 'رزرو جدید ثبت شد', sub: 'پارکینگ ملت • هفتگی', time: 'دیروز ۱۸:۳۰', tone: 'primary' },
  { id: 'a4', icon: 'clockPlus', title: 'تمدید رزرو', sub: '+۱ ساعت • پارکینگ برج میلاد', time: '۲ روز پیش', tone: 'warning' },
  { id: 'a5', icon: 'alert', title: 'هشدار اتمام زمان پارک', sub: 'پارکینگ مرکزی بازار', time: '۳ روز پیش', tone: 'danger' },
  { id: 'a6', icon: 'star', title: 'پارکینگ به علاقه‌مندی‌ها اضافه شد', sub: 'پارکینگ برج میلاد', time: '۴ روز پیش', tone: 'primary' },
];

// -------------------- PAYMENTS / DEBTS --------------------
export const payments = [
  { id: 'pm1', type: 'debt', title: 'بدهی معوق پارک', sub: 'پارکینگ مرکزی بازار • ۱۸ اردیبهشت', amount: 250000, status: 'unpaid', date: '۱۸ اردیبهشت' },
  { id: 'pm2', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', sub: 'پارکینگ آقتاب', amount: 140000, status: 'paid', date: 'امروز' },
  { id: 'pm3', type: 'payment', title: 'پرداخت رزرو ماهانه', sub: 'پارکینگ برج میلاد', amount: 1850000, status: 'paid', date: '۱ اردیبهشت' },
  { id: 'pm4', type: 'refund', title: 'استرداد وجه (لغو رزرو)', sub: 'پارکینگ ملت', amount: 40000, status: 'refunded', date: '۱۰ اردیبهشت' },
  { id: 'pm5', type: 'payment', title: 'پرداخت رزرو کوتاه‌مدت', sub: 'پارکینگ مرکزی بازار', amount: 70000, status: 'paid', date: '۱۸ اردیبهشت' },
];

// helper getters
export const getVehicle = (id) => vehicles.find((v) => v.id === id);
export const getParking = (id) => parkings.find((p) => p.id === id);
