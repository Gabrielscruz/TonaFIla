export interface MockService {
  id: string;
  name: string;
  description: string;
  rating: number;
  distance: string;
  waitTime: string;
  waitPeople: number;
  category: string;
  imageUrl: string;
  isOpen: boolean;
}

export const mockServices: MockService[] = [
  {
    id: '1',
    name: 'Vintage Barbershop',
    description: 'Especialistas em cortes clássicos e barbas esculpidas com toalha quente.',
    rating: 4.9,
    distance: '0.5 km',
    waitTime: '~15 min',
    waitPeople: 1,
    category: 'Barbearia',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '2',
    name: 'Spazzio Beleza Premium',
    description: 'Tratamentos faciais, manicure e estética avançada.',
    rating: 4.9,
    distance: '1.2 km',
    waitTime: 'Sem fila',
    waitPeople: 0,
    category: 'Beleza',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '3',
    name: 'AuAu Pet Style',
    description: 'Banho, tosa e spa relaxante para seu melhor amigo.',
    rating: 4.7,
    distance: '0.8 km',
    waitTime: '~40 min',
    waitPeople: 3,
    category: 'Pet Care',
    imageUrl: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '4',
    name: 'Corte Real Barbearia',
    description: 'Ambiente rústico e cortes modernos com técnicas de visagismo.',
    rating: 4.8,
    distance: '2.5 km',
    waitTime: '~25 min',
    waitPeople: 2,
    category: 'Barbearia',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '5',
    name: 'Sabor da Casa',
    description: 'Comida caseira com tempero de avó. Buffet por quilo e pratos executivos.',
    rating: 4.6,
    distance: '1.8 km',
    waitTime: '~20 min',
    waitPeople: 5,
    category: 'Restaurantes',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    isOpen: true,
  },
  {
    id: '6',
    name: 'Clínica Vida Saudável',
    description: 'Consultas médicas, exames e atendimento humanizado.',
    rating: 4.5,
    distance: '3.0 km',
    waitTime: '~35 min',
    waitPeople: 4,
    category: 'Saúde',
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop',
    isOpen: false,
  },
];

export const categories = [
  { id: 'all', label: 'Tudo', icon: 'explore' as const },
  { id: 'barbearia', label: 'Barbearia', icon: 'content-cut' as const },
  { id: 'beleza', label: 'Beleza', icon: 'spa' as const },
  { id: 'petcare', label: 'Pet Care', icon: 'pets' as const },
  { id: 'restaurantes', label: 'Restaurantes', icon: 'restaurant' as const },
  { id: 'saude', label: 'Saúde', icon: 'local-hospital' as const },
];
