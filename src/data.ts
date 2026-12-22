// Semua isi website ada di file ini. Kolom kosong ('') otomatis disembunyikan.
export const profile = {
  name: 'Tirta Andes',
  photo: '', // contoh: '/foto.jpg' (simpan di folder public)
  cv: '', // contoh: '/cv.pdf'
  whatsapp: '', // contoh: '628xxxxxxxxxx'
  email: '',
  socials: { Instagram: '', Facebook: '', GitHub: 'https://github.com/tirtaandes', LinkedIn: '' },
}
export const categories = ['Web Applications', 'Mobile Applications', 'Educational Technology', 'Network Solutions', 'Digital Platforms']
export const projects = [
  { slug: 'linka-pay', name: 'LINKA PAY', category: 'Web Applications', desc: 'Sistem manajemen pelanggan dan pembayaran layanan internet.', tech: ['React', 'Firebase', 'MikroTik'], status: '', image: '', url: '' },
  { slug: 'super-school-os', name: 'SUPER SCHOOL OS', category: 'Digital Platforms', desc: 'Konsep ekosistem digital sekolah untuk administrasi, pembelajaran, dan layanan.', tech: [], status: 'Konsep', image: '', url: '' },
  { slug: 'pulse-player', name: 'PULSE PLAYER', category: 'Web Applications', desc: 'Aplikasi pemutar musik berbasis Progressive Web App.', tech: ['PWA'], status: '', image: '', url: '' },
  { slug: 'eduquest', name: 'EDUQUEST ADVENTURE', category: 'Educational Technology', desc: 'Konsep game edukasi interaktif untuk mendukung pembelajaran.', tech: [], status: 'Konsep', image: '', url: '' },
  { slug: 'network-monitoring', name: 'NETWORK MONITORING SYSTEM', category: 'Network Solutions', desc: 'Pemantauan jaringan MikroTik dengan notifikasi Telegram.', tech: ['MikroTik', 'Telegram'], status: '', image: '', url: '' },
]
export const skills: Record<string, string> = {
  'Education': 'Teaching & Learning, Digital Learning Solutions, Educational Technology, Learning Management Systems',
  'Web Development': 'HTML, CSS, JavaScript, React, TypeScript, PHP, Node.js, Responsive Web Design',
  'Application Development': 'Progressive Web Apps, Firebase, Database Management, API Integration, Application Architecture',
  'Network Engineering': 'MikroTik RouterOS, Network Configuration, Routing & Switching, PPPoE Management, Troubleshooting, Monitoring',
}
export const services = [
  ['Website Development', 'Website profil, bisnis, sekolah, dan sistem informasi.'],
  ['Application Development', 'Aplikasi berbasis web dan Progressive Web App.'],
  ['Educational Technology', 'Aplikasi dan sistem digital untuk kebutuhan pendidikan.'],
  ['Instalasi Jaringan', 'Instalasi, konfigurasi, pengelolaan, dan troubleshooting jaringan.'],
  ['Konfigurasi MikroTik', 'Router, Hotspot, PPPoE, Load Balancing, dan manajemen bandwidth.'],
  ['Konsultasi IT', 'Konsultasi teknologi dan transformasi digital.'],
]
// Isi hanya dengan pengalaman nyata: { year: '2024', title: '...', detail: '...' }
export const journey: { year: string; title: string; detail: string }[] = []
