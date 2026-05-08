import { useState, useEffect, useRef } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, MapPin, Ruler, DollarSign, Heart, GraduationCap,
  Cigarette, ArrowRight, ArrowLeft, RefreshCcw, Sparkles, Globe, Target,
  TrendingDown, CheckCircle2, Link2, Check, Copy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

// ─── Country Data ─────────────────────────────────────────────────────────────

interface CountryData {
  label: string;
  value: string;
  population: number;
  adultFraction: number;
}

const COUNTRIES: CountryData[] = [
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

// ─── Currency Config ──────────────────────────────────────────────────────────

interface CurrencyConfig {
  symbol: string;
  code: string;
  toUSD: number;       // multiply local → USD
  sliderMax: number;   // in local currency
  sliderStep: number;  // in local currency
  medianUSD: number;   // median annual income in USD (for reference label)
}

const CURRENCY: Record<string, CurrencyConfig> = {
  worldwide: { symbol: "$",   code: "USD", toUSD: 1,        sliderMax: 200_000,     sliderStep: 2_000,   medianUSD: 9_000  },
  us:        { symbol: "$",   code: "USD", toUSD: 1,        sliderMax: 300_000,     sliderStep: 5_000,   medianUSD: 56_000 },
  uk:        { symbol: "£",   code: "GBP", toUSD: 1.27,     sliderMax: 200_000,     sliderStep: 2_000,   medianUSD: 42_000 },
  ca:        { symbol: "C$",  code: "CAD", toUSD: 0.74,     sliderMax: 300_000,     sliderStep: 2_500,   medianUSD: 48_000 },
  au:        { symbol: "A$",  code: "AUD", toUSD: 0.65,     sliderMax: 300_000,     sliderStep: 2_500,   medianUSD: 52_000 },
  de:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 200_000,     sliderStep: 2_000,   medianUSD: 44_000 },
  fr:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 150_000,     sliderStep: 2_000,   medianUSD: 38_000 },
  it:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 120_000,     sliderStep: 2_000,   medianUSD: 28_000 },
  es:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 120_000,     sliderStep: 2_000,   medianUSD: 26_000 },
  pt:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 80_000,      sliderStep: 1_000,   medianUSD: 20_000 },
  nl:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 180_000,     sliderStep: 2_000,   medianUSD: 46_000 },
  se:        { symbol: "kr",  code: "SEK", toUSD: 0.096,    sliderMax: 1_500_000,   sliderStep: 20_000,  medianUSD: 42_000 },
  no:        { symbol: "kr",  code: "NOK", toUSD: 0.095,    sliderMax: 1_500_000,   sliderStep: 20_000,  medianUSD: 58_000 },
  dk:        { symbol: "kr",  code: "DKK", toUSD: 0.145,    sliderMax: 1_200_000,   sliderStep: 20_000,  medianUSD: 50_000 },
  ch:        { symbol: "Fr",  code: "CHF", toUSD: 1.12,     sliderMax: 300_000,     sliderStep: 5_000,   medianUSD: 80_000 },
  ie:        { symbol: "€",   code: "EUR", toUSD: 1.09,     sliderMax: 200_000,     sliderStep: 2_000,   medianUSD: 48_000 },
  pl:        { symbol: "zł",  code: "PLN", toUSD: 0.25,     sliderMax: 500_000,     sliderStep: 5_000,   medianUSD: 18_000 },
  jp:        { symbol: "¥",   code: "JPY", toUSD: 0.0067,   sliderMax: 30_000_000,  sliderStep: 500_000, medianUSD: 30_000 },
  cn:        { symbol: "¥",   code: "CNY", toUSD: 0.138,    sliderMax: 1_500_000,   sliderStep: 20_000,  medianUSD: 12_000 },
  kr:        { symbol: "₩",   code: "KRW", toUSD: 0.00076,  sliderMax: 200_000_000, sliderStep: 2_000_000, medianUSD: 32_000 },
  in:        { symbol: "₹",   code: "INR", toUSD: 0.012,    sliderMax: 5_000_000,   sliderStep: 50_000,  medianUSD: 4_000  },
  sg:        { symbol: "S$",  code: "SGD", toUSD: 0.74,     sliderMax: 500_000,     sliderStep: 5_000,   medianUSD: 55_000 },
  ae:        { symbol: "د.إ", code: "AED", toUSD: 0.272,    sliderMax: 800_000,     sliderStep: 10_000,  medianUSD: 35_000 },
  sa:        { symbol: "﷼",   code: "SAR", toUSD: 0.267,    sliderMax: 600_000,     sliderStep: 10_000,  medianUSD: 30_000 },
  br:        { symbol: "R$",  code: "BRL", toUSD: 0.2,      sliderMax: 500_000,     sliderStep: 5_000,   medianUSD: 8_000  },
  mx:        { symbol: "$",   code: "MXN", toUSD: 0.059,    sliderMax: 1_500_000,   sliderStep: 20_000,  medianUSD: 8_000  },
  ar:        { symbol: "$",   code: "ARS", toUSD: 0.001,    sliderMax: 50_000_000,  sliderStep: 500_000, medianUSD: 6_000  },
  ru:        { symbol: "₽",   code: "RUB", toUSD: 0.011,    sliderMax: 5_000_000,   sliderStep: 50_000,  medianUSD: 12_000 },
  tr:        { symbol: "₺",   code: "TRY", toUSD: 0.031,    sliderMax: 5_000_000,   sliderStep: 50_000,  medianUSD: 8_000  },
  za:        { symbol: "R",   code: "ZAR", toUSD: 0.054,    sliderMax: 2_000_000,   sliderStep: 20_000,  medianUSD: 7_000  },
  ng:        { symbol: "₦",   code: "NGN", toUSD: 0.00065,  sliderMax: 20_000_000,  sliderStep: 200_000, medianUSD: 3_000  },
  eg:        { symbol: "£",   code: "EGP", toUSD: 0.032,    sliderMax: 1_000_000,   sliderStep: 10_000,  medianUSD: 4_000  },
  pk:        { symbol: "₨",   code: "PKR", toUSD: 0.0036,   sliderMax: 3_000_000,   sliderStep: 50_000,  medianUSD: 3_000  },
  bd:        { symbol: "৳",   code: "BDT", toUSD: 0.0091,   sliderMax: 2_000_000,   sliderStep: 20_000,  medianUSD: 3_000  },
  id:        { symbol: "Rp",  code: "IDR", toUSD: 0.000064, sliderMax: 500_000_000, sliderStep: 5_000_000, medianUSD: 5_000 },
  ph:        { symbol: "₱",   code: "PHP", toUSD: 0.018,    sliderMax: 3_000_000,   sliderStep: 50_000,  medianUSD: 4_000  },
  my:        { symbol: "RM",  code: "MYR", toUSD: 0.21,     sliderMax: 300_000,     sliderStep: 5_000,   medianUSD: 12_000 },
  th:        { symbol: "฿",   code: "THB", toUSD: 0.028,    sliderMax: 3_000_000,   sliderStep: 50_000,  medianUSD: 8_000  },
  vn:        { symbol: "₫",   code: "VND", toUSD: 0.000041, sliderMax: 500_000_000, sliderStep: 5_000_000, medianUSD: 5_000 },
  nz:        { symbol: "NZ$", code: "NZD", toUSD: 0.62,     sliderMax: 300_000,     sliderStep: 5_000,   medianUSD: 48_000 },
};

