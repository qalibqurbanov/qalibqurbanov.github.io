import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { loadContent } from "@/content";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { detectInitialLocale } from "@/i18n/locale";
import { ThemeProvider } from "@/theme/ThemeProvider";

// Fonts are served from the site itself (no Google round trip); swap shows text at once in a fallback.
// Only the scripts the site is written in are bundled: latin, latin-ext (Azerbaijani) and cyrillic (Russian).
import "@fontsource/exo-2/latin-500.css";
import "@fontsource/exo-2/latin-600.css";
import "@fontsource/exo-2/latin-700.css";
import "@fontsource/exo-2/latin-ext-500.css";
import "@fontsource/exo-2/latin-ext-600.css";
import "@fontsource/exo-2/latin-ext-700.css";
import "@fontsource/exo-2/cyrillic-500.css";
import "@fontsource/exo-2/cyrillic-600.css";
import "@fontsource/exo-2/cyrillic-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-ext-400.css";
import "@fontsource/inter/cyrillic-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-ext-500.css";
import "@fontsource/inter/cyrillic-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-ext-600.css";
import "@fontsource/inter/cyrillic-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-ext-400.css";
import "@fontsource/jetbrains-mono/cyrillic-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-ext-500.css";
import "@fontsource/jetbrains-mono/cyrillic-500.css";
import "@/styles/index.css";
import { TestMenus } from "./TestMenus";

// The entry of /testmenus/ (dev only: the build takes the root index.html and nothing else).
const locale = detectInitialLocale();
void loadContent(locale).then((content) => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <ThemeProvider>
        <LocaleProvider initialLocale={locale} initialContent={content}>
          <TestMenus />
        </LocaleProvider>
      </ThemeProvider>
    </StrictMode>,
  );
});
