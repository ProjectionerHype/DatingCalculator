import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarHeart, Sparkles, Star, Calendar, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { differenceInYears, differenceInMonths, differenceInDays, parseISO, isAfter, setYear, addYears, getMonth, getDate } from "date-fns";

const ZODIAC_SIGNS = [
  { name: "Capricorn", start: [1, 1], end: [1, 19] },
  { name: "Aquarius", start: [1, 20], end: [2, 18] },
  { name: "Pisces", start: [2, 19], end: [3, 20] },
  { name: "Aries", start: [3, 21], end: [4, 19] },
  { name: "Taurus", start: [4, 20], end: [5, 20] },
  { name: "Gemini", start: [5, 21], end: [6, 20] },
  { name: "Cancer", start: [6, 21], end: [7, 22] },
  { name: "Leo", start: [7, 23], end: [8, 22] },
  { name: "Virgo", start: [8, 23], end: [9, 22] },
  { name: "Libra", start: [9, 23], end: [10, 22] },
  { name: "Scorpio", start: [10, 23], end: [11, 21] },
  { name: "Sagittarius", start: [11, 22], end: [12, 21] },
  { name: "Capricorn", start: [12, 22], end: [12, 31] },
];

function getZodiacSign(date: Date) {
  const month = getMonth(date) + 1;
  const day = getDate(date);
  
  for (const sign of ZODIAC_SIGNS) {
    if (
      (month === sign.start[0] && day >= sign.start[1]) ||
      (month === sign.end[0] && day <= sign.end[1])
    ) {
      return sign.name;
    }
  }
  return "Capricorn";
}

function calculateLifePath(date: string) {
  const digits = date.replace(/[^0-9]/g, "").split("").map(Number);
  let sum = digits.reduce((a, b) => a + b, 0);
  while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
    sum = sum.toString().split("").map(Number).reduce((a, b) => a + b, 0);
  }
  return sum;
}

function getZodiacCompatibility(sign1: string, sign2: string) {
  // Deterministic pseudo-random score based on signs
  const hash = (sign1.charCodeAt(0) + sign2.charCodeAt(0) + sign1.length + sign2.length) * 13;
  return Math.max(40, Math.min(98, hash % 100));
}

