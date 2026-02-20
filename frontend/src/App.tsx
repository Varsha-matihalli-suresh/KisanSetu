/**
 * App.tsx — Root component: wires Zustand store to the KisanSetu UI
 *
 * The full UI (pages, components, translations, styles) lives in
 * src/pages/KisanSetu.tsx — this file is the entry that injects
 * real API calls in place of the mock data.
 */
import { useEffect } from "react";
import { useStore } from "./hooks/useStore";
import KisanSetuApp from "./pages/KisanSetuApp";

export default function App() {
  const { token, setFlow } = useStore();

  // On mount: if token present, go straight to app
  useEffect(() => {
    if (token) setFlow("app");
  }, []);

  return <KisanSetuApp />;
}
