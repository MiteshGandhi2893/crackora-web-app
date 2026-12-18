
"use client";

import Link from "next/link";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiCopy,
  FiMapPin,
  FiTrendingUp,
} from "react-icons/fi";

const features = [
  { label: "College fees", icon: "fees" },
  { label: "Placement records", icon: "placement" },
  { label: "Admission cutoffs", icon: "cutoff" },
  { label: "Available seats", icon: "seats" },
];

export default function CollegeComparisonSection() {
  return (
    <section
      id="college-finder"
      aria-labelledby="college-finder-heading"
      className="bg-[#f8f7f4] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-3xl lg:max-w-7xl mx-auto lg:px-0 px-6 ">

        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-16 items-center">

          {/* LEFT: Content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E17100]/25 bg-[#E17100]/10 px-3.5 py-2 mb-5">
              <FiBookOpen size={15} className="text-[#E17100]" />
              <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.13em] text-[#053345] uppercase">
                MCA College Selection
              </span>
            </div>

            <h2
              id="college-finder-heading"
              className="text-[30px] sm:text-4xl lg:text-[43px] leading-[1.12] font-extrabold tracking-tight text-[#053345]"
            >
              Find the right
              <br className="hidden sm:block" /> MCA college.
              <span className="block text-[#E17100] mt-1">
                Make it count.
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-7 text-slate-600 max-w-lg">
              Explore MCA colleges accepting MAH MCA CET scores.
              Compare fees, placement records, admission cutoffs
              and seat availability before choosing your next step.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-2 gap-3 mt-7">
              {features.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2.5 rounded-xl border border-[#053345]/10 bg-white px-3 py-3 shadow-[0_2px_8px_rgba(5,51,69,0.03)]"
                >
                  <span className="w-7 h-7 flex-shrink-0 rounded-lg bg-[#E17100]/10 flex items-center justify-center">
                    <FiCheck size={14} className="text-[#E17100]" />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#053345]">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <Link
                href="/tools/college-comparison"
                aria-label="Compare MCA colleges accepting MAH MCA CET"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-[#E17100] px-6 py-3.5 text-sm font-bold text-white shadow-[0_7px_18px_rgba(225,113,0,0.22)] hover:bg-[#c96100] hover:shadow-[0_9px_24px_rgba(225,113,0,0.3)] transition-all"
              >
                Explore MCA Colleges
                <FiArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

              <span className="text-xs font-medium text-slate-500">
                Compare. Shortlist. Decide.
              </span>
            </div>
          </div>

          {/* RIGHT: Visual preview */}
          <div className="relative mx-1 sm:mx-3 lg:mx-0">

            {/* Ambient glow */}
            <div className="absolute -inset-4 rounded-[2.5rem] bg-[#053345]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[24px] bg-[#053345] p-4 sm:p-6 shadow-[0_24px_55px_rgba(5,51,69,0.2)]">

              {/* Decorative background */}
              <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full border border-cyan-300/10" />
              <div className="absolute -top-12 -right-8 w-52 h-52 rounded-full bg-cyan-700/20 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#E17100]/10 blur-3xl" />

              <div className="relative">

                {/* Header */}
                <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#E17100]" />
                      <span className="text-[10px] font-bold tracking-[0.15em] uppercase text-cyan-100/65">
                        Crackora College Finder
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
                      Compare colleges.
                    </h3>
                    <p className="text-xs text-cyan-100/60 mt-1">
                      See what makes each college different.
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#E17100] flex items-center justify-center shadow-lg shadow-black/20">
                    <FiCopy size={22} className="text-white" />
                  </div>
                </div>

                {/* College cards */}
                <div className="grid grid-cols-2 gap-3 mt-5">

                  <div className="relative rounded-2xl bg-white p-3.5 sm:p-4 border-2 border-[#E17100] shadow-lg shadow-black/10">
                    <span className="absolute -top-2.5 left-3 rounded-full bg-[#E17100] px-2.5 py-1 text-[9px] font-bold text-white">
                      SELECTED
                    </span>

                    <div className="w-9 h-9 rounded-xl bg-[#E17100]/10 flex items-center justify-center mt-2 mb-3">
                      <FiBookOpen size={17} className="text-[#E17100]" />
                    </div>

                    <p className="text-[9px] font-bold tracking-wider text-[#E17100] uppercase">
                      College 01
                    </p>
                    <p className="text-sm font-bold text-[#053345] mt-1">
                      College A
                    </p>
                    <p className="text-[10px] text-slate-500 mt-2 flex items-center gap-1">
                      <FiMapPin size={10} />
                      Maharashtra
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 sm:p-4">
                    <div className="w-9 h-9 rounded-xl bg-cyan-700 flex items-center justify-center mt-2 mb-3">
                      <FiBookOpen size={17} className="text-white" />
                    </div>

                    <p className="text-[9px] font-bold tracking-wider text-cyan-100/60 uppercase">
                      College 02
                    </p>
                    <p className="text-sm font-bold text-white mt-1">
                      College B
                    </p>
                    <p className="text-[10px] text-cyan-100/60 mt-2 flex items-center gap-1">
                      <FiMapPin size={10} />
                      Maharashtra
                    </p>
                  </div>
                </div>

                {/* Comparison data preview */}
                <div className="mt-4 rounded-2xl bg-white p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[#053345]">
                      Compare key factors
                    </span>
                    <FiTrendingUp size={17} className="text-[#E17100]" />
                  </div>

                  {["College fees", "Placements", "Admission cutoff"].map(
                    (item, index) => (
                      <div
                        key={item}
                        className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                      >
                        <span className="text-xs font-medium text-slate-600">
                          {item}
                        </span>

                        <div className="flex items-center gap-2">
                          <span className="w-5 h-1.5 rounded-full bg-[#E17100]" />
                          <span className="w-5 h-1.5 rounded-full bg-[#053345]" />
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-2 mt-4">
                  <span className="text-[10px] sm:text-xs text-cyan-100/65">
                    Your college. Your future.
                  </span>

                  <span className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-[#E17100]">
                    Explore comparison
                    <FiArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>

            {/* Floating exam badge */}
            <div className="absolute -top-3 right-3 sm:right-7 flex items-center gap-2 rounded-full bg-white border border-[#053345]/10 px-3 py-2 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#E17100]" />
              <span className="text-[10px] font-extrabold text-[#053345]">
                MAH MCA CET
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
