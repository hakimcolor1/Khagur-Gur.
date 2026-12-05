import { LuMail, LuPhone } from 'react-icons/lu';
import {
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from 'react-icons/fa6';
import { navLinks, site, whatsappGreeting, whatsappLink } from '@/lib/data';
import { Container, Logo } from './ui';

export function Footer() {
  return (
    <footer className="bg-night text-night-muted">
      {/* simple cta strip */}
      <div className="border-b border-white/10">
        <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-[1.5rem] text-paper sm:text-[1.8rem]">
              মৌসুম শেষ হওয়ার আগেই অর্ডার করুন
            </p>
            <p className="mt-1 text-[14px]">
              শীত চলে গেলে টাটকা খেজুর গুড় আর পাওয়া যায় না।
            </p>
          </div>
          <div className="flex shrink-0 gap-3">
            <a
              href="#order"
              className="rounded-full bg-brand px-6 py-3 text-[14px] font-semibold text-white hover:bg-brand-dark transition-colors"
            >
              অর্ডার করুন
            </a>
            <a
              href={whatsappLink(whatsappGreeting.order)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-[14px] font-semibold text-paper hover:bg-white/10 transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </Container>
      </div>

      {/* links grid */}
      <Container className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed">
            গ্রামের গাছিদের কাছ থেকে সরাসরি খেজুর গুড়। সারা দেশে ক্যাশ অন
            ডেলিভারি।
          </p>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-paper/50">
            লিংক
          </p>
          <ul className="mt-3 space-y-2 text-[14px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-paper transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-paper/50">
            যোগাযোগ
          </p>
          <ul className="mt-3 space-y-2.5 text-[14px]">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-paper transition-colors"
              >
                <FaWhatsapp className="h-4 w-4 shrink-0" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="flex items-center gap-2.5 hover:text-paper transition-colors"
              >
                <LuPhone className="h-4 w-4 shrink-0" /> কল করুন
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2.5 break-all hover:text-paper transition-colors"
              >
                <LuMail className="h-4 w-4 shrink-0" /> {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[12px] font-semibold uppercase tracking-widest text-paper/50">
            সোশ্যাল
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { href: whatsappLink(), label: 'WhatsApp', Icon: FaWhatsapp },
              { href: site.portfolio, label: 'Portfolio', Icon: FaGlobe },
              { href: site.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
              { href: site.instagram, label: 'Instagram', Icon: FaInstagram },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-paper hover:bg-white/10 transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-1.5 py-5 pb-24 text-[13px] sm:flex-row sm:pb-5">
          <p>© ২০২৬ {site.name}</p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href={site.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper hover:underline"
            >
              Hakim Color
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
