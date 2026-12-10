import axios from "axios";
import z from "zod";

const exchangeRateSchema = z.object({
  rate: z.number().positive(),
  date: z.iso.date(),
});

export const fetchUsdToMxnRate = async () => {
  const response = await axios.get(
    "https://api.frankfurter.dev/v2/rate/usd/mxn",
  );

  const result = exchangeRateSchema.safeParse(response.data);

  if (!result.success) {
    throw new Error("Invalid exchange rate response.");
  }

  return result.data;
};
