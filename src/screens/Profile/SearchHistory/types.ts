// types.ts
export type SearchHistoryItem = {
  id: number;
  query: string;
  category: string;
  timestamp: string;
  location: string;
};

export type FilterOption = 'all' | 'today' | 'week' | 'month' | 'restaurants' | 'hotels' | 'stores' | 'services';