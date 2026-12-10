import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { calculateQuote } from "@/lib/calculateQuote";
import { fetchUsdToMxnRate } from "@/lib/fetchExchangeRate";
import { mxnFormatter, currencyFormatter } from "@/lib/formatCurrency";
import { useQuery } from "@tanstack/react-query";

type QuoteSummaryProps = {
  quote: ReturnType<typeof calculateQuote> | null;
};

export const QuoteSummary = ({ quote }: QuoteSummaryProps) => {
  const {
    data: exchangeRateData,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["exchange-rate", "USD", "MXN"],
    queryFn: fetchUsdToMxnRate,
    enabled: quote !== null,
    staleTime: 5 * 60 * 1000,
  });

  const totalInMxn =
    quote !== null && exchangeRateData !== undefined
      ? quote.roundedTotal * exchangeRateData.rate
      : null;

  return (
    <aside aria-labelledby="summary-heading">
      <Card className="h-full gap-0 rounded-2xl py-0 shadow-sm">
        <CardHeader className="gap-0 bg-slate-900 p-6 text-white sm:p-8">
          <p className="text-xs font-medium tracking-[0.15em] text-indigo-300">
            YOUR ESTIMATE
          </p>
          <CardTitle className="mt-3 text-xl font-medium">
            <h2 id="summary-heading">A clear picture of your next project.</h2>
          </CardTitle>
          <p
            className="mt-6 text-5xl font-semibold tracking-tight"
            aria-live="polite"
            aria-atomic="true"
          >
            {quote ? currencyFormatter.format(quote.roundedTotal) : "-"}
            <span className="ml-3 text-sm font-normal text-slate-400">USD</span>
          </p>

          {/* Loading */}
          {quote !== null && isLoading && (
            <p role="status" className="mt-1 text-sm text-slate-300">
              Loading exchange rate...
            </p>
          )}
          {/* Error */}
          {quote !== null && isError && exchangeRateData === undefined && (
            <div className="mt-1 space-y-2 ">
              <p role="status" className="text-sm text-slate-300">
                Could not load the exchange rate.
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={() => refetch()}
              >
                Try again
              </Button>
            </div>
          )}

          {totalInMxn !== null && exchangeRateData && (
            <div className="mt-1">
              <p className="text-sm text-slate-400">
                Approx. {mxnFormatter.format(totalInMxn)}
              </p>

              <p className="text-sm text-slate-400">
                Exchange rate as of{" "}
                <time dateTime={exchangeRateData.date}>
                  {exchangeRateData.date}
                </time>
              </p>
            </div>
          )}
          <p className="mt-3 text-sm text-slate-400">
            {quote
              ? "Your total estimate is ready."
              : "Your total will appear after calculation."}
          </p>
        </CardHeader>
        <CardContent className="p-6 sm:p-8">
          <h3 className="mb-5 text-sm font-semibold">Cost breakdown</h3>
          <dl className="space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Daily rate</dt>
              <dd>{quote ? currencyFormatter.format(quote.dailyRate) : "-"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Full months</dt>
              <dd>{quote ? quote.fullMonths : "-"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Remaining days</dt>
              <dd>{quote ? quote.remainingDays : "-"}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Monthly discount savings</dt>
              <dd>
                {quote ? currencyFormatter.format(quote.discountSavings) : "-"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-5 font-semibold">
              <dt>Estimated total</dt>
              <dd>
                {quote ? currencyFormatter.format(quote.roundedTotal) : "-"}
              </dd>
            </div>
          </dl>
          <p className="mt-8 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-500">
            Fill in your project details to build an estimate. Final totals are
            rounded up to the nearest dollar.
          </p>
        </CardContent>
      </Card>
    </aside>
  );
};
