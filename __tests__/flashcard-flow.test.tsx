/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from '@/app/page';

// Mock della fetch API
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve([
      { front: 'Domanda 1?', back: 'Risposta 1!' },
      { front: 'Domanda 2?', back: 'Risposta 2!' },
    ]),
  })
) as jest.Mock;

jest.mock('@/lib/storage', () => ({
  getDecks: () => [],
  saveDeck: jest.fn(),
  deleteDeck: jest.fn(),
}));

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe('Flusso completo flashcard', () => {
  beforeEach(() => {
    (global.fetch as jest.Mock).mockClear();
  });

  it('genera flashcard dopo aver inserito testo', async () => {
    const user = userEvent.setup();
    render(<Home />);

    // Inserisci testo
    const textarea = screen.getByPlaceholderText(/Incolla qui/i);
    await user.type(textarea, 'Questo è un testo di prova per generare flashcard');

    // Clicca genera
    const generateButton = screen.getByRole('button', { name: 'Genera flashcard' });
    await user.click(generateButton);

    // Verifica che fetch sia stato chiamato
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/generate-flashcards', expect.any(Object));
    });
  });

  it('mostra errore se testo vuoto', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const generateButton = screen.getByRole('button', { name: 'Genera flashcard' });
    await user.click(generateButton);

    // Dovrebbe mostrare toast di errore
    await waitFor(() => {
      expect(screen.getByText('Inserisci del testo')).toBeInTheDocument();
    });
  });
});