'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Deck, Flashcard } from '@/lib/types';

type GroqFlashcardResponse = {
  front: string;
  back: string;
};

interface FlashcardFormProps {
  onDeckGenerated: (deck: Deck) => void;
  nextDeckNumber: number;
}

export function FlashcardForm({ onDeckGenerated, nextDeckNumber }: FlashcardFormProps) {
  const [text, setText] = useState('');
  const [deckName, setDeckName] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!text.trim()) {
      toast.error('Inserisci del testo');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/generate-flashcards', {
        method: 'POST',
        body: JSON.stringify({ text }),
      });

      const cardsData: GroqFlashcardResponse[] = await res.json();

      const cards: Flashcard[] = cardsData.map((c, i) => ({
        id: `${Date.now()}-${i}`,
        front: c.front,
        back: c.back,
      }));

      const newDeck: Deck = {
        id: Date.now().toString(),
        name: deckName.trim() || `Deck ${nextDeckNumber}`,
        createdAt: new Date(),
        cards,
      };

      onDeckGenerated(newDeck);
      setText('');
      setDeckName('');
      toast.success(`${cards.length} flashcard generate`);
    } catch {
      toast.error('Errore nella generazione');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Nome mazzo
        </label>
        <Input
          placeholder="JavaScript Fundamentals, Storia dell'Arte, ..."
          value={deckName}
          onChange={(e) => setDeckName(e.target.value)}
          className="border-slate-200 focus:border-slate-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Testo
        </label>
        <Textarea
          placeholder="Incolla qui i tuoi appunti, un articolo, o qualsiasi contenuto da convertire in flashcard..."
          rows={12}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border-slate-200 focus:border-slate-400 resize-none font-mono text-sm"
        />
      </div>

      <Button
        onClick={generate}
        disabled={loading}
        className="w-full bg-slate-900 hover:bg-slate-800 text-white h-12"
      >
        {loading ? 'Generazione in corso...' : 'Genera flashcard'}
      </Button>
    </div>
  );
}