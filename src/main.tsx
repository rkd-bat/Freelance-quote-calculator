import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { QuoteCalculator } from "@/QuoteCalculator";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QuoteCalculator />
  </StrictMode>,
);
