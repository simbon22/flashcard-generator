import { useState } from 'react';
import { Deck } from '@/lib/types';
import { getDecks, saveDeck, deleteDeck } from '@/lib/storage';

export function useDecks() {
  const [decks, setDecks] = useState<Deck[]>(() => getDecks());

  const addDeck = (deck: Deck) => {
    saveDeck(deck);
    setDecks(getDecks());
  };

  const removeDeck = (id: string) => {
    deleteDeck(id);
    setDecks(getDecks());
  };

  const refreshDecks = () => {
    setDecks(getDecks());
  };

  return { decks, addDeck, removeDeck, refreshDecks };
}