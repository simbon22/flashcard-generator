/* eslint-disable @typescript-eslint/no-explicit-any */
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

// Mock dei moduli
jest.mock("@/lib/storage", () => ({
  getDecks: () => [],
  saveDeck: jest.fn(),
  deleteDeck: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: jest.fn() }),
}));

// Mock di framer-motion
jest.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("Home Page", () => {
  it("renderizza il titolo principale", () => {
    render(<Home />);
    // Cerca l'h1 che contiene il titolo
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading.textContent).toMatch(/Flashcard/);
    expect(heading.textContent).toMatch(/AI Generator/);
  });

  it("mostra i tabs", () => {
    render(<Home />);
    // Cerca i bottoni dei tabs
    expect(
      screen.getByRole("button", { name: "Nuovo mazzo" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /I miei mazzi/ }),
    ).toBeInTheDocument();
  });

  it("mostra il form di generazione di default", () => {
    render(<Home />);
    // Cerca i campi del form (usando getByPlaceholderText con match parziale)
    const nameInput = screen.getByPlaceholderText(/JavaScript Fundamentals/i);
    const textArea = screen.getByPlaceholderText(/Incolla qui i tuoi appunti/i);

    expect(nameInput).toBeInTheDocument();
    expect(textArea).toBeInTheDocument();
  });

  it("mostra il bottone di generazione", () => {
    render(<Home />);
    const generateButton = screen.getByRole("button", {
      name: "Genera flashcard",
    });
    expect(generateButton).toBeInTheDocument();
  });
});
