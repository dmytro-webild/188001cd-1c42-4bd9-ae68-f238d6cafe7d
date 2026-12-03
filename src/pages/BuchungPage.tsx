import { useState, useMemo, useRef } from "react";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Check, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  MapPin, 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle,
  Camera,
  ArrowRight
} from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import { useSiteForm } from "@/components/kit/submitForm";

interface PackageItem {
  id: string;
  name: string;
  duration: string;
  durationMinutes: number;
  price: string;
  popular?: boolean;
  tagline: string;
  description: string;
  features: string[];
}

const PACKAGES: PackageItem[] = [
  {
    id: "basic",
    name: "Basic-Paket",
    duration: "1 Stunde",
    durationMinutes: 60,
    price: "€ 290",
    tagline: "Kompakt & Effizient",
    description: "Ideal für kleinere Eigentums- oder Mietwohnungen und gezielte Objektfotografie.",
    features: [
      "1 Stunde Shooting vor Ort",
      "Ca. 12 - 15 hochauflösende Fotos",
      "Professionelle HDR-Belichtung & Retusche",
      "Digitaler Download in bester Auflösung",
      "Nutzungsrechte für Online-Exposés",
      "Lieferung innerhalb von 48h"
    ]
  },
  {
    id: "plus",
    name: "Plus-Paket",
    duration: "90 Minuten",
    durationMinutes: 90,
    price: "€ 450",
    popular: true,
    tagline: "Der Bestseller für Wohnhäuser",
    description: "Perfekt für Einfamilienhäuser, Villen & mittlere Immobilienobjekte.",
    features: [
      "90 Minuten Shooting vor Ort",
      "Ca. 20 - 25 High-End Architekturaufnahmen",
      "Innen- & Außenaufnahmen inkl. Detailshots",
      "Premium Nachbearbeitung & Farbkorrektur",
      "Drohnen-Luftaufnahmen (Grundstück & Lage)",
      "Lieferung innerhalb von 24 - 48h"
    ]
  },
  {
    id: "pro",
    name: "Pro-Paket",
    duration: "3 Stunden",
    durationMinutes: 180,
    price: "€ 890",
    tagline: "Die Komplettlösung",
    description: "Umfassende Präsentation für Luxusimmobilien, Bauträger & Gewerbeobjekte.",
    features: [
      "3 Stunden Shooting vor Ort",
      "35+ Premium Fotos (Innen, Außen & Detail)",
      "Interaktiver 3D-Matterport-Rundgang",
      "Drohnenaufnahmen & kurzes Video-Highlight",
      "Dämmerungs- & Sunset-Aufnahmen (Blue Hour)",
      "Vollständige kommerzielle Nutzungsrechte",
      "Priorisierte Express-Lieferung"
    ]
  },
  {
    id: "individuell",
    name: "Shooting-individuell",
    duration: "1 Stunde",
    durationMinutes: 60,
    price: "Auf Anfrage",
    tagline: "Maßgeschneidertes Konzept",
    description: "Individuelle Lösungen für spezielle Kundenwünsche, Großprojekte oder Mehrtages-Shootings.",
    features: [
      "1 Stunde Basisdauer (flexibel erweiterbar)",
      "Maßgeschneiderter Leistungsumfang nach Absprache",
      "Persönliche Erstberatung & Vor-Ort-Besichtigung",
      "Kombinierbar mit 3D-Scan, Video & Drohnen-Sets",
      "Individuelle Angebots- & Paketgestaltung",
      "Flexible Terminabstimmung"
    ]
  }
];

const TIME_SLOTS = ["09:00 Uhr", "11:00 Uhr", "14:00 Uhr", "16:00 Uhr", "18:00 Uhr"];

const MONTH_NAMES = [
  "Januar", "Februar", "März", "April", "Mai", "Juni", 
  "Juli", "August", "September", "Oktober", "November", "Dezember"
];

const WEEKDAYS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

