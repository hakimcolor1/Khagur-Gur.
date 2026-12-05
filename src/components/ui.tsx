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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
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
        'mb-7 border-b-2 pb-3',
        dark ? 'border-white/20' : 'border-brand',
      ].join(' ')}
    >
      <h2
        className={[
          'font-display text-[1.5rem] sm:text-[1.9rem]',
          dark ? 'text-white' : 'text-ink',
        ].join(' ')}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={[
            'mt-1 text-[13px]',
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
      className={['mx-auto w-full max-w-6xl px-4 sm:px-6', className].join(' ')}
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
          'flex h-9 w-9 items-center justify-center rounded-lg font-display text-[1.1rem] font-bold',
          light ? 'bg-paper text-night' : 'bg-brand text-white',
        ].join(' ')}
      >
        র
      </span>
      <div className="leading-none">
        <span
          className={[
            'block font-display text-[1.2rem]',
            light ? 'text-white' : 'text-ink',
          ].join(' ')}
        >
          {site.name}
        </span>
        <span
          className={[
            'block text-[9px] tracking-widest uppercase',
            light ? 'text-night-muted' : 'text-muted',
          ].join(' ')}
        >
          {site.nameEn}
        </span>
      </div>
    </span>
  );
}
