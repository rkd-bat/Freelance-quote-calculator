import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ArrowUpRight, Clock3 } from "lucide-react";

export const QuoteForm = () => {
  return (
    <section aria-labelledby="project-heading">
      <Card className="rounded-2xl shadow-sm h-full">
        <CardHeader>
          <CardTitle id="project-heading">Project details</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" aria-label="Quote details">
            <Field>
              <FieldLabel htmlFor="projectName">Project name</FieldLabel>
              <Input
                id="projectName"
                name="projectName"
                type="text"
                placeholder="e.g. Portfolio website"
                className="h-12"
              />
            </Field>
            <div className="grid gap-6 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="hourlyRate">Hourly rate (USD)</FieldLabel>
                <Input
                  id="hourlyRate"
                  name="hourlyRate"
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="e.g. 89"
                  aria-describedby="rate-hint"
                  className="h-12"
                />
                <FieldDescription id="rate-hint">
                  Your price per hour.
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="numDays">Working days</FieldLabel>
                <Input
                  id="numDays"
                  name="numDays"
                  type="number"
                  min="1"
                  step="1"
                  placeholder="e.g. 30"
                  aria-describedby="days-hint"
                  className="h-12"
                />
                <FieldDescription id="days-hint">
                  Total billable days.
                </FieldDescription>
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="discount">Monthly discount (%)</FieldLabel>
              <Input
                id="discount"
                name="discount"
                type="number"
                min="0"
                max="100"
                step="0.1"
                placeholder="e.g. 10"
                aria-describedby="discount-hint"
                className="h-12"
              />
              <FieldDescription id="discount-hint">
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
              type="button"
              className="h-12 w-full rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Calculate quote <ArrowUpRight aria-hidden="true" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  );
};
