import z from "zod";

export const projectNameSchema = z
  .string()
  .trim()
  .min(1, "Project name is required.");

export const hourlyRateSchema = z
  .number()
  .positive("Hourly rate must be greater than zero.");

export const workingDaysSchema = z
  .number()
  .int("Working days must be a whole number.")
  .positive("Working days must be greater than zero.");

export const discountSchema = z
  .number()
  .min(0, "Discount must be between 0 and 100.")
  .max(100, "Discount must be between 0 and 100.");

export const quoteSchema = z.object({
  projectName: projectNameSchema,
  hourlyRate: z
    .string()
    .trim()
    .min(1, "Hourly rate is required.")
    .transform((value) => Number(value))
    .pipe(hourlyRateSchema),
  numDays: z
    .string()
    .trim()
    .min(1, "Enter the number of working days.")
    .transform((value) => Number(value))
    .pipe(workingDaysSchema),
  discount: z
    .string()
    .trim()
    .transform((value) => Number(value))
    .pipe(discountSchema),
});
