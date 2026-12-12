export const TEMPLATES = [
  {
    id: 'sage-ethereal',
    name: 'Sage Ethereal',
    tag: 'FAVORIT 2026',
    desc: 'Perpaduan warna sage green lembut dan tipografi editorial modern untuk suasana pernikahan yang tenang, sakral, dan bersahaja.',
    bg: 'bg-[#E2ECD9]',
    textColor: 'text-[#1C3A27]',
    accentBg: 'bg-[#1C3A27]',
    accentText: 'text-white',
    previewText: 'Ariya & Kirana',
    fontStyle: 'font-serif',
    accentBorder: 'border-[#1C3A27]',
    demoUrl: '/template/sage-ethereal',
  },
  {
    id: 'terracotta-bold',
    name: 'Terracotta Bold',
    tag: 'BRUTALIST EDITORIAL',
    desc: 'Desain neo-brutalist dengan warna terracotta hangat dan garis tepi tebal yang mencolok. Sempurna untuk pasangan yang berani tampil beda.',
    bg: 'bg-[#F2DDD9]',
    textColor: 'text-[#8B3C2A]',
    accentBg: 'bg-[#8B3C2A]',
    accentText: 'text-white',
    previewText: 'DANI & SARA',
    fontStyle: 'font-sans font-black uppercase tracking-wider',
    accentBorder: 'border-[#8B3C2A]',
    demoUrl: '/template/terracotta-bold',
  },
  {
    id: 'champagne-royal',
    name: 'Champagne Royal',
    tag: 'ELEGANT & GOLDEN',
    desc: 'Tampilan premium bertema champagne gold dan krem. Menghadirkan kesan mewah, anggun, dan eksklusif untuk acara resepsi formal.',
    bg: 'bg-[#FAF3DD]',
    textColor: 'text-[#665511]',
    accentBg: 'bg-[#D4AF37]',
    accentText: 'text-on-background',
    previewText: 'Rama & Shinta',
    fontStyle: 'font-serif italic',
    accentBorder: 'border-[#D4AF37]',
    demoUrl: '/template/champagne-royal',
  },
];

export function getTemplateById(id) {
  return TEMPLATES.find((t) => t.id === id) ?? null;
}
