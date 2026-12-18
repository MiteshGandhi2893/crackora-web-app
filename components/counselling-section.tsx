
"use client";

import { h2, p } from "@/data/tailwind-utils";
import dynamic from "next/dynamic";
import {
  BiCheck,
  BiMessageRoundedCheck,
  BiTargetLock,
  BiTime,
} from "react-icons/bi";

const CounsellingForm = dynamic(
  () =>
    import("./forms/CounsellingForm").then((m) => ({
      default: m.CounsellingForm,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-64 rounded-2xl bg-white border border-gray-100 animate-pulse" />
    ),
  }
);

const benefits = [
  {
    icon: BiMessageRoundedCheck,
    title: "Personalized doubt solving",
    description: "Get clarity on concepts and questions.",
  },
  {
    icon: BiTargetLock,
    title: "One-to-one exam guidance",
    description: "Build a strategy around your goals.",
  },
  {
    icon: BiTime,
    title: "Flexible scheduling",
    description: "Choose a time that works for you.",
  },
];

export function CounsellingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8f7f4] px-5 py-14 sm:py-18 lg:py-24">

      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-amber-200/20 blur-[100px]" /> */}
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-cyan-900/[0.06] blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(5,51,69,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(5,51,69,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl lg:px-0 px-5">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 xl:gap-20">

          {/* LEFT CONTENT */}
          <div className="flex flex-col">

            <div className="mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase text-amber-700">
                Expert Guidance
              </span>
            </div>

            <h2
              className={`${h2.lg} ${h2.sm} ${h2.default} max-w-xl font-serif text-cyan-950 leading-[1.15] tracking-tight`}
            >
              Get the Right Guidance.
              <span className="text-amber-600">
                {" "}Move Forward with Clarity.
              </span>
            </h2>

            <div className="mt-5 h-0.5 w-16 rounded-full bg-amber-500" />

            <p className={`${p.default} ${p.sm} ${p.lg} mt-5 max-w-lg font-sans leading-relaxed text-slate-600`}>
              Get personalized guidance from experienced mentors.
              Resolve your doubts, understand your options and
              build a clearer strategy for your MCA entrance journey.
            </p>

            {/* Benefits */}
            <div className="mt-8 flex flex-col gap-5">

              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-100 bg-white text-amber-700 shadow-sm">
                      <Icon className="text-xl" />
                    </div>

                    <div className="pt-0.5">
                      <h3 className="text-sm font-semibold text-cyan-950">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Trust note */}
            <div className="mt-9 flex items-center gap-2 text-xs text-slate-500">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                <BiCheck className="text-sm" />
              </span>
              Guidance focused on your individual goals.
            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="relative flex w-full justify-center lg:justify-end">

            {/* Decorative glow */}
            <div className="absolute inset-10 rounded-full bg-amber-200/20 blur-[70px]" />

            <div className="relative w-full max-w-md rounded-2xl border e p-1 shadow-[0_20px_60px_rgba(5,51,69,0.09)]">

                <CounsellingForm
                  sourcePage="home"
                  sourceSlug="/home"
                  dark
                />

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
