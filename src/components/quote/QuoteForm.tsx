import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useQuoteForm } from "@/hooks/useQuoteForm";
import { ArrowUpRight, Clock3 } from "lucide-react";

type QuoteFormProps = {
  quoteForm: ReturnType<typeof useQuoteForm>;
};

export const QuoteForm = ({ quoteForm }: QuoteFormProps) => {
  const {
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
    resetForm,
    saveQuote,
    quote,
  } = quoteForm;

  return (
    <section aria-labelledby="project-heading">
      <Card className="rounded-2xl shadow-sm h-full">
        <CardHeader>
          <CardTitle id="project-heading">Project details</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-6"
            aria-label="Quote details"
          >
            <Field>
              <FieldLabel htmlFor="projectName">Project name</FieldLabel>
              <Input
                id="projectName"
                aria-invalid={Boolean(fieldErrors.projectName)}
                aria-describedby={
                  fieldErrors.projectName ? "projectName-error" : undefined
                }
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                name="projectName"
                type="text"
                placeholder="e.g. Portfolio website"
                className="h-12"
              />
              {fieldErrors.projectName && (
                <p id="projectName-error" className="text-sm text-red-600">
                  {fieldErrors.projectName}
                </p>
              )}
              {/* <p>Project: {projectName}</p> */}
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="hourlyRate">Hourly rate (USD)</FieldLabel>
                <Input
                  id="hourlyRate"
                  aria-invalid={Boolean(fieldErrors.hourlyRate)}
                  aria-describedby={
                    fieldErrors.hourlyRate
                      ? "hourlyRate-error hourlyRate-help"
                      : "hourlyRate-help"
                  }
                  value={hourlyRate}
                  onChange={(event) => setHourlyRate(event.target.value)}
                  name="hourlyRate"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g. 89"
                  className="h-12"
                />
                {fieldErrors.hourlyRate && (
                  <p id="hourlyRate-error" className="text-sm text-red-600">
                    {fieldErrors.hourlyRate}
                  </p>
                )}
                {/* <p>Hourly: {hourlyRate}</p> */}

                <FieldDescription id="hourlyRate-help">
                  Your price per hour.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="numDays">Working days</FieldLabel>
                <Input
                  id="numDays"
                  aria-invalid={Boolean(fieldErrors.numDays)}
                  aria-describedby={
                    fieldErrors.numDays
                      ? "workingDays-error workingDays-help"
                      : "workingDays-help"
                  }
                  value={numDays}
                  onChange={(event) => setNumDays(event.target.value)}
                  name="numDays"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 30"
                  className="h-12"
                />
                {fieldErrors.numDays && (
                  <p id="workingDays-error" className="text-sm text-red-600">
                    {fieldErrors.numDays}
                  </p>
                )}
                {/* <p>Days: {numDays}</p> */}

                <FieldDescription id="workingDays-help">
                  Total billable days.
                </FieldDescription>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="discount">Monthly discount (%)</FieldLabel>
              <Input
                id="discount"
                aria-invalid={Boolean(fieldErrors.discount)}
                aria-describedby={
                  fieldErrors.discount
                    ? "discount-error discount-help"
                    : "discount-help"
                }
                value={discount}
                onChange={(event) => setDiscount(event.target.value)}
                name="discount"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="e.g. 10"
                className="h-12"
              />
              {fieldErrors.discount && (
                <p id="discount-error" className="text-sm text-red-600">
                  {fieldErrors.discount}
                </p>
              )}
              {/* <p>Discount: {discount}</p> */}

              <FieldDescription id="discount-help">
                Applies to full months only. Extra days stay at your regular
                rate.
              </FieldDescription>
            </Field>

            <div className="flex gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-500">
              <Clock3 className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <p>
                Based on an{" "}
                <strong className="font-medium text-slate-700">
                  8-hour workday
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-slate-700">
                  22 billable days
                </strong>{" "}
                per month.
              </p>
            </div>

            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Calculate quote <ArrowUpRight aria-hidden="true" />
            </Button>

            <Button type="button" variant="outline" onClick={resetForm}>
              Reset Form
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={saveQuote}
              disabled={!quote}
            >
              Save quote
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};
