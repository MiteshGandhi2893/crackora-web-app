
"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCube, Pagination } from "swiper/modules";
import type { HeroSlide } from "../services/heroslides.service";
import { apiService } from "@/services/api.service";

import "swiper/css";
import "swiper/css/effect-cube";
import "swiper/css/pagination";

type Props = {
  slides: HeroSlide[];
};

export function HeroSlidesCarousel({ slides }: Props) {

  if (!slides.length) return null;
  console.table(
  slides.map((slide, index) => ({
    index,
    id: slide.id,
    imagePath: slide.imagePath,
    imageUrl: apiService.getPublicAsset(slide.imagePath),
  }))
);

  return (
    <div
      className="
        relative aspect-square w-full max-w-125
        overflow-visible
        lg:w-110
        min-[1800px]:w-125
      "
    >
      <Swiper
        effect="cube"
        modules={[EffectCube, Autoplay, Pagination]}
        slidesPerView={1}
        loop={slides.length > 1}
        speed={1200}
        grabCursor
        autoplay={
          slides.length > 1
            ? {
                delay: 2800,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        cubeEffect={{
          shadow: true,
          slideShadows: true,
          shadowOffset: 30,
          shadowScale: 0.85,
        }}
        pagination={{ clickable: true }}
        className="heroSwiper h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full overflow-hidden rounded-2xl">
              {slide.linkUrl ? (
                <a
                  href={slide.linkUrl}
                  target={
                    slide.linkUrl.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    slide.linkUrl.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={`Explore Crackora - slide ${index + 1}`}
                  className="absolute inset-0"
                >
                  <Image
                    src={apiService.getPublicAsset(slide.imagePath)}
                    alt={`Crackora learning and guidance - slide ${index + 1}`}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </a>
              ) : (
                <Image
                  src={apiService.getPublicAsset(slide.imagePath)}
                  alt={`Crackora learning and guidance - slide ${index + 1}`}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