export default function BirthdayCompatibility() {
  useSEO({
    title: "Birthday Compatibility Calculator — Zodiac & Numerology Love Match | Calculator.Dating",
    description: "Calculate birthday compatibility for couples. Discover your zodiac love match, life path numbers, and numerology compatibility score instantly. Free birthday compatibility test!",
    keywords: "birthday compatibility, birthday love test, zodiac compatibility calculator, numerology compatibility, life path number compatibility, birth date compatibility, horoscope match, couple birthday match",
    canonical: "https://calculator.dating/birthday-compatibility",
    ogTitle: "Birthday Compatibility Calculator — Zodiac & Numerology",
    ogDescription: "Enter two birthdays to get your zodiac love match, life path numbers, and numerology compatibility score. Free and instant!",
  });

  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date1 || !date2) return;

    setIsCalculating(true);
    setResult(null);

    setTimeout(() => {
      const d1 = parseISO(date1);
      const d2 = parseISO(date2);
      
      const sign1 = getZodiacSign(d1);
      const sign2 = getZodiacSign(d2);
      
      const lifePath1 = calculateLifePath(date1);
      const lifePath2 = calculateLifePath(date2);
      
      const score = getZodiacCompatibility(sign1, sign2);
      
      let older = d1;
      let younger = d2;
      if (isAfter(d1, d2)) {
        older = d2;
        younger = d1;
      }
      
      const diffYears = differenceInYears(younger, older);
      const diffMonths = differenceInMonths(younger, older) % 12;
      const diffDays = differenceInDays(younger, older) % 30;

      const currentYear = new Date().getFullYear();
      let nextBday1 = setYear(d1, currentYear);
      if (isAfter(new Date(), nextBday1)) nextBday1 = addYears(nextBday1, 1);
      
      let nextBday2 = setYear(d2, currentYear);
      if (isAfter(new Date(), nextBday2)) nextBday2 = addYears(nextBday2, 1);
      
      const daysBetweenBdays = Math.abs(differenceInDays(nextBday1, nextBday2));
      const sharedCelebration = daysBetweenBdays <= 14 ? "You have birthdays close together! Time for a joint party." : "Your birthdays are beautifully spaced throughout the year.";

      setResult({
        sign1, sign2,
        lifePath1, lifePath2,
        score,
        ageDiff: `${diffYears} years, ${diffMonths} months, and ${diffDays} days`,
        sharedCelebration
      });
      setIsCalculating(false);
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center p-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-secondary/20 -z-10" />
      
      <div className="max-w-2xl w-full space-y-8 z-10">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-secondary/30 rounded-full mb-2"
          >
            <CalendarHeart className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Birthday Compatibility
          </h1>
          <p className="text-lg text-muted-foreground">
            Discover what your birth dates reveal about your connection.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!result && !isCalculating && (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onSubmit={handleCalculate}
            >
              <Card className="border-primary/20 shadow-xl bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Your Birthday</label>
                      <input
                        type="date"
                        value={date1}
                        onChange={(e) => setDate1(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Their Birthday</label>
                      <input
                        type="date"
                        value={date2}
                        onChange={(e) => setDate2(e.target.value)}
                        className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        required
                      />
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full h-14 text-lg mt-4 group">
                    Reveal Destiny
                    <Star className="w-5 h-5 ml-2 group-hover:text-accent transition-colors" />
                  </Button>
                </CardContent>
              </Card>
            </motion.form>
          )}

          {isCalculating && (
            <motion.div
              key="calculating"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex flex-col items-center justify-center py-12 space-y-6"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              >
                <Star className="w-16 h-16 text-accent fill-accent/20" />
              </motion.div>
              <p className="text-xl font-serif text-primary animate-pulse">Reading the stars...</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="overflow-hidden border-primary/20 shadow-2xl">
                <div className="bg-gradient-to-r from-primary/10 via-secondary/20 to-accent/10 p-8 text-center">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-6">Cosmic Match</h2>
                  
                  <div className="flex justify-center items-center gap-4 mb-6">
                    <div className="bg-background p-4 rounded-2xl shadow-sm border border-border">
                      <p className="text-sm text-muted-foreground mb-1">You</p>
                      <p className="text-xl font-serif font-semibold">{result.sign1}</p>
                    </div>
                    <Sparkles className="w-6 h-6 text-accent" />
                    <div className="bg-background p-4 rounded-2xl shadow-sm border border-border">
                      <p className="text-sm text-muted-foreground mb-1">Them</p>
                      <p className="text-xl font-serif font-semibold">{result.sign2}</p>
                    </div>
                  </div>

                  <div className="space-y-2 max-w-md mx-auto bg-background/50 p-4 rounded-xl">
                    <div className="flex justify-between font-medium">
                      <span>Astrological Synergy</span>
                      <span className="text-primary">{result.score}%</span>
                    </div>
                    <Progress value={result.score} className="h-2" />
                  </div>
                </div>

                <CardContent className="p-6 md:p-8 space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h3 className="font-serif text-xl font-semibold flex items-center gap-2 border-b pb-2">
                        <Star className="w-5 h-5 text-accent" /> Numerology
                      </h3>
                      <p className="text-sm text-muted-foreground">Life Path Numbers</p>
                      <div className="flex gap-4">
                        <div className="flex-1 bg-secondary/20 p-3 rounded-lg text-center">
                          <span className="block text-2xl font-bold text-primary">{result.lifePath1}</span>
                          <span className="text-xs">Your Path</span>
                        </div>
                        <div className="flex-1 bg-secondary/20 p-3 rounded-lg text-center">
                          <span className="block text-2xl font-bold text-primary">{result.lifePath2}</span>
                          <span className="text-xs">Their Path</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-serif text-xl font-semibold flex items-center gap-2 border-b pb-2">
                        <Calendar className="w-5 h-5 text-primary" /> Time Together
                      </h3>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Age Difference:</p>
                        <p className="font-medium text-foreground">{result.ageDiff}</p>
                      </div>
                      <div className="space-y-2 mt-4">
                        <p className="text-sm text-muted-foreground">Celebrations:</p>
                        <p className="font-medium text-foreground italic">"{result.sharedCelebration}"</p>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full mt-4" onClick={() => setResult(null)}>
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Calculate Another Pair
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}