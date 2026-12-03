import { calculateQuote } from "@/lib/calculateQuote";
import { quoteSchema } from "@/lib/queoteSchema";
import { useState } from "react";
import { type SubmitEvent } from "react";

type QuoteResult = ReturnType<typeof calculateQuote>;

export const useQuoteForm = () => {
  const [projectName, setProjectName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [numDays, setNumDays] = useState("");
  const [discount, setDiscount] = useState("");
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof typeof quoteSchema.shape, string>>
  >({});
  const [quote, setQuote] = useState<QuoteResult | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    setFieldErrors({});
    event.preventDefault();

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

    setQuote(calculateQuote(validatedRate, validatedDays, validatedDiscount));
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
  };
};
