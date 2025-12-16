import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

import { PostHogProvider } from "posthog-js/react";

const options = {
  api_host: "https://us.i.posthog.com",
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <PostHogProvider
        apiKey={"phc_MTMpSyecphBPhJthE72xXv6YKZpZ8tZ6KYG2FF83cSQ"}
        options={options}
      >
        <App />
      </PostHogProvider>
    </HelmetProvider>
  </StrictMode>
);