function getCurrency(country: string): CurrencyConfig {
  return CURRENCY[country] ?? CURRENCY.worldwide;
}

function formatLocalIncome(value: number, cfg: CurrencyConfig): string {
  if (value <= 0) return "No preference";
  const isLargeUnit = value >= 1_000_000;
  const formatted = isLargeUnit
    ? (value / 1_000_000).toFixed(1) + "M"
    : value >= 10_000
    ? (value / 1_000).toFixed(0) + "K"
    : value.toLocaleString();
  return `${cfg.symbol}${formatted} / yr`;
}

function formatUSDEquivalent(localValue: number, cfg: CurrencyConfig): string {
  const usd = localValue * cfg.toUSD;
  if (usd <= 0) return "";
  if (usd >= 1_000_000) return `≈ $${(usd / 1_000_000).toFixed(1)}M USD / yr`;
  if (usd >= 1_000) return `≈ $${(usd / 1_000).toFixed(0)}K USD / yr`;
  return `≈ $${Math.round(usd).toLocaleString()} USD / yr`;
}

// ─── Math Helpers ─────────────────────────────────────────────────────────────

function erf(x: number): number {
  const sign = x >= 0 ? 1 : -1;
  x = Math.abs(x);
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const t = 1 / (1 + p * x);
  const y = 1 - ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return sign * y;
}

function normalCDF(x: number, mean: number, stddev: number): number {
  return 0.5 * (1 + erf((x - mean) / (stddev * Math.SQRT2)));
}

function lognormalCDF(x: number, median: number, sigma = 0.9): number {
  if (x <= 0) return 0;
  const mu = Math.log(median);
  return 0.5 * (1 + erf((Math.log(x) - mu) / (sigma * Math.SQRT2)));
}

// ─── Calculation Functions ────────────────────────────────────────────────────

function ageRangeFraction(minAge: number, maxAge: number): number {
  const bands = [
    { min: 18, max: 25, frac: 0.15 }, { min: 25, max: 30, frac: 0.11 },
    { min: 30, max: 35, frac: 0.10 }, { min: 35, max: 40, frac: 0.09 },
    { min: 40, max: 45, frac: 0.09 }, { min: 45, max: 50, frac: 0.08 },
    { min: 50, max: 55, frac: 0.08 }, { min: 55, max: 60, frac: 0.07 },
    { min: 60, max: 65, frac: 0.07 }, { min: 65, max: 75, frac: 0.09 },
    { min: 75, max: 100, frac: 0.07 },
  ];
  let total = 0;
  for (const b of bands) {
    const overlap = Math.max(0, Math.min(maxAge, b.max) - Math.max(minAge, b.min));
    total += (overlap / (b.max - b.min)) * b.frac;
  }
  return Math.max(0.01, Math.min(1, total));
}

function heightFraction(minCm: number, maxCm: number, gender: string): number {
  const mean = gender === "woman" ? 162 : gender === "man" ? 175 : 168;
  const std = gender === "woman" ? 6.5 : gender === "man" ? 7 : 7;
  return Math.max(0.01, normalCDF(maxCm, mean, std) - normalCDF(minCm, mean, std));
}

const COUNTRY_MEDIAN_INCOME_USD: Record<string, number> = {
  worldwide: 9_000, us: 56_000, uk: 42_000, ca: 48_000, au: 52_000,
  de: 44_000, fr: 38_000, it: 28_000, es: 26_000, pt: 20_000, nl: 46_000,
  se: 42_000, no: 58_000, dk: 50_000, ch: 80_000, ie: 48_000, pl: 18_000,
  jp: 30_000, cn: 12_000, kr: 32_000, in: 4_000, sg: 55_000, ae: 35_000,
  sa: 30_000, br: 8_000, mx: 8_000, ar: 6_000, ru: 12_000, tr: 8_000,
  za: 7_000, ng: 3_000, eg: 4_000, pk: 3_000, bd: 3_000, id: 5_000,
  ph: 4_000, my: 12_000, th: 8_000, vn: 5_000, nz: 48_000,
};

function incomeMinFraction(incomeMinLocal: number, country: string): number {
  if (incomeMinLocal <= 0) return 1.0;
  const cfg = getCurrency(country);
  const incomeMinUSD = incomeMinLocal * cfg.toUSD;
  const median = COUNTRY_MEDIAN_INCOME_USD[country] ?? 9_000;
  return Math.max(0.005, 1 - lognormalCDF(incomeMinUSD, median, 0.9));
}

