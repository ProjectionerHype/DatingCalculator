import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion } from "framer-motion";
import { Stars, Sparkles, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

const SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer", 
  "Leo", "Virgo", "Libra", "Scorpio", 
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

function generateZodiacStats(sign1: string, sign2: string) {
  // Deterministic pseudo-random generation for stable results
  const hash = (str: string) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = Math.imul(31, h) + str.charCodeAt(i) | 0;
    return h;
  };
  
  const baseHash = Math.abs(hash(sign1 < sign2 ? sign1 + sign2 : sign2 + sign1));
  
  const genStat = (offset: number) => Math.max(20, Math.min(98, (baseHash / offset) % 100));

  return {
    love: genStat(1),
    friendship: genStat(2),
    communication: genStat(3),
    trust: genStat(4),
    passion: genStat(5)
  };
}

export default function ZodiacCompatibility() {
  useSEO({
    title: "Zodiac Compatibility Chart — All 12 Signs Love Match | Calculator.Dating",
    description: "Explore the complete 12-sign zodiac compatibility chart. Find your best and worst star sign love matches — Aries, Taurus, Gemini, Cancer, Leo, Virgo, and all signs. Free astrology guide!",
    keywords: "zodiac compatibility, zodiac love match, horoscope compatibility, star sign compatibility, astrology love compatibility, zodiac chart, best zodiac matches, aries compatibility, scorpio compatibility, cancer compatibility, zodiac couples",
    canonical: "https://calculator.dating/zodiac-compatibility",
    ogTitle: "Zodiac Compatibility Chart — All 12 Signs Love Match",
    ogDescription: "Discover which zodiac signs are most compatible with yours. Full 12-sign compatibility matrix with detailed insights. Free astrology love guide.",
  });

  const [sign1, setSign1] = useState<string>("");
  const [sign2, setSign2] = useState<string>("");
  const [stats, setStats] = useState<any>(null);

  const handleReveal = () => {
    if (sign1 && sign2) {
      setStats(generateZodiacStats(sign1, sign2));
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center p-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/5 to-background -z-10" />
      
      <div className="max-w-3xl w-full space-y-8 z-10">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-indigo-500/10 text-indigo-500 rounded-full mb-2"
          >
            <Stars className="w-8 h-8" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Zodiac Compatibility
          </h1>
          <p className="text-lg text-muted-foreground">
            Select two signs to reveal their celestial alignment.
          </p>
        </div>

        <Card className="border-primary/20 shadow-xl overflow-visible">
          <CardContent className="p-6 md:p-8 space-y-8">
            <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
              <div className="w-full md:w-48 space-y-2">
                <label className="text-sm font-medium text-center block">First Sign</label>
                <Select value={sign1} onValueChange={setSign1}>
                  <SelectTrigger className="h-12 text-lg">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SIGNS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="hidden md:flex items-center justify-center mt-6">
                <Sparkles className="w-6 h-6 text-accent animate-pulse" />
              </div>

              <div className="w-full md:w-48 space-y-2">
                <label className="text-sm font-medium text-center block">Second Sign</label>
                <Select value={sign2} onValueChange={setSign2}>
                  <SelectTrigger className="h-12 text-lg">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    {SIGNS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {!stats ? (
              <Button 
                onClick={handleReveal} 
                disabled={!sign1 || !sign2}
                className="w-full h-14 text-lg mt-8"
              >
                Reveal Alignment
              </Button>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="pt-8 border-t border-border mt-8"
              >
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-2">
                    {sign1} & {sign2}
                  </h2>
                  <p className="text-muted-foreground">Celestial connection breakdown</p>
                </div>

                <div className="space-y-6 max-w-lg mx-auto">
                  {[
                    { label: "Love & Romance", value: stats.love },
                    { label: "Friendship", value: stats.friendship },
                    { label: "Communication", value: stats.communication },
                    { label: "Trust", value: stats.trust },
                    { label: "Passion", value: stats.passion },
                  ].map((stat) => (
                    <div key={stat.label} className="space-y-2">
                      <div className="flex justify-between text-sm font-medium">
                        <span>{stat.label}</span>
                        <span className="text-primary">{stat.value}%</span>
                      </div>
                      <Progress value={stat.value} className="h-2" />
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex justify-center">
                  <Button variant="outline" onClick={() => { setStats(null); setSign1(""); setSign2(""); }}>
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Check Another Pair
                  </Button>
                </div>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}