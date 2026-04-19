import { Deck } from './types';

const DECKS_KEY = 'flashcard_decks';

// Recupera tutti i mazzi salvati
export const getDecks = (): Deck[] => {
  if (typeof window === 'undefined') return []; // Evita errori durante il server-side rendering
  const data = localStorage.getItem(DECKS_KEY);
  return data ? JSON.parse(data) : [];
};

// Salva un mazzo (se esiste già lo sovrascrive, altrimenti lo aggiunge)
export const saveDeck = (deck: Deck): void => {
  const decks = getDecks();
  const index = decks.findIndex(d => d.id === deck.id);
  if (index !== -1) decks[index] = deck;
  else decks.push(deck);
  localStorage.setItem(DECKS_KEY, JSON.stringify(decks));
};

// Elimina un mazzo per ID
export const deleteDeck = (id: string): void => {
  const decks = getDecks().filter(d => d.id !== id);
  localStorage.setItem(DECKS_KEY, JSON.stringify(decks));
};