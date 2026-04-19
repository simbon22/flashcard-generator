export type Flashcard = {
  id: string;
  front: string;
  back: string;
};

export type Deck = {
  id: string;
  name: string;
  createdAt: Date;
  cards: Flashcard[];
};


export type GroqFlashcardResponse = {
  front: string;
  back: string;
};

export type GenerateRequest = {
  text: string;
  numCards?: number;
};

export type GenerateResponse = GroqFlashcardResponse[];