function skinToneFraction(tone: string, country: string): number {
  if (tone === "any") return 1.0;
  const tones: Record<string, Record<string, number>> = {
    fair:   { worldwide: 0.16, us: 0.55, uk: 0.78, de: 0.85, fr: 0.72, ca: 0.60, au: 0.70, se: 0.92, no: 0.91, dk: 0.91, in: 0.05, cn: 0.30, jp: 0.55, kr: 0.55, ru: 0.75, br: 0.35, mx: 0.18, ng: 0.02, za: 0.09 },
    medium: { worldwide: 0.34, us: 0.28, uk: 0.15, de: 0.10, fr: 0.18, ca: 0.24, au: 0.18, se: 0.06, no: 0.06, dk: 0.06, in: 0.35, cn: 0.52, jp: 0.38, kr: 0.38, ru: 0.20, br: 0.38, mx: 0.45, ng: 0.10, za: 0.18 },
    olive:  { worldwide: 0.20, us: 0.10, uk: 0.05, de: 0.04, fr: 0.08, ca: 0.10, au: 0.08, se: 0.02, no: 0.02, dk: 0.02, in: 0.30, cn: 0.15, jp: 0.05, kr: 0.05, ru: 0.04, br: 0.20, mx: 0.30, ng: 0.15, za: 0.10 },
    brown:  { worldwide: 0.22, us: 0.06, uk: 0.02, de: 0.01, fr: 0.02, ca: 0.05, au: 0.03, se: 0.00, no: 0.00, dk: 0.00, in: 0.25, cn: 0.02, jp: 0.01, kr: 0.01, ru: 0.01, br: 0.04, mx: 0.06, ng: 0.45, za: 0.35 },
    dark:   { worldwide: 0.08, us: 0.01, uk: 0.00, de: 0.00, fr: 0.00, ca: 0.01, au: 0.01, se: 0.00, no: 0.00, dk: 0.00, in: 0.05, cn: 0.01, jp: 0.01, kr: 0.01, ru: 0.00, br: 0.03, mx: 0.01, ng: 0.28, za: 0.28 },
  };
  const row = tones[tone];
  return row ? (row[country] ?? row.worldwide ?? 0.2) : 0.2;
}

const EDU_FRACS: Record<string, number> = { any: 1.0, high_school: 0.82, some_college: 0.60, bachelors: 0.38, postgrad: 0.14 };
const SMOKE_FRACS: Record<string, number> = { any: 1.0, non_smoker: 0.77, smoker: 0.23 };
const REL_FRACS: Record<string, number> = { any: 1.0, serious: 0.52, casual: 0.32, marriage: 0.42 };
const SINGLE_FRAC = 0.39;

// ─── Types ────────────────────────────────────────────────────────────────────

interface Preferences {
  seekingGender: string;
  ageMin: number;
  ageMax: number;
  country: string;
  heightMin: number;
  heightMax: number;
  incomeMinLocal: number;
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
  incomeMinLocal: 0,
  skinTone: "any",
  education: "any",
  smoking: "any",
  relationship: "any",
};

// ─── Calculation ──────────────────────────────────────────────────────────────

interface FunnelStep { label: string; value: number; fraction: number }

function buildFunnel(p: Preferences): FunnelStep[] {
  const cd = COUNTRIES.find((c) => c.value === p.country) ?? COUNTRIES[0];
  const adults = cd.population * cd.adultFraction;

  const genderFrac = p.seekingGender === "any" ? 1.0 : 0.502;
  const ageFrac = ageRangeFraction(p.ageMin, p.ageMax);
  const hFrac = heightFraction(p.heightMin, p.heightMax, p.seekingGender);
  const incFrac = incomeMinFraction(p.incomeMinLocal, p.country);
  const skinFrac = skinToneFraction(p.skinTone, p.country);
  const eduFrac = EDU_FRACS[p.education] ?? 1.0;
  const smokeFrac = SMOKE_FRACS[p.smoking] ?? 1.0;
  const relFrac = REL_FRACS[p.relationship] ?? 1.0;

  const steps: { label: string; frac: number }[] = [
    { label: "Adults in " + cd.label, frac: 1 },
    { label: "Single & available", frac: SINGLE_FRAC },
    { label: "Preferred gender", frac: genderFrac },
    { label: "Age " + p.ageMin + "–" + p.ageMax, frac: ageFrac },
    { label: "Height range", frac: hFrac },
    { label: "Income level", frac: incFrac },
    { label: "Appearance", frac: skinFrac },
    { label: "Education", frac: eduFrac },
    { label: "Lifestyle match", frac: smokeFrac * relFrac },
  ];

  let running = adults;
  const result: FunnelStep[] = [];
  for (const s of steps) {
    const after = running * s.frac;
    result.push({ label: s.label, value: Math.round(after), fraction: s.frac });
    running = after;
  }
  return result;
}

function calculateMatches(p: Preferences): { count: number; funnel: FunnelStep[] } {
  const funnel = buildFunnel(p);
  const count = Math.round(Math.max(10, funnel[funnel.length - 1].value));
  return { count, funnel };
}

function formatNumber(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(0) + "K";
  return n.toLocaleString();
}

function formatNumberFull(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + " billion";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + " million";
  if (n >= 1_000) return Math.round(n / 1_000).toLocaleString() + " thousand";
  return n.toLocaleString();
}

function cmToFeetInches(cm: number): string {
  const totalInches = cm / 2.54;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return `${feet}'${inches}"`;
}

function getContext(n: number): string {
  if (n >= 1_000_000_000) return "More than the entire population of India";
  if (n >= 500_000_000) return `Could fill ${Math.round(n / 90_000).toLocaleString()} football stadiums`;
  if (n >= 10_000_000) return `Larger than the population of New York City`;
  if (n >= 1_000_000) return `Could fill ${Math.round(n / 90_000).toLocaleString()} football stadiums`;
  if (n >= 100_000) return `More people than in a large city`;
  if (n >= 10_000) return `About the size of a small town`;
  if (n >= 1_000) return `About the size of a large high school`;
  return `A very rare, exclusive match`;
}

