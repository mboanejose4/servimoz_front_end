// utils/iconUtils.ts
export const getIconForCategory = (category: string): string => {
  switch(category.toLowerCase()) {
    case 'restaurante': return 'restaurant';
    case 'hospedagem': return 'bed';
    case 'atração turística': return 'beach';
    case 'comércio': return 'cart';
    case 'cultural': return 'school';
    case 'cafeteria': return 'cafe';
    default: return 'location';
  }
};