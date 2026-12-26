
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FiAward, FiBookOpen, FiArrowDown } from "react-icons/fi";
import { resultService } from "@/services/result.service";
import type { StudentResult } from "@/interfaces/result.interface";
import { ResultCard } from "@/components/ResultCard";
import { STARS } from "@/lib/util";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export function ResultsListing() {
  const [results, setResults] = useState<StudentResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    resultService
      .getResults()
      .then((res) => {
        if (!cancelled) setResults(res.data || []);
      })
      .catch((err) => console.error("Failed to load results", err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Group results by examination and sort achievements.
  const groupedResults = useMemo(() => {
    const groups = new Map<
      string,
      { title: string; results: StudentResult[] }
    >();

    results.forEach((result) => {
      const title =
        result.exam_title?.trim() ||
        result.entrance_title?.trim() ||
        "Other Achievements";

      const key = title.toLowerCase();

      if (!groups.has(key)) {
        groups.set(key, {
          title,
          results: [],
        });
      }

      groups.get(key)!.results.push(result);
    });

    return Array.from(groups.values()).map((group) => ({
      ...group,
      results: [...group.results].sort((a, b) => {
        const achievementA =
          a.achievement !== null && a.achievement !== undefined
            ? Number(a.achievement)
            : null;

        const achievementB =
          b.achievement !== null && b.achievement !== undefined
            ? Number(b.achievement)
            : null;

        // Results without achievements appear at the bottom.
        if (achievementA === null && achievementB === null) {
          return Number(b.is_topper) - Number(a.is_topper);
        }

        if (achievementA === null) return 1;
        if (achievementB === null) return -1;

        // AIR: Lower rank number is better.
        if (a.marks_type === "AIR" && b.marks_type === "AIR") {
          if (achievementA !== achievementB) {
            return achievementA - achievementB;
          }
        } else if (achievementA !== achievementB) {
          // Marks / Percentile: Higher value is better.
          return achievementB - achievementA;
        }

        // If achievement is equal, show toppers first.
        return Number(b.is_topper) - Number(a.is_topper);
      }),
    }));
  }, [results]);

  const totalStudents = results.length;
  const totalExams = groupedResults.length;

  return (
    <main className="bg-[#f8f7f4] min-h-screen">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[430px] lg:min-h-[50vh] items-center overflow-hidden bg-[#05101f] px-5 sm:px-10 lg:px-20 py-20">

        {/* Decorative elements */}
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

        <div className="relative z-10 mx-auto w-full max-w-7xl pt-30">
          <div className="max-w-7xl">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-4 py-2">
              <FiAward className="text-amber-400" size={15} />

              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
                Crackora Student Achievements
              </span>
            </div>

            {/* Main heading */}
            <h1 className="mt-7 font-extrabold tracking-tight leading-[1.1] text-white text-4xl sm:text-5xl lg:text-6xl">
              MCA Entrance Exam
              <span className="block mt-2 text-[#E17100]">
                Results & Success Stories
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-7 text-white/65">
              Every result represents dedication, preparation and a step
              towards a brighter future. Explore the achievements of
              Crackora students across MAH MCA CET, CUET PG MCA, NIMCET
              and other MCA entrance examinations.
            </p>

            {/* Statistics */}
            {/* {!loading && totalStudents > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-white">
                    {totalStudents}+
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    Student achievements
                  </p>
                </div>

                <div className="h-10 w-px bg-white/15" />

                <div>
                  <p className="text-3xl font-bold text-white">
                    {totalExams}
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    Exam categories
                  </p>
                </div>
              </div>
            )} */}

            {/* Scroll CTA */}
            <a
              href="#exam-results"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#E17100] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-amber-700"
            >
              Explore Student Results
              <FiArrowDown size={17} />
            </a>

          </div>
        </div>
      </section>


      {/* RESULTS SECTION */}
      <section
        id="exam-results"
        className="px-5 sm:px-8 lg:px-16 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">

          {/* Section introduction */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E17100]/25 bg-[#E17100]/10 px-3.5 py-2 mb-4">
              <FiBookOpen size={15} className="text-[#E17100]" />

              <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.13em] text-[#053345] uppercase">
                Exam-wise achievements
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#053345]">
              Student Results by
              <span className="text-[#E17100]"> Examination</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-7 text-slate-600">
              Browse student achievements across different MCA entrance
              examinations and discover the journeys behind their results.
            </p>
          </div>


          {/* Loading state */}
          {loading && (
            <div className="space-y-14">
              {[1, 2].map((group) => (
                <div key={group}>
                  <div className="mb-6 h-8 w-56 rounded-lg bg-slate-200 animate-pulse" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                    {[1, 2, 3, 4].map((item) => (
                      <div
                        key={item}
                        className="min-h-[360px] rounded-2xl bg-slate-200 animate-pulse"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}


          {/* Empty state */}
          {!loading && results.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
              <FiAward size={36} className="mx-auto text-[#E17100]" />

              <h3 className="mt-5 text-xl font-bold text-[#053345]">
                Student achievements coming soon
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                We`re preparing our student success stories. Check back soon.
              </p>
            </div>
          )}


          {/* Exam-wise groups */}
          {!loading && groupedResults.length > 0 && (
            <div className="space-y-16">

              {groupedResults.map((group) => {
                const headingId = `exam-${group.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;

                return (
                  <section
                    key={group.title}
                    aria-labelledby={headingId}
                  >

                    {/* Exam heading */}
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#053345]/10 pb-4">

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E17100]">
                          Entrance Examination
                        </p>

                        <h3
                          id={headingId}
                          className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#053345]"
                        >
                          {group.title}
                        </h3>
                      </div>

                      <span className="rounded-full border border-[#053345]/10 bg-white px-4 py-2 text-xs font-semibold text-[#053345]/65">
                        {group.results.length}{" "}
                        {group.results.length === 1 ? "Result" : "Results"}
                      </span>

                    </div>


                    {/* MOBILE SWIPER */}
                    <div className="sm:hidden -mx-5 px-5 pb-8">
                      <Swiper
                        modules={[Pagination]}
                        slidesPerView={1.12}
                        spaceBetween={16}
                        pagination={{ clickable: true }}
                        grabCursor
                        className="exam-results-swiper !pb-8"
                      >
                        {group.results.map((result) => (
                          <SwiperSlide
                            key={result.id}
                            className="!h-auto"
                          >
                            <ResultCard result={result} />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                    </div>


                    {/* DESKTOP GRID */}
                    <ul className="hidden sm:grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5">
                      {group.results.map((result) => (
                        <ResultCard
                          key={result.id}
                          result={result}
                        />
                      ))}
                    </ul>

                  </section>
                );
              })}

            </div>
          )}

        </div>
      </section>


      {/* BOTTOM CTA */}
      <section className="bg-[#053345] px-5 py-14 sm:px-10">
        <div className="mx-auto max-w-4xl text-center">

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">
            Your journey starts here
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Ready to write your own success story?
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-7 text-white/65">
            Start preparing for your MCA entrance examination with
            Crackora`s preparation resources, mock tests and guidance.
          </p>

          <Link
            href="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E17100] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-amber-700"
          >
            Explore Crackora
            <span aria-hidden="true">→</span>
          </Link>

        </div>
      </section>

    </main>
  );
}
