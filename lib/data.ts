import { GameImage } from '@/types';

export const GAME_IMAGES: GameImage[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1675124119894-3a95aa5e2060?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1673843512251-5ef21bc4e2c7?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '6',
    imageUrl: 'https://images.unsplash.com/photo-1684163969584-f7b57422abda?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '7',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '8',
    imageUrl: 'https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&q=80&w=1000',
    type: 'ai',
  },
  {
    id: '9',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=1000',
    type: 'real',
  },
  {
    id: '10',
    imageUrl: 'https://images.unsplash.com/photo-1678822557158-701a2f64d4b1?auto=format&fit=crop&q=80&w=1000',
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
