export interface TourReviews{
id: number; 
  tour_id: number;
  name: string;
  review_date: string;
  rating: number; 
  comment_az: string;
  comment_en: string;
  reply_az?: string | null; 
  reply_en?: string | null; 
  created_at?: string;
}