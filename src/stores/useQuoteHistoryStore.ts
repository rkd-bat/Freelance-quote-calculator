import { create } from "zustand";
import { persist } from "zustand/middleware";

type SavedQuote = {
  id: string;
  projectName: string;
  roundedTotal: number;
  createdAt: string;
};

type QuoteHistoryStore = {
  savedQuotes: SavedQuote[];
  addQuote: (quote: SavedQuote) => void;
  removeQuote: (id: string) => void;
};

export const useQuoteHistoryStore = create<QuoteHistoryStore>()(
  persist(
    (set) => ({
      savedQuotes: [],
      addQuote: (quote) =>
        set((state) => ({
          savedQuotes: [quote, ...state.savedQuotes],
        })),
      removeQuote: (id) =>
        set((state) => ({
          savedQuotes: state.savedQuotes.filter((quote) => quote.id !== id),
        })),
    }),
    { name: "freelance-quote-history" },
  ),
);
