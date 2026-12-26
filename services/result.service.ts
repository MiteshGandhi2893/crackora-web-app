
import { ResultListResponse } from "@/interfaces/result.interface";
import { apiService, unwrap } from "./api.service";

export const resultService = {
  // All active results (used on the results listing page)
  getResults: async () => {
    return unwrap<ResultListResponse>(apiService.get("/testimonials"));
  },

  // Maximum two active toppers per exam (used on homepage)
  getTopperResults: async () => {
    return unwrap<ResultListResponse>(
      apiService.get("/testimonials/topper-results")
    );
  },
};
