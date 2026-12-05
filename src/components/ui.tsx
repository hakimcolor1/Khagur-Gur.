'use client';
import { motion } from 'framer-motion';
import { site } from '@/lib/data';

export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Tag = as === 'li' ? motion.li : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}

export function SectionTitle({
  number,
  label,
  title,
  subtitle,
  dark = false,
}: {
  number: string;
  label: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Reveal
      className={[
        'mb-10 border-t pt-6 sm:mb-14',
        dark ? 'border-white/15' : 'border-line',
      ].join(' ')}
    >
      <p
        className={['text-sm', dark ? 'text-night-muted' : 'text-muted'].join(
          ' '
        )}
      >
        <span
          className={[
            'font-display text-lg mr-2',
            dark ? 'text-night-accent' : 'text-brand',
          ].join(' ')}
        >
          {number}
        </span>
        {label}
      </p>
      <h2
        className={[
          'mt-3 max-w-3xl font-display leading-[1.18]',
          dark ? 'text-paper' : 'text-ink',
        ].join(' ')}
        style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            'mt-3 max-w-2xl text-[16px] leading-[1.85]',
            dark ? 'text-night-muted' : 'text-muted',
          ].join(' ')}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function SectionLabel({
  children,
  number,
  dark = false,
}: {
  children: React.ReactNode;
  number?: string;
  dark?: boolean;
}) {
  return (
    <p
      className={[
        'flex items-baseline gap-2 text-sm',
        dark ? 'text-night-muted' : 'text-muted',
      ].join(' ')}
    >
      {number && (
        <span
          className={[
            'font-display text-lg',
            dark ? 'text-night-accent' : 'text-brand',
          ].join(' ')}
        >
          {number}
        </span>
      )}
      <span>{children}</span>
    </p>
  );
}

export function Container({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={[
        'mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}

export function Logo({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <span className={['flex items-center gap-2.5', className].join(' ')}>
      <span
        className={[
          'grid h-9 w-9 place-items-center rounded-full',
          light ? 'bg-paper text-night' : 'bg-brand text-paper',
        ].join(' ')}
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M16 28V13" />
          <path d="M16 13c-2-4-6-5.5-10-5 3 .8 5.6 2.4 7 5M16 13c2-4 6-5.5 10-5-3 .8-5.6 2.4-7 5M16 13c-.6-3.6.6-7 3-8.6-.8 2.8-1.4 5.6-1.4 8.6M16 13c-3.6-1.4-7.6 0-9.4 3 3-1.4 6-2 8.6-2M16 13c3.6-1.4 7.6 0 9.4 3-3-1.4-6-2-8.6-2" />
        </svg>
      </span>
      <span className="leading-none">
        <span
          className={[
            'block font-display text-[1.3rem]',
            light ? 'text-paper' : 'text-ink',
          ].join(' ')}
        >
          {site.name}
        </span>
        <span
          className={[
            'text-[9px] tracking-[0.24em] uppercase',
            light ? 'text-night-muted' : 'text-muted',
          ].join(' ')}
        >
          {site.nameEn}
        </span>
      </span>
    </span>
  );
}
