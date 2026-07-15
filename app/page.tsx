/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import { useDecks } from "@/hooks/useDecks";
import { FlashcardForm } from "@/components/flashcard/FlashcardForm";
import { DeckList } from "@/components/flashcard/DeckList";
import { QuizMode } from "@/components/quiz/QuizMode";
import { Deck } from "@/lib/types";

export default function Home() {
  const { decks, addDeck, removeDeck } = useDecks();
  const [activeTab, setActiveTab] = useState<"generate" | "decks">("generate");
  const [quizDeck, setQuizDeck] = useState<Deck | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (quizDeck) {
    return <QuizMode deck={quizDeck} onExit={() => setQuizDeck(null)} />;
  }

  return (
    <>
      <Toaster position="top-center" richColors />

      <div className="fixed inset-0 bg-linear-to-br from-slate-50 via-white to-slate-100" />

      <div className="relative z-10 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-16 text-center">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-4">
              Flashcard
              <span className="text-slate-300">.</span>
              <br />
              <span className="bg-linear-to-r from-slate-700 to-slate-900 bg-clip-text text-transparent">
                AI Generator
              </span>
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Trasforma note e appunti in flashcard con intelligenza artificiale
            </p>
          </div>

          {/* Tabs */}
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-6 mb-8 border-b border-slate-200">
              <button
                onClick={() => setActiveTab("generate")}
                className={`pb-3 text-sm font-medium transition-colors ${
                  activeTab === "generate"
                    ? "text-slate-900 border-b-2 border-slate-900"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                Nuovo mazzo
              </button>
              <button
                onClick={() => setActiveTab("decks")}
                className={`pb-3 text-sm font-medium transition-colors ${
                  activeTab === "decks"
                    ? "text-slate-900 border-b-2 border-slate-900"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                I miei mazzi {mounted ? `(${decks.length})` : ""}
              </button>
            </div>

            {activeTab === "generate" && (
              <FlashcardForm
                onDeckGenerated={(deck) => {
                  addDeck(deck);
                  setActiveTab("decks");
                }}
                nextDeckNumber={decks.length + 1}
              />
            )}

            {activeTab === "decks" && (
              <DeckList
                decks={decks}
                onStudy={(deck) => setQuizDeck(deck)}
                onDelete={removeDeck}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
