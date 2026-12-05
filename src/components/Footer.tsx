import { LuMail, LuPhone } from 'react-icons/lu';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa6';
import { navLinks, site, whatsappGreeting, whatsappLink } from '@/lib/data';

export function Footer() {
  return (
    <footer style={{ background: '#160e06', color: '#bfaa94' }}>
      {/* CTA strip */}
      <div className="border-b" style={{ borderColor: '#ffffff15' }}>
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p
                className="font-display text-[1.4rem] sm:text-[1.7rem]"
                style={{ color: '#fffdf7' }}
              >
                মৌসুম শেষ হওয়ার আগে অর্ডার করুন
              </p>
              <p className="mt-1 text-[13px]">
                শীত গেলে টাটকা খেজুর গুড় আর পাওয়া যায় না।
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a
                href="#order"
                className="rounded-lg px-6 py-3 text-[14px] font-bold text-white"
                style={{ background: '#b5451b' }}
              >
                অর্ডার করুন
              </a>
              <a
                href={whatsappLink(whatsappGreeting.order)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg px-6 py-3 text-[14px] font-bold text-white"
                style={{ background: '#25d366' }}
              >
                <FaWhatsapp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* main links */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p
              className="font-display text-[1.3rem]"
              style={{ color: '#fffdf7' }}
            >
              {site.name}
            </p>
            <p className="mt-2 text-[13px] leading-relaxed">
              গ্রামের গাছিদের কাছ থেকে সরাসরি খাঁটি খেজুর গুড়।
              <br />
              সারা বাংলাদেশে ক্যাশ অন ডেলিভারি।
            </p>
            <div className="mt-4 flex gap-2">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-lg border transition-colors hover:bg-white/10"
                style={{ borderColor: '#ffffff20' }}
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="h-4 w-4" />
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-lg border transition-colors hover:bg-white/10"
                style={{ borderColor: '#ffffff20' }}
                aria-label="Instagram"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p
              className="mb-3 text-[11px] font-bold uppercase tracking-widest"
              style={{ color: '#ffffff50' }}
            >
              পেজ
            </p>
            <ul className="space-y-2 text-[13px]">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="mb-3 text-[11px] font-bold uppercase tracking-widest"
              style={{ color: '#ffffff50' }}
            >
              যোগাযোগ
            </p>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4 shrink-0" />{' '}
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <LuPhone className="h-4 w-4 shrink-0" /> কল করুন
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2 break-all hover:text-white transition-colors"
                >
                  <LuMail className="h-4 w-4 shrink-0" /> {site.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p
              className="mb-3 text-[11px] font-bold uppercase tracking-widest"
              style={{ color: '#ffffff50' }}
            >
              ডেলিভারি
            </p>
            <ul className="space-y-2 text-[13px]">
              <li>
                🏙️ ঢাকার ভেতরে — ৳{site.delivery.inside.charge},{' '}
                {site.delivery.inside.time}
              </li>
              <li>
                🚚 ঢাকার বাইরে — ৳{site.delivery.outside.charge},{' '}
                {site.delivery.outside.time}
              </li>
              <li>✅ ক্যাশ অন ডেলিভারি</li>
              <li>↩️ পছন্দ না হলে ফেরত</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: '#ffffff10' }}>
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 flex flex-col items-center justify-between gap-1 text-[12px] sm:flex-row">
          <p>© ২০২৬ {site.name} · সর্বস্বত্ব সংরক্ষিত</p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href={site.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-white"
              style={{ color: '#d9a865' }}
            >
              Hakim Color
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
