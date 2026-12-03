import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import CookieBanner from "@/components/CookieBanner";
import { Camera } from "lucide-react";

export default function Layout() {
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3FQ53lLs0imSZlI88jfryiabLVJ/uploaded-1796256734590-xng44ezn.png";

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="Oineti Photography"
          logoSrc={logoUrl}
          logoIcon={Camera}
          navItems={[
            {
              name: "Online-Buchung",
              href: "/buchung"
            },
            {
              name: "Leistungen",
              href: "/#services"
            },
            {
              name: "Portfolio",
              href: "/#product"
            },
            {
              name: "Über uns",
              href: "/#about"
            },
            {
              name: "FAQ",
              href: "/#faq"
            }
          ]}
          primaryButton={{
            text: "Termin buchen",
            href: "/buchung"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="Oineti Photography"
          logoSrc={logoUrl}
          brandIcon={Camera}
          description="High-End Immobilienfotografie, Architekturaufnahmen, Drohnenvideos und 3D-Rundgänge aus Perg in Österreich."
          columns={[
            {
              title: "Leistungen",
              items: [
                {
                  label: "Immobilienfotografie",
                  href: "/#services"
                },
                {
                  label: "Drohnenaufnahmen",
                  href: "/#services"
                },
                {
                  label: "3D-Rundgänge",
                  href: "/#services"
                },
                {
                  label: "Virtual Staging",
                  href: "/#services"
                }
              ]
            },
            {
              title: "Navigation",
              items: [
                {
                  label: "Online-Buchung",
                  href: "/buchung"
                },
                {
                  label: "Über uns",
                  href: "/#about"
                },
                {
                  label: "Portfolio",
                  href: "/#product"
                },
                {
                  label: "Häufige Fragen",
                  href: "/#faq"
                },
                {
                  label: "Kontakt",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Rechtliches",
              items: [
                {
                  label: "Impressum",
                  href: "/impressum"
                },
                {
                  label: "Datenschutz",
                  href: "/datenschutz"
                },
                {
                  label: "Cookie-Einstellungen",
                  href: "#cookie-settings"
                }
              ]
            },
            {
              title: "Kontakt",
              items: [
                {
                  label: "Auhof 24, 4320 Perg",
                  href: "/#contact"
                },
                {
                  label: "+43 676 4641053",
                  href: "tel:06764641053"
                },
                {
                  label: "info@oineti.com",
                  href: "mailto:info@oineti.com"
                }
              ]
            }
          ]}
          copyright="© 2026 Oineti Photography (Inh. Emre Cavuslu). Alle Rechte vorbehalten. Rechtstexte vor Veröffentlichung zu prüfen."
        />
      </footer>
      <CookieBanner />
    </div>
  );
}
