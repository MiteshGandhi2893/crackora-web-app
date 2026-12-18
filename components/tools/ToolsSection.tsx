
"use client";

import { h2 } from "@/data/tailwind-utils";
import Image from "next/image";
import Link from "next/link";
import {
  BiBuildings,
  BiGitCompare,
  BiBarChartAlt2,
  BiLineChart,
  BiCalendarCheck,
  BiWallet,
  BiRightArrow,
  BiTargetLock,
  BiCalculator,
  BiBookOpen,
} from "react-icons/bi";

const tools = [
  {
    icon: BiBuildings,
    name: "College Predictor",
    description: "Discover colleges based on your expected rank.",
    color: "bg-amber-50 text-amber-700",
    featured: true,
  },
  {
    icon: BiGitCompare,
    name: "College Comparison",
    description: "Compare colleges and make informed choices.",
    color: "bg-cyan-50 text-cyan-800",
    featured: true,
  },
  {
    icon: BiBarChartAlt2,
    name: "Rank Predictor",
    description: "Estimate your entrance exam rank.",
    color: "bg-blue-50 text-blue-700",
  },
  {
    icon: BiLineChart,
    name: "Cutoff Analyser",
    description: "Explore previous years' admission cutoffs.",
    color: "bg-purple-50 text-purple-700",
  },
  {
    icon: BiCalendarCheck,
    name: "Study Planner",
    description: "Create a structured preparation schedule.",
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    icon: BiWallet,
    name: "Salary Calculator",
    description: "Explore potential career earnings.",
    color: "bg-orange-50 text-orange-700",
  },
];

