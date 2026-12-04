import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { QuoteIntro } from "@/components/quote/QuoteIntro";
import { QuoteSummary } from "@/components/quote/QuoteSummary";
import { useQuoteForm } from "@/hooks/useQuoteForm";

export const QuoteCalculator = () => {
  const quoteForm = useQuoteForm();
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-slate-900">
      <Header />

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <QuoteIntro />
        <div className="mt-9 grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <QuoteForm quoteForm={quoteForm} />
          <QuoteSummary quote={quoteForm.quote} />
        </div>

        <Footer />
      </main>
    </div>
  );
};
