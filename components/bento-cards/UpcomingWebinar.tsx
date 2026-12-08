"use client";
// LatestBlogCard.tsx — CLIENT COMPONENT
// Mini card: image frame, title, link.
// Phone: vertical (image on top). Laptop: horizontal (image left).

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export function UpcomingWebinar({ className = "" }: { className?: string }) {
  // const [latestBlog, setLatestBlog] = useState<BlogListItem | null>(null);



  const shell = `
    flex h-full w-full min-w-0 flex-col gap-3 lg:flex-row
    rounded-2xl border border-stone-200 bg-cyan-900 lg:p-2 p-1
    ${className}
  `;

  // Don't render a link to "/blogs/undefined" or an image with a broken
  // src while the fetch is in flight (or if it comes back empty).
  // if (loading || !latestBlog) {
  //   return (
  //     <div className={shell}>
  //       <div className="aspect-video w-full shrink-0 animate-pulse rounded-xl bg-stone-200/70 lg:w-36" />
  //       <div className="flex min-w-0 flex-1 flex-col gap-2 lg:justify-center">
  //         <div className="h-2.5 w-20 animate-pulse rounded bg-stone-200/70" />
  //         <div className="h-3.5 w-full animate-pulse rounded bg-stone-200/70" />
  //         <div className="h-3.5 w-2/3 animate-pulse rounded bg-stone-200/70" />
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <Link
      href="https://learn.crackora.com/app/social/home/mca-aspirants-connect?lessonId=5506632" target="_blank"
      className={`group transition-all duration-300 hover:border-amber-300 hover:shadow-md ${shell}`}
    >
      {/* Image frame */}
      <div className="relative  w-full shrink-0  rounded-xl lg:w-40 h-50 ">
        <Image
          src={"/webinar.jpeg"}
          alt="MCA in the AI Era: Future proof your career - 10 december 2026"
          fill
          className="object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="lg:flex hidden min-w-0 flex-1 flex-col lg:justify-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
          Upcoming Webinar
        </span>

        <h3 className="mt-0.5 l text-[13px] font-semibold leading-snug text-cyan-50 sm:text-sm">
          MCA in the AI Era: Future Proof Your Career
        </h3>

        <h4 className="mt-0.5 l text-[13px] leading-snug text-cyan-50 sm:text-sm">
          <b className="text-amber-400">By:</b> Mitesh Sir <span className="text-amber-100">(Software Engineer)</span>
        </h4>

        <h4 className="mt-5 l text-[13px] leading-snug text-cyan-50 sm:text-sm">
          <b className="text-amber-400">Date:</b> 10 December, 2026
        </h4>

        <span className="mt-auto inline-flex w-fit items-center gap-1 pt-1.5 text-xs font-semibold text-amber-500 transition-all group-hover:gap-2 group-hover:text-amber-400 group-hover:underline lg:mt-1.5 lg:pt-0">
          Enroll Now →
        </span>
      </div>
    </Link>
  );
}