function getMatchMessage(n: number): { emoji: string; title: string; text: string; color: string } {
  if (n >= 10_000_000) return { emoji: "🌟", title: "Millions of options!", text: "The world is your oyster — your ideal match is everywhere.", color: "text-green-600" };
  if (n >= 1_000_000) return { emoji: "✨", title: "Great news — millions await!", text: "A huge pool of compatible people is out there. Get out there!", color: "text-primary" };
  if (n >= 100_000) return { emoji: "💫", title: "Hundreds of thousands!", text: "Your ideal type is more common than you think.", color: "text-primary" };
  if (n >= 10_000) return { emoji: "💎", title: "Thousands of potential matches", text: "A focused, quality pool. You know what you want!", color: "text-accent-foreground" };
  if (n >= 1_000) return { emoji: "🔍", title: "A select group", text: "Your standards are specific — that means you value quality.", color: "text-orange-600" };
  return { emoji: "🦋", title: "Rare and special", text: "Very specific vision. They exist — it'll take patience to find them.", color: "text-rose-700" };
}

// ─── Count-Up Hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 1600): number {
  const [count, setCount] = useState(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (target === 0) { setCount(0); return; }
    setCount(0);
    startRef.current = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress >= 1) { clearInterval(timer); setCount(target); }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

// ─── URL Share Encoding ───────────────────────────────────────────────────────

const GENDER_ENC: Record<string, string> = { woman: "w", man: "m", any: "a" };
const GENDER_DEC: Record<string, string> = { w: "woman", m: "man", a: "any" };
const SKIN_ENC: Record<string, string> = { any: "a", fair: "f", medium: "m", olive: "o", brown: "b", dark: "d" };
const SKIN_DEC: Record<string, string> = { a: "any", f: "fair", m: "medium", o: "olive", b: "brown", d: "dark" };
const EDU_ENC: Record<string, string> = { any: "a", high_school: "hs", some_college: "sc", bachelors: "ba", postgrad: "pg" };
const EDU_DEC: Record<string, string> = { a: "any", hs: "high_school", sc: "some_college", ba: "bachelors", pg: "postgrad" };
const SMOKE_ENC: Record<string, string> = { any: "a", non_smoker: "ns", smoker: "s" };
const SMOKE_DEC: Record<string, string> = { a: "any", ns: "non_smoker", s: "smoker" };
const REL_ENC: Record<string, string> = { any: "a", serious: "s", casual: "c", marriage: "m" };
const REL_DEC: Record<string, string> = { a: "any", s: "serious", c: "casual", m: "marriage" };

function encodePrefs(p: Preferences): string {
  return new URLSearchParams({
    g: GENDER_ENC[p.seekingGender] ?? "w",
    a1: String(p.ageMin), a2: String(p.ageMax),
    c: p.country,
    h1: String(p.heightMin), h2: String(p.heightMax),
    i: String(p.incomeMinLocal),
    s: SKIN_ENC[p.skinTone] ?? "a",
    e: EDU_ENC[p.education] ?? "a",
    sm: SMOKE_ENC[p.smoking] ?? "a",
    r: REL_ENC[p.relationship] ?? "a",
  }).toString();
}

function decodePrefs(search: string): Preferences | null {
  const p = new URLSearchParams(search);
  if (!p.has("g")) return null;
  const country = COUNTRIES.some((c) => c.value === p.get("c")) ? p.get("c")! : "worldwide";
  return {
    seekingGender: GENDER_DEC[p.get("g") ?? ""] ?? "woman",
    ageMin: Math.max(18, Math.min(70, parseInt(p.get("a1") ?? "22") || 22)),
    ageMax: Math.max(19, Math.min(75, parseInt(p.get("a2") ?? "32") || 32)),
    country,
    heightMin: Math.max(145, Math.min(218, parseInt(p.get("h1") ?? "155") || 155)),
    heightMax: Math.max(147, Math.min(220, parseInt(p.get("h2") ?? "175") || 175)),
    incomeMinLocal: Math.max(0, parseInt(p.get("i") ?? "0") || 0),
    skinTone: SKIN_DEC[p.get("s") ?? ""] ?? "any",
    education: EDU_DEC[p.get("e") ?? ""] ?? "any",
    smoking: SMOKE_DEC[p.get("sm") ?? ""] ?? "any",
    relationship: REL_DEC[p.get("r") ?? ""] ?? "any",
  };
}

function buildShareUrl(p: Preferences): string {
  return window.location.origin + window.location.pathname + "?" + encodePrefs(p);
}

// ─── Shared Components ────────────────────────────────────────────────────────

