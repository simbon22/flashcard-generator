# Flashcard AI Generator

Web app che trasforma automaticamente qualsiasi testo in flashcard interattive usando l'intelligenza artificiale. Incolli il testo, clicchi "Genera", e l'AI analizza il contenuto producendo domande e risposte pronte per lo studio.

## Come funziona

1. **Incolla** il tuo testo (appunti, articoli, documenti)
2. **Genera** le flashcard con un clic — l'AI analizza e comprende il contenuto
3. **Studia** con l'interfaccia interattiva a mazzi di carte
4. **Gestisci** i tuoi mazzi: crea, sfoglia, elimina

## Tecnologie

| Categoria     | Stack                          |
| ------------- | ------------------------------ |
| Framework     | Next.js 16 (App Router)        |
| Linguaggio    | TypeScript                     |
| Styling       | Tailwind CSS 4 + shadcn/ui     |
| AI            | Groq API (LLM)                 |
| Animazioni    | Framer Motion                  |
| UI Components | Radix UI, Lucide Icons, Sonner |
| Testing       | Jest + React Testing Library   |

## Setup locale

### Prerequisiti

- Node.js 18+
- Una API key Groq ([console.groq.com](https://console.groq.com/keys))

### Installazione

```bash
git clone https://github.com/tuousername/flashcard-generator.git
cd flashcard-generator
npm install
```

Crea il file `.env.local` nella root con la tua chiave:
```
GROQ_API_KEY=la_tua_chiave_groq
```

Avvia il server di sviluppo:
```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) per vedere l'app.

## Note

Le flashcard e i mazzi sono salvati in `localStorage`: dati persistenti solo nel browser locale, nessun backend/database.
