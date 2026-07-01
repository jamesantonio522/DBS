export type CardGame = 'pokemon' | 'magic' | 'yugioh' | 'others';
export type CardGrade = 'PSA 10' | 'PSA 9' | 'BGS 9.5' | 'BGS 10' | 'RAW';
export type CardStatus = 'In Vault' | 'For Sale' | 'Graded' | 'Analyzing';

export interface CardMetrics {
  surface: number;
  corners: number;
  edges: number;
  centering: number;
  authenticity: number;
}

export interface CardSeller {
  name: string;
  rating: number;
  reviewsCount: number;
  avatar: string;
}

export interface Card {
  id: string;
  title: string;
  game: CardGame;
  rarity: string;
  image: string;
  price: number;
  trend: number; // positive or negative percentage, e.g., 12.4
  grade: CardGrade;
  status: CardStatus;
  description: string;
  year: number;
  language: string;
  finish: string;
  region: string;
  seller: CardSeller;
  metrics?: CardMetrics;
  isFavorite?: boolean;
}

export interface BinderCollection {
  cards: Card[];
  totalValue: number;
  increasedPercentage: number;
}

export interface Transaction {
  id: string;
  cardId: string;
  cardTitle: string;
  cardImage: string;
  price: number;
  type: 'buy' | 'sell' | 'deposit';
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  walletBalance: number;
  binderValue: number;
  streakDays: number;
}
