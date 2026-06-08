// types.ts
export type Review = {
  id: number;
  place: string;
  category: string;
  rating: number;
  comment: string;
  date: string;
  images: number[];
};

export type FilterOption = 'all' | '5' | '4' | '3' | '2' | '1' | 'withPhotos';