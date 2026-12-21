import React, { useEffect, useRef, useState } from 'react';
import type { RoutePath } from '../data/clubData';

export function ClubLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2.5 md:gap-3">
      <img
        src="/vereinslogo-mark.png"
        alt="Vereinslogo SG Eintracht Großjena e.V. – Bogenschützen"
        className={`${
          compact ? 'h-12' : 'h-12 sm:h-[52px] md:h-[56px]'
        } w-auto shrink-0 object-contain block`}
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`whitespace-nowrap font-display font-semibold tracking-[0.01em] text-tan ${
            compact ? 'text-[15.5px]' : 'text-[15px] sm:text-[16.5px] xl:text-[18px]'
          }`}
        >
          SG Eintracht Großjena e.V.
        </span>
        <span className="whitespace-nowrap font-body text-[9.5px] font-medium uppercase tracking-[0.22em] text-tan/85 sm:text-[10px]">
          Bogenschützen
        </span>
      </span>
    </span>
  );
}

export function FacebookIcon({ className = 'h-[17px] w-[17px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} fill-current block`} aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.5 9.9v-7H7.9V12h2.6V9.8c0-2.6 1.6-4 3.9-4 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6V12h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
    </svg>
  );
}

export function RingMark({
  size = 'md',
  className = '',
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClass =
    size === 'xs'
      ? 'h-4 w-4'
      : size === 'sm'
        ? 'h-[22px] w-[22px]'
        : size === 'lg'
          ? 'h-11 w-11'
          : 'h-[34px] w-[34px]';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 rounded-full border-[1.5px] border-current ${sizeClass} ${className}`}
    >
      <span className="absolute inset-[22%] rounded-full border-[1.5px] border-current" />
      <span className="absolute inset-[44%] rounded-full bg-current" />
    </span>
  );
}

export function Eyebrow({
  children,
  light = false,
  className = '',
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-body text-[12.5px] font-semibold uppercase tracking-[0.16em] ${
        light ? 'text-tan' : 'text-leather'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-px w-[22px] ${light ? 'bg-tan' : 'bg-leather'}`}
      />
      {children}
    </span>
  );
}

export function Reveal({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function PageHero({
  breadcrumb,
  title,
  onNavigate,
}: {
  breadcrumb: string;
  title: string;
  onNavigate: (path: RoutePath) => void;
}) {
  return (
    <section className="bg-ink pb-16 pt-[152px] text-sand md:pt-[160px]">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="mb-4 text-[13px] text-tan">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="transition-colors hover:text-white"
          >
            Startseite
          </a>
          <span className="mx-2 text-tan/70">/</span>
          <span>{breadcrumb}</span>
        </div>
        <h1 className="font-display text-[clamp(32px,5vw,52px)] font-semibold leading-[1.12] text-white">
          {title}
        </h1>
      </div>
    </section>
  );
}

export function CarpoolNote({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex max-w-[58ch] items-start gap-3 border-l-[3px] border-teal bg-teal/[0.07] px-5 py-4 text-[14px] text-ink-soft ${className}`}
    >
      <RingMark size="sm" className="mt-0.5 text-teal" />
      <span>
        Zu den meisten Turnieren bilden wir Fahrgemeinschaften – so kommt jeder mit, der möchte,
        auch ohne eigenes Auto oder Führerschein. Einfach bei uns melden.
      </span>
    </div>
  );
}
