import { QuoteHistory } from "@/components/quote/QuoteHistory";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useQuoteHistoryStore } from "@/stores/useQuoteHistoryStore";
import { Calculator, History } from "lucide-react";

export const Header = () => {
  const savedQuotesCount = useQuoteHistoryStore(
    (state) => state.savedQuotes.length,
  );

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-5 sm:px-8">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Calculator className="size-5" aria-hidden="true" />
        </span>

        <span className="text-lg font-semibold tracking-tight">
          Freelance<span className="text-indigo-600">Quote</span>
        </span>

        <Dialog>
          <DialogTrigger
            render={
              <Button
                type="button"
                variant="outline"
                className="ml-auto min-h-10 gap-1.5 rounded-xl border-indigo-200 bg-indigo-50 px-2 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 sm:gap-2 sm:px-3"
              />
            }
          >
            <History className="hidden sm:block" aria-hidden="true" />
            <span>Saved quotes</span>
            {savedQuotesCount > 0 && (
              <span className="rounded-full bg-indigo-100 px-1.5 text-xs font-semibold tabular-nums">
                ({savedQuotesCount})
              </span>
            )}
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Saved quotes</DialogTitle>
            </DialogHeader>
            <QuoteHistory />
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
};
