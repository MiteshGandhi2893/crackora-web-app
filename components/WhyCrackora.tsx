"use client";

import { useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import { BiTargetLock, BiBuildings, BiTrendingUp } from "react-icons/bi";
import { h2 } from "@/data/tailwind-utils";
import { STARS } from "@/lib/util";

type Feature = {
  icon: IconType;
  stage: string;
  title: string;
  description: string;
  points: string[];
};

const features: Feature[] = [
  {
    icon: BiTargetLock,
    stage: "01 / ENTRANCE",
    title: "Prepare with Clarity",
    description:
      "Get the right preparation strategy, learning resources and practice to approach your MCA entrance exams with confidence.",
    points: [
      "NIMCET, MAH MCA CET & CUET PG",
      "Mock tests and study resources",
      "Exam strategy and mentorship",
    ],
  },
  {
    icon: BiBuildings,
    stage: "02 / COLLEGE",
    title: "Choose the Right College",
    description:
      "Your college decision matters. Understand admission processes, compare institutions and find options that match your rank and goals.",
    points: [
      "College and admission guidance",
      "Cutoffs, fees and placements",
      "Rank-based college selection",
    ],
  },
  {
    icon: BiTrendingUp,
    stage: "03 / CAREER",
    title: "Build a Career That Matters",
    description:
      "An MCA degree is just the beginning. Develop relevant technical skills and prepare yourself for internships, placements and opportunities in tech.",
    points: [
      "Programming, DSA and tech skills",
      "Projects, resume and LinkedIn",
      "Interview and placement preparation",
    ],
  },
];

const stats = [
  ["10K+", "Students"],
  ["50+", "Mock Tests"],
  ["40+", "Colleges"],
] as const;

function FeatureGrid({ features }: { features: Feature[] }) {
  const [visible, setVisible] = useState<boolean[]>(() =>
    features.map(() => false),
  );

  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    refs.current.forEach((el, i) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => {
              if (prev[i]) return prev;
              const next = [...prev];
              next[i] = true;
              return next;
            });
            observer.disconnect();
          }
        },
        { threshold: 0.15 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
      {features.map((f, i) => {
        const Icon = f.icon;
        const shown = visible[i];

        return (
          <div
            key={f.stage}
            ref={(el) => {
              refs.current[i] = el;
            }}
            style={{
              transitionDelay: shown ? `${i * 100}ms` : "0ms",
            }}
            className={`group rounded-2xl border border-white/10
              bg-white p-6 lg:p-7 flex flex-col gap-5
              transition-all duration-700 ease-out
              hover:-translate-y-1 hover:shadow-xl
              ${
                shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
          >
            <div className="flex items-center justify-between">
              <div
                className="w-11 h-11 rounded-xl bg-amber-500
                flex items-center justify-center text-white
                transition-transform duration-300
                group-hover:scale-105"
              >
                <Icon className="w-5 h-5" />
              </div>

              <span
                className="text-xs font-bold tracking-widest
                text-amber-600"
              >
                {f.stage}
              </span>
            </div>

            <div className="space-y-2">
              <h3
                className="text-xl font-semibold text-cyan-950
                leading-snug"
              >
                {f.title}
              </h3>

              <p className="text-sm text-cyan-950/65 leading-[1.8]">
                {f.description}
              </p>
            </div>

            <div className="h-px bg-slate-100" />

            <ul className="space-y-3 mt-auto">
              {f.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm
                    text-cyan-950/80"
                >
                  <span className="text-amber-600 font-bold">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function WhyCrackora() {
  return (
    <section
      className="relative w-full overflow-hidden
      bg-[#020617] py-16 sm:py-20 lg:py-24 px-5"
    >
      {/* Background */}
   <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#020617]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(8,51,80,1),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(20,83,45,0.22),transparent_4600%)]" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Stars */}
      <div
        className="absolute inset-0 overflow-hidden
          pointer-events-none"
        aria-hidden="true"
      >
        {STARS.map((s) => (
          <span
            key={s.id}
            className={`absolute rounded-full ${
              s.amber ? "bg-amber-300" : "bg-white"
            }`}
            style={{
              top: s.top,
              left: s.left,
              width: s.w,
              height: s.w,
              opacity: s.opacity,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div
          className="flex flex-col lg:flex-row gap-10
          lg:gap-16 items-start lg:items-center mb-14 lg:mb-16"
        >
          <div className="lg:w-1/2 flex flex-col gap-4">
            <span
              className="text-sm font-bold tracking-[0.22em]
              uppercase text-amber-500"
            >
              WHY CRACKORA
            </span>

            <h2
              className={`font-serif ${h2.lg} ${h2.sm}
              ${h2.default} text-[#f8f7f4] leading-[1.2]
              tracking-tight`}
            >
              Your MCA Journey{" "}
              <span className="block text-amber-500  mt-1">
                Our Guidance.
              </span>
            </h2>

            <div className="h-1 w-12 bg-amber-500 rounded-full" />

            <p
              className="text-cyan-50/70 text-[15px]
              sm:text-base leading-[1.85] max-w-xl"
            >
              Getting into an MCA college is only the beginning. Crackora
              supports you through entrance preparation, college selection and
              career development — helping you make informed decisions from your
              first exam to your first opportunity in tech.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-7 sm:gap-10 pt-3">
              {stats.map(([num, label]) => (
                <div key={label} className="flex flex-col gap-1">
                  <span
                    className="font-serif text-2xl
                    sm:text-3xl text-amber-500 font-bold"
                  >
                    {num}
                  </span>

                  <span
                    className="text-[10px] sm:text-xs
                    text-cyan-100/50 tracking-widest uppercase"
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Video */}
          <div className="lg:w-1/2 w-full">
            <div
              className="relative w-full aspect-video
              rounded-2xl overflow-hidden
              border border-white/10
              shadow-[0_15px_50px_rgba(0,0,0,0.3)]"
            >
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/5UA_XiBI-hk"
                title="Discover the complete MCA journey with Crackora"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write;
                  encrypted-media; gyroscope; picture-in-picture;
                  web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Three stages */}
        <div
          className="mb-8 flex flex-col sm:flex-row
          sm:items-end justify-between gap-3"
        >
          <div>
            <span
              className="text-xs font-bold uppercase
              tracking-[0.2em] text-amber-500"
            >
              YOUR JOURNEY STARTS HERE
            </span>

            <h3
              className="text-xl sm:text-2xl font-serif
              text-white mt-2"
            >
              One journey. Three important milestones.
            </h3>
          </div>

          <p className="text-sm text-cyan-100/50 max-w-xs">
            The right guidance at every stage makes a difference.
          </p>
        </div>

        <FeatureGrid features={features} />
      </div>
    </section>
  );
}
