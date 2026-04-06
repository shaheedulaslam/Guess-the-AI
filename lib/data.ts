import { GameImage } from '@/types';

export const GAME_IMAGES: GameImage[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1675271591211-126ad94467c3?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1675334700057-01309df52c9d?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '6',
    imageUrl: 'https://images.unsplash.com/photo-1675549842426-38501e74f8cc?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '7',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '8',
    imageUrl: 'https://images.unsplash.com/photo-1675865487771-47702580fb65?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '9',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '10',
    imageUrl: 'https://images.unsplash.com/photo-1676101407677-4c749eb403ae?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  }
];

export const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};
