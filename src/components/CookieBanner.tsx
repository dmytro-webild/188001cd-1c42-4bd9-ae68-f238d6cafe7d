import { useEffect, useState } from "react";
import { Cookie, Shield, Check, X, Settings2 } from "lucide-react";

type CookiePreferences = {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
};

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  analytics: false,
  marketing: false,
};

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    const saved = localStorage.getItem("oineti_cookie_consent");
    if (!saved) {
      setIsVisible(true);
    } else {
      try {
        setPreferences(JSON.parse(saved));
      } catch {
        setIsVisible(true);
      }
    }

    const handleHashOrEvent = () => {
      if (window.location.hash === "#cookie-settings") {
        setIsVisible(true);
        setShowSettings(true);
      }
    };

    window.addEventListener("hashchange", handleHashOrEvent);
    window.addEventListener("open-cookie-settings", () => {
      setIsVisible(true);
      setShowSettings(true);
    });

    if (window.location.hash === "#cookie-settings") {
      setIsVisible(true);
      setShowSettings(true);
    }

    return () => {
      window.removeEventListener("hashchange", handleHashOrEvent);
    };
  }, []);

  const saveConsent = (prefs: CookiePreferences) => {
    setPreferences(prefs);
    localStorage.setItem("oineti_cookie_consent", JSON.stringify(prefs));
    setIsVisible(false);
    setShowSettings(false);
  };

  const handleAcceptAll = () => {
    saveConsent({ essential: true, analytics: true, marketing: true });
  };

  const handleRejectNonEssential = () => {
    saveConsent({ essential: true, analytics: false, marketing: false });
  };

  const handleSaveCustom = () => {
    saveConsent(preferences);
  };

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Cookie-Einstellungen"
      className="fixed bottom-4 inset-x-4 z-50 mx-auto max-w-2xl rounded-2xl border border-border/80 bg-background/95 p-5 md:p-6 shadow-2xl backdrop-blur-md text-foreground transition-all duration-300"
    >
      {!showSettings ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-foreground text-background">
              <Cookie className="size-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-[length:var(--text-body-lg)] font-medium leading-snug">
                Privatsphäre & Cookie-Einstellungen
              </h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Wir nutzen Cookies, um unsere Website für Oineti Photography optimal zu gestalten, Statistiken zur Nutzung zu erstellen und die Benutzererfahrung zu verbessern.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-border/50">
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="px-3.5 py-2 text-[length:var(--text-small)] font-medium text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1.5"
            >
              <Settings2 className="size-4" />
              Einstellungen
            </button>
            <button
              type="button"
              onClick={handleRejectNonEssential}
              className="btn-secondary px-4 py-2 text-[length:var(--text-small)] font-medium rounded-lg"
            >
              Nur Essenziell
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="btn-primary px-5 py-2 text-[length:var(--text-small)] font-medium rounded-lg"
            >
              Alle Akzeptieren
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/50">
            <div className="flex items-center gap-2">
              <Shield className="size-5 text-foreground" />
              <h3 className="text-[length:var(--text-body-lg)] font-medium">
                Individuelle Cookie-Präferenzen
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowSettings(false)}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Schließen"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-muted/40 border border-border/40">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[length:var(--text-small)] font-semibold">Notwendig</span>
                  <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-foreground/10 text-foreground">Immer aktiv</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Erforderlich für die grundlegende Funktion der Website, Navigation und Sicherheit.
                </p>
              </div>
              <input type="checkbox" checked disabled className="mt-1 size-4 accent-foreground" />
            </div>

            <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-muted/40 border border-border/40">
              <div className="space-y-0.5">
                <span className="text-[length:var(--text-small)] font-semibold">Analyse & Performance</span>
                <p className="text-xs text-muted-foreground">
                  Anonyme Auswertung zur Verbesserung von Ladezeiten und Nutzerfreundlichkeit.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.analytics}
                onChange={(e) => setPreferences({ ...preferences, analytics: e.target.checked })}
                className="mt-1 size-4 accent-foreground cursor-pointer"
              />
            </div>

            <div className="flex items-start justify-between gap-4 p-3 rounded-xl bg-muted/40 border border-border/40">
              <div className="space-y-0.5">
                <span className="text-[length:var(--text-small)] font-semibold">Marketing & Medien</span>
                <p className="text-xs text-muted-foreground">
                  Ermöglicht das Laden von interaktiven Inhalten wie Karten oder eingebetteten Medien.
                </p>
              </div>
              <input
                type="checkbox"
                checked={preferences.marketing}
                onChange={(e) => setPreferences({ ...preferences, marketing: e.target.checked })}
                className="mt-1 size-4 accent-foreground cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/50">
            <a
              href="/datenschutz"
              className="text-xs text-muted-foreground underline hover:text-foreground"
            >
              Datenschutzerklärung
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="btn-secondary px-3.5 py-1.5 text-[length:var(--text-small)] rounded-lg"
              >
                Ablehnen
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="btn-primary px-4 py-1.5 text-[length:var(--text-small)] rounded-lg inline-flex items-center gap-1.5"
              >
                <Check className="size-4" />
                Auswahl speichern
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
