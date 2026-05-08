import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, MapPin, Ruler, DollarSign, Heart, GraduationCap,
  Cigarette, ArrowRight, ArrowLeft, RefreshCcw, Sparkles, Globe, Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

// ─── Population Data ────────────────────────────────────────────────────────

const COUNTRIES: { label: string; value: string; population: number; adultFraction: number }[] = [
  { label: "Worldwide", value: "worldwide", population: 8_100_000_000, adultFraction: 0.73 },
  { label: "United States", value: "us", population: 340_000_000, adultFraction: 0.77 },
  { label: "India", value: "in", population: 1_428_000_000, adultFraction: 0.69 },
  { label: "China", value: "cn", population: 1_410_000_000, adultFraction: 0.82 },
  { label: "United Kingdom", value: "uk", population: 68_000_000, adultFraction: 0.79 },
  { label: "Canada", value: "ca", population: 40_000_000, adultFraction: 0.79 },
  { label: "Australia", value: "au", population: 26_000_000, adultFraction: 0.80 },
  { label: "Germany", value: "de", population: 84_000_000, adultFraction: 0.84 },
  { label: "France", value: "fr", population: 68_000_000, adultFraction: 0.81 },
  { label: "Brazil", value: "br", population: 215_000_000, adultFraction: 0.75 },
  { label: "Mexico", value: "mx", population: 130_000_000, adultFraction: 0.69 },
  { label: "Japan", value: "jp", population: 124_000_000, adultFraction: 0.87 },
  { label: "South Korea", value: "kr", population: 52_000_000, adultFraction: 0.85 },
  { label: "Italy", value: "it", population: 59_000_000, adultFraction: 0.84 },
  { label: "Spain", value: "es", population: 47_000_000, adultFraction: 0.83 },
  { label: "Russia", value: "ru", population: 145_000_000, adultFraction: 0.81 },
  { label: "Pakistan", value: "pk", population: 225_000_000, adultFraction: 0.62 },
  { label: "Nigeria", value: "ng", population: 223_000_000, adultFraction: 0.55 },
  { label: "Indonesia", value: "id", population: 277_000_000, adultFraction: 0.67 },
  { label: "Bangladesh", value: "bd", population: 173_000_000, adultFraction: 0.65 },
  { label: "Netherlands", value: "nl", population: 17_000_000, adultFraction: 0.82 },
  { label: "Sweden", value: "se", population: 10_500_000, adultFraction: 0.84 },
  { label: "UAE", value: "ae", population: 10_000_000, adultFraction: 0.86 },
  { label: "South Africa", value: "za", population: 60_000_000, adultFraction: 0.67 },
  { label: "Argentina", value: "ar", population: 46_000_000, adultFraction: 0.78 },
  { label: "Turkey", value: "tr", population: 85_000_000, adultFraction: 0.77 },
  { label: "Saudi Arabia", value: "sa", population: 36_000_000, adultFraction: 0.76 },
  { label: "Egypt", value: "eg", population: 105_000_000, adultFraction: 0.64 },
  { label: "Thailand", value: "th", population: 70_000_000, adultFraction: 0.78 },
  { label: "Philippines", value: "ph", population: 115_000_000, adultFraction: 0.65 },
  { label: "Vietnam", value: "vn", population: 98_000_000, adultFraction: 0.72 },
  { label: "Malaysia", value: "my", population: 33_000_000, adultFraction: 0.74 },
  { label: "Poland", value: "pl", population: 38_000_000, adultFraction: 0.82 },
  { label: "New Zealand", value: "nz", population: 5_100_000, adultFraction: 0.80 },
  { label: "Singapore", value: "sg", population: 6_000_000, adultFraction: 0.83 },
  { label: "Ireland", value: "ie", population: 5_200_000, adultFraction: 0.79 },
  { label: "Norway", value: "no", population: 5_500_000, adultFraction: 0.83 },
  { label: "Denmark", value: "dk", population: 5_900_000, adultFraction: 0.83 },
  { label: "Switzerland", value: "ch", population: 8_700_000, adultFraction: 0.83 },
  { label: "Portugal", value: "pt", population: 10_200_000, adultFraction: 0.83 },
];

