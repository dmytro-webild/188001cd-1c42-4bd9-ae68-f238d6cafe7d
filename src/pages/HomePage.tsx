import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import AboutCompareLists from "@/components/sections/about/AboutCompareLists";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Briefcase, Building, Building2, Camera, Home, Image, Sparkles, Video } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="Oineti Media Solutions"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Neu",
            text: "Virtuelle 3D-Rundgänge aus Perg",
            href: "#services"
          }}
          title="Immobilien perfekt präsentiert"
          description="Hochwertige Fotos, Videos, Drohnenaufnahmen und 3D-Rundgänge für maximale Attraktivität Ihrer Objekte."
          primaryButton={{
            text: "Projekt anfragen",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Portfolio ansehen",
            href: "#product"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/kitchen-cabinet-with-led-lighting-dark-front-modern-style-atmospheric-minimalism_169016-72172.jpg",
              imageAlt: "modern kitchen cabinet with lighting"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-decoration-chairs-terrace-house_1203-4657.jpg",
              imageAlt: "balcony with wooden chairs and table"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/looking-up-through-history-elegant-staircase-old-building_169016-69867.jpg",
              imageAlt: "looking up at elegant staircase"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-villa-with-swimming-pool-blue-sky_23-2151974386.jpg",
              imageAlt: "modern villa with swimming pool"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/architectural-reflection-modern-white-building-pool_23-2151993725.jpg",
              imageAlt: "modern white building with pool"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/comfortable-pillow-sofa-decoration-outdoor-balcony_74190-2421.jpg",
              imageAlt: "comfortable sofa on a balcony"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/full-shot-woman-playing-with-her-phone_23-2150455239.jpg",
              imageAlt: "Full shot woman playing with her phone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/demodern-kitchen-interior-design_23-2150771961.jpg",
              imageAlt: "Demodern kitchen interior design"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Warum Oineti"
          title="Herkömmliche Fotos reichen nicht."
          titleMuted="So verkaufen Sie Ihre Immobilie schneller."
          otherTitle="Standard-Fotos"
          otherItems={[
            "Dunkle und unscharfe Handyfotos",
            "Lange Standzeiten beim Immobilienverkauf",
            "Keine virtuellen 3D-Rundgänge vorhanden",
            "Fehlende Luftaufnahmen der Umgebung",
            "Geringes Interesse potenzieller Käufer"
          ]}
          brandName="Oineti Media Solutions"
          brandIcon={Camera}
          brandLogo="https://storage.googleapis.com/webild/users/user_3FQ53lLs0imSZlI88jfryiabLVJ/uploaded-1796256734590-xng44ezn.png"
          items={[
            "Gestochen scharfe Fotografie und Video",
            "Schnellerer Verkaufserfolg in Perg",
            "Interaktive 3D-Tour und Virtual Staging",
            "Beeindruckende Drohnenaufnahmen aus der Luft",
            "Persönliche Betreuung durch Emre Cavuslu"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Leistungen"
          title="Visuelle Medien"
          titleMuted="für Ihre Objekte."
          items={[
            {
              title: "Professionelle Fotos",
              description: "Ausgeleuchtete Innen- und Außenaufnahmen im besten Licht für erstklassige Objektpräsentationen.",
              imageSrc: "https://img.b2bpic.net/free-photo/minimalist-kitchen-interior-design_23-2151008683.jpg",
              button: {
                text: "Projekt anfragen",
                href: "#contact"
              }
            },
            {
              title: "Luftaufnahmen & Videos",
              description: "Beeindruckende Perspektiven aus der Luft zeigen Nachbarschaft, Grundstücksgrenzen und die gesamte Lage.",
              imageSrc: "https://img.b2bpic.net/free-photo/caucasian-handsome-bearded-brutal-man-enjoying-sunset-view-bangkok-city-from-high-floor_343596-12.jpg",
              button: {
                text: "Mehr erfahren",
                href: "#product"
              }
            },
            {
              title: "Virtual Staging & 3D",
              description: "Digitale Möbel und interaktive 3D-Rundgänge verwandeln leere Objekte in überzeugende Wohnträume.",
              imageSrc: "https://img.b2bpic.net/free-photo/fashionable-young-woman-wearing-socks-reading-book-home_23-2147975226.jpg",
              button: {
                text: "Projekt anfragen",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Portfolio"
          title="Einblicke in"
          titleMuted="unsere Projekte"
          items={[
            {
              icon: Camera,
              title: "Architektenvilla",
              description: "Eindrucksvolle Außenaufnahme bei stimmungsvoller Dämmerung.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-commercial-building-exterior-night-with-architectural-lighting_84443-74857.jpg",
              imageAlt: "Modern Commercial Building Exterior at Night with Architectural Lighting"
            },
            {
              icon: Image,
              title: "Offener Wohnbereich",
              description: "Helle Innenraumfotografie mit natürlichem Tageslicht.",
              imageSrc: "https://img.b2bpic.net/free-photo/lovely-girl-reading-book-bed_23-2147896551.jpg",
              imageAlt: "Lovely girl reading book on bed"
            },
            {
              icon: Sparkles,
              title: "Virtual Staging",
              description: "Fotorealistische digitale Möblierung für unmöblierte Räume.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976527.jpg",
              imageAlt: "Beautiful kitchen interior design"
            },
            {
              icon: Video,
              title: "3D-Rundgang",
              description: "Interaktives virtuelles Raumerlebnis für Käufer.",
              imageSrc: "https://img.b2bpic.net/free-photo/friends-having-fun-together_23-2149306379.jpg",
              imageAlt: "Friends having fun together"
            },
            {
              icon: Building,
              title: "Luftaufnahmen",
              description: "Detailreiche Drohnenperspektiven für Gewerbeobjekte.",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-low-angle-shot-apartment-building-with-balconies_181624-33175.jpg",
              imageAlt: "Vertical low angle shot of an apartment building with balconies"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Kundenstimmen"
          title="Das sagen Makler"
          titleMuted="und Eigentümer."
          secondaryButton={{
            text: "Anfrage senden",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Die Drohnenaufnahmen und 3D-Rundgänge von Oineti haben den Verkauf unserer Immobilie spürbar beschleunigt. Hervorragende Qualität aus Perg.",
              name: "Miriam Wagner",
              role: "Immobilienmaklerin",
              company: "Wagner Immo",
              icon: Building
            },
            {
              quote: "Gestochen scharfe Immobilienfotos und ein professionelles Video. Emre Cavuslu liefert pünktlich und extrem zuverlässig.",
              name: "Lukas Hoffmann",
              role: "Bauträger",
              company: "Hoffmann Bau",
              icon: Building2
            },
            {
              quote: "Dank des Virtual Stagings wirkten die Räume unseres Hauses sofort einladend. Wir hatten innerhalb weniger Tage qualifizierte Kaufinteressenten.",
              name: "Lisa Müller",
              role: "Privateigentümerin",
              company: "Privatverkauf",
              icon: Home
            },
            {
              quote: "Oineti Media Solutions liefert erstklassige Medien für unsere Exposés. Die Zusammenarbeit verläuft unkompliziert und flexibel.",
              name: "Felix Schmidt",
              role: "Immobilienberater",
              company: "Schmidt Immo",
              icon: Briefcase
            }
          ]}
          labels={{
            previous: "Vorherige",
            next: "Nächste"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Häufige Fragen"
          title="Alles zur Zusammenarbeit"
          titleMuted="auf einen Blick"
          items={[
            {
              title: "Wie buche ich ein Foto- oder Videoshooting?",
              description: "Melden Sie sich direkt telefonisch unter 0676 4641053 oder per Mail an info@oineti.com für eine Termin-Absprache."
            },
            {
              title: "Wann finden die Aufnahmen statt?",
              description: "Unsere Einsatzzeiten stimmen wir individuell auf Ihre Immobilie und das beste Licht vor Ort ab."
            },
            {
              title: "Wie schnell erhalte ich die fertigen Medien?",
              description: "Die bearbeiteten Fotos und Videos stehen Ihnen nach dem Shooting zeitnah als digitaler Download bereit."
            },
            {
              title: "Bieten Sie auch 3D-Rundgänge an?",
              description: "Ja, wir bieten Virtual Staging und 3D-Rundgänge für eine optimale Präsentation Ihrer Räume an."
            },
            {
              title: "In welcher Region sind Sie im Einsatz?",
              description: "Wir betreuen Objekte in Perg und der Region sowie nach Vereinbarung auch darüber hinaus."
            },
            {
              title: "Wie bereite ich die Immobilie vor?",
              description: "Das Objekt sollte aufgeräumt sein. Vorab senden wir Ihnen dazu gerne eine kurze Checkliste."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Projekt anfragen,"
          titleMuted="wir setzen Objekte in Szene."
          labels={{
            firstName: "Vorname",
            lastName: "Nachname",
            email: "E-Mail",
            company: "Unternehmen",
            message: "Ihre Nachricht"
          }}
          placeholders={{
            firstName: "Maximilian",
            lastName: "Muster",
            email: "info@oineti.com",
            company: "Muster Immobilien",
            message: "Welche Medien benötigen Sie für Ihre Immobilie?"
          }}
          primaryButton={{
            text: "Anfrage senden"
          }}
          note="Wir antworten innerhalb von 24 Stunden persönlich auf Ihre Anfrage."
          successText="Vielen Dank. Wir melden uns umgehend bei Ihnen zurück."
          imageSrc="https://img.b2bpic.net/free-photo/elegant-minimal-interior-design_23-2151913249.jpg"
          imageAlt="Elegant minimal interior design"
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
        />
      </div>
    </>
  );
}
