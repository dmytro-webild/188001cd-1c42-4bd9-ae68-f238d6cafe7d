import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function ImpressumPage() {
  return (
    <div className="py-24 px-4 md:px-8 max-w-4xl mx-auto text-foreground">
      <a
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
      >
        <ArrowLeft className="size-4" />
        Zurück zur Startseite
      </a>

      {/* Rechtstext-Kennzeichnung als Entwurf */}
      <div className="p-4 mb-8 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-sm flex items-start gap-3">
        <ShieldAlert className="size-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        <div>
          <strong className="font-semibold">Rechtlicher Hinweis:</strong> Dies ist ein vorläufiger Entwurf für ein Impressum gemäß österreichischem Recht (ECG, Mediengesetz, GewO) und muss vor der Veröffentlichung durch eine qualifizierte Rechtsberatung geprüft und mit etwaigen noch fehlenden Unternehmensdaten vervollständigt werden.
        </div>
      </div>

      <h1 className="text-[length:var(--text-h1)] font-serif font-medium tracking-tight mb-8">
        Impressum
      </h1>

      <div className="space-y-8 text-[length:var(--text-body)] leading-relaxed text-foreground/90">
        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Angaben gemäß § 5 E-Commerce-Gesetz (ECG) & Mediengesetz
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unternehmensbezeichnung</p>
              <p className="font-medium text-lg">Oineti Photography</p>
              <p className="text-sm text-muted-foreground">(Oineti Media Solutions)</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unternehmensinhaber</p>
              <p className="font-medium">Emre Cavuslu</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Unternehmensgegenstand</p>
              <p>Immobilienfotografie, Architekturfotografie, Videografie, Drohnenaufnahmen & Virtual Staging</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Standort & Anschrift</p>
              <p>Auhof 24</p>
              <p>4320 Perg, Österreich</p>
            </div>
          </div>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Kontakt
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Telefon</p>
              <p><a href="tel:06764641053" className="hover:underline">+43 676 4641053</a></p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">E-Mail</p>
              <p><a href="mailto:info@oineti.com" className="hover:underline">info@oineti.com</a></p>
            </div>
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Website</p>
              <p><a href="https://oineti.com" className="hover:underline">www.oineti.com</a></p>
            </div>
          </div>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Gewerbe- & Berufsrechtliche Angaben
          </h2>
          <div className="space-y-3 pt-2">
            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Mitgliedschaften</p>
              <p>Mitglied der Wirtschaftskammer Oberösterreich (WKO)</p>
              <p className="text-sm text-muted-foreground">Fachgruppe Film- und Musikwirtschaft / Berufsfotografen</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Aufsichtsbehörde / Gewerbebehörde</p>
              <p>Bezirkshauptmannschaft Perg</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Anwendbare Rechtsvorschriften</p>
              <p>Gewerbeordnung (GewO) in der jeweils gültigen Fassung</p>
              <p className="text-sm text-muted-foreground">Zugänglich unter: <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer" className="underline">www.ris.bka.gv.at</a></p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Umsatzsteuer-Identifikationsnummer (UID)</p>
              <p className="text-muted-foreground italic">[Platzhalter: ATUXXXXXXXX – Bei Befreiung gemäß Kleinunternehmerregelung § 6 Abs 1 Z 27 UStG entsprechend auszuweisen]</p>
            </div>

            <div>
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Firmenbuchnummer & Firmenbuchgericht</p>
              <p className="text-muted-foreground italic">[Platzhalter: Falls eingetragen, Firmenbuchnummer und zuständiges Landesgericht angeben]</p>
            </div>
          </div>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Online-Streitbeilegung & Verbraucherschlichtung
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Verbraucher haben die Möglichkeit, Beschwerden an die Online-Streitbeilegungsplattform der EU zu richten:{" "}
            <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer" className="underline">
              https://ec.europa.eu/consumers/odr
            </a>
            . Sie können allfällige Beschwerden auch an die oben angeführte E-Mail-Adresse richten. Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Haftung für Inhalte dieser Website & Links
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Wir entwickeln die Inhalte dieser Website stetig weiter und bemühen uns um korrekte und aktuelle Informationen. Wir übernehmen jedoch keine Haftung für die Korrektheit aller Inhalte auf dieser Website, speziell für jene, die seitens Dritter bereitgestellt werden.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Unsere Website enthält Links zu anderen Websites, für deren Inhalt wir nicht verantwortlich sind. Wenn Ihnen rechtswidrige Links auf unserer Website auffallen, bitten wir Sie, uns umgehend zu kontaktieren.
          </p>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            Urheberrechtshinweis
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Alle Inhalte dieser Webseite (Bilder, Fotos, Texte, Videos, Grafiken) unterliegen dem Urheberrecht. Die Erstellung, Verwendung und direkte oder indirekte Weitergabe von Fotografien und Bildmaterial bedarf der ausdrücklichen schriftlichen Zustimmung von Oineti Photography / Emre Cavuslu.
          </p>
        </section>
      </div>
    </div>
  );
}
