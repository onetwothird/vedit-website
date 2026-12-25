import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { Legal } from "./components/Legal";
import type { LegalPage } from "./legal";
import "./styles.css";

const root = document.getElementById("root")!;
// the words are in the HTML already (see legalText in vite.config.ts)
hydrateRoot(
  root,
  <StrictMode>
    <Legal page={root.dataset.page as LegalPage} />
  </StrictMode>,
);
