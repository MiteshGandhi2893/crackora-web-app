// As provided — kept verbatim. NOTE: `display_order` is typed as `boolean`
// here, but a "display order" field is almost always a numeric sort index
// (0, 1, 2 …) rather than a true/false flag. It's implemented as given below
// (a checkbox), but double check this isn't meant to be `number`.
export interface StudentResult {
  id: string;
  fullname: string;
  designation: string;
  achievement: number;
  category_label: string;
  location: string;
  message: string;
  rating: number;
  entrance_id: string;
  exam_id: string;
  entrance_title?: string;
  exam_title?: string;
  course_package_id: string;
  category: string;
  photo_url: string;
  is_featured: boolean;
  is_active: boolean;
  display_order: boolean;
  is_topper: boolean;
  marks_type: string;
}



export interface GetTestimonialsParams {
  page?: number;
  limit?: number;
  category?: string;
  is_active?: boolean;
  is_featured?: boolean;
}




export interface ResultListResponse {
  success: boolean;
  data: StudentResult[];
}