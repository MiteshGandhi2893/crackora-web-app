import { ResultListResponse } from "@/interfaces/result.interface";
import { apiService, unwrap } from "./api.service";

export const resultService = {
  getResults: async () => {
    return unwrap<ResultListResponse>(apiService.get("/testimonials"));
  },
};