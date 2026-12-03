import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function DatenschutzPage() {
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
          <strong className="font-semibold">Rechtlicher Hinweis:</strong> Dies ist ein vorläufiger Entwurf für eine Datenschutzerklärung gemäß DSGVO & TKG 2021 in Österreich und muss vor der Veröffentlichung durch eine qualifizierte Rechtsberatung geprüft und mit den tatsächlichen Datenverarbeitungsprozessen abgeglichen werden.
        </div>
      </div>

      <h1 className="text-[length:var(--text-h1)] font-serif font-medium tracking-tight mb-8">
        Datenschutzerklärung (DSGVO)
      </h1>

      <div className="space-y-8 text-[length:var(--text-body)] leading-relaxed text-foreground/90">
        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            1. Name und Kontaktdaten des Verantwortlichen
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und sonstiger nationaler Datenschutzgesetze der Mitgliedstaaten sowie sonstiger datenschutzrechtlicher Bestimmungen ist:
          </p>
          <div className="pt-2 text-sm">
            <p className="font-semibold text-base">Oineti Photography</p>
            <p>Inhaber: Emre Cavuslu</p>
            <p>Auhof 24, 4320 Perg, Österreich</p>
            <p>Telefon: +43 676 4641053</p>
            <p>E-Mail: <a href="mailto:info@oineti.com" className="underline">info@oineti.com</a></p>
          </div>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            2. Erhebung und Speicherung personenbezogener Daten
          </h2>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-semibold text-foreground text-base mb-1">a) Beim Besuch der Website</h3>
              <p>
                Beim Aufrufen unserer Website werden durch den auf Ihrem Endgerät zum Einsatz kommenden Browser automatisch Informationen an den Server unserer Website gesendet. Diese Informationen werden temporär in einem sog. Logfile gespeichert. Folgende Informationen werden dabei ohne Ihr Zutun erfasst und bis zur automatisierten Löschung gespeichert:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1 pl-2">
                <li>IP-Adresse des anfragenden Rechners</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>Name und URL der abgerufenen Datei</li>
                <li>Website, von der aus der Zugriff erfolgt (Referrer-URL)</li>
                <li>Verwendeter Browser und ggf. das Betriebssystem Ihres Rechners</li>
              </ul>
              <p className="mt-2">
                Die genannten Daten werden zur Gewährleistung eines reibungslosen Verbindungsaufbaus und einer komfortablen Nutzung unserer Website verarbeitet. Die Rechtsgrundlage für die Datenverarbeitung ist Art. 6 Abs. 1 S. 1 lit. f DSGVO.
              </p>
            </div>

            <div className="pt-2">
              <h3 className="font-semibold text-foreground text-base mb-1">b) Bei Nutzung unseres Kontaktformulars</h3>
              <p>
                Bei Fragen jeglicher Art bieten wir Ihnen die Möglichkeit, über ein auf der Website bereitgestelltes Formular mit uns Kontakt aufzunehmen. Dabei ist die Angabe des Namens und einer gültigen E-Mail-Adresse erforderlich, damit wir wissen, von wem die Anfrage stammt und um diese beantworten zu können.
              </p>
              <p className="mt-2">
                Die Datenverarbeitung zum Zwecke der Kontaktaufnahme mit uns erfolgt nach Art. 6 Abs. 1 S. 1 lit. a DSGVO auf Grundlage Ihrer freiwillig erteilten Einwilligung.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            3. Cookies und Cookie-Einwilligung
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Unsere Website verwendet Cookies. Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Wir setzen essenzielle Cookies ein, die für den Betrieb der Website zwingend erforderlich sind. Sofern Sie im Cookie-Banner Ihre Einwilligung erteilen, nutzen wir zudem technisch nicht notwendige Cookies zur Analyse der Website-Nutzung.
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sie können Ihre Cookie-Einstellungen jederzeit über den Link{" "}
            <a href="#cookie-settings" className="underline font-medium text-foreground">
              Cookie-Einstellungen
            </a>{" "}
            im Footer unserer Website anpassen oder Ihre Einwilligung für die Zukunft widerrufen.
          </p>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            4. Rechte der betroffenen Person
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sie haben das Recht:
          </p>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1.5 pl-2">
            <li><strong>Auskunft (Art. 15 DSGVO):</strong> Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen.</li>
            <li><strong>Berichtigung (Art. 16 DSGVO):</strong> Unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten Daten zu verlangen.</li>
            <li><strong>Löschung (Art. 17 DSGVO):</strong> Die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen, soweit nicht die Verarbeitung zur Ausübung des Rechts auf freie Meinungsäußerung oder zur Erfüllung einer rechtlichen Verpflichtung erforderlich ist.</li>
            <li><strong>Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
            <li><strong>Datenübertragbarkeit (Art. 20 DSGVO):</strong> Ihre personenbezogenen Daten in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten.</li>
            <li><strong>Widerruf (Art. 7 Abs. 3 DSGVO):</strong> Ihre einmal erteilte Einwilligung jederzeit gegenüber uns zu widerrufen.</li>
          </ul>
        </section>

        <section className="space-y-3 p-6 rounded-2xl bg-card border border-border/60 shadow-sm">
          <h2 className="text-[length:var(--text-h2)] font-serif font-medium border-b border-border/40 pb-2">
            5. Beschwerderecht bei der Aufsichtsbehörde
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer personenbezogenen Daten gegen das Datenschutzrecht verstößt, haben Sie das Recht auf Beschwerde bei der zuständigen Aufsichtsbehörde in Österreich:
          </p>
          <div className="pt-2 text-sm text-muted-foreground">
            <p className="font-semibold text-foreground">Österreichische Datenschutzbehörde (DSB)</p>
            <p>Barichgasse 40-42, 1030 Wien, Österreich</p>
            <p>Telefon: +43 1 52 152-0</p>
            <p>E-Mail: <a href="mailto:dsb@dsb.gv.at" className="underline">dsb@dsb.gv.at</a></p>
            <p>Website: <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer" className="underline">www.dsb.gv.at</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}
