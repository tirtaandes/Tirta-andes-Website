import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowUp, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { profile, projects, categories, skills, services, journey } from './data'
import './index.css'

const nav = [['tentang','Tentang'],['keahlian','Keahlian'],['proyek','Proyek'],['layanan','Layanan'],['perjalanan','Perjalanan'],['kontak','Kontak']]
const wa = profile.whatsapp && `https://wa.me/${profile.whatsapp}`
const socials = Object.entries({ ...profile.socials, WhatsApp: wa, Email: profile.email && `mailto:${profile.email}` }).filter(([, u]) => u)

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <motion.section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }}>
    <h2 className="mb-8 text-3xl font-extrabold sm:text-4xl">{title}</h2>{children}
  </motion.section>
)
const Cover = ({ src, name }: { src: string; name: string }) => src
  ? <img src={src} alt={name} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
  : <div aria-hidden className="flex aspect-video items-center justify-center rounded-xl bg-linear-to-br from-slate-900 via-blue-950 to-cyan-800 text-5xl font-extrabold text-cyan-200">{name.split(' ').map(w => w[0]).join('')}</div>

function Contact() {
  const [status, setStatus] = useState('')
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('Mengirim…')
    try {
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form) as never).toString() })
      if (!r.ok) throw new Error()
      form.reset(); setStatus('Pesan terkirim. Terima kasih.')
    } catch { setStatus('Pesan gagal terkirim. Silakan coba lagi.') }
  }
  return (
    <form name="kontak" onSubmit={send} className="grid max-w-xl gap-4">
      <input type="hidden" name="form-name" value="kontak" />
      <input className="field" name="nama" placeholder="Nama" aria-label="Nama" required />
      <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" required />
      <input className="field" name="subjek" placeholder="Subjek" aria-label="Subjek" required />
      <textarea className="field" name="pesan" rows={5} minLength={10} placeholder="Pesan" aria-label="Pesan" required />
      <button className="btn solid justify-self-start">Kirim pesan</button>
      <p role="status">{status}</p>
    </form>
  )
}

