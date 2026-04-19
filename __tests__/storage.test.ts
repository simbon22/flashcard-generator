import { getDecks, saveDeck, deleteDeck } from '@/lib/storage';
import { Deck } from '@/lib/types';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

describe('Storage functions', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('saveDeck e getDecks funzionano', () => {
    const deck: Deck = {
      id: '1',
      name: 'Test Deck',
      createdAt: new Date(),
      cards: [{ id: 'c1', front: 'Q?', back: 'A!' }],
    };

    saveDeck(deck);
    const decks = getDecks();
    
    expect(decks).toHaveLength(1);
    expect(decks[0].name).toBe('Test Deck');
  });

  test('deleteDeck rimuove il mazzo', () => {
    const deck: Deck = {
      id: '1',
      name: 'Test Deck',
      createdAt: new Date(),
      cards: [],
    };

    saveDeck(deck);
    deleteDeck('1');
    
    const decks = getDecks();
    expect(decks).toHaveLength(0);
  });
});