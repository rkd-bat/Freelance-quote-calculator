import { useQuoteHistoryStore } from "@/stores/useQuoteHistoryStore";
import { currencyFormatter } from "@/lib/formatCurrency";
import { Button } from "@/components/ui/button";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
});

export const QuoteHistory = () => {
  const savedQuotes = useQuoteHistoryStore((state) => state.savedQuotes);
  const removeQuote = useQuoteHistoryStore((state) => state.removeQuote);

  return (
    <section className="space-y-3">
      <p className="text-sm font-medium text-slate-600">
        {savedQuotes.length} {savedQuotes.length === 1 ? "quote" : "quotes"}
      </p>
      {savedQuotes.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-200 p-5 text-sm leading-relaxed text-slate-600">
          No saved quotes yet. Calculate a quote and select Save quote to add it
          here.
        </p>
      ) : (
        <ul className="max-h-[60dvh] space-y-3 overflow-y-auto overscroll-contain pr-1">
          {savedQuotes.map((quote) => (
            <li
              key={quote.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="min-w-0 flex-[1_1_10rem] space-y-1">
                <p className="wrap-anywhere font-medium text-slate-900">
                  {quote.projectName}
                </p>
                <p className="wrap-anywhere text-lg font-semibold text-indigo-700 tabular-nums">
                  {currencyFormatter.format(quote.roundedTotal)}
                </p>
                <time
                  dateTime={quote.createdAt}
                  className="block text-sm text-slate-500"
                >
                  {dateFormatter.format(new Date(quote.createdAt))}
                </time>
              </div>
              <Button
                type="button"
                variant="outline"
                className="ml-auto shrink-0 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                onClick={() => removeQuote(quote.id)}
              >
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
