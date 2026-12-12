export const NAV_ITEMS = [
  { label: 'Fitur', href: '#features', id: 'features' },
  { label: 'Tema', href: '#themes', id: 'themes' },
  { label: 'Testimoni', href: '#testimonials', id: 'testimonials' },
  { label: 'Harga', href: '#pricing', id: 'pricing' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
];

export const HERO_STATS = [
  { value: '15k+', label: 'Pasangan', colorClass: 'text-primary' },
  { value: '99.8%', label: 'Uptime Server', colorClass: 'text-secondary' },
  { value: '4.9/5', label: 'Rating User', colorClass: 'text-on-tertiary-container' },
];

export const HERO_MOCKUP_INITIAL_TIME = {
  days: 59,
  hours: 12,
  minutes: 34,
  seconds: 56,
};

export const FEATURES = [
  {
    icon: 'qr_code_2',
    title: 'Check-in QR',
    description: 'Tamu scan QR saat datang, kehadiran langsung tercatat otomatis di dashboard.',
    hoverBg: 'hover:bg-primary-container',
  },
  {
    icon: 'payments',
    title: 'Amplop Digital',
    description: 'Tamu bisa kirim kado langsung lewat undangan. Praktis dan tetap sopan.',
    hoverBg: 'hover:bg-secondary-fixed',
  },
  {
    icon: 'event_available',
    title: 'RSVP Otomatis',
    description: 'Konfirmasi kehadiran langsung masuk ke sistem tanpa perlu rekap manual.',
    hoverBg: 'hover:bg-primary-fixed',
  },
  {
    icon: 'map',
    title: 'Navigasi Maps',
    description: 'Integrasi Google Maps memudahkan tamu menemukan lokasi acara Anda.',
    hoverBg: 'hover:bg-tertiary-fixed',
  },
  {
    icon: 'music_note',
    title: 'Musik Latar',
    description: 'Tambahkan lagu favorit untuk membangun suasana saat tamu membuka undangan.',
    hoverBg: 'hover:bg-surface-container-highest',
  },
  {
    icon: 'timer',
    title: 'Countdown',
    description: 'Hitung mundur hari bahagia Anda untuk meningkatkan antusiasme tamu.',
    hoverBg: 'hover:bg-surface-container-highest',
  },
  {
    icon: 'chat',
    title: 'Ucapan & Doa',
    description: 'Kolom pesan digital bagi tamu untuk memberikan doa restu terbaik mereka.',
    hoverBg: 'hover:bg-surface-container-highest',
  },
  {
    icon: 'devices',
    title: 'Mobile Ready',
    description: 'Tampilan sempurna dan responsif di semua perangkat tamu Anda.',
    hoverBg: 'hover:bg-surface-container-highest',
  },
];

export const TESTIMONIALS = [
  {
    initials: 'FA',
    name: 'Fajar & Ayu',
    location: 'Yogyakarta',
    color: 'text-primary',
    bg: 'bg-primary-fixed',
    quote: '"Hemat 5 juta dari budget cetak undangan! Uangnya bisa buat honeymoon. Win-win solution banget."',
  },
  {
    initials: 'AS',
    name: 'Andi & Sari',
    location: 'Jakarta',
    color: 'text-secondary',
    bg: 'bg-secondary-fixed',
    quote: '"Hasilnya sangat elegan dan eksklusif! Kirim ke ratusan tamu via WhatsApp jadi jauh lebih berkesan."',
  },
  {
    initials: 'BR',
    name: 'Budi & Rina',
    location: 'Bandung',
    color: 'text-tertiary',
    bg: 'bg-tertiary-fixed',
    quote: '"Bisa tau real-time siapa aja yang udah buka undangan dan konfirmasi hadir. Gampang atur katering!"',
  },
  {
    initials: 'HN',
    name: 'Hendra & Nina',
    location: 'Surabaya',
    color: 'text-primary',
    bg: 'bg-primary-fixed',
    quote: '"Fitur RSVP otomatisnya sangat membantu! Tamu tinggal klik, data kehadiran langsung tercatat rapi di dashboard."',
  },
  {
    initials: 'DK',
    name: 'Dika & Karin',
    location: 'Medan',
    color: 'text-secondary',
    bg: 'bg-secondary-fixed',
    quote: '"Banyak pilihan lagu latar romantis yang bikin vibes undangannya dapet banget. Sangat puas pakai Zoejeton."',
  },
  {
    initials: 'RL',
    name: 'Rian & Lia',
    location: 'Semarang',
    color: 'text-tertiary',
    bg: 'bg-tertiary-fixed',
    quote: '"Desain neo-brutalist-nya beda dari yang lain, dibilang unik dan keren banget sama temen-temen kantor!"',
  },
  {
    initials: 'TP',
    name: 'Taufik & Putri',
    location: 'Bali',
    color: 'text-primary',
    bg: 'bg-primary-fixed',
    quote: '"Gampang banget buatnya, bahkan lewat HP sekalipun. CS-nya juga ramah dan membantu sewaktu kami ada kesulitan."',
  },
];

export const PRICING_PLANS = [
  {
    id: 'standard',
    name: 'Standard',
    description: 'Cocok untuk uji coba fitur & desain dasar.',
    price: 'Gratis',
    period: null,
    cta: 'Mulai Uji Coba',
    featured: false,
    features: [
      'Maksimal 20 Tamu Undangan',
      'Tema Undangan Standar',
      'Masa Aktif Selama 7 Hari',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    badge: 'Paling Populer',
    description: 'Pilihan terlengkap untuk pesta pernikahan Anda.',
    price: 'Rp 149k',
    period: '/ acara',
    cta: 'Pilih Paket Premium',
    featured: true,
    features: [
      'Tamu Undangan Tanpa Batas',
      'Semua Akses Tema Premium',
      'Musik Latar & Upload Galeri Foto',
      'Bebas Watermark Zoejeton',
      'Dashboard RSVP & RSVP Real-time',
    ],
  },
  {
    id: 'exclusive',
    name: 'Eksklusif',
    description: 'Bagi Anda yang menginginkan sentuhan personal & kustom.',
    price: 'Rp 399k',
    period: '/ bundle',
    cta: 'Pilih Paket Eksklusif',
    featured: false,
    features: [
      'Semua Fitur Paket Premium',
      'Custom Subdomain (e.g. anda.zoejeton.com)',
      'Prioritas Support Desainer 24/7',
      'Integrasi Buku Tamu QR Khusus',
    ],
  },
];

export const FAQS = [
  {
    question: 'Berapa lama proses pembuatan undangannya?',
    answer: 'Proses pembuatan undangan pernikahan di Zoejeton sangat instan. Begitu Anda selesai memilih tema dan melengkapi informasi pernikahan Anda, undangan digital langsung aktif dan siap dibagikan dalam hitungan menit.',
  },
  {
    question: 'Apakah bisa dikirim ke tamu dalam jumlah banyak?',
    answer: 'Tentu saja! Kami menyediakan generator link khusus WhatsApp sehingga Anda dapat mengirim pesan undangan yang telah dipersonalisasi dengan nama masing-masing tamu secara cepat dan tak terbatas.',
  },
  {
    question: 'Bagaimana cara mencatat konfirmasi kehadiran (RSVP)?',
    answer: 'Setiap kali tamu mengisi form RSVP di undangan Anda, data konfirmasi akan langsung masuk ke Dashboard Zoejeton secara real-time. Anda bisa memantau jumlah kehadiran untuk perencanaan katering dan akomodasi.',
  },
  {
    question: 'Apakah tema undangan dapat dikustomisasi lagi?',
    answer: 'Ya, Anda memiliki kontrol penuh. Anda dapat mengubah foto galeri, musik latar (backsound), detail tulisan acara, hingga mengatur ulang urutan bagian undangan agar sesuai dengan preferensi pernikahan Anda.',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Layanan',
    links: [
      { label: 'Fitur Lengkap', href: '#features' },
      { label: 'Tema Premium', href: '#themes' },
      { label: 'Daftar Harga', href: '#pricing' },
      { label: 'Affiliate', href: '#pricing', badge: '10%' },
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang Kami', href: '#hero' },
      { label: 'Kisah Pasangan', href: '#testimonials' },
      { label: 'Hubungi Kami', href: 'mailto:hello@zoejeton.com' },
    ],
  },
  {
    title: 'Bantuan',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Live Demo', href: '/demo/sage-ethereal' },
      { label: 'Konsultasi Paket', href: 'mailto:hello@zoejeton.com' },
    ],
  },
];

export const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://facebook.com',
    external: true,
    path: 'M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z',
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    external: true,
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
  {
    label: 'Email',
    href: 'mailto:hello@zoejeton.com',
    external: false,
    path: 'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
  },
];
