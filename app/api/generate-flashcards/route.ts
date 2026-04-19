import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({ 
  apiKey: process.env.GROQ_API_KEY  // Legge la chiave dal file .env.local
});

export async function POST(req: Request) {
  const { text, numCards = 10 } = await req.json();  // Riceve il testo dall'utente

  const prompt = `Genera ${numCards} flashcard dal seguente testo. 
  Rispondi SOLO con un array JSON in questo formato esatto:
  [{"front": "domanda 1", "back": "risposta 1"}, ...]
  
  Testo: ${text}`;

  // Chiamata a Groq (AI)
  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',  // Modello AI
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
  });

  const content = completion.choices[0].message.content;
  const flashcards = JSON.parse(content || '[]');
  return NextResponse.json(flashcards);  // Restituisce le flashcard al frontend
}