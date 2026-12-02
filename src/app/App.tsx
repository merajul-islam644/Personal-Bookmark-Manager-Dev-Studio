import { useEffect } from "react";
import { AppProviders } from "./providers/AppProviders";
import { AuthProvider } from "./providers/AuthProvider";
import { AppRouter } from "./router/routes";
import { initTheme } from "../lib/theme";

export function App() {
  useEffect(() => {
    initTheme();
  }, []);

  return (
    <AppProviders>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </AppProviders>
  );
}
