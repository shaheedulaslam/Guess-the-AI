export type ImageType = 'ai' | 'real';

export interface GameImage {
  id: string;
  imageUrl: string;
  type: ImageType;
  prompt?: string; // Optional: context for why it's AI or real
}

export interface UserAnswer {
  imageId: string;
  userChoice: ImageType;
  isCorrect: boolean;
  timeSpent: number;
}

export interface GameState {
  score: number;
  currentQuestionIndex: number;
  answers: UserAnswer[];
  timeLeft: number;
  isPlaying: boolean;
  isGameOver: boolean;
  images: GameImage[];
}
