import { Calculator } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-5 sm:px-8">
        <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Calculator className="size-5" aria-hidden="true" />
        </span>
        <span className="text-lg font-semibold tracking-tight">
          Freelance<span className="text-indigo-600">Quote</span>
        </span>
      </div>
    </header>
  );
};
