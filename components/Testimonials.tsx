"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { resultService } from "@/services/result.service";
import type { StudentResult } from "@/interfaces/result.interface";
import { FiBookOpen } from "react-icons/fi";
import { ResultCard } from "./ResultCard";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export function Results() {
  const [results, setResults] = useState<StudentResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    resultService
      .getResults()
      .then((res) => {
        if (!cancelled) setResults(res.data.slice(0, 4));
      })
      .catch((err) => console.error("Failed to load results", err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (!loading && results.length === 0) return null;

  return (
    <section
      aria-labelledby="results-heading"
      className="bg-[#f8f7f4] px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto relative">
        {/* Section heading */}
        <div className="mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E17100]/25 bg-[#E17100]/10 px-3.5 py-2 mb-5">
            <FiBookOpen size={15} className="text-[#E17100]" />

            <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.13em] text-[#053345] uppercase">
              Students Achievement Stories
            </span>
          </div>

          <h2
            id="results-heading"
            className="text-[30px] sm:text-4xl lg:text-[43px] leading-[1.12] font-extrabold tracking-tight text-[#053345]"
          >
            Results <span className="text-[#E17100]">That Speak</span>
          </h2>

          <p className="mt-3 text-sm lg:text-base text-slate-600 max-w-xl">
            Every achievement has a journey behind it. Here`s how Crackora
            students are moving closer to their goals.
          </p>
        </div>

        {/* Mobile Swiper */}
        <div className="sm:hidden -mx-5 px-5 pb-8">
          {loading ? (
            <div className="min-h-[360px] rounded-2xl bg-slate-200 motion-safe:animate-pulse" />
          ) : (
            <Swiper
              modules={[Pagination]}
              slidesPerView={1.12}
              spaceBetween={16}
              pagination={{
                clickable: true,
              }}
              grabCursor
              className="results-swiper !pb-8
"
            >
              {results.map((r) => (
                <SwiperSlide key={r.id} className="!h-auto">
                  <ResultCard result={r} />
                </SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:block">
          <ul className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
            {loading
              ? [...Array(4)].map((_, i) => (
                  <li
                    key={i}
                    className="min-h-[360px] rounded-2xl bg-slate-200 motion-safe:animate-pulse"
                  />
                ))
              : results.map((r) => <ResultCard key={r.id} result={r} />)}
          </ul>
        </div>

        {/* CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <Link
            href="/results"
            className="inline-flex items-center gap-2 rounded-xl border bg-amber-600 border-white/20 px-7 py-3 text-sm font-semibold text-white hover:bg-amber-700 transition-colors"
          >
            Explore all results
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>


    </section>
  );
}
