
/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
});

const body = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
});

type Slot = 'left' | 'right';
type View = 'both' | Slot;

type Founder = {
  firstName: string;
  fullName: string;
  role: string;
  askAbout: string[];
};

// Positions match the latest /public/us.jpeg photograph.
const FOUNDERS: Record<Slot, Founder> = {
  right: {
    firstName: 'Azad Sir',
    fullName: 'Azad Sir',
    role: 'Educator',
    askAbout: [
      'MAH MCA CET and NIMCET preparation',
      'Entrance exam strategies',
      'Study plans and exam preparation',
    ],
  },

  left: {
    firstName: 'Mitesh Sir',
    fullName: 'Mitesh Gandhi',
    role: 'Co-founder',
    askAbout: [
      'Life after MCA and career opportunities',
      'Skills, internships and first jobs',
      'Resumes and career direction',
    ],
  },
};

const COPY = {
  eyebrow: 'THE PEOPLE BEHIND CRACKORA',

  headline: 'Meet the people behind your MCA journey.',

  intro:
    'Choosing the right entrance exam, preparing for MAH MCA CET or NIMCET, finding the right MCA college, and planning what comes next can feel overwhelming. Crackora was built to make these decisions simpler. We believe students deserve more than study material and generic advice — they deserve clarity, honest guidance, and access to people who understand their journey. That is why our founders are directly involved in helping students make informed academic and career decisions.',

  togetherNote:
    'From MCA entrance exam preparation and exam strategies to college selection, counselling, skill development and career planning after MCA, we focus on the questions that genuinely matter to students. Whether you are just beginning your MCA journey or figuring out your next step after graduation, our goal is to help you move forward with greater clarity and confidence. No unnecessary confusion, no unrealistic promises — just practical guidance and a clear direction.',

  ctaLabel: 'Book Your Personalised 1-on-1 Counselling',

  ctaHref: '/counselling',

  hint:
    'Tap either founder in the photograph or select their name to bring them into focus.',
};

const FRAME: Record<View, { left: string; width: string }> = {
  both: { left: '5%', width: '90%' },
  left: { left: '4%', width: '46%' },
  right: { left: '50%', width: '46%' },
};

const BG = '#f8f7f4';
const PANEL = BG;
const INK = '#0F2A3D';
const BLUE = '#1F5F8B';
const ORANGE = '#E87722';

const maskLeft: CSSProperties = {
  WebkitMaskImage: 'linear-gradient(to right, #000 68%, transparent)',
  maskImage: 'linear-gradient(to right, #000 68%, transparent)',
};

const maskRight: CSSProperties = {
  WebkitMaskImage: 'linear-gradient(to left, #000 68%, transparent)',
  maskImage: 'linear-gradient(to left, #000 68%, transparent)',
};

