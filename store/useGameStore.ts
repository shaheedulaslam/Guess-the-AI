import { create } from 'zustand';
import { GameImage, GameState, UserAnswer } from '@/types';

interface GameActions {
  startGame: (images: GameImage[]) => void;
  submitAnswer: (answer: Omit<UserAnswer, 'isCorrect'>) => void;
  nextQuestion: () => void;
  resetGame: () => void;
  tickTimer: () => void;
}

const INITIAL_TIME_PER_QUESTION = 10;

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  score: 0,
  currentQuestionIndex: 0,
  answers: [],
  timeLeft: INITIAL_TIME_PER_QUESTION,
  isPlaying: false,
  isGameOver: false,
  images: [],

  startGame: (images) => set({
    images,
    score: 0,
    currentQuestionIndex: 0,
    answers: [],
    timeLeft: INITIAL_TIME_PER_QUESTION,
    isPlaying: true,
    isGameOver: false,
  }),

  submitAnswer: (answer) => {
    const { images, currentQuestionIndex, score, answers } = get();
    const currentQuestion = images[currentQuestionIndex];
    if (!currentQuestion) return;

    const isCorrect = answer.userChoice === currentQuestion.type;
    const newAnswer: UserAnswer = { ...answer, isCorrect };

    set({
      score: isCorrect ? score + 1 : score,
      answers: [...answers, newAnswer],
      isPlaying: false, // Briefly stop for feedback
    });
  },

  nextQuestion: () => {
    const { currentQuestionIndex, images } = get();
    if (currentQuestionIndex + 1 < images.length) {
      set({
        currentQuestionIndex: currentQuestionIndex + 1,
        timeLeft: INITIAL_TIME_PER_QUESTION,
        isPlaying: true,
      });
    } else {
      set({ isGameOver: true, isPlaying: false });
    }
  },

  resetGame: () => set({
    score: 0,
    currentQuestionIndex: 0,
    answers: [],
    timeLeft: INITIAL_TIME_PER_QUESTION,
    isPlaying: false,
    isGameOver: false,
  }),

  tickTimer: () => {
    const { timeLeft, isPlaying } = get();
    if (!isPlaying) return;

    if (timeLeft > 0) {
      set({ timeLeft: timeLeft - 1 });
    } else {
      // Auto-submit as wrong if time runs out
      const { submitAnswer, images, currentQuestionIndex } = get();
      const currentImage = images[currentQuestionIndex];
      if (currentImage) {
        submitAnswer({
          imageId: currentImage.id,
          userChoice: currentImage.type === 'ai' ? 'real' : 'ai', // deliberate wrong
          timeSpent: INITIAL_TIME_PER_QUESTION,
        });
      }
    }
  }
}));
