import { apiService, unwrap } from "./api.service";

export type HeroSlide = { id: string; imagePath: string; linkUrl?: string };

const BASE = "/hero-slides";
export const heroSlidesService = {
  list(): Promise<HeroSlide[]> {
    return unwrap(apiService.get<HeroSlide[]>(BASE,  {}));
  },
};