export default function FoundersFocus() {
  const [pinned, setPinned] = useState<View>('both');
  const [hovered, setHovered] = useState<Slot | null>(null);
  const [revealed, setRevealed] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);

  const view: View = hovered ?? pinned;
  const active = view === 'both' ? null : FOUNDERS[view];
  const frame = FRAME[view];

  // Reveal the photograph when it enters the viewport.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const toggle = (slot: Slot) => {
    setPinned((current) => (current === slot ? 'both' : slot));
  };

  // Mouse hover previews the founder.
  // Touch and keyboard interactions use click.
  const hoverProps = (slot: Slot) => ({
    onPointerEnter: (event: React.PointerEvent) => {
      if (event.pointerType === 'mouse') {
        setHovered(slot);
      }
    },

    onPointerLeave: (event: React.PointerEvent) => {
      if (event.pointerType === 'mouse') {
        setHovered(null);
      }
    },

    onClick: () => toggle(slot),
  });

  return (
    <section
      aria-labelledby="founders-heading"
      className={`${body.className} relative overflow-hidden py-16 sm:py-24 lg:py-28`}
      style={{ color: INK, backgroundColor: BG }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* FULL-WIDTH HEADING AND INTRODUCTION */}
        <header className="mb-12 sm:mb-16 lg:mb-20">

          <p
            className="mb-5 text-xs font-bold uppercase tracking-[0.22em] sm:text-sm"
            style={{ color: ORANGE }}
          >
            {COPY.eyebrow}
          </p>

          <h2
            id="founders-heading"
            className={`${display.className} max-w-5xl text-[2.5rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl`}
          >
            {COPY.headline}
          </h2>

          <p className="mt-6 max-w-5xl text-base leading-[1.85] text-[#4A6275] sm:text-lg lg:mt-8">
            {COPY.intro}
          </p>

          <div
            className="mt-8 h-px w-full"
            style={{ backgroundColor: `${INK}18` }}
          />
        </header>

        {/* TWO-COLUMN SECTION */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-x-16">

          {/* LEFT: FOUNDER INFORMATION */}
          <div className="order-2 lg:order-1 lg:col-span-5">

            <div
              aria-live="polite"
              className="min-h-[9rem] border-l-2 pl-5 sm:pl-7"
              style={{ borderColor: ORANGE }}
            >
              {active ? (
                <>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5C7080]">
                    GET TO KNOW YOUR MENTOR
                  </p>

                  <h3
                    className={`${display.className} text-2xl font-semibold sm:text-3xl`}
                  >
                    Ask {active.firstName} about
                  </h3>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {active.askAbout.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full border px-3.5 py-2 text-sm leading-snug"
                        style={{
                          borderColor: `${BLUE}40`,
                          color: BLUE,
                        }}
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#5C7080]">
                    ONE SHARED PURPOSE
                  </p>

                  <h3
                    className={`${display.className} text-2xl font-semibold sm:text-3xl`}
                  >
                    Clarity before confidence.
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#2B4357]">
                    {COPY.togetherNote}
                  </p>
                </>
              )}
            </div>

            {/* COUNSELLING CTA */}
            <div className="mt-9">
              <Link
                href={COPY.ctaHref}
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full px-7 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1F5F8B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E87722] sm:w-auto sm:text-base"
                style={{ backgroundColor: INK }}
              >
                {COPY.ctaLabel}
                <span className="ml-3 text-lg" aria-hidden="true">
                  →
                </span>
              </Link>

              <p className="mt-4 text-sm leading-relaxed text-[#5C7080]">
                Have questions about entrance exams, MCA colleges or your
                next career move? Let`s talk.
              </p>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE FOUNDERS PHOTOGRAPH */}
          <div className="order-1 lg:order-2 lg:col-span-7">

            <div
              ref={stageRef}
              className="relative isolate aspect-[3/2] overflow-hidden"
              style={{ backgroundColor: PANEL }}
            >

              {/* Main photograph */}
              <Image
                src="/us.jpeg"
                alt="Meet the Crackora founders, Azad Sir and Mitesh Gandhi, standing together in their Crackora polo shirts"
                fill
                priority={false}
                sizes="(min-width: 1024px) 58vw, 100vw"
                className={`object-cover mix-blend-multiply transition-[filter,transform] duration-[1600ms] ease-out motion-reduce:transition-none ${
                  revealed ? 'blur-0 scale-100' : 'blur-xl scale-[1.04]'
                }`}
              />

              {/* Bottom fade */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
                style={{
                  backgroundImage: `linear-gradient(to top, ${BG}, ${BG}00)`,
                }}
              />

              {/* Blur the left founder when right is selected */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 left-0 w-[56%] backdrop-blur-[7px] transition-opacity duration-500 motion-reduce:transition-none ${
                  view === 'right' ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  ...maskLeft,
                  backgroundColor: `${PANEL}73`,
                }}
              />

              {/* Blur the right founder when left is selected */}
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-y-0 right-0 w-[56%] backdrop-blur-[7px] transition-opacity duration-500 motion-reduce:transition-none ${
                  view === 'left' ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  ...maskRight,
                  backgroundColor: `${PANEL}73`,
                }}
              />

              {/* Animated focus frame */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[3%] top-[5%] transition-[left,width,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"
                style={{
                  left: frame.left,
                  width: frame.width,
                  opacity: revealed ? 1 : 0,
                  transitionDelay: revealed ? '0ms' : '900ms',
                }}
              >
                <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-[#E87722] sm:h-6 sm:w-6" />

                <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-[#E87722] sm:h-6 sm:w-6" />

                <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#E87722] sm:h-6 sm:w-6" />

                <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-[#E87722] sm:h-6 sm:w-6" />
              </div>

              {/* Interactive image zones */}
              {(['left', 'right'] as Slot[]).map((slot) => (
                <button
                  key={slot}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  {...hoverProps(slot)}
                  className={`absolute inset-y-0 z-10 w-1/2 cursor-pointer touch-manipulation [-webkit-tap-highlight-color:transparent] ${
                    slot === 'left' ? 'left-0' : 'right-0'
                  }`}
                />
              ))}
            </div>

            {/* FOUNDER NAMES */}
            <div
              className="grid grid-cols-2 gap-3 border-t sm:gap-5"
              style={{ borderColor: `${INK}25` }}
            >
              {(['left', 'right'] as Slot[]).map((slot) => {
                const founder = FOUNDERS[slot];
                const isActive = view === slot;
                const dimmed = view !== 'both' && !isActive;

                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={pinned === slot}
                    {...hoverProps(slot)}
                    className={`relative min-h-[68px] touch-manipulation px-2 pb-3 pt-5 transition-opacity duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E87722] motion-reduce:transition-none ${
                      slot === 'right' ? 'text-right' : 'text-left'
                    } ${dimmed ? 'opacity-45' : 'opacity-100'}`}
                  >
                    <span
                      aria-hidden
                      className={`absolute -top-px h-0.5 w-full bg-[#E87722] transition-transform duration-500 ${
                        slot === 'right' ? 'origin-right' : 'origin-left'
                      } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                    />

                    <span
                      className={`${display.className} block text-lg font-semibold leading-tight sm:text-2xl`}
                    >
                      {founder.fullName}
                    </span>

                    <span className="mt-1 block text-sm text-[#4A6275]">
                      {founder.role}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[#5C7080] sm:text-sm">
              {COPY.hint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