export default function BuchungPage() {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem>(PACKAGES[1]); // Default Plus-Paket
  
  // Calendar state: setup starting at current or target date
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 3); // Default 3 days ahead
    return d;
  });
  const [selectedTime, setSelectedTime] = useState<string>("11:00 Uhr");

  const calendarRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const form = useSiteForm();

  // Helper logic for Calendar rendering
  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  const firstDayWeekday = useMemo(() => {
    // 0 = Sunday, 1 = Monday in JS. Convert to Monday-first (0 = Monday, 6 = Sunday)
    const day = new Date(currentYear, currentMonth, 1).getDay();
    return day === 0 ? 6 : day - 1;
  }, [currentYear, currentMonth]);

  const calendarDays = useMemo(() => {
    const days: Array<{ dayNum: number; dateObj: Date; isPast: boolean; isToday: boolean }> = [];
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(currentYear, currentMonth, i);
      const isPast = d < now;
      const isToday = d.toDateString() === now.toDateString();
      days.push({ dayNum: i, dateObj: d, isPast, isToday });
    }
    return days;
  }, [currentYear, currentMonth, daysInMonth]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleSelectPackage = (pkg: PackageItem) => {
    setSelectedPackage(pkg);
    if (calendarRef.current) {
      calendarRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isSameDay = (d1: Date, d2: Date) => {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  };

  const formattedSelectedDate = selectedDate.toLocaleDateString("de-DE", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const logoUrl = "https://storage.googleapis.com/webild/users/user_3FQ53lLs0imSZlI88jfryiabLVJ/uploaded-1796256734590-xng44ezn.png";

  return (
    <div className="relative py-12 lg:py-20 overflow-x-hidden">
      {/* Background ambient radial gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-accent/5 blur-3xl pointer-events-none rounded-full" />

      <div className="mx-auto w-[var(--container)] relative z-10">
        
        {/* Header Hero Section */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <div className="flex items-center gap-2.5 mb-4">
            <img
              src={logoUrl}
              alt="Oineti Photography Logo"
              className="h-14 sm:h-16 md:h-20 w-auto object-contain mix-blend-multiply filter contrast-[1.05] brightness-[0.98]"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="size-3.5" />
            <span>Online-Terminbuchung</span>
          </div>

          <TwoToneSweepTitle
            title="Buchen Sie Ihr Shooting"
            muted="direkt online."
            className="text-[length:var(--text-h1)] font-medium leading-[1.08] tracking-[-0.02em]"
          />

          <p className="mt-5 text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed max-w-2xl">
            Wählen Sie das passende Fotografie-Paket für Ihre Immobilie und sichern Sie sich bequem Ihren Wunschtermin im Kalender.
          </p>
        </div>

        {/* Package Options Grid */}
        <div className="mb-20">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-[length:var(--text-h2)] font-medium text-foreground">
              Schritt 1: Paket auswählen
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Alle Pakete beinhalten hochauflösende Aufnahmen & professionelle Nachbearbeitung.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES.map((pkg) => {
              const isSelected = selectedPackage.id === pkg.id;
              return (
                <div
                  key={pkg.id}
                  className={`kit-card relative flex flex-col justify-between p-6 rounded-[var(--radius-card)] transition-all duration-300 border ${
                    isSelected
                      ? "ring-2 ring-accent border-accent bg-accent/[0.03] shadow-lg scale-[1.02]"
                      : "border-border hover:border-foreground/30 hover:shadow-md"
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      Beliebteste Wahl
                    </div>
                  )}

                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
                        {pkg.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-md bg-muted text-muted-foreground whitespace-nowrap">
                        <Clock className="size-3" />
                        {pkg.duration}
                      </span>
                    </div>

                    <p className="text-xs text-accent font-medium mb-3">{pkg.tagline}</p>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{pkg.description}</p>

                    <div className="mb-6 pb-6 border-b border-border/60">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-foreground">{pkg.price}</span>
                        {pkg.id !== "individuell" && <span className="text-xs text-muted-foreground">/ Objekt</span>}
                      </div>
                    </div>

                    <ul className="space-y-2.5 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                          <Check className="size-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg)}
                    className={`w-full py-2.5 px-4 rounded-[var(--radius-button)] text-xs font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                      isSelected
                        ? "btn-primary shadow-md"
                        : "btn-secondary hover:bg-foreground hover:text-background"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="size-4" /> Ausgewählt
                      </>
                    ) : (
                      <>
                        Paket wählen <ArrowRight className="size-3.5" />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 2: Calendar & Time Picker */}
        <div ref={calendarRef} className="mb-20 pt-8 scroll-mt-28">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-[length:var(--text-h2)] font-medium text-foreground">
              Schritt 2: Wunschtermin & Uhrzeit wählen
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Wählen Sie ein verfügbares Datum und Ihre bevorzugte Startzeit.
            </p>
          </div>

          <AppearOnScroll variant="slide-up">
            <div className="kit-card p-6 lg:p-8 rounded-[var(--radius-card)] max-w-4xl mx-auto shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Calendar Column */}
                <div className="lg:col-span-7">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/60">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="size-5 text-accent" />
                      <h3 className="font-semibold text-lg text-foreground">
                        {MONTH_NAMES[currentMonth]} {currentYear}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        aria-label="Vorheriger Monat"
                        className="p-2 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextMonth}
                        aria-label="Nächster Monat"
                        className="p-2 rounded-lg border border-border hover:bg-muted text-foreground transition-colors"
                      >
                        <ChevronRight className="size-4" />
                      </button>
                    </div>
                  </div>

                  {/* Weekday headers */}
                  <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {WEEKDAYS.map((wd) => (
                      <div key={wd} className="text-xs font-semibold text-muted-foreground py-1">
                        {wd}
                      </div>
                    ))}
                  </div>

                  {/* Day grid */}
                  <div className="grid grid-cols-7 gap-1.5">
                    {/* Empty padding slots for month start */}
                    {Array.from({ length: firstDayWeekday }).map((_, idx) => (
                      <div key={`empty-${idx}`} className="h-10 rounded-md bg-transparent" />
                    ))}

                    {/* Actual month days */}
                    {calendarDays.map(({ dayNum, dateObj, isPast, isToday }) => {
                      const selected = isSameDay(dateObj, selectedDate);
                      return (
                        <button
                          key={dayNum}
                          type="button"
                          disabled={isPast}
                          onClick={() => setSelectedDate(dateObj)}
                          className={`h-10 rounded-lg text-xs font-medium flex flex-col items-center justify-center relative transition-all duration-150 ${
                            isPast
                              ? "opacity-30 cursor-not-allowed text-muted-foreground"
                              : selected
                              ? "bg-accent text-accent-foreground font-bold shadow-md scale-105"
                              : isToday
                              ? "border-2 border-accent text-foreground font-semibold hover:bg-accent/10"
                              : "hover:bg-muted text-foreground"
                          }`}
                        >
                          <span>{dayNum}</span>
                          {selected && (
                            <span className="w-1 h-1 rounded-full bg-accent-foreground mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex items-center justify-center gap-6 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-accent inline-block" /> Ausgewählt
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full border border-accent inline-block" /> Heute
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-muted opacity-50 inline-block" /> Nicht verfügbar
                    </span>
                  </div>
                </div>

                {/* Time Slots & Overview Column */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full lg:border-l lg:border-border/60 lg:pl-8 pt-6 lg:pt-0 border-t border-border/60">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="size-4 text-accent" />
                      <h4 className="font-semibold text-foreground text-sm">
                        Verfügbare Uhrzeiten
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 mb-6">
                      {TIME_SLOTS.map((slot) => {
                        const isSelectedSlot = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`py-2.5 px-3 rounded-lg text-xs font-medium text-center transition-all ${
                              isSelectedSlot
                                ? "bg-foreground text-background font-semibold shadow-sm ring-1 ring-foreground"
                                : "bg-muted/70 hover:bg-muted text-foreground border border-border/50"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Selection Summary Card */}
                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 mb-6">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-accent mb-2">
                        Ihre Terminwahl
                      </p>
                      
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Paket:</span>
                          <span className="font-semibold text-foreground">{selectedPackage.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Dauer:</span>
                          <span className="font-medium text-foreground">{selectedPackage.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Datum:</span>
                          <span className="font-medium text-foreground">{formattedSelectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Uhrzeit:</span>
                          <span className="font-medium text-foreground">{selectedTime}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t border-accent/15">
                          <span className="text-muted-foreground font-semibold">Geschätzter Preis:</span>
                          <span className="font-bold text-accent">{selectedPackage.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (formRef.current) {
                        formRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="btn-primary w-full py-3 px-4 rounded-[var(--radius-button)] text-xs font-semibold flex items-center justify-center gap-2"
                  >
                    Weiter zur Adresse & Buchung <ArrowRight className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </AppearOnScroll>
        </div>

        {/* Step 3: Contact & Property Details Form */}
        <div ref={formRef} className="mb-20 pt-8 scroll-mt-28 max-w-3xl mx-auto">
          <div className="flex flex-col items-center text-center mb-10">
            <h2 className="text-[length:var(--text-h2)] font-medium text-foreground">
              Schritt 3: Daten eingeben & Buchung anfragen
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Wir prüfen Ihren Wunschtermin und bestätigen die Buchung innerhalb weniger Stunden.
            </p>
          </div>

          <AppearOnScroll variant="slide-up">
            <div className="kit-card p-6 sm:p-10 rounded-[var(--radius-card)] shadow-xl">
              {form.sent ? (
                <div className="text-center py-8">
                  <div className="size-16 rounded-full bg-accent/15 text-accent flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="size-10" />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-bold text-foreground mb-2">
                    Buchungsvoranfrage erfolgreich abgesendet!
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-lg mx-auto mb-6">
                    Vielen Dank! Wir haben Ihren Terminwunsch für den <strong>{formattedSelectedDate} um {selectedTime}</strong> für das <strong>{selectedPackage.name}</strong> erhalten. Emre Cavuslu wird sich in Kürze persönlich bei Ihnen melden.
                  </p>
                  <a href="/" className="btn-secondary px-6 py-2.5 rounded-[var(--radius-button)] text-xs">
                    Zurück zur Startseite
                  </a>
                </div>
              ) : (
                <form onSubmit={form.onSubmit} className="space-y-6">
                  {form.honeypot}
                  
                  {/* Hidden inputs to capture booking details */}
                  <input type="hidden" name="paket" value={selectedPackage.name} />
                  <input type="hidden" name="dauer" value={selectedPackage.duration} />
                  <input type="hidden" name="preis" value={selectedPackage.price} />
                  <input type="hidden" name="wunschdatum" value={formattedSelectedDate} />
                  <input type="hidden" name="wunschzeit" value={selectedTime} />

                  {/* Booking selection notice */}
                  <div className="p-3.5 rounded-lg bg-muted/60 border border-border/60 text-xs flex items-center gap-3">
                    <Camera className="size-5 text-accent shrink-0" />
                    <div>
                      <span className="font-semibold text-foreground">{selectedPackage.name} ({selectedPackage.duration})</span>
                      <span className="text-muted-foreground"> — {formattedSelectedDate} um {selectedTime}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                        <User className="size-3.5 text-muted-foreground" /> Name & Vorname *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="z. B. Max Mustermann"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                        <Mail className="size-3.5 text-muted-foreground" /> E-Mail-Adresse *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="max@beispiel.at"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                        <Phone className="size-3.5 text-muted-foreground" /> Telefonnummer *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="+43 676 1234567"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="address" className="block text-xs font-medium text-foreground mb-1.5 flex items-center gap-1.5">
                        <MapPin className="size-3.5 text-muted-foreground" /> Objektadresse / Ort *
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        required
                        placeholder="z. B. Hauptstraße 12, 4020 Linz"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block text-xs font-medium text-foreground mb-1.5">
                      Anmerkungen oder besondere Objektwünsche (optional)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="z. B. Besonderheiten der Immobilie, Zugangsschlüssel, bevorzugter Sonnenstand..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-background text-foreground text-xs focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none"
                    />
                  </div>

                  {form.failed && (
                    <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-xs">
                      {form.error || "Fehler beim Senden. Bitte versuchen Sie es erneut."}
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={form.sending}
                      className="btn-primary w-full py-3.5 px-6 rounded-[var(--radius-button)] text-xs font-semibold shadow-md flex items-center justify-center gap-2"
                    >
                      {form.sending ? (
                        <>Wird gesendet...</>
                      ) : (
                        <>Termin verbindlich anfragen</>
                      )}
                    </button>
                    <p className="text-[11px] text-muted-foreground text-center mt-3 flex items-center justify-center gap-1">
                      <ShieldCheck className="size-3.5 text-accent" />
                      Unverbindliche Voranfrage. Es entstehen erst Kosten nach Bestätigung.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </AppearOnScroll>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto border-t border-border/60 pt-16">
          <div className="flex items-center gap-2 mb-6 justify-center">
            <HelpCircle className="size-5 text-accent" />
            <h3 className="text-[length:var(--text-h3)] font-semibold text-foreground">
              Häufige Fragen zur Buchung
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="kit-card p-5 rounded-xl">
              <h4 className="font-semibold text-foreground mb-1.5">
                Was passiert bei schlechtem Wetter?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Bei Regen oder starker Bewölkung bieten wir Ihnen ein kostenloses Umbuchungsrecht auf den nächsten sonnigen Termin an.
              </p>
            </div>

            <div className="kit-card p-5 rounded-xl">
              <h4 className="font-semibold text-foreground mb-1.5">
                Wie schnell erhalte ich die Fertigen Fotos?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Je nach Paket liefern wir Ihre fertigen Aufnahmen bereits innerhalb von 24 bis 48 Stunden hochauflösend per Download-Link.
              </p>
            </div>

            <div className="kit-card p-5 rounded-xl">
              <h4 className="font-semibold text-foreground mb-1.5">
                In welchen Regionen sind Sie tätig?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Wir arbeiten hauptsächlich in Oberösterreich (Perg, Linz, Steyr), sind jedoch österreichweit für hochwertige Objekte im Einsatz.
              </p>
            </div>

            <div className="kit-card p-5 rounded-xl">
              <h4 className="font-semibold text-foreground mb-1.5">
                Kann ich Zusatzleistungen zubuchen?
              </h4>
              <p className="text-muted-foreground leading-relaxed">
                Ja! Drohnenaufnahmen, Virtual Staging oder 3D-Rundgänge können auch flexibel zum Basic- oder Plus-Paket dazugebucht werden.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
