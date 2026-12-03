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
      <StrandField />

      <LoaderStrandRing
        brand="Oineti Photography"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          logoSrc="https://storage.googleapis.com/webild/users/user_3FQ53lLs0imSZlI88jfryiabLVJ/uploaded-1796256734590-xng44ezn.png"
          introDelay={1.4}
          badge={{
            label: "Exklusiv",
            text: "Virtuelle 3D-Rundgänge & High-End Fotografie in Österreich",
            href: "#services"
          }}
          title="Immobilien perfekt in Szene gesetzt"
          description="High-End Fotografie, Drohnenaufnahmen, Videografie und interaktive 3D-Rundgänge für maximale Attraktivität und schnellere Verkaufserfolge."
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
              imageSrc: "https://img.b2bpic.net/free-photo/living-room-with-large-blue-sofa-large-coffee-table-with-large-window-that-says-room-is-decorated-with-large-plant_123827-23873.jpg",
              imageAlt: "A living room with a large blue sofa and a large coffee table with a large window that saysthe room is decorated with a "
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/string-lights-sunset_23-2148232006.jpg",
              imageAlt: "String of lights on a sunset"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/outdoor-swimming-pool_1203-2681.jpg",
              imageAlt: "Outdoor swimming pool"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/modern-dark-kitchen-cabinets-with-wooden-countertop-elegant-furniture-with-gold-handles-plant_169016-72073.jpg",
              imageAlt: "Modern dark kitchen cabinets with wooden countertop elegant furniture with gold handles and plant"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/drone-photography-beautiful-green-fields-countryside-sunny-day_181624-21665.jpg",
              imageAlt: "Drone photography of beautiful green fields of the countryside on a sunny day"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/house-plants-by-mattress-floor_53876-105820.jpg",
              imageAlt: "House plants by a mattress on the floor"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-dining-room-interior-with-modern-furniture_23-2151978966.jpg",
              imageAlt: "Elegant dining room interior with modern furniture"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/bathtub-modern-interior-apartment-hotel_1203-5188.jpg",
              imageAlt: "bathtub modern interior apartment hotel"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutCompareLists" data-webild-section-id="AboutCompareLists-1" data-section="about">
        <AboutCompareLists
          tag="Warum Oineti Photography"
          title="Standardfotos reichen nicht mehr aus."
          titleMuted="So verkaufen Sie Ihre Objekte schneller und zu höheren Preisen."
          otherTitle="Standard-Präsentation"
          otherItems={[
            "Dunkle, unscharfe Smartphone-Fotos",
            "Lange Standzeiten am Immobilienmarkt",
            "Keine virtuellen 3D-Rundgänge vorhanden",
            "Fehlende Luftaufnahmen von Grundstück & Umgebung",
            "Geringe Resonanz bei kaufkräftigen Interessenten"
          ]}
          brandName="Oineti Photography"
          brandIcon={Camera}
          brandLogo="https://storage.googleapis.com/webild/users/user_3FQ53lLs0imSZlI88jfryiabLVJ/uploaded-1796256734590-xng44ezn.png"
          items={[
            "Gestochen scharfe High-End Architekturfotografie",
            "Höhere Verkaufschancen & schnellere Abwicklung",
            "Interaktive 3D-Rundgänge & fotorealistisches Virtual Staging",
            "Beeindruckende Perspektiven durch Drohnenluftaufnahmen",
            "Persönliche Betreuung durch Emre Cavuslu in Österreich"
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="Leistungen"
          title="Visuelle Perfektion"
          titleMuted="für anspruchsvolle Immobilien."
          items={[
            {
              title: "High-End Immobilienfotografie",
              description: "Optimal ausgeleuchtete Innen- und Außenaufnahmen mit perfekten Blickwinkeln und natürlicher Dynamik.",
              imageSrc: "https://img.b2bpic.net/free-photo/wall-view-photo-frame-as-interior-decoration-generative-ai_191095-505.jpg",
              button: {
                text: "Projekt anfragen",
                href: "#contact"
              }
            },
            {
              title: "Drohnenaufnahmen & Immobilienvideos",
              description: "Eindrucksvolle Luftaufnahmen und кинематоgrafische Videos zeigen Lage, Grundstück und Gesamtbild aus der Vogelperspektive.",
              imageSrc: "https://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692157.jpg",
              button: {
                text: "Portfolio ansehen",
                href: "#product"
              }
            },
            {
              title: "3D-Rundgänge & Virtual Staging",
              description: "Virtuelle Touren und fotorealistische digitale Möblierung lassen leere Räume in exklusivem Glanz erstrahlen.",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-room-background-with-copy-space_1194-639893.jpg",
              button: {
                text: "Jetzt anfragen",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Portfolio"
          title="Einblicke in unsere"
          titleMuted="aktuellen Immobilienprojekte"
          items={[
            {
              icon: Camera,
              title: "Exklusive Architektenvilla",
              description: "Stimmungsvolle Abendaufnahme bei perfekter Architekturbeleuchtung.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-commercial-building-exterior-night-with-architectural-lighting_84443-74857.jpg",
              imageAlt: "modern luxury villa exterior illuminated at twilight"
            },
            {
              icon: Image,
              title: "Lichtdurchfluteter Wohnbereich",
              description: "Helle Innenraumfotografie mit natürlichem Tageslicht und klarer Linienführung.",
              imageSrc: "https://img.b2bpic.net/free-photo/bangkok-thailand-august-12-2016-beautiful-luxury-living-room_1203-2722.jpg",
              imageAlt: "BANGKOK, THAILAND - AUGUST 12 2016: Beautiful luxury living room"
            },
            {
              icon: Sparkles,
              title: "Fotorealistisches Virtual Staging",
              description: "Digitale Möblierung im modernen skandinavisch-luxuriösen Stil.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg",
              imageAlt: "Modern spacious room with large panoramic window"
            },
            {
              icon: Video,
              title: "Interaktiver 3D-Rundgang",
              description: "Virtuelle Besichtigung für maximale Kaufentscheidung im Voraus.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976621.jpg",
              imageAlt: "Beautiful kitchen interior design"
            },
            {
              icon: Building,
              title: "Drohnen-Luftaufnahme",
              description: "Detailreiche Übersicht über Grundstück, Poolbereich und Landschaft.",
              imageSrc: "https://img.b2bpic.net/free-photo/view-city-with-apartment-buildings-green-vegetation_23-2150439343.jpg",
              imageAlt: "View of city with apartment buildings and green vegetation"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Referenzen"
          title="Das sagen Makler,"
          titleMuted="Bauträger und Eigentümer."
          secondaryButton={{
            text: "Anfrage senden",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "Die Drohnenaufnahmen und 3D-Rundgänge von Oineti Photography haben den Verkaufsprozess unserer Objekte drastisch verkürzt. Erstklassige Qualität!",
              name: "Miriam Wagner",
              role: "Immobilienmaklerin",
              company: "Wagner Real Estate",
              icon: Building
            },
            {
              quote: "Gestochen scharfe Immobilienfotos und makellose Videos. Emre Cavuslu arbeitet absolut pünktlich, hochprofessionell und zuverlässig.",
              name: "Lukas Hoffmann",
              role: "Bauträger",
              company: "Hoffmann Bau Austria",
              icon: Building2
            },
            {
              quote: "Durch das Virtual Staging wirkten die unmöblierten Räume sofort wohnlich. Wir hatten innerhalb einer Woche den passenden Käufer.",
              name: "Lisa Müller",
              role: "Privateigentümerin",
              company: "Privatverkauf Perg",
              icon: Home
            },
            {
              quote: "Oineti Photography liefert die beeindruckendsten Exposé-Medien in der Region. Perfekte Zusammenarbeit von A bis Z.",
              name: "Felix Schmidt",
              role: "Immobilienberater",
              company: "Schmidt & Partner Immo",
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
              title: "Wie buche ich ein Fotosegment oder Videoshooting?",
              description: "Kontaktieren Sie uns direkt telefonisch unter +43 676 4641053 oder per E-Mail an info@oineti.com für eine unverbindliche Erstberatung."
            },
            {
              title: "Wann finden die Aufnahmen statt?",
              description: "Wir wählen den Aufnahmezeitpunkt sorgfältig nach den optimalen Licht- und Sonnenverhältnissen für Ihr Objekt aus."
            },
            {
              title: "Wie schnell erhalte ich die fertigen Medien?",
              description: "Die professionell bearbeiteten Fotos und Videos stehen Ihnen in der Regel innerhalb von 24 bis 48 Stunden als hochauflösender Download bereit."
            },
            {
              title: "Was beinhaltet der 3D-Rundgang & Virtual Staging?",
              description: "Wir erstellen ein vollständiges virtuelles Modell der Immobilie, das Kunden interaktiv am PC oder Smartphone durchschreiten können."
            },
            {
              title: "In welchen Regionen sind Sie tätig?",
              description: "Unser Schwerpunkt liegt in Perg, Oberösterreich und ganz Österreich. Auf Anfrage betreuen wir auch internationale Projekte."
            },
            {
              title: "Wie bereite ich die Immobilie auf das Shooting vor?",
              description: "Die Räume sollten sauber, aufgeräumt und entpersonalisiert sein. Vorab senden wir Ihnen gerne unsere Vorbereitungs-Checkliste."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Projekt anfragen,"
          titleMuted="wir setzen Ihre Immobilie perfekt in Szene."
          labels={{
            firstName: "Vorname",
            lastName: "Nachname",
            email: "E-Mail-Adresse",
            company: "Unternehmen / Maklerbüro",
            message: "Ihre Nachricht oder Angaben zum Objekt"
          }}
          placeholders={{
            firstName: "Maximilian",
            lastName: "Muster",
            email: "info@oineti.com",
            company: "Muster Immobilien GmbH",
            message: "Welche Medien (Fotos, Video, Drohne, 3D) benötigen Sie für Ihre Immobilie?"
          }}
          primaryButton={{
            text: "Anfrage senden"
          }}
          note="Wir melden uns verlässlich innerhalb von 24 Stunden mit einem maßgeschneiderten Angebot."
          successText="Vielen Dank für Ihre Anfrage! Wir melden uns in Kürze bei Ihnen."
          imageSrc="https://img.b2bpic.net/free-photo/young-black-woman-fills-out-document_641386-1224.jpg"
          imageAlt="young black woman fills out a document"
          sendingText="Anfrage wird gesendet..."
          errorText="Fehler beim Senden. Bitte versuchen Sie es erneut oder rufen Sie uns direkt an."
        />
      </div>
    </>
  );
}
