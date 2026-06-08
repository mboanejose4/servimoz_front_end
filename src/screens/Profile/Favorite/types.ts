// types/index.ts
export interface FavoritePlace {
  id: number;
  name: string;
  category: string;
  address: string;
  rating: number;
  reviews: number;
  distance: string;
  promotion?: string;
  image: string;
  isOpen: boolean;
  openingHours: string;
}

export type ViewType = 'grid' | 'list';