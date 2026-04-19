'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Deck } from '@/lib/types';

interface QuizModeProps {
  deck: Deck;
  onExit: () => void;
}

export function QuizMode({ deck, onExit }: QuizModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);

  const currentCard = deck.cards[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === deck.cards.length - 1;

  const nextCard = () => {
    if (!isLast) {
      setCurrentIndex(currentIndex + 1);
      setShowBack(false);
    }
  };

  const prevCard = () => {
    if (!isFirst) {
      setCurrentIndex(currentIndex - 1);
      setShowBack(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4 z-50">
      <div className="max-w-2xl w-full">
        <div className="flex justify-between items-center mb-6 text-white/80 text-sm">
          <span>{currentIndex + 1} / {deck.cards.length}</span>
          <span className="font-medium">{deck.name}</span>
          <button onClick={onExit} className="hover:text-white transition">
            Chiudi
          </button>
        </div>

        <motion.div
          className="cursor-pointer perspective-1000"
          onClick={() => setShowBack(!showBack)}
        >
          <motion.div
            className="relative w-full h-96"
            animate={{ rotateY: showBack ? 180 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <Card className="absolute inset-0 flex items-center justify-center p-8 text-2xl font-medium backface-hidden bg-white shadow-2xl">
              {currentCard.front}
            </Card>
            <Card className="absolute inset-0 flex items-center justify-center p-8 text-2xl font-medium backface-hidden bg-slate-50 rotate-y-180 shadow-2xl">
              {currentCard.back}
            </Card>
          </motion.div>
        </motion.div>

        <div className="flex justify-between mt-8 gap-4">
          <Button
            variant="outline"
            onClick={prevCard}
            disabled={isFirst}
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
          >
            Precedente
          </Button>
          <Button
            onClick={nextCard}
            disabled={isLast}
            className="bg-white text-slate-900 hover:bg-white/90"
          >
            Successiva
          </Button>
        </div>
      </div>
    </div>
  );
}