function OptionButton({
  selected, onClick, icon: Icon, label, sublabel, "data-testid": tid,
}: {
  selected: boolean; onClick: () => void; icon?: React.ElementType;
  label: string; sublabel?: string; "data-testid"?: string;
}) {
  return (
    <button
      type="button" onClick={onClick} data-testid={tid}
      className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left group ${
        selected ? "border-primary bg-primary/8 shadow-md shadow-primary/10" : "border-border bg-card hover:border-primary/40 hover:bg-secondary/30"
      }`}
    >
      {Icon && (
        <div className={`p-2 rounded-full flex-shrink-0 transition-colors ${selected ? "bg-primary/20" : "bg-muted group-hover:bg-primary/10"}`}>
          <Icon className={`w-4 h-4 ${selected ? "text-primary" : "text-muted-foreground"}`} />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className={`font-medium text-sm ${selected ? "text-primary" : "text-foreground"}`}>{label}</p>
        {sublabel && <p className="text-xs text-muted-foreground mt-0.5">{sublabel}</p>}
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
        selected ? "border-primary bg-primary" : "border-muted-foreground/30"
      }`}>
        {selected && (
          <svg viewBox="0 0 10 8" className="w-2.5 h-2.5">
            <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}

const STEPS = ["Gender", "Age", "Location", "Height", "Income", "Appearance", "Lifestyle", "Results"];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function MatchFinder() {
  useSEO({
    title: "Dating Calculator – How Many People Fit Your Type?",
    description: "Discover how many people in your country match your ideal partner. Set age, location, height, income & lifestyle preferences for an instant worldwide estimate. Free!",
    keywords: "find your match, match calculator, how many people match me, ideal partner calculator, dating calculator, find my match, soulmate finder, partner calculator, how many singles",
    canonical: "https://calculator.dating/",
    ogTitle: "Find Your Match — How Many People Fit Your Type?",
    ogDescription: "Set your ideal partner preferences and instantly see how many people in the world match. Free dating calculator.",
  });

  const TOTAL_STEPS = STEPS.length - 1;

  const [step, setStep] = useState(0);
  const [prefs, setPrefs] = useState<Preferences>(DEFAULT_PREFS);
  const [result, setResult] = useState<{ count: number; funnel: FunnelStep[] } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // page-level SEO handled by useSEO below
    // Restore shared preferences from URL params
    const decoded = decodePrefs(window.location.search);
    if (decoded) {
      setPrefs(decoded);
      setResult(calculateMatches(decoded));
      setStep(TOTAL_STEPS);
    }
  }, []);

  const totalSteps = TOTAL_STEPS;
  const progress = (step / totalSteps) * 100;
  const currency = getCurrency(prefs.country);
  const country = COUNTRIES.find((c) => c.value === prefs.country) ?? COUNTRIES[0];
  const filteredCountries = COUNTRIES.filter((c) => c.label.toLowerCase().includes(countrySearch.toLowerCase()));

  function update<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPrefs((prev) => ({ ...prev, [key]: value }));
  }

  function selectCountry(val: string) {
    setPrefs((prev) => ({ ...prev, country: val, incomeMinLocal: 0 }));
  }

  function next() {
    if (step === totalSteps - 1) {
      setIsCalculating(true);
      setTimeout(() => {
        const r = calculateMatches(prefs);
        setResult(r);
        setIsCalculating(false);
        setStep(totalSteps);
        // Push share-ready URL so the address bar is shareable immediately
        window.history.replaceState({}, "", buildShareUrl(prefs));
      }, 1800);
    } else {
      setStep((s) => s + 1);
    }
  }

  function back() {
    if (step === totalSteps) {
      setResult(null);
      setStep(totalSteps - 1);
      window.history.replaceState({}, "", window.location.pathname);
    } else {
      setStep((s) => Math.max(0, s - 1));
    }
  }

  function reset() {
    setStep(0);
    setPrefs(DEFAULT_PREFS);
    setResult(null);
    window.history.replaceState({}, "", window.location.pathname);
  }

  function copyShareLink() {
    navigator.clipboard.writeText(buildShareUrl(prefs)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  }

  const stepVariants = { enter: { opacity: 0, x: 40 }, center: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 } };

  // Results display
  const singleAdults = country.population * country.adultFraction * SINGLE_FRAC;
  const rawPercent = result ? (result.count / singleAdults) * 100 : 0;
  const displayPercent = Math.min(rawPercent, 99.99);
  const percentStr = rawPercent >= 1 ? displayPercent.toFixed(1) : rawPercent >= 0.01 ? displayPercent.toFixed(2) : displayPercent.toFixed(4);
  const animatedCount = useCountUp(result?.count ?? 0);
  const msg = result ? getMatchMessage(result.count) : null;

  // Clamp circle stroke
  const CIRCLE_R = 60;
  const CIRCLE_CIRC = 2 * Math.PI * CIRCLE_R;
  const strokeFraction = Math.min(displayPercent / 100, 0.999);

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center p-4 py-10">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background -z-10" />

      <div className="max-w-2xl w-full z-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full">
            <Target className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground">Dating Calculator – How Many People Fit Your Type?</h1>
          <p className="text-muted-foreground text-sm">Describe your ideal partner — we'll estimate how many exist.</p>
        </div>

        {/* Progress */}
        {step < totalSteps && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground font-medium">
              <span className="uppercase tracking-wide">Step {step + 1} of {totalSteps}</span>
              <span className="text-primary font-semibold">{STEPS[step]}</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: "easeOut" }} />
            </div>
            <div className="flex gap-1 mt-1">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div key={i} className={`flex-1 h-0.5 rounded-full transition-all duration-300 ${i < step ? "bg-primary" : i === step ? "bg-primary/50" : "bg-muted"}`} />
              ))}
            </div>
          </div>
        )}

        {/* Steps */}
        <AnimatePresence mode="wait">
          {step < totalSteps && !isCalculating && (
            <motion.div key={step} variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.25 }}>
              <Card className="border-primary/20 shadow-xl shadow-primary/5 bg-card/90 backdrop-blur-sm">
                <CardContent className="p-5 md:p-7 space-y-5">

                  {/* ── Step 0: Gender ── */}
                  {step === 0 && (
                    <div className="space-y-4">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Users className="w-5 h-5 text-primary" /> I am looking for a...
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Select the gender of your ideal partner.</p>
                      </div>
                      <div className="space-y-2">
                        {[
                          { value: "woman", label: "Woman", sublabel: "Looking for female matches" },
                          { value: "man", label: "Man", sublabel: "Looking for male matches" },
                          { value: "any", label: "Anyone", sublabel: "Open to all genders" },
                        ].map((opt) => (
                          <OptionButton key={opt.value} selected={prefs.seekingGender === opt.value}
                            onClick={() => update("seekingGender", opt.value)} label={opt.label}
                            sublabel={opt.sublabel} data-testid={`option-gender-${opt.value}`} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── Step 1: Age ── */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Heart className="w-5 h-5 text-primary" /> Preferred age range
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Drag to set the age window you're comfortable with.</p>
                      </div>
                      <div className="bg-gradient-to-r from-primary/8 via-accent/8 to-primary/5 rounded-2xl p-5 text-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Looking for someone aged</p>
                        <p className="text-4xl font-serif font-bold text-primary">{prefs.ageMin} – {prefs.ageMax}</p>
                        <p className="text-xs text-muted-foreground mt-1">years old</p>
                      </div>
                      <div className="space-y-6 px-1">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-muted-foreground">Minimum age</span>
                            <span className="font-bold text-foreground">{prefs.ageMin} yrs</span>
                          </div>
                          <Slider min={18} max={70} step={1} value={[prefs.ageMin]}
                            onValueChange={([v]) => update("ageMin", Math.min(v, prefs.ageMax - 1))}
                            data-testid="slider-age-min" />
                          <div className="flex justify-between text-xs text-muted-foreground/60">
                            <span>18</span><span>70</span>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-muted-foreground">Maximum age</span>
                            <span className="font-bold text-foreground">{prefs.ageMax} yrs</span>
                          </div>
                          <Slider min={18} max={75} step={1} value={[prefs.ageMax]}
                            onValueChange={([v]) => update("ageMax", Math.max(v, prefs.ageMin + 1))}
                            data-testid="slider-age-max" />
                          <div className="flex justify-between text-xs text-muted-foreground/60">
                            <span>18</span><span>75</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Step 2: Location ── */}
                  {step === 2 && (
                    <div className="space-y-4">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-primary" /> Where are you looking?
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Select a country or search worldwide.</p>
                      </div>
                      <input type="text" placeholder="Search country..."
                        value={countrySearch} onChange={(e) => setCountrySearch(e.target.value)}
                        className="w-full h-10 px-4 rounded-xl border-2 border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                        data-testid="input-country-search" />
                      <div className="max-h-64 overflow-y-auto space-y-1.5 pr-1">
                        {filteredCountries.map((c) => (
                          <OptionButton key={c.value} selected={prefs.country === c.value}
                            onClick={() => selectCountry(c.value)}
                            icon={c.value === "worldwide" ? Globe : MapPin} label={c.label}
                            sublabel={`Pop. ${(c.population / 1_000_000).toFixed(1)}M · ${getCurrency(c.value).code}`}
                            data-testid={`option-country-${c.value}`} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── Step 3: Height ── */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Ruler className="w-5 h-5 text-primary" /> Preferred height range
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Adjust the height window for your ideal match.</p>
                      </div>
                      <div className="bg-gradient-to-r from-primary/8 via-accent/8 to-primary/5 rounded-2xl p-5 text-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Height preference</p>
                        <p className="text-3xl font-serif font-bold text-primary">{prefs.heightMin} – {prefs.heightMax} cm</p>
                        <p className="text-sm text-muted-foreground mt-1">{cmToFeetInches(prefs.heightMin)} – {cmToFeetInches(prefs.heightMax)}</p>
                      </div>
                      <div className="space-y-6 px-1">
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-muted-foreground">Minimum height</span>
                            <span className="font-bold text-foreground">{prefs.heightMin} cm · {cmToFeetInches(prefs.heightMin)}</span>
                          </div>
                          <Slider min={145} max={220} step={1} value={[prefs.heightMin]}
                            onValueChange={([v]) => update("heightMin", Math.min(v, prefs.heightMax - 2))}
                            data-testid="slider-height-min" />
                          <div className="flex justify-between text-xs text-muted-foreground/60"><span>145cm</span><span>220cm</span></div>
                        </div>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium text-muted-foreground">Maximum height</span>
                            <span className="font-bold text-foreground">{prefs.heightMax} cm · {cmToFeetInches(prefs.heightMax)}</span>
                          </div>
                          <Slider min={145} max={220} step={1} value={[prefs.heightMax]}
                            onValueChange={([v]) => update("heightMax", Math.max(v, prefs.heightMin + 2))}
                            data-testid="slider-height-max" />
                          <div className="flex justify-between text-xs text-muted-foreground/60"><span>145cm</span><span>220cm</span></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── Step 4: Income (slider with local currency) ── */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-primary" /> Minimum annual income
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">
                          Set the minimum yearly income you'd prefer. Shown in <span className="font-semibold text-foreground">{currency.code}</span> based on your location.
                        </p>
                      </div>

                      {/* Big display */}
                      <div className="bg-gradient-to-r from-primary/8 via-accent/8 to-primary/5 rounded-2xl p-5 text-center">
                        <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Minimum income</p>
                        <p className="text-4xl font-serif font-bold text-primary">
                          {prefs.incomeMinLocal === 0 ? "No preference" : formatLocalIncome(prefs.incomeMinLocal, currency)}
                        </p>
                        {prefs.incomeMinLocal > 0 && (
                          <p className="text-sm text-muted-foreground mt-1">{formatUSDEquivalent(prefs.incomeMinLocal, currency)}</p>
                        )}
                        {prefs.incomeMinLocal === 0 && (
                          <p className="text-xs text-muted-foreground mt-1">Any income is fine — slide to set a minimum</p>
                        )}
                      </div>

                      {/* Slider */}
                      <div className="space-y-3 px-1">
                        <Slider
                          min={0} max={currency.sliderMax} step={currency.sliderStep}
                          value={[prefs.incomeMinLocal]}
                          onValueChange={([v]) => update("incomeMinLocal", v)}
                          data-testid="slider-income"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground/60">
                          <span>No min</span>
                          <span>{formatLocalIncome(currency.sliderMax, currency)}</span>
                        </div>
                      </div>

                      {/* Bracket labels */}
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { label: "Any", val: 0, sub: "No preference" },
                          { label: "Modest", val: Math.round(currency.sliderMax * 0.10 / currency.sliderStep) * currency.sliderStep, sub: "Entry level" },
                          { label: "Comfortable", val: Math.round(currency.sliderMax * 0.30 / currency.sliderStep) * currency.sliderStep, sub: "Middle income" },
                          { label: "High", val: Math.round(currency.sliderMax * 0.65 / currency.sliderStep) * currency.sliderStep, sub: "Top earner" },
                        ].map((b) => (
                          <button key={b.label} type="button" onClick={() => update("incomeMinLocal", b.val)}
                            data-testid={`option-income-${b.label.toLowerCase()}`}
                            className={`flex flex-col items-center gap-0.5 py-2.5 px-1 rounded-xl border-2 text-center transition-all ${
                              prefs.incomeMinLocal === b.val ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/40"
                            }`}>
                            <span className="text-xs font-bold">{b.label}</span>
                            <span className="text-[10px] leading-tight">{b.sub}</span>
                          </button>
                        ))}
                      </div>

                      {/* Country note */}
                      <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 rounded-lg px-3 py-2">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>
                          Based on <span className="font-medium text-foreground">{country.label}</span> — 
                          median income ≈ {currency.symbol}{Math.round(COUNTRY_MEDIAN_INCOME_USD[prefs.country] ?? 9000 / currency.toUSD).toLocaleString()} / yr
                        </span>
                      </div>
                    </div>
                  )}

                  {/* ── Step 5: Appearance ── */}
                  {step === 5 && (
                    <div className="space-y-4">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <Sparkles className="w-5 h-5 text-primary" /> Appearance preference
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Any skin tone preference? (Statistics only — all are beautiful!)</p>
                      </div>
                      <div className="space-y-2">
                        {[
                          { value: "any",    label: "No preference",  sublabel: "Any skin tone",          color: "bg-gradient-to-r from-amber-50 via-amber-200 to-stone-600" },
                          { value: "fair",   label: "Fair / Light",   sublabel: "Light skin tones",       color: "bg-amber-100 border border-amber-200" },
                          { value: "medium", label: "Medium / Beige", sublabel: "Medium skin tones",      color: "bg-amber-300" },
                          { value: "olive",  label: "Olive / Tan",    sublabel: "Olive and tan tones",    color: "bg-yellow-600" },
                          { value: "brown",  label: "Brown",          sublabel: "Brown skin tones",       color: "bg-amber-800" },
                          { value: "dark",   label: "Dark / Deep",    sublabel: "Deep and dark tones",    color: "bg-stone-800" },
                        ].map((opt) => (
                          <button type="button" key={opt.value} onClick={() => update("skinTone", opt.value)}
                            data-testid={`option-skin-${opt.value}`}
                            className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 transition-all duration-200 text-left ${
                              prefs.skinTone === opt.value ? "border-primary bg-primary/8 shadow-md" : "border-border bg-card hover:border-primary/40"
                            }`}>
                            <div className={`w-9 h-9 rounded-full flex-shrink-0 ${opt.color} shadow-sm`} />
                            <div className="flex-1">
                              <p className={`font-medium text-sm ${prefs.skinTone === opt.value ? "text-primary" : "text-foreground"}`}>{opt.label}</p>
                              <p className="text-xs text-muted-foreground">{opt.sublabel}</p>
                            </div>
                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                              prefs.skinTone === opt.value ? "border-primary bg-primary" : "border-muted-foreground/30"
                            }`}>
                              {prefs.skinTone === opt.value && (
                                <svg viewBox="0 0 10 8" className="w-2.5 h-2.5">
                                  <path d="M1 4l2.5 2.5L9 1" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── Step 6: Lifestyle ── */}
                  {step === 6 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-xl font-serif font-semibold flex items-center gap-2">
                          <GraduationCap className="w-5 h-5 text-primary" /> Lifestyle preferences
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">A few final details about your ideal match.</p>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5" /> Minimum education
                        </p>
                        <div className="grid grid-cols-1 gap-1.5">
                          {[
                            { value: "any", label: "No preference" },
                            { value: "high_school", label: "High School diploma" },
                            { value: "some_college", label: "Some college / vocational" },
                            { value: "bachelors", label: "Bachelor's degree" },
                            { value: "postgrad", label: "Postgraduate degree" },
                          ].map((opt) => (
                            <button type="button" key={opt.value} onClick={() => update("education", opt.value)}
                              data-testid={`option-edu-${opt.value}`}
                              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all ${
                                prefs.education === opt.value ? "border-primary bg-primary/8 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}>
                              {prefs.education === opt.value && <CheckCircle2 className="w-4 h-4 flex-shrink-0" />}
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                          <Cigarette className="w-3.5 h-3.5" /> Smoking
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {[{ value: "any", label: "Any" }, { value: "non_smoker", label: "Non-smoker" }, { value: "smoker", label: "Smoker" }].map((opt) => (
                            <button type="button" key={opt.value} onClick={() => update("smoking", opt.value)}
                              data-testid={`option-smoke-${opt.value}`}
                              className={`py-2.5 px-2 rounded-xl border-2 text-sm font-medium text-center transition-all ${
                                prefs.smoking === opt.value ? "border-primary bg-primary/8 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}>{opt.label}</button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5" /> Relationship goal
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                          {[{ value: "any", label: "Open to anything" }, { value: "casual", label: "Casual dating" }, { value: "serious", label: "Serious relationship" }, { value: "marriage", label: "Marriage-minded" }].map((opt) => (
                            <button type="button" key={opt.value} onClick={() => update("relationship", opt.value)}
                              data-testid={`option-rel-${opt.value}`}
                              className={`py-2.5 px-3 rounded-xl border-2 text-sm font-medium text-center transition-all ${
                                prefs.relationship === opt.value ? "border-primary bg-primary/8 text-primary" : "border-border bg-card text-muted-foreground hover:border-primary/40"
                              }`}>{opt.label}</button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex gap-3 pt-1">
                    {step > 0 && (
                      <Button type="button" variant="outline" onClick={back} className="flex-none px-5" data-testid="button-back">
                        <ArrowLeft className="w-4 h-4" />
                      </Button>
                    )}
                    <Button type="button" onClick={next} className="flex-1 h-11 text-base shadow-md" data-testid="button-next">
                      {step === totalSteps - 1 ? (<>Find My Matches <Sparkles className="w-4 h-4 ml-2" /></>) : (<>Continue <ArrowRight className="w-4 h-4 ml-2" /></>)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Calculating */}
          {isCalculating && (
            <motion.div key="calculating" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-16 space-y-6">
              <div className="relative">
                <motion.div animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }} transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }}>
                  <Globe className="w-20 h-20 text-primary" />
                </motion.div>
              </div>
              <p className="text-xl font-serif text-primary animate-pulse">Searching the world for you...</p>
            </motion.div>
          )}

          {/* ── Results ── */}
          {step === totalSteps && result !== null && !isCalculating && (
            <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-4">

              {/* Hero result card */}
              <Card className="overflow-hidden border-primary/20 shadow-2xl shadow-primary/10">
                <div className="bg-gradient-to-br from-primary/12 via-accent/8 to-secondary/40 p-6 md:p-8">
                  <p className="text-xs text-center font-medium text-muted-foreground uppercase tracking-widest mb-4">
                    Estimated matches in {country.label}
                  </p>

                  {/* Number + Ring layout */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    {/* Animated number */}
                    <motion.div className="text-center" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", bounce: 0.4, delay: 0.15 }}>
                      <p className="text-6xl md:text-7xl font-serif font-bold text-primary leading-none tabular-nums">
                        {formatNumber(animatedCount)}
                      </p>
                      <p className="text-sm text-muted-foreground mt-2 font-medium">people match your criteria</p>
                      <p className="text-xs text-muted-foreground/70 mt-0.5">{formatNumberFull(result.count)}</p>
                    </motion.div>

                    {/* Percentage ring */}
                    <div className="flex-shrink-0">
                      <div className="relative w-36 h-36">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 148 148">
                          <circle cx="74" cy="74" r={CIRCLE_R} fill="none" stroke="currentColor" strokeWidth="10" className="text-muted/20" />
                          <motion.circle
                            cx="74" cy="74" r={CIRCLE_R} fill="none" stroke="url(#matchGrad)" strokeWidth="10"
                            strokeLinecap="round"
                            initial={{ strokeDasharray: `${CIRCLE_CIRC}`, strokeDashoffset: `${CIRCLE_CIRC}` }}
                            animate={{ strokeDashoffset: CIRCLE_CIRC - CIRCLE_CIRC * strokeFraction }}
                            transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                          />
                          <defs>
                            <linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="hsl(343 87% 55%)" />
                              <stop offset="100%" stopColor="hsl(38 95% 68%)" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                          <motion.p className="text-2xl font-bold text-foreground tabular-nums"
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                            {percentStr}%
                          </motion.p>
                          <p className="text-[10px] text-muted-foreground leading-tight">of single<br />adults</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  {msg && (
                    <motion.div className="mt-5 text-center" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
                      <p className={`text-base font-serif font-semibold ${msg.color}`}>{msg.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{msg.text}</p>
                      <p className="text-xs text-muted-foreground/60 mt-2 italic">{getContext(result.count)}</p>
                    </motion.div>
                  )}
                </div>

                <CardContent className="p-5 md:p-7 space-y-6">
                  {/* Funnel breakdown */}
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-1.5">
                      <TrendingDown className="w-3.5 h-3.5" /> How we calculated this
                    </p>
                    <div className="space-y-2">
                      {result.funnel.map((f, i) => {
                        const widthPct = Math.max(4, (f.value / result.funnel[0].value) * 100);
                        return (
                          <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-muted-foreground">{f.label}</span>
                              <span className="font-semibold text-foreground tabular-nums">{formatNumber(f.value)}</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full rounded-full ${i === result.funnel.length - 1 ? "bg-gradient-to-r from-primary to-accent" : "bg-primary/40"}`}
                                initial={{ width: 0 }}
                                animate={{ width: `${widthPct}%` }}
                                transition={{ duration: 0.6, delay: 0.05 * i, ease: "easeOut" }}
                              />
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Preference summary chips */}
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">Your ideal match</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { icon: Users, val: prefs.seekingGender === "any" ? "Any gender" : prefs.seekingGender.charAt(0).toUpperCase() + prefs.seekingGender.slice(1) },
                        { icon: Heart, val: `Age ${prefs.ageMin}–${prefs.ageMax}` },
                        { icon: MapPin, val: country.label },
                        { icon: Ruler, val: `${prefs.heightMin}–${prefs.heightMax}cm` },
                        { icon: DollarSign, val: prefs.incomeMinLocal === 0 ? "Any income" : `Min ${formatLocalIncome(prefs.incomeMinLocal, currency)}` },
                        { icon: Sparkles, val: prefs.skinTone === "any" ? "Any appearance" : prefs.skinTone },
                        { icon: GraduationCap, val: prefs.education === "any" ? "Any education" : prefs.education.replace(/_/g, " ") },
                        { icon: Heart, val: prefs.relationship === "any" ? "Any goal" : prefs.relationship },
                      ].map(({ icon: Icon, val }, i) => (
                        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary/60 rounded-full text-xs font-medium text-foreground capitalize border border-border/50">
                          <Icon className="w-3 h-3 text-primary flex-shrink-0" />
                          {val}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Share Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="rounded-2xl border-2 border-dashed border-primary/30 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-primary/10 rounded-full flex-shrink-0 mt-0.5">
                        <Link2 className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground">Share your result</p>
                        <p className="text-xs text-muted-foreground mt-0.5 mb-3">
                          Send this link to friends — it opens with your exact preferences already filled in.
                        </p>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 min-w-0 flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2">
                            <Copy className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                            <span className="text-xs text-muted-foreground truncate font-mono">
                              {buildShareUrl(prefs).replace(/^https?:\/\//, "")}
                            </span>
                          </div>
                          <Button
                            size="sm"
                            onClick={copyShareLink}
                            data-testid="button-copy-share"
                            className={`flex-shrink-0 gap-1.5 transition-all duration-300 ${
                              copied ? "bg-green-600 hover:bg-green-700 text-white" : ""
                            }`}
                          >
                            {copied ? (
                              <><Check className="w-3.5 h-3.5" /> Copied!</>
                            ) : (
                              <><Copy className="w-3.5 h-3.5" /> Copy</>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={back} data-testid="button-back-results">
                      <ArrowLeft className="w-4 h-4 mr-1.5" /> Adjust
                    </Button>
                    <Button variant="outline" className="flex-1" onClick={reset} data-testid="button-reset">
                      <RefreshCcw className="w-4 h-4 mr-1.5" /> Start Over
                    </Button>
                  </div>

                  <p className="text-[10px] text-center text-muted-foreground/50">
                    Based on world population data, income distributions, and lifestyle surveys. For fun only.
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