// Age bracket: fraction of adults in each age range
function ageRangeFraction(minAge: number, maxAge: number): number {
  // World adult age distribution (18+), approximated
  const ageBands = [
    { min: 18, max: 25, frac: 0.15 },
    { min: 25, max: 30, frac: 0.11 },
    { min: 30, max: 35, frac: 0.10 },
    { min: 35, max: 40, frac: 0.09 },
    { min: 40, max: 45, frac: 0.09 },
    { min: 45, max: 50, frac: 0.08 },
    { min: 50, max: 55, frac: 0.08 },
    { min: 55, max: 60, frac: 0.07 },
    { min: 60, max: 65, frac: 0.07 },
    { min: 65, max: 75, frac: 0.09 },
    { min: 75, max: 100, frac: 0.07 },
  ];
  let total = 0;
  for (const band of ageBands) {
    const overlap = Math.max(0, Math.min(maxAge, band.max) - Math.max(minAge, band.min));
    const bandWidth = band.max - band.min;
    total += (overlap / bandWidth) * band.frac;
  }
  return Math.max(0.01, Math.min(1, total));
}

// Height: normal distribution CDF approximation
function normalCDF(x: number, mean: number, stddev: number): number {
  const z = (x - mean) / stddev;
  return 0.5 * (1 + erf(z / Math.SQRT2));
}
function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  x = Math.abs(x);
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const t = 1 / (1 + p * x);
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}
function heightFraction(minCm: number, maxCm: number, gender: string): number {
  const mean = gender === "woman" ? 162 : gender === "man" ? 175 : 168;
  const std = gender === "woman" ? 6.5 : gender === "man" ? 7 : 7;
  return Math.max(0.01, normalCDF(maxCm, mean, std) - normalCDF(minCm, mean, std));
}

// Income fraction of adult population
function incomeFraction(bracket: string, country: string): number {
  const isRich = ["us", "uk", "ca", "au", "de", "fr", "jp", "kr", "nl", "se", "no", "dk", "ch", "sg", "ae"].includes(country);
  const isMid = ["br", "mx", "ru", "ar", "tr", "th", "my", "cn", "za"].includes(country);
  if (bracket === "any") return 1.0;
  if (isRich) {
    const map: Record<string, number> = { low: 0.22, middle: 0.42, upper_middle: 0.24, high: 0.12 };
    return map[bracket] ?? 1.0;
  } else if (isMid) {
    const map: Record<string, number> = { low: 0.40, middle: 0.38, upper_middle: 0.16, high: 0.06 };
    return map[bracket] ?? 1.0;
  } else {
    const map: Record<string, number> = { low: 0.62, middle: 0.28, upper_middle: 0.08, high: 0.02 };
    return map[bracket] ?? 1.0;
  }
}

// Skin tone fraction — cosmetic preference estimation
function skinToneFraction(tone: string, country: string): number {
  if (tone === "any") return 1.0;
  const tones: Record<string, Record<string, number>> = {
    fair: { worldwide: 0.16, us: 0.55, uk: 0.78, de: 0.85, fr: 0.72, ca: 0.60, au: 0.70, se: 0.92, no: 0.91, dk: 0.91, in: 0.05, cn: 0.30, jp: 0.55, kr: 0.55, ru: 0.75, br: 0.35, mx: 0.18, ng: 0.02, za: 0.09 },
    medium: { worldwide: 0.34, us: 0.28, uk: 0.15, de: 0.10, fr: 0.18, ca: 0.24, au: 0.18, se: 0.06, no: 0.06, dk: 0.06, in: 0.35, cn: 0.52, jp: 0.38, kr: 0.38, ru: 0.20, br: 0.38, mx: 0.45, ng: 0.10, za: 0.18 },
    olive: { worldwide: 0.20, us: 0.10, uk: 0.05, de: 0.04, fr: 0.08, ca: 0.10, au: 0.08, se: 0.02, no: 0.02, dk: 0.02, in: 0.30, cn: 0.15, jp: 0.05, kr: 0.05, ru: 0.04, br: 0.20, mx: 0.30, ng: 0.15, za: 0.10 },
    brown: { worldwide: 0.22, us: 0.06, uk: 0.02, de: 0.01, fr: 0.02, ca: 0.05, au: 0.03, se: 0.00, no: 0.00, dk: 0.00, in: 0.25, cn: 0.02, jp: 0.01, kr: 0.01, ru: 0.01, br: 0.04, mx: 0.06, ng: 0.45, za: 0.35 },
    dark: { worldwide: 0.08, us: 0.01, uk: 0.00, de: 0.00, fr: 0.00, ca: 0.01, au: 0.01, se: 0.00, no: 0.00, dk: 0.00, in: 0.05, cn: 0.01, jp: 0.01, kr: 0.01, ru: 0.00, br: 0.03, mx: 0.01, ng: 0.28, za: 0.28 },
  };
  const countryTones = tones[tone];
  if (!countryTones) return 0.2;
  return countryTones[country] ?? countryTones["worldwide"] ?? 0.2;
}

