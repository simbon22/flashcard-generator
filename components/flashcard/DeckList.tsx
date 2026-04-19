'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Deck } from '@/lib/types';

interface DeckListProps {
  decks: Deck[];
  onStudy: (deck: Deck) => void;
  onDelete: (id: string) => void;
}

export function DeckList({ decks, onStudy, onDelete }: DeckListProps) {
  if (decks.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-400">Nessun mazzo ancora</p>
        <p className="text-slate-400 text-sm mt-1">Genera il tuo primo set di flashcard</p>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <div className="grid gap-4">
        {decks.map((deck) => (
          <motion.div
            key={deck.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center justify-between p-5 bg-white/60 backdrop-blur-sm rounded-xl border border-slate-200 hover:border-slate-300 transition-all"
          >
            <div>
              <h3 className="font-medium text-slate-900">{deck.name}</h3>
              <p className="text-sm text-slate-400 mt-1">
                {deck.cards.length} {deck.cards.length === 1 ? 'carta' : 'carte'} •{' '}
                {new Date(deck.createdAt).toLocaleDateString('it-IT')}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => onStudy(deck)}
                variant="outline"
                size="sm"
                className="border-slate-200 hover:border-slate-300"
              >
                Studia
              </Button>
              <Button
                onClick={() => onDelete(deck.id)}
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-red-500 hover:bg-red-50"
              >
                Elimina
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatePresence>
  );
}