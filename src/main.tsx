import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "sds-futu/styles.css";
import { AllProviders } from "sds-futu";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AllProviders>
      <App />
    </AllProviders>
  </StrictMode>
);