export function ToolsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8f7f4] py-14 sm:py-18 lg:py-20 px-5">

      {/* Existing noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Existing grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl lg:px-0 px-5">

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">

          {/* LEFT CONTENT */}
          <div className="flex flex-col">

            <div className="flex items-center gap-2 mb-4">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-cyan-900">
                Crackora Free Tools
              </span>
            </div>

             <h2
              id="college-finder-heading"
              className="text-[30px] sm:text-4xl lg:text-[43px] leading-[1.12] font-extrabold tracking-tight text-[#053345]"
            >
              Make Your Next MCA{" "}
              <span className="text-amber-600">
                Decision Smarter.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-[14px] sm:text-[15px] leading-7 text-slate-600 font-roboto">
              From entrance preparation to college selection and career
              planning, explore free tools designed to guide your MCA journey.
            </p>

            {/* TOOLS GRID */}
            <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3">

              {tools.map((tool) => {
                const Icon = tool.icon;

                return (
                  <div
                    key={tool.name}
                    className={`group relative rounded-xl border p-3.5 sm:p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                      tool.featured
                        ? "bg-white border-amber-200/80"
                        : "bg-white/75 border-gray-200/80"
                    }`}
                  >
                    <div
                      className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg text-xl ${tool.color}`}
                    >
                      <Icon />
                    </div>

                    <h3 className="text-[12px] sm:text-sm font-semibold text-cyan-950 leading-snug">
                      {tool.name}
                    </h3>

                    <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-slate-500">
                      {tool.description}
                    </p>

                    {tool.featured && (
                      <span className="absolute right-3 top-3 h-1.5 w-1.5 rounded-full bg-amber-500" />
                    )}
                  </div>
                );
              })}

            </div>

            {/* CTA */}
            <div className="mt-6">
              <Link
                href="/tools/college"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-amber-700 hover:gap-3"
              >
                Explore All Tools
                <BiRightArrow className="text-lg" />
              </Link>

              <span className="ml-3 text-xs text-slate-500">
                Free to use · No sign-up required
              </span>
            </div>

          </div>

        
{/* RIGHT VISUAL */}
<div className="relative flex items-center justify-center min-h-[340px] sm:min-h-[420px]">

  {/* Ambient glow */}
  <div className="absolute w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] rounded-full bg-amber-400/[0.08] blur-[70px]" />

  {/* Decorative orbital rings */}
  <div className="absolute w-[280px] h-[280px] sm:w-[370px] sm:h-[370px] rounded-full border border-cyan-900/[0.08] rotate-[-25deg]" />
  <div className="absolute w-[220px] h-[220px] sm:w-[290px] sm:h-[290px] rounded-full border border-amber-500/[0.12] rotate-45" />

  {/* Main illustration */}
  <div className="relative z-10 flex items-center justify-center w-64 h-64 sm:w-[340px] sm:h-[340px]">

    {/* Central abstract composition */}
    <div className="absolute inset-8 rounded-[40%] bg-gradient-to-br from-[#e9eee9] via-[#f5eee1] to-[#f8f7f4] rotate-[-12deg]" />

    {/* Floating glass sphere */}
    <div className="absolute top-5 right-8 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 shadow-[inset_-8px_-8px_20px_rgba(120,70,0,0.18),0_15px_30px_rgba(217,119,6,0.16)]" />

    {/* Main book */}
    <div className="relative mt-8 w-44 h-32 sm:w-56 sm:h-40">

      {/* Left page */}
      <div className="absolute left-0 top-0 w-1/2 h-full rounded-l-2xl bg-white border border-slate-200 shadow-[-8px_12px_25px_rgba(5,51,69,0.10)] -skew-y-6 origin-bottom-right">
        <div className="absolute top-7 left-5 right-4 space-y-2">
          <div className="h-1.5 w-12 rounded-full bg-amber-400" />
          <div className="h-1 w-full rounded-full bg-slate-200" />
          <div className="h-1 w-4/5 rounded-full bg-slate-200" />
          <div className="h-1 w-full rounded-full bg-slate-200" />
        </div>
      </div>

      {/* Right page */}
      <div className="absolute right-0 top-0 w-1/2 h-full rounded-r-2xl bg-[#fffdf8] border border-slate-200 shadow-[8px_12px_25px_rgba(5,51,69,0.10)] skew-y-6 origin-bottom-left">
        <div className="absolute top-7 left-4 right-5 space-y-2">
          <div className="h-1.5 w-10 rounded-full bg-cyan-800" />
          <div className="h-1 w-full rounded-full bg-slate-200" />
          <div className="h-1 w-4/5 rounded-full bg-slate-200" />
          <div className="h-1 w-full rounded-full bg-slate-200" />
        </div>
      </div>

      {/* Book spine */}
      <div className="absolute left-1/2 top-0 h-full w-1.5 -translate-x-1/2 rounded-full bg-amber-500/70" />
    </div>

    {/* Graduation cap */}
    <div className="absolute -top-2 left-5 sm:left-8 rotate-[-12deg]">
      <div className="relative">
        <div className="h-1.5 w-20 sm:w-24 rounded-full bg-[#053345] shadow-lg" />
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[42px] border-r-[42px] border-b-[20px] border-l-transparent border-r-transparent border-b-[#06485a] sm:border-l-[50px] sm:border-r-[50px] sm:border-b-[24px]" />
        <div className="absolute -top-5 right-0 h-7 w-1 rounded-full bg-amber-500 rotate-[-25deg]" />
      </div>
    </div>

    {/* Floating geometric accents */}
    <div className="absolute bottom-5 right-0 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-[#053345] rotate-[18deg] shadow-xl flex items-center justify-center">
      <div className="h-5 w-5 rounded-full border-2 border-amber-400" />
    </div>

    <div className="absolute top-20 -left-3 h-5 w-5 rounded-md bg-amber-500 rotate-45 shadow-lg" />

    <div className="absolute bottom-12 left-2 h-3 w-3 rounded-full bg-cyan-800" />

    {/* Small sparkles */}
    <div className="absolute top-12 right-0 text-amber-500 text-2xl">✦</div>
    <div className="absolute bottom-0 left-16 text-cyan-800 text-xl">✧</div>

  </div>

  {/* Bottom caption */}
  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap">
    <p className="text-xs tracking-[0.22em] uppercase font-semibold text-cyan-900/60">
      Learn · Explore · Move Forward
    </p>
  </div>

</div>


        </div>
      </div>
    </section>
  );
}
