/* eslint-disable react-hooks/set-state-in-effect */

"use client";

import { useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";
import { BiTargetLock, BiBuildings, BiTrendingUp } from "react-icons/bi";
import { FiArrowUpRight, FiCheck, FiPlay, FiUsers } from "react-icons/fi";
import { STARS } from "@/lib/util";

type Feature = {
  icon: IconType;
  stage: string;
  number: string;
  title: string;
  description: string;
  points: string[];
};

const features: Feature[] = [
  {
    icon: BiTargetLock,
    stage: "ENTRANCE",
    number: "01",
    title: "Prepare with Clarity",
    description:
      "Build a focused preparation strategy with the right learning resources, mock tests and guidance for your MCA entrance exams.",
    points: [
      "NIMCET, MAH MCA CET & CUET PG",
      "Mock tests and study resources",
      "Exam strategy and preparation guidance",
    ],
  },
  {
    icon: BiBuildings,
    stage: "COLLEGE",
    number: "02",
    title: "Choose the Right College",
    description:
      "Make an informed college decision. Explore institutions, understand admission possibilities and find options that align with your goals.",
    points: [
      "College and admission guidance",
      "Cutoffs, fees and placements",
      "Rank-based college selection",
    ],
  },
  {
    icon: BiTrendingUp,
    stage: "CAREER",
    number: "03",
    title: "Build Your Career",
    description:
      "Turn your MCA degree into a career foundation. Develop relevant technical skills and prepare for internships and opportunities in tech.",
    points: [
      "Programming, DSA and technical skills",
      "Projects, resume and LinkedIn",
      "Interview and placement preparation",
    ],
  },
];

const stats = [
  { value: "10K+", label: "Students" },
  { value: "50+", label: "Mock Tests" },
  { value: "40+", label: "Colleges" },
];

function FeatureGrid({ features }: { features: Feature[] }) {
  const [visible, setVisible] = useState<boolean[]>(() =>
    features.map(() => false),
  );

  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setVisible(features.map(() => true));
      return;
    }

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
        { threshold: 0.12 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, [features.length]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
      {features.map((feature, i) => {
        const Icon = feature.icon;
        const shown = visible[i];

        return (
          <article
            key={feature.stage}
            ref={(el: HTMLDivElement | null) => {
              refs.current[i] = el;
            }}
            style={{
              transitionDelay: shown ? `${i * 100}ms` : "0ms",
            }}
            className={`
              group relative overflow-hidden rounded-2xl
              border border-white/10 bg-[#f8f7f4]
              p-5 sm:p-6 lg:p-7
              flex flex-col
              transition-all duration-700 ease-out
              hover:-translate-y-1
              hover:border-[#E17100]/50
              hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)]
              motion-reduce:transition-none motion-reduce:transform-none
              ${shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
            `}
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#E17100] via-[#E17100]/50 to-transparent" />

            {/* Decorative number */}
            <span className="absolute -right-2 -top-5 text-[100px] leading-none font-black tracking-tighter text-[#053345]/[0.035] select-none pointer-events-none">
              {feature.number}
            </span>

            {/* Card header */}
            <div className="relative flex items-center justify-between mb-7">
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex h-12 w-12 items-center justify-center
                    rounded-xl bg-[#053345]
                    text-[#E17100]
                    shadow-[0_6px_15px_rgba(5,51,69,0.15)]
                    transition-transform duration-300
                    group-hover:scale-105
                  "
                >
                  <Icon className="h-6 w-6" />
                </div>

                <span className="text-[11px] font-extrabold tracking-[0.16em] text-[#E17100]">
                  {feature.stage}
                </span>
              </div>

              <span className="text-sm font-bold text-[#053345]/30">
                {feature.number}
              </span>
            </div>

            {/* Content */}
            <div className="relative">
              <h3 className="text-xl sm:text-[22px] font-bold tracking-tight text-[#053345] leading-snug">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-[#053345]/65">
                {feature.description}
              </p>
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-[#053345]/10" />

            {/* Points */}
            <ul className="relative mt-auto space-y-3">
              {feature.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13px] leading-5 font-medium text-[#053345]/80"
                >
                  <span className="mt-0.5 flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-[#E17100]/10">
                    <FiCheck
                      size={11}
                      className="text-[#E17100]"
                      strokeWidth={3}
                    />
                  </span>

                  {point}
                </li>
              ))}
            </ul>

            {/* Bottom decorative accent */}
            <div className="mt-7 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#053345]/35">
                Crackora Journey
              </span>

              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#053345]/10 text-[#053345] transition-all duration-300 group-hover:border-[#E17100] group-hover:bg-[#E17100] group-hover:text-white">
                <FiArrowUpRight size={15} />
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function WhyCrackora() {
  return (
    <section
      aria-labelledby="why-crackora-heading"
      className="
        relative w-full overflow-hidden
        bg-[#020617]
        py-16 sm:py-20 lg:py-24
        px-4 sm:px-6 lg:px-8
      "
    >
      {/* Background atmosphere */}
        <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#020617]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(8,51,80,1),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(20,83,45,0.22),transparent_4600%)]" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Stars */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {STARS.map((star) => (
          <span
            key={star.id}
            className={`absolute rounded-full ${
              star.amber ? "bg-amber-300" : "bg-white"
            }`}
            style={{
              top: star.top,
              left: star.left,
              width: star.w,
              height: star.w,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl lg:px-0 px-5">
        {/* INTRO */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-14 lg:mb-20">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E17100]/30 bg-[#E17100]/10 px-3.5 py-2 mb-5">
              <span className="h-2 w-2 rounded-full bg-[#E17100]" />

              <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-amber-400">
                Why Crackora
              </span>
            </div>

            <h2
              id="why-crackora-heading"
              className="
                text-3xl sm:text-4xl lg:text-[46px]
                font-extrabold tracking-tight
                leading-[1.12]
                text-[#f8f7f4]
              "
            >
              Your MCA journey.
              <span className="block text-[#E17100] mt-2">
                Guidance at every step.
              </span>
            </h2>

            <div className="mt-6 h-1 w-16 rounded-full bg-[#E17100]" />

            <p className="mt-6 max-w-xl text-sm sm:text-base leading-[1.9] text-cyan-50/70">
              Getting into an MCA college is only the beginning. Crackora
              supports you through entrance preparation, college selection and
              career development — helping you make informed decisions from your
              first exam to your first opportunity in tech.
            </p>

            {/* Stats */}
            <div className="mt-9 grid grid-cols-3 max-w-md rounded-2xl border border-white/10 bg-white/[0.04] divide-x divide-white/10">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3 py-4 sm:px-5 sm:py-5">
                  <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#E17100]">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-[9px] sm:text-[10px] font-bold tracking-[0.12em] uppercase text-cyan-100/50">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Video */}
          <div className="relative">
            {/* Accent glow */}
            <div className="absolute -inset-3 rounded-[2rem] bg-[#E17100]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#053345] p-1.5 shadow-[0_25px_65px_rgba(0,0,0,0.35)]">
              <div className="relative aspect-video overflow-hidden rounded-xl bg-[#053345]">
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src="https://www.youtube.com/embed/5UA_XiBI-hk"
                  title="Discover the complete MCA journey with Crackora"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E17100] text-white">
                    <FiPlay size={14} fill="currentColor" />
                  </span>

                  <div>
                    <p className="text-xs font-bold text-white">
                      Discover Crackora
                    </p>
                    <p className="text-[10px] text-cyan-100/55">
                      Your MCA journey, explained
                    </p>
                  </div>
                </div>

                <FiUsers className="text-cyan-100/50" size={19} />
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute -top-3 right-5 rounded-full border border-[#E17100]/30 bg-[#053345] px-3 py-1.5 text-[10px] font-bold tracking-wider text-amber-400 shadow-lg">
              ENTRANCE TO CAREER
            </div>
          </div>
        </div>

        {/* JOURNEY HEADING */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E17100]">
              YOUR JOURNEY STARTS HERE
            </span>

            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#f8f7f4]">
              One journey.
              <span className="text-[#E17100]"> Three milestones.</span>
            </h3>
          </div>

          <p className="max-w-sm text-sm leading-6 text-cyan-100/55">
            From preparing for entrance exams to building your career, get the
            guidance you need at every stage.
          </p>
        </div>

        {/* JOURNEY CARDS */}
        <FeatureGrid features={features} />

        {/* Bottom journey line */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[10px] sm:text-xs font-bold tracking-[0.12em] uppercase text-cyan-100/45">
          <span>Entrance</span>
          <span className="text-[#E17100]">→</span>
          <span>College</span>
          <span className="text-[#E17100]">→</span>
          <span>Career</span>
        </div>
      </div>
    </section>
  );
}
