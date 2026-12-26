// ─── Result Card ─────────────────────────────────────────────────────────────

import { StudentResult } from "@/interfaces/result.interface";
import { apiService } from "@/services/api.service";
import Image from "next/image";
import { GrAchievement } from "react-icons/gr";

export function ResultCard({ result: r }: { result: StudentResult }) {
  const formatAchievement = (value: number | null): string => {
    if (value === null || value === undefined) return "";
    return Number(value).toString();
  };
  return (
    <li className="h-full">
      <article
        className="group relative flex h-full flex-col overflow-hidden 
      rounded-2xl bg-[#f8f7f4] border border-gray-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20 shadow-xl "
      >
        {/* Achievement */}
        <div className="relative flex min-h-[125px] flex-col justify-center overflow-hidden bg-cyan-950 px-5 py-4">
          <div className="relative z-10">
            <div className="flex justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/77">
                Student Achievement
              </p>
              <span><GrAchievement className="w-7 h-7 text-amber-400"/></span>
            </div>

            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold leading-tight tracking-tight text-cyan-100 line-clamp-2 break-words">
              {r.marks_type} - {formatAchievement(r.achievement)}
            </h3>

            {r.exam_title && (
              <p className="mt-1.5 text-xs font-semibold tracking-wider text-amber-400 truncate">
                {r.exam_title}
              </p>
            )}
          </div>
        </div>

        {/* Student information */}
        <div className="flex flex-1 flex-col p-5">
          {/* Student identity */}
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#053345] ring-2 ring-[#053345]/10">
              {r.photo_url ? (
                <Image
                  src={apiService.getPublicAsset(r.photo_url)}
                  alt={r.fullname}
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-serif text-xl text-white">
                  {r.fullname?.charAt(0).toUpperCase() || "S"}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-[#053345] truncate">
                {r.fullname}
              </p>

              <p className="mt-0.5 text-xs text-[#053345]/55 truncate">
                {r.location || "Crackora Student"}
              </p>
            </div>
          </div>

          {/* Entrance label — no repeated exam name */}
          {r.entrance_title && (
            <p className="mt-3 text-[12px] font-semibold text-amber-900">
              {r.entrance_title}
            </p>
          )}

          {/* Student testimonial */}
          {r.message && (
            <div className="mt-4 border-t border-[#053345]/10 pt-3">
              <p className="font-serif text-2xl leading-none text-amber-600">
                “
              </p>

              <p className="mt-1 text-[13px] leading-[1.7] text-[#053345]/75 line-clamp-5">
                {r.message}
              </p>
            </div>
          )}

          {/* Footer */}
          <div className="mt-auto pt-5 flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#053345]/45">
              Clarity Before Confidence
            </span>

            <span className="text-amber-600 text-lg" aria-hidden="true">
              ✦
            </span>
          </div>
        </div>
      </article>
    </li>
  );
}
