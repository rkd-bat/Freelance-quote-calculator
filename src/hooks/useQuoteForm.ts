import { calculateQuote } from "@/lib/calculateQuote";
import { useState } from "react";
import { type SubmitEvent } from "react";

type QuoteResult = ReturnType<typeof calculateQuote>;

export const useQuoteForm = () => {
  const [projectName, setProjectName] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [numDays, setNumDays] = useState("");
  const [discount, setDiscount] = useState("");
  const [error, setError] = useState("");
  const [quote, setQuote] = useState<QuoteResult | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setQuote(null);

    if (projectName.trim() === "") {
      setError("Project name is required");
      return;
    }

    // console.log(projectName);
    if (hourlyRate.trim() === "") {
      setError("Hourly rate is required");
      return;
    }

    if (numDays.trim() === "") {
      setError("Working days is required");
      return;
    }

    const hourlyRateNumber = Number(hourlyRate);
    const numDaysNumber = Number(numDays);
    const discountNumber = Number(discount);

    if (!Number.isFinite(hourlyRateNumber) || hourlyRateNumber <= 0) {
      setError("Hourly rate must be a valid number greater than zero");
      return;
    }

    if (numDaysNumber <= 0 || !Number.isInteger(numDaysNumber)) {
      setError("Working days must be a positive whole number");
      return;
    }

    if (
      !Number.isFinite(discountNumber) ||
      discountNumber < 0 ||
      discountNumber > 100
    ) {
      setError("Discount must be between 0 and 100");
      return;
    }

    const result = calculateQuote(
      hourlyRateNumber,
      numDaysNumber,
      discountNumber,
    );

    setQuote(result);
  };

  const resetForm = () => {
    setProjectName("");
    setHourlyRate("");
    setNumDays("");
    setDiscount("");
    setError("");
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
    error,
    handleSubmit,
    quote,
    resetForm,
  };
};
