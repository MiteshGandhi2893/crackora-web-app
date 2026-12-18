"use client";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import { API_BASE_URL } from "@/services/api.service";
import { Entrance } from "@/interfaces/entrance-interface";
import { getCachedExams } from "@/services/EntranceCache";
import { FiBookOpen } from "react-icons/fi";

/**
 * Homepage "Explore Exams" section, shown as a horizontal slider.
 *
 * An entrance with exactly one exam shows a single card titled with the
 * entrance name; otherwise each exam gets its own card and title.
 */

type GridExam = {
  slug: string;
  title: string;
  description?: string;
  icon?: string;
  entranceTitle: string;
  entranceId: string;
};

const arrowClass =
  "shrink-0 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#e8e4dc] bg-amber-500 text-white font-bold shadow-sm transition hover:border-amber-300  disabled:opacity-30 disabled:pointer-events-none cursor-pointer";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

export function ExploreExamsSection() {
  const [entrances, setEntrances] = useState<Entrance[]>([]);
  const [loading, setLoading] = useState(true);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const [nav, setNav] = useState({
    start: true,
    end: true,
    page: 0,
    pages: 0,
  });
  const router = useRouter();

  useEffect(() => {
    getCachedExams()
      .then(setEntrances)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const allExams: GridExam[] = useMemo(() => {
    return entrances.flatMap((entrance) => {
      const entranceId = entrance.id ?? entrance.title ?? "";
      const isSingle = entrance.exams.length === 1;

      return entrance.exams.map((exam) => ({
        slug: exam.slug ?? "",
        title: isSingle ? entrance.title : exam.title,
        description: exam.description,
        icon: exam.icon,
        entranceTitle: entrance.title,
        entranceId,
      }));
    });
  }, [entrances]);

  // Keeps the arrows and bars in step with the slider
  const syncNav = (s: SwiperInstance) =>
    setNav({
      start: s.isBeginning,
      end: s.isEnd,
      page: s.snapIndex,
      pages: s.snapGrid.length,
    });

  return (
    <section className="bg-[#f8f7f4] py-20 px-4 sm:px-8 lg:px-5 scroll-mt-24" id="examsSection">
      <div className="max-w-7xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E17100]/25 bg-[#E17100]/10 px-3.5 py-2 mb-5">
                         <FiBookOpen size={15} className="text-[#E17100]" />
                         <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.13em] text-[#053345] uppercase">
                           Entrance Exams
                         </span>
                       </div>
           
            <h2
              id="why-crackora-heading"
              className="
        text-[30px] sm:text-4xl lg:text-[42px]
        font-bold tracking-[-0.035em]
        leading-[1.15] mb-10
        text-[#053345]
      "
            >
          MCA Exams <span className="text-amber-600">We Cover</span>
        </h2>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-36 rounded-xl border border-[#e8e4dc] bg-white/60 animate-pulse"
              />
            ))}
          </div>
        ) : allExams.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#05101f]/40">
            No exams found yet.
          </p>
        ) : (
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Previous exams"
              disabled={nav.start}
              onClick={() => swiper?.slidePrev()}
              className={arrowClass}
            >
              <Chevron direction="left" />
            </button>

            {/* min-w-0 stops the slider from stretching the flex row */}
            <Swiper
              spaceBetween={12}
              slidesPerView={1.5}
              breakpoints={{
                420: { slidesPerView: 2, slidesPerGroup: 2 },
                640: { slidesPerView: 3, slidesPerGroup: 3 },
                768: { slidesPerView: 4, slidesPerGroup: 4 },
                1024: { slidesPerView: 4, slidesPerGroup: 4 },
                1280: { slidesPerView: 4, slidesPerGroup: 4 },
              }}
              onSwiper={(s) => {
                setSwiper(s);
                syncNav(s);
              }}
              onSlideChange={syncNav}
              onProgress={syncNav}
              onSnapIndexChange={syncNav}
              onSnapGridLengthChange={syncNav}
              onResize={syncNav}
              className="min-w-0 flex-1"
            >
              {allExams.map((exam) => (
                <SwiperSlide
                  key={`${exam.entranceId}-${exam.slug}`}
                  className="!h-auto"
                >
                  <button
                    type="button"
                    onClick={() => router.push(`/exam-info/${exam.slug}`)}
                    data-examcard={exam.title}
                    className="group flex h-full w-full flex-col items-center gap-1.5 rounded-xl border border-[#e8e4dc] bg-white p-3 text-center transition-colors hover:border-amber-300 cursor-pointer"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-cyan-950 bg-cyan-900">
                      <Image
                        src={`${API_BASE_URL}/public/${exam.icon || ""}`}
                        alt={exam.title || ""}
                        fill
                        unoptimized
                        className="object-contain p-1.5"
                      />
                    </div>

                    <p
                      className="text-[13px] lg:text-[16.5px] font-semibold leading-snug text-cyan-900/80 font-roboto group-hover:text-amber-600 transition-colors"
                      data-examcard-title={exam.title}
                    >
                      {exam.title}
                    </p>

                    {exam.entranceTitle !== exam.title && (
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-600/90">
                        {exam.entranceTitle}
                      </span>
                    )}

                    <span className="text-[13px] leading-snug text-[#05101f]/60 line-clamp-2">
                      {exam.description || "Syllabus, mock tests & analytics"}
                    </span>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            <button
              type="button"
              aria-label="Next exams"
              disabled={nav.end}
              onClick={() => swiper?.slideNext()}
              className={arrowClass}
            >
              <Chevron direction="right" />
            </button>
          </div>
        )}

        {/* Segmented bars: they share the width, so any page count fits */}
        {!loading && nav.pages > 1 && (
          <div className="mx-auto mt-3 flex w-full max-w-xs items-center gap-1 sm:gap-1.5">
            {Array.from({ length: nav.pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === nav.page}
                onClick={() =>
                  swiper?.slideTo(i * (swiper.params.slidesPerGroup ?? 1))
                }
                className={`min-w-0 py-2 cursor-pointer transition-all duration-300 ${
                  i === nav.page ? "flex-[3]" : "flex-1"
                }`}
              >
                <span
                  className={`block h-1.5 -skew-x-[30deg] rounded-sm transition-colors duration-300 ${
                    i === nav.page
                      ? "bg-amber-600"
                      : i < nav.page
                        ? "bg-amber-600/35"
                        : "bg-[#e8e4dc]"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}