import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, Calendar, Heart, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { parseISO, differenceInDays, differenceInMonths, differenceInYears, addYears, differenceInWeeks, isAfter } from "date-fns";

export default function AnniversaryTracker() {
  useSEO({
    title: "Anniversary Calculator — How Long Have We Been Together? | Calculator.Dating",
    description: "Calculate how long you've been together in days, weeks, and months. Track your love milestones, next anniversary date, and relationship age. Free anniversary calculator!",
    keywords: "anniversary calculator, how long have we been together, relationship anniversary, days together calculator, couple anniversary tracker, relationship duration, love anniversary, months together calculator",
    canonical: "https://calculator.dating/anniversary-tracker",
    ogTitle: "Anniversary Calculator — How Long Have You Been Together?",
    ogDescription: "Find out exactly how many days, weeks, and months you've been together. Track your relationship milestones and next anniversary. Free!",
  });

  const [startDate, setStartDate] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startDate) return;

    const start = parseISO(startDate);
    const today = new Date();
    
    if (isAfter(start, today)) {
      alert("Start date cannot be in the future!");
      return;
    }

    const days = differenceInDays(today, start);
    const weeks = differenceInWeeks(today, start);
    const months = differenceInMonths(today, start);
    const years = differenceInYears(today, start);

    let nextAnniversary = addYears(start, years + 1);
    const daysToNext = differenceInDays(nextAnniversary, today);

    const milestones = [
      { label: "100 Days", target: 100, achieved: days >= 100 },
      { label: "6 Months", target: Math.round(365.25 / 2), achieved: months >= 6 },
      { label: "1 Year", target: 365, achieved: years >= 1 },
      { label: "1000 Days", target: 1000, achieved: days >= 1000 },
      { label: "5 Years", target: 365 * 5, achieved: years >= 5 },
    ];

    let loveAge = "";
    if (days < 30) loveAge = "a newborn baby, still finding its footing but full of potential!";
    else if (months < 6) loveAge = "a tiny sapling, growing stronger every day.";
    else if (years < 1) loveAge = "learning to walk! It's an exciting time of discovery.";
    else if (years < 3) loveAge = "a toddler — full of energy, surprises, and deep bonds.";
    else if (years < 7) loveAge = "a young child, building lasting memories and a strong foundation.";
    else loveAge = "old enough to have its own personality. A beautiful, established bond.";

    setResult({ days, weeks, months, years, daysToNext, milestones, loveAge });
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center p-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-background -z-10" />
      
      <div className="max-w-3xl w-full space-y-8 z-10">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2"
          >
            <Gift className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Anniversary Tracker
          </h1>
          <p className="text-lg text-muted-foreground">
            Celebrate every moment you've spent together.
          </p>
        </div>

        {!result ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleCalculate}
            className="max-w-md mx-auto"
          >
            <Card className="border-primary/20 shadow-xl bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 md:p-8 space-y-6 text-center">
                <div className="space-y-4">
                  <label className="text-lg font-serif font-medium block">
                    When did your love story begin?
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="flex h-14 w-full rounded-xl border-2 border-primary/20 bg-background px-4 py-2 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-sm"
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full h-14 text-lg">
                  Track Our Journey <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Years", value: result.years },
                { label: "Months", value: result.months },
                { label: "Weeks", value: result.weeks },
                { label: "Days", value: result.days },
              ].map((stat, i) => (
                <Card key={stat.label} className="border-primary/10 shadow-md">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-primary font-serif mb-1">{stat.value.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-primary/20 shadow-xl overflow-hidden">
              <div className="bg-primary/5 p-6 text-center border-b border-primary/10">
                <div className="inline-flex p-4 bg-background rounded-full shadow-sm mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                  {result.daysToNext} Days
                </h3>
                <p className="text-muted-foreground">Until your next big anniversary</p>
              </div>
              
              <CardContent className="p-6 md:p-8 space-y-8">
                <div className="bg-secondary/30 p-6 rounded-2xl text-center">
                  <h4 className="font-serif text-lg font-semibold mb-2 flex items-center justify-center gap-2">
                    <Heart className="w-5 h-5 text-primary fill-primary/50" />
                    Love Age
                  </h4>
                  <p className="text-lg text-foreground leading-relaxed italic">
                    Your relationship is <strong>{result.days.toLocaleString()} days old</strong> — {result.loveAge}
                  </p>
                </div>

                <div>
                  <h4 className="font-serif text-xl font-semibold mb-6 text-center">Milestones</h4>
                  <div className="relative">
                    <div className="absolute left-[15px] top-0 bottom-0 w-[2px] bg-primary/20" />
                    <div className="space-y-6">
                      {result.milestones.map((m: any, i: number) => (
                        <div key={i} className={`flex items-center gap-4 ${m.achieved ? 'opacity-100' : 'opacity-40'}`}>
                          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 bg-background ${m.achieved ? 'border-primary text-primary' : 'border-muted text-muted-foreground'}`}>
                            {m.achieved ? <Heart className="w-4 h-4 fill-primary" /> : <div className="w-2 h-2 rounded-full bg-muted-foreground" />}
                          </div>
                          <div className="flex-1 bg-background border border-border p-3 rounded-lg shadow-sm">
                            <span className="font-medium">{m.label}</span>
                            {m.achieved && <span className="ml-2 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">Reached!</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full" onClick={() => setResult(null)}>
                  Calculate Another Date
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}