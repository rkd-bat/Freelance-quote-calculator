import { useState, type SubmitEvent } from "react";

import { calculateQuote } from "@/lib/calculateQuote";
import { useQuoteHistoryStore } from "@/stores/useQuoteHistoryStore";
import { quoteSchema } from "@/lib/queoteSchema";

type QuoteResult = ReturnType<typeof calculateQuote> & {
  projectName: string;
};

export const useQuoteForm = () => {
  const [projectName, setProjectName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [numDays, setNumDays] = useState("");
  const [discount, setDiscount] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof typeof quoteSchema.shape, string>>
  >({});
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const addQuote = useQuoteHistoryStore((state) => state.addQuote);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setFieldErrors({});
    setQuote(null);

    const quoteResult = quoteSchema.safeParse({
      projectName,
      hourlyRate,
      numDays,
      discount,
    });

    if (!quoteResult.success) {
      const nextErrors: typeof fieldErrors = {};

      for (const issue of quoteResult.error.issues) {
        const field = issue.path[0];

        if (
          field === "projectName" ||
          field === "hourlyRate" ||
          field === "numDays" ||
          field === "discount"
        ) {
          nextErrors[field] ??= issue.message;
        }
      }

      setFieldErrors(nextErrors);
      return;
    }

    const {
      hourlyRate: validatedRate,
      numDays: validatedDays,
      discount: validatedDiscount,
    } = quoteResult.data;

    const result = calculateQuote(
      validatedRate,
      validatedDays,
      validatedDiscount,
    );

    setQuote({
      ...result,
      projectName: quoteResult.data.projectName,
    });
  };

  const saveQuote = () => {
    if (!quote) return;

    addQuote({
      id: crypto.randomUUID(),
      projectName: quote.projectName,
      roundedTotal: quote.roundedTotal,
      createdAt: new Date().toISOString(),
    });
  };

  const resetForm = () => {
    setFieldErrors({});
    setProjectName("");
    setHourlyRate("");
    setNumDays("");
    setDiscount("");
    setQuote(null);
  };

  return {
    projectName,
    setProjectName,
    hourlyRate,
    setHourlyRate,
    numDays,
    setNumDays,
    discount,
    setDiscount,
    fieldErrors,
    handleSubmit,
    quote,
    resetForm,
    saveQuote,
  };
};
