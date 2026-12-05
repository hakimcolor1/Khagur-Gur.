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
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
        'mb-8 border-b pb-4',
        dark ? 'border-white/15' : 'border-line',
      ].join(' ')}
    >
      <p
        className={[
          'text-[12px] font-semibold uppercase tracking-widest',
          dark ? 'text-night-muted' : 'text-muted',
        ].join(' ')}
      >
        {label}
      </p>
      <h2
        className={[
          'mt-2 font-display text-[1.5rem] sm:text-[1.9rem]',
          dark ? 'text-white' : 'text-ink',
        ].join(' ')}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            'mt-1.5 text-[14px]',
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
      className={['text-[13px]', dark ? 'text-night-muted' : 'text-muted'].join(
        ' '
      )}
    >
      {number && (
        <span
          className={[
            'font-bold mr-1',
            dark ? 'text-night-accent' : 'text-brand',
          ].join(' ')}
        >
          {number}
        </span>
      )}
      {children}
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
      className={['mx-auto w-full max-w-6xl px-4 sm:px-5', className].join(' ')}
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
    <span className={['flex items-center gap-2', className].join(' ')}>
      <span
        className={[
          'grid h-8 w-8 place-items-center rounded-lg text-sm font-bold',
          light ? 'bg-white text-night' : 'bg-brand text-white',
        ].join(' ')}
      >
        গু
      </span>
      <span>
        <span
          className={[
            'block font-display text-[1.2rem] leading-none',
            light ? 'text-white' : 'text-ink',
          ].join(' ')}
        >
          {site.name}
        </span>
        <span
          className={[
            'text-[9px] tracking-wider uppercase',
            light ? 'text-night-muted' : 'text-muted',
          ].join(' ')}
        >
          {site.nameEn}
        </span>
      </span>
    </span>
  );
}