// Education
const EDUCATION_FRACTIONS: Record<string, number> = {
  any: 1.0,
  high_school: 0.82,
  some_college: 0.60,
  bachelors: 0.38,
  postgrad: 0.14,
};

// Lifestyle fractions
const SMOKING_FRACTIONS: Record<string, number> = { any: 1.0, non_smoker: 0.77, smoker: 0.23 };
const RELATIONSHIP_FRACTIONS: Record<string, number> = { any: 1.0, serious: 0.52, casual: 0.32, marriage: 0.42 };

// Approx fraction of adult population that is single
const SINGLE_FRACTION = 0.39;

// ─── Types ──────────────────────────────────────────────────────────────────

interface Preferences {
  seekingGender: string;
  ageMin: number;
  ageMax: number;
  country: string;
  heightMin: number;
  heightMax: number;
  income: string;
  skinTone: string;
  education: string;
  smoking: string;
  relationship: string;
}

const DEFAULT_PREFS: Preferences = {
  seekingGender: "woman",
  ageMin: 22,
  ageMax: 32,
  country: "worldwide",
  heightMin: 155,
  heightMax: 175,
  income: "any",
  skinTone: "any",
  education: "any",
  smoking: "any",
  relationship: "any",
};

// ─── Calculation ─────────────────────────────────────────────────────────────

function calculateMatches(p: Preferences): number {
  const countryData = COUNTRIES.find((c) => c.value === p.country) ?? COUNTRIES[0];
  const adults = countryData.population * countryData.adultFraction;

  const genderFrac = p.seekingGender === "any" ? 1.0 : 0.502;
  const ageFrac = ageRangeFraction(p.ageMin, p.ageMax);
  const heightFrac = heightFraction(p.heightMin, p.heightMax, p.seekingGender);
  const incomeFrac = incomeFraction(p.income, p.country);
  const skinFrac = skinToneFraction(p.skinTone, p.country);
  const eduFrac = EDUCATION_FRACTIONS[p.education] ?? 1.0;
  const smokeFrac = SMOKING_FRACTIONS[p.smoking] ?? 1.0;
  const relFrac = RELATIONSHIP_FRACTIONS[p.relationship] ?? 1.0;

  const matches =
    adults *
    SINGLE_FRACTION *
    genderFrac *
    ageFrac *
    heightFrac *
    incomeFrac *
    skinFrac *
    eduFrac *
    smokeFrac *
    relFrac;

  return Math.round(Math.max(10, matches));
}