function App() {
  const [hash, setHash] = useState(location.hash)
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(() => localStorage.getItem('theme') === 'light')
  const [filter, setFilter] = useState('Semua')
  useEffect(() => { const f = () => setHash(location.hash); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  useEffect(() => { document.documentElement.classList.toggle('light', light); localStorage.setItem('theme', light ? 'light' : 'dark') }, [light])
  const detail = projects.find(p => hash === `#/proyek/${p.slug}`)
  useEffect(() => { if (detail) scrollTo(0, 0); else if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView() }, [hash, detail])
  const shown = projects.filter(p => filter === 'Semua' || p.category === filter)

  return (
    <MotionConfig reducedMotion="user">
      <header className="sticky top-0 z-10 border-b border-(--line) bg-(--card) backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-5 px-5 py-4 text-sm">
          <a href="#beranda" className="mr-auto text-base font-extrabold">Tirta Andes</a>
          <div className={`${open ? 'flex' : 'hidden'} order-last w-full flex-col gap-4 md:order-none md:flex md:w-auto md:flex-row`}>
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          </div>
          <button onClick={() => setLight(!light)} aria-label="Ganti tema">{light ? <Moon size={20} /> : <Sun size={20} />}</button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </nav>
      </header>
      {detail ? (
        <main className="mx-auto max-w-3xl px-5 py-14">
          <a href="#proyek" className="text-(--ac)">Kembali ke proyek</a>
          <h1 className="my-6 text-4xl font-extrabold">{detail.name}</h1>
          <Cover src={detail.image} name={detail.name} />
          <p className="mt-6 text-lg">{detail.desc}</p>
          <p className="mt-3 text-(--mute)">{[detail.category, detail.status, ...detail.tech].filter(Boolean).join(', ')}</p>
          {detail.url && <a className="btn solid mt-6" href={detail.url} target="_blank" rel="noreferrer">View Project</a>}
        </main>
      ) : (
        <main>
          <div id="beranda" className="relative overflow-hidden">
            <div aria-hidden className="grid-bg absolute inset-0" />
            <div className="relative mx-auto grid min-h-[85svh] max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-[2fr_1fr]">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <p className="mb-4 text-(--ac)">{profile.name}, Available for Projects</p>
                <h1 className="text-4xl leading-tight font-extrabold sm:text-6xl">Building Digital Solutions. Empowering Education. Connecting Technology.</h1>
                <p className="my-6 max-w-2xl text-(--mute)">Saya adalah pendidik dan praktisi teknologi yang berfokus pada pengembangan solusi digital, aplikasi, website, serta infrastruktur jaringan untuk menciptakan ekosistem yang lebih efektif, terintegrasi, dan inovatif.</p>
                <div className="flex flex-wrap gap-3">
                  <a className="btn solid" href="#proyek">Lihat Portofolio</a><a className="btn" href="#kontak">Hubungi Saya</a>
                  {profile.cv && <a className="btn" href={profile.cv} download>Download CV</a>}
                </div>
                <div className="mt-6 flex flex-wrap gap-5 text-sm">{socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}</div>
              </motion.div>
              <div className="relative mx-auto aspect-square w-64 lg:w-full">
                <motion.div aria-hidden className="absolute inset-0 rounded-full border border-dashed border-(--ac)" animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }} />
                {profile.photo
                  ? <img src={profile.photo} alt={profile.name} className="absolute inset-4 size-[calc(100%-2rem)] rounded-full object-cover" />
                  : <div className="card absolute inset-4 grid place-items-center !rounded-full text-6xl font-extrabold text-(--ac)">TA</div>}
              </div>
            </div>
          </div>
          <Section id="tentang" title="Tentang saya">
            <p className="max-w-3xl text-lg text-(--mute)">Saya tertarik pada dunia pendidikan, teknologi informasi, pengembangan perangkat lunak, dan infrastruktur jaringan. Saya menggabungkan pengalaman pendidikan dengan kemampuan teknis untuk membangun solusi digital bagi individu, organisasi, dan institusi pendidikan.</p>
            <ul className="mt-8 flex flex-wrap gap-3">{['Education & Teaching','Technology Practitioner','Web Development','Application Development','Network Engineering'].map(x => <li key={x} className="card !py-3">{x}</li>)}</ul>
          </Section>
          <Section id="keahlian" title="Keahlian">
            <div className="grid gap-5 md:grid-cols-2">{Object.entries(skills).map(([k, v]) => (
              <div key={k} className="card"><h3 className="mb-4 text-xl font-semibold text-(--ac)">{k}</h3>
                <ul className="flex flex-wrap gap-2 text-sm">{v.split(', ').map(s => <li key={s} className="rounded-full border border-(--line) px-3 py-1">{s}</li>)}</ul></div>))}</div>
          </Section>
          <Section id="proyek" title="Proyek unggulan">
            <div className="mb-8 flex flex-wrap gap-2 text-sm">{['Semua', ...categories].map(c => <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)} className={`btn ${filter === c ? 'solid' : ''}`}>{c}</button>)}</div>
            {!shown.length && <p>Belum ada proyek di kategori ini.</p>}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map(p => (
              <article key={p.slug} className="card flex flex-col gap-3">
                <Cover src={p.image} name={p.name} />
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-sm text-(--mute)">{p.desc}</p>
                <p className="text-sm text-(--ac)">{[p.status, ...p.tech].filter(Boolean).join(', ')}</p>
                <div className="mt-auto flex gap-2 text-sm"><a className="btn" href={`#/proyek/${p.slug}`}>Case Study</a>{p.url && <a className="btn solid" href={p.url} target="_blank" rel="noreferrer">View Project</a>}</div>
              </article>))}</div>
          </Section>
          <Section id="layanan" title="Layanan">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([t, d]) => <a href="#kontak" key={t} className="card hover:!border-(--ac)"><h3 className="mb-2 font-semibold">{t}</h3><p className="text-sm text-(--mute)">{d}</p></a>)}</div>
          </Section>
          <Section id="perjalanan" title="Pengalaman & perjalanan">
            {journey.length ? <ol className="border-l border-(--ac) pl-6">{journey.map(j => <li key={j.year + j.title} className="mb-6"><p className="text-(--ac)">{j.year}</p><h3 className="font-semibold">{j.title}</h3><p>{j.detail}</p></li>)}</ol>
              : <p className="text-(--mute)">Riwayat pendidikan, proyek, dan sertifikasi sedang disiapkan.</p>}
          </Section>
          <Section id="kontak" title="Hubungi saya"><Contact /></Section>
        </main>
      )}
      <footer className="px-5 py-10 text-center text-sm text-(--mute)">© 2026 Tirta Andes</footer>
      <div className="fixed right-4 bottom-4 flex flex-col gap-3">
        <a href="#beranda" aria-label="Kembali ke atas" className="card !rounded-full !p-3"><ArrowUp size={20} /></a>
        {wa && <a href={wa} aria-label="WhatsApp" className="btn solid !p-3"><MessageCircle size={20} /></a>}
      </div>
    </MotionConfig>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
