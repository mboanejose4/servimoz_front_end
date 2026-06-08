export interface Slide {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Service {
  id: string;
  name: string;
  distance: string;
  rating: number;
  address: string;
  image: string;
}

export const slides: Slide[] = [
  {
    id: '1',
    title: 'Encontre Serviços Locais',
    description: 'Descubra os melhores prestadores de serviços na sua área',
    image: 'https://placehold.co/600x400/2e86de/white?text=Encontre+Serviços',
  },
  {
    id: '2',
    title: 'Avaliações Confiáveis',
    description: 'Veja opiniões de outros usuários para fazer a melhor escolha',
    image: 'https://placehold.co/600x400/2e86de/white?text=Avaliações',
  },
  {
    id: '3',
    title: 'Agendamento Fácil',
    description: 'Marque serviços com apenas alguns cliques',
    image: 'https://placehold.co/600x400/2e86de/white?text=Agendamento',
  },
];

export const categories: Category[] = [
  { id: '1', name: 'Saúde', icon: 'medical-services' },
  { id: '2', name: 'Alimentação', icon: 'restaurant' },
  { id: '3', name: 'Comércio', icon: 'shopping-cart' },
  { id: '4', name: 'Parques', icon: 'park' },
  { id: '5', name: 'Educação', icon: 'school' },
  { id: '6', name: 'Governo', icon: 'account-balance' },
];

export const featuredServices: Service[] = [
  {
    id: '1',
    name: 'Hospital Municipal',
    distance: '1.2 km',
    rating: 4.5,
    address: 'Av. Principal, 123 - Centro',
    image: 'https://placehold.co/600x400/2e86de/white?text=Hospital',
  },
  {
    id: '2',
    name: 'Praça Central',
    distance: '0.8 km',
    rating: 4.7,
    address: 'Rua das Flores, 456 - Centro',
    image: 'https://placehold.co/600x400/2e86de/white?text=Praça',
  },
];