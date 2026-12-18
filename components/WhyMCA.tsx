
"use client";

import { STARS } from "@/lib/util";
import Link from "next/link";

import {
  BiEditAlt,
  BiBuildings,
  BiCodeAlt,
  BiBriefcase,
  BiRightArrowAlt,
  BiTargetLock,
  BiBrain,
  BiRocket,
} from "react-icons/bi";

const pillars = [
  {
    number: "01",
    title: "Get Into MCA",
    description: "Entrance exams, eligibility & admissions",
    icon: BiTargetLock,
  },
  {
    number: "02",
    title: "Grow During MCA",
    description: "Knowledge, projects & industry skills",
    icon: BiBrain,
  },
  {
    number: "03",
    title: "Build Your Career",
    description: "Career paths, placements & job readiness",
    icon: BiRocket,
  },
];

export function McaJourneySection() {
  return (
    <section
      id="whyMCA"
      aria-labelledby="why-mca-heading"
      className="relative isolate w-full overflow-hidden px-5 py-16 scroll-mt-24 lg:px-0 lg:py-24"
    >
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#020617]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(8,51,80,1),transparent_60%)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_75%,rgba(20,83,45,0.22),transparent_460%)]" />

        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* STARS */}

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

      <div className="relative z-10 mx-auto max-w-7xl lg:px-0 px-5">

        {/* INTRO + VISUAL */}

        <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-4">

          {/* CONTENT */}

          <div>
            <div className="mb-5 inline-flex items-center gap-2.5">
              <span className="h-[2px] w-7 rounded-full bg-amber-500" />

              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400 sm:text-xs">
                Beyond The Degree
              </span>
            </div>

            <h2
              id="why-mca-heading"
              className="max-w-2xl font-serif text-[32px] font-bold leading-[1.12] tracking-tight text-cyan-50 sm:text-4xl lg:text-[48px]"
            >
              Is MCA Worth It in the{" "}
              <span className="text-amber-400">AI Era?</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
              An MCA is more than a postgraduate degree. Your choices
              matter — from preparing for entrance exams and selecting
              the right college to developing relevant tech skills and
              preparing for the evolving IT industry.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/mca-journey"
                className="group inline-flex items-center gap-2 rounded-lg bg-amber-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-900/20 transition-all duration-300 hover:bg-amber-500"
              >
                Explore MCA Guide

                <BiRightArrowAlt className="text-xl transition-transform group-hover:translate-x-1" />
              </Link>

              <span className="text-xs text-white/40">
                From entrance to employment
              </span>
            </div>
          </div>

          {/* MCA ORBIT VISUAL */}

          <div
            className="relative flex min-h-[290px] items-center justify-center overflow-hidden sm:min-h-[340px] lg:min-h-[380px]"
            aria-label="MCA journey connecting entrance exams, colleges, skills and careers"
          >
            {/* AMBIENT GLOW */}

            <div className="absolute h-52 w-52 rounded-full bg-cyan-500/10 blur-[65px] sm:h-64 sm:w-64" />

            {/* ORBIT RINGS */}

            <div className="absolute h-[245px] w-[245px] rotate-[-25deg] rounded-full border border-cyan-200/10 sm:h-[300px] sm:w-[300px]" />

            <div className="absolute h-[190px] w-[190px] rotate-[35deg] rounded-full border border-dashed border-amber-300/20 sm:h-[240px] sm:w-[240px]" />

            <div className="absolute h-[125px] w-[285px] rotate-[-28deg] rounded-[50%] border border-cyan-300/15 sm:h-[155px] sm:w-[360px]" />

            {/* CENTRAL MCA OBJECT */}

            <div className="animate-[float_5s_ease-in-out_infinite] relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-[32px] border border-white/15 bg-gradient-to-br from-[#164b63] via-[#082b40] to-[#020617] shadow-[0_25px_70px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.2)] [transform:perspective(800px)_rotateX(12deg)_rotateY(-12deg)] sm:h-40 sm:w-40">

              <div className="absolute inset-2 rounded-[25px] border border-white/[0.06]" />

              <span className="text-[11px] font-bold tracking-[0.3em] text-amber-400">
                YOUR FUTURE
              </span>

              <span className="mt-1 font-serif text-5xl font-bold tracking-tight text-white sm:text-6xl">
                MCA
              </span>

              <span className="mt-2 text-[9px] uppercase tracking-[0.22em] text-cyan-100/60 sm:text-[10px]">
                Think Beyond
              </span>

              <div className="absolute -bottom-3 h-3 w-20 rounded-full bg-black/50 blur-md" />
            </div>

            {/* ENTRANCE */}

            <div className="animate-[float_5s_ease-in-out_infinite] absolute left-[5%] top-[12%] z-20 flex items-center gap-2 rounded-xl border border-amber-200/20 bg-[#102d40]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:left-[8%]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                <BiEditAlt size={19} />
              </span>

              <div>
                <p className="text-xs font-bold text-white">Entrance</p>
                <p className="text-[9px] text-white/45">NIMCET · CET</p>
              </div>
            </div>

            {/* COLLEGE */}

            <div className="animate-[float_6s_ease-in-out_infinite] absolute right-[1%] top-[17%] z-20 flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-[#102d40]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:right-[4%]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                <BiBuildings size={19} />
              </span>

              <div>
                <p className="text-xs font-bold text-white">College</p>
                <p className="text-[9px] text-white/45">Find your fit</p>
              </div>
            </div>

            {/* SKILLS */}

            <div className="animate-[float_5.5s_ease-in-out_infinite] absolute bottom-[14%] left-[1%] z-20 flex items-center gap-2 rounded-xl border border-cyan-200/20 bg-[#102d40]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:left-[5%]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-300">
                <BiCodeAlt size={19} />
              </span>

              <div>
                <p className="text-xs font-bold text-white">Skills</p>
                <p className="text-[9px] text-white/45">AI · Tech · Data</p>
              </div>
            </div>

            {/* CAREER */}

            <div className="animate-[float_6.5s_ease-in-out_infinite] absolute bottom-[13%] right-[1%] z-20 flex items-center gap-2 rounded-xl border border-amber-200/20 bg-[#102d40]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:right-[4%]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                <BiBriefcase size={19} />
              </span>

              <div>
                <p className="text-xs font-bold text-white">Career</p>
                <p className="text-[9px] text-white/45">Your next step</p>
              </div>
            </div>
          </div>
        </div>

        {/* THREE PILLARS */}

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:mt-12">

          {pillars.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative flex items-center gap-4 overflow-hidden rounded-xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-md transition-all duration-300 hover:border-amber-400/30 hover:bg-white/[0.08] sm:p-5"
              >
                <span className="absolute -bottom-7 -right-3 font-serif text-7xl font-bold text-white/[0.025]">
                  {item.number}
                </span>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-500/10 text-amber-400 transition-all duration-300 group-hover:bg-amber-500 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-cyan-50 sm:text-base">
                    {item.title}
                  </p>

                  <p className="mt-1 text-xs leading-relaxed text-white/45">
                    {item.description}
                  </p>
                </div>

                <BiRightArrowAlt className="ml-auto shrink-0 text-xl text-white/30 transition-colors group-hover:text-amber-400" />
              </div>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Your MCA journey starts with clarity.
            </p>

            <p className="mt-1 text-xs leading-relaxed text-white/45">
              Make informed decisions about your degree, college and career.
            </p>
          </div>

          <Link
            href="/mca-journey"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
          >
            Discover Your MCA Roadmap

            <BiRightArrowAlt className="text-xl transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