function formatNumber(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + " billion";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + " million";
  if (n >= 1_000) return (n / 1_000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " thousand";
  return n.toLocaleString();
}

function cmToFeetInches(cm: number): string {
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return `${feet}'${inches}"`;
}

// ─── Step Components ─────────────────────────────────────────────────────────

function OptionButton({
  selected,
  onClick,
  icon: Icon,
  label,
  sublabel,
  "data-testid": testId,
}: {
  selected: boolean;
  onClick: () => void;
  icon?: React.ElementType;
  label: string;
  sublabel?: string;
  "data-testid"?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
        selected
          ? "border-primary bg-primary/10 shadow-md shadow-primary/10"
          : "border-border bg-card hover:border-primary/40 hover:bg-secondary/40"
      }`}
    >
      {Icon && (
        <div className={`p-2 rounded-full ${selected ? "bg-primary/20" : "bg-muted"}`}>
          <Icon className={`w-5 h-5 ${selected ? "text-primary" : "text-muted-foreground"}`} />
        </div>
      )}
      <div>
        <p className={`font-medium ${selected ? "text-primary" : "text-foreground"}`}>{label}</p>
        {sublabel && <p className="text-sm text-muted-foreground">{sublabel}</p>}
      </div>
      {selected && (
        <motion.div
          layoutId="check"
          className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0"
        >
          <svg viewBox="0 0 12 10" className="w-3 h-3 fill-white">
            <path d="M1 5l3 3 7-7" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      )}
    </button>
  );
}

// ─── Steps ───────────────────────────────────────────────────────────────────

const STEPS = [
  "Gender",
  "Age",
  "Location",
  "Height",
  "Income",
  "Appearance",
  "Lifestyle",
  "Results",
];

export default function MatchFinder() {
  useEffect(() => {
    document.title = "Find Your Match — How Many People Match You? | Dating Calculator";
  }, []);

  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS);
  const [matches, setMatches] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");

  const totalSteps = STEPS.length - 1; // last is results
  const progress = (step / totalSteps) * 100;

  function update<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  }

  function next() {
    if (step === totalSteps - 1) {
      setIsCalculating(true);
      setTimeout(() => {
        setMatches(calculateMatches(prefs));
        setIsCalculating(false);
        setStep(totalSteps);
      }, 1800);
    } else {
      setStep((s) => s + 1);
    }
  }

  function back() {
    if (step === totalSteps) {
      setMatches(null);
      setStep(totalSteps - 1);
    } else {
      setStep((s) => Math.max(0, s - 1));
    }
  }

  function reset() {
    setStep(0);
    setPrefs(DEFAULT_PREFS);
    setMatches(null);
  }

  const country = COUNTRIES.find((c) => c.value === prefs.country) ?? COUNTRIES[0];
  const filteredCountries = COUNTRIES.filter((c) =>
    c.label.toLowerCase().includes(countrySearch.toLowerCase())
  );

  const matchCount = matches ?? 0;
  const matchPercent =
    matchCount > 0
      ? ((matchCount / (country.population * country.adultFraction * 0.39)) * 100).toFixed(4)
      : "0";

  function getMatchMessage(n: number): { title: string; text: string } {
    if (n >= 10_000_000) return { title: "You have MILLIONS of options!", text: "The world is your oyster — your ideal match is out there waiting to be found." };
    if (n >= 1_000_000) return { title: "Great news — millions await!", text: "A large pool of compatible people is out there. Finding one just takes putting yourself out there." };
    if (n >= 100_000) return { title: "Hundreds of thousands of matches!", text: "Your ideal type is more common than you think. Start swiping!" };
    if (n >= 10_000) return { title: "Thousands of potential matches", text: "A focused pool of people who meet your preferences. Quality over quantity!" };
    if (n >= 1_000) return { title: "A select group of matches", text: "Your standards are specific — but that just means you know exactly what you want." };
    return { title: "Very rare, very special", text: "You have a very specific vision. They exist — you'll just need patience and adventure to find them." };
  }

  const stepVariants = {
    enter: { opacity: 0, x: 40 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center p-4 py-10">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background -z-10" />

      <div className="max-w-2xl w-full z-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full"
          >
            <Target className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            Find Your Match
          </h1>
          <p className="text-muted-foreground">
            Tell us your ideal partner. We'll calculate how many people match your criteria.
          </p>
        </div>

        {/* Progress bar */}
        {step < totalSteps && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>Step {step + 1} of {totalSteps}</span>
              <span>{STEPS[step]}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>
        )}

        {/* Step content */}
        <AnimatePresence mode="wait">
          {step < totalSteps && (
            <motion.div
              key={step}
              variants={stepVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <Card className="border-primary/20 shadow-xl shadow-primary/5 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8 space-y-5">
                  {/* Step 0: Gender */}
                  {step === 0 && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" />
                          I am looking for a...
                        </h2>
                        <p className="text-sm text-muted-foreground">Who is your ideal partner?</p>
                      </div>
                      <div className="space-y-3">
                        {[
                          { value: "woman", label: "Woman", sublabel: "Looking for female matches" },
                          { value: "man", label: "Man", sublabel: "Looking for male matches" },
                          { value: "any", label: "Anyone", sublabel: "Open to all genders" },
                        ].map((opt) => (
                          <OptionButton
                            key={opt.value}
                            selected={prefs.seekingGender === opt.value}
                            onClick={() => update("seekingGender", opt.value)}
                            label={opt.label}
                            sublabel={opt.sublabel}
                            data-testid={`option-gender-${opt.value}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 1: Age */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Heart className="w-5 h-5 text-primary" />
                          Preferred age range
                        </h2>
                        <p className="text-sm text-muted-foreground">Drag to set the age window you are comfortable with.</p>
                      </div>
                      <div className="px-2 space-y-8">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm font-medium">
                            <span>Minimum age</span>
                            <span className="text-primary font-bold text-lg">{prefs.ageMin} years</span>
                          </div>
                          <Slider
                            min={18}
                            max={70}
                            step={1}
                            value={[prefs.ageMin]}
                            onValueChange={([v]) => update("ageMin", Math.min(v, prefs.ageMax - 1))}
                            data-testid="slider-age-min"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm font-medium">
                            <span>Maximum age</span>
                            <span className="text-primary font-bold text-lg">{prefs.ageMax} years</span>
                          </div>
                          <Slider
                            min={18}
                            max={75}
                            step={1}
                            value={[prefs.ageMax]}
                            onValueChange={([v]) => update("ageMax", Math.max(v, prefs.ageMin + 1))}
                            data-testid="slider-age-max"
                          />
                        </div>
                        <div className="bg-secondary/50 rounded-xl p-4 text-center">
                          <p className="text-muted-foreground text-sm">Looking for someone aged</p>
                          <p className="text-2xl font-serif font-bold text-primary">{prefs.ageMin} – {prefs.ageMax}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Location */}
                  {step === 2 && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-primary" />
                          Where are you looking?
                        </h2>
                        <p className="text-sm text-muted-foreground">Select the country or search worldwide.</p>
                      </div>
                      <input
                        type="text"
                        placeholder="Search country..."
                        value={countrySearch}
                        onChange={(e) => setCountrySearch(e.target.value)}
                        className="w-full h-10 px-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                        data-testid="input-country-search"
                      />
                      <div className="max-h-64 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                        {filteredCountries.map((c) => (
                          <OptionButton
                            key={c.value}
                            selected={prefs.country === c.value}
                            onClick={() => update("country", c.value)}
                            icon={c.value === "worldwide" ? Globe : MapPin}
                            label={c.label}
                            sublabel={`Population: ${(c.population / 1_000_000).toFixed(1)}M`}
                            data-testid={`option-country-${c.value}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Height */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Ruler className="w-5 h-5 text-primary" />
                          Preferred height range
                        </h2>
                        <p className="text-sm text-muted-foreground">Adjust the height window for your ideal match.</p>
                      </div>
                      <div className="px-2 space-y-8">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm font-medium">
                            <span>Minimum height</span>
                            <span className="text-primary font-bold text-lg">
                              {prefs.heightMin} cm <span className="text-muted-foreground font-normal text-sm">({cmToFeetInches(prefs.heightMin)})</span>
                            </span>
                          </div>
                          <Slider
                            min={145}
                            max={220}
                            step={1}
                            value={[prefs.heightMin]}
                            onValueChange={([v]) => update("heightMin", Math.min(v, prefs.heightMax - 2))}
                            data-testid="slider-height-min"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm font-medium">
                            <span>Maximum height</span>
                            <span className="text-primary font-bold text-lg">
                              {prefs.heightMax} cm <span className="text-muted-foreground font-normal text-sm">({cmToFeetInches(prefs.heightMax)})</span>
                            </span>
                          </div>
                          <Slider
                            min={145}
                            max={220}
                            step={1}
                            value={[prefs.heightMax]}
                            onValueChange={([v]) => update("heightMax", Math.max(v, prefs.heightMin + 2))}
                            data-testid="slider-height-max"
                          />
                        </div>
                        <div className="bg-secondary/50 rounded-xl p-4 text-center">
                          <p className="text-muted-foreground text-sm">Height preference</p>
                          <p className="text-2xl font-serif font-bold text-primary">
                            {prefs.heightMin}cm – {prefs.heightMax}cm
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {cmToFeetInches(prefs.heightMin)} – {cmToFeetInches(prefs.heightMax)}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Income */}
                  {step === 4 && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-primary" />
                          Preferred income level
                        </h2>
                        <p className="text-sm text-muted-foreground">What earning range are you comfortable with?</p>
                      </div>
                      <div className="space-y-3">
                        {[
                          { value: "any", label: "Any income", sublabel: "Income doesn't matter to me" },
                          { value: "low", label: "Entry level", sublabel: "Any income — we'll figure it out together" },
                          { value: "middle", label: "Middle income", sublabel: "Comfortable, stable earnings" },
                          { value: "upper_middle", label: "Upper-middle income", sublabel: "Well-established career" },
                          { value: "high", label: "High income", sublabel: "Financially very successful" },
                        ].map((opt) => (
                          <OptionButton
                            key={opt.value}
                            selected={prefs.income === opt.value}
                            onClick={() => update("income", opt.value)}
                            icon={DollarSign}
                            label={opt.label}
                            sublabel={opt.sublabel}
                            data-testid={`option-income-${opt.value}`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 5: Appearance */}
                  {step === 5 && (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-primary" />
                          Appearance preference
                        </h2>
                        <p className="text-sm text-muted-foreground">Any skin tone preference? (This is just for statistics — all are beautiful!)</p>
                      </div>
                      <div className="space-y-3">
                        {[
                          { value: "any", label: "No preference", sublabel: "Any skin tone is perfect", color: "bg-gradient-to-r from-rose-100 via-amber-100 to-stone-400" },
                          { value: "fair", label: "Fair / Light", sublabel: "Light skin tones", color: "bg-amber-100" },
                          { value: "medium", label: "Medium / Beige", sublabel: "Medium skin tones", color: "bg-amber-200" },
                          { value: "olive", label: "Olive / Tan", sublabel: "Olive and tan skin tones", color: "bg-yellow-600" },
                          { value: "brown", label: "Brown", sublabel: "Brown skin tones", color: "bg-amber-700" },
                          { value: "dark", label: "Dark / Deep", sublabel: "Deep and dark skin tones", color: "bg-stone-800" },
                        ].map((opt) => (
                          <button
                            type="button"
                            key={opt.value}
                            onClick={() => update("skinTone", opt.value)}
                            data-testid={`option-skin-${opt.value}`}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                              prefs.skinTone === opt.value
                                ? "border-primary bg-primary/10 shadow-md"
                                : "border-border bg-card hover:border-primary/40"
                            }`}
                          >
                            <div className={`w-8 h-8 rounded-full flex-shrink-0 ${opt.color} border border-border/50 shadow-sm`} />
                            <div>
                              <p className={`font-medium ${prefs.skinTone === opt.value ? "text-primary" : "text-foreground"}`}>{opt.label}</p>
                              <p className="text-sm text-muted-foreground">{opt.sublabel}</p>
                            </div>
                            {prefs.skinTone === opt.value && (
                              <div className="ml-auto w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                                <svg viewBox="0 0 12 10" className="w-3 h-3">
                                  <path d="M1 5l3 3 7-7" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 6: Lifestyle */}
                  {step === 6 && (
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-primary" />
                          Lifestyle preferences
                        </h2>
                        <p className="text-sm text-muted-foreground">A few more details about your ideal match.</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-muted-foreground" />
                          Minimum education level
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {[
                            { value: "any", label: "Any education" },
                            { value: "high_school", label: "High School diploma" },
                            { value: "some_college", label: "Some college" },
                            { value: "bachelors", label: "Bachelor's degree" },
                            { value: "postgrad", label: "Postgraduate degree" },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.value}
                              onClick={() => update("education", opt.value)}
                              data-testid={`option-edu-${opt.value}`}
                              className={`flex items-center gap-3 px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                                prefs.education === opt.value
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold flex items-center gap-2">
                          <Cigarette className="w-4 h-4 text-muted-foreground" />
                          Smoking preference
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: "any", label: "Any" },
                            { value: "non_smoker", label: "Non-smoker" },
                            { value: "smoker", label: "Smoker" },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.value}
                              onClick={() => update("smoking", opt.value)}
                              data-testid={`option-smoke-${opt.value}`}
                              className={`px-3 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                                prefs.smoking === opt.value
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold flex items-center gap-2">
                          <Heart className="w-4 h-4 text-muted-foreground" />
                          Relationship goal
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { value: "any", label: "Open to anything" },
                            { value: "casual", label: "Casual dating" },
                            { value: "serious", label: "Serious relationship" },
                            { value: "marriage", label: "Marriage-minded" },
                          ].map((opt) => (
                            <button
                              type="button"
                              key={opt.value}
                              onClick={() => update("relationship", opt.value)}
                              data-testid={`option-rel-${opt.value}`}
                              className={`px-3 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                                prefs.relationship === opt.value
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation buttons */}
                  <div className="flex gap-3 pt-2">
                    {step > 0 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={back}
                        className="flex-1"
                        data-testid="button-back"
                      >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={next}
                      className="flex-1 h-12 text-base shadow-md"
                      data-testid="button-next"
                      disabled={isCalculating}
                    >
                      {step === totalSteps - 1 ? (
                        isCalculating ? (
                          <span className="animate-pulse">Calculating...</span>
                        ) : (
                          <>
                            Find My Matches
                            <Sparkles className="w-4 h-4 ml-2" />
                          </>
                        )
                      ) : (
                        <>
                          Continue
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Calculating state */}
          {isCalculating && (
            <motion.div
              key="calculating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-16 space-y-6"
            >
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"
                />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                >
                  <Globe className="w-20 h-20 text-primary" />
                </motion.div>
              </div>
              <p className="text-xl font-serif text-primary animate-pulse">Searching the world for you...</p>
            </motion.div>
          )}

          {/* Results */}
          {step === totalSteps && matches !== null && !isCalculating && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              {/* Big result card */}
              <Card className="overflow-hidden border-primary/20 shadow-2xl shadow-primary/10">
                <div className="bg-gradient-to-br from-primary/15 via-accent/10 to-primary/5 p-8 text-center space-y-4">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Estimated matches in {country.label}
                  </p>
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", bounce: 0.4, duration: 0.8, delay: 0.2 }}
                  >
                    <p className="text-5xl md:text-6xl font-serif font-bold text-primary leading-none">
                      {formatNumber(matchCount)}
                    </p>
                  </motion.div>
                  <p className="text-muted-foreground">people match your preferences</p>
                  <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium border border-accent/30">
                    <Sparkles className="w-4 h-4" />
                    That's {matchPercent}% of the single adult population
                  </div>
                </div>

                <CardContent className="p-6 space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-1 text-center"
                  >
                    <p className="text-lg font-serif font-semibold">{getMatchMessage(matchCount).title}</p>
                    <p className="text-muted-foreground text-sm">{getMatchMessage(matchCount).text}</p>
                  </motion.div>

                  {/* Preference summary */}
                  <div className="border-t border-border pt-5">
                    <p className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Your ideal match</p>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: "Gender", value: prefs.seekingGender === "any" ? "Any" : prefs.seekingGender.charAt(0).toUpperCase() + prefs.seekingGender.slice(1), icon: Users },
                        { label: "Age", value: `${prefs.ageMin}–${prefs.ageMax} yrs`, icon: Heart },
                        { label: "Location", value: country.label, icon: MapPin },
                        { label: "Height", value: `${prefs.heightMin}–${prefs.heightMax} cm`, icon: Ruler },
                        { label: "Income", value: prefs.income === "any" ? "Any" : prefs.income.replace("_", " "), icon: DollarSign },
                        { label: "Appearance", value: prefs.skinTone === "any" ? "Any" : prefs.skinTone, icon: Sparkles },
                        { label: "Education", value: prefs.education === "any" ? "Any" : prefs.education.replace("_", " "), icon: GraduationCap },
                        { label: "Relationship", value: prefs.relationship === "any" ? "Any" : prefs.relationship, icon: Heart },
                      ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-center gap-2 p-3 bg-secondary/40 rounded-lg">
                          <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs text-muted-foreground">{label}</p>
                            <p className="text-sm font-medium capitalize truncate">{value}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1" onClick={back} data-testid="button-back-results">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Adjust
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={reset} data-testid="button-reset">
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Start Over
                    </Button>
                  </div>

                  <p className="text-xs text-center text-muted-foreground/70 pt-1">
                    Estimates based on world population data, demographic statistics, and lifestyle surveys. For fun only.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
