import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, ArrowRight, Share2, RefreshCcw, Stars } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function calcLoveScore(name1: string, name2: string): number {
  const combined = (name1 + name2).toLowerCase().replace(/[^a-z]/g, '');
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = (hash * 31 + combined.charCodeAt(i)) % 100;
  }
  return Math.max(1, Math.min(99, Math.abs(hash) || 42));
}

function getScoreMessage(score: number) {
  if (score >= 90) return { title: "Soulmates!", text: "A match made in heaven. The stars have aligned for you two." };
  if (score >= 75) return { title: "Sparks are Flying!", text: "There's undeniable chemistry here. Go for it!" };
  if (score >= 50) return { title: "Strong Potential", text: "A solid foundation. With a little effort, this could blossom into something beautiful." };
  if (score >= 30) return { title: "Friends First", text: "Take it slow. Build a strong friendship first and see where it goes." };
  return { title: "Opposites Attract?", text: "Well, they say opposites attract! It might take some work, but love finds a way." };
}

export default function Home() {
  useSEO({
    title: "Love Compatibility Calculator by Name — Free Love Test | Calculator.Dating",
    description: "Test love compatibility by name instantly! Enter two names and get a detailed love score with personality insights. Free name-based love calculator — try it now!",
    keywords: "love compatibility calculator, love calculator by name, love test, name compatibility, love score, love meter, couple compatibility, soulmate calculator, free love test, love percentage",
    canonical: "https://calculator.dating/love-calculator",
    ogTitle: "Love Compatibility Calculator — Free Love Test by Name",
    ogDescription: "Enter two names and discover your love compatibility score instantly. Free love calculator with detailed personality insights.",
  });

  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    stats: { chemistry: number; trust: number; passion: number; communication: number };
  } | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name1.trim() || !name2.trim()) return;

    setIsCalculating(true);
    setResult(null);

    // Simulate calculation time
    setTimeout(() => {
      const score = calcLoveScore(name1, name2);
      
      // Generate pseudo-random deterministic stats based on score
      const baseStat = (offset: number) => Math.min(99, Math.max(10, score + (calcLoveScore(name1 + offset, name2) % 30) - 15));
      
      setResult({
        score,
        stats: {
          chemistry: baseStat(1),
          trust: baseStat(2),
          passion: baseStat(3),
          communication: baseStat(4),
        }
      });
      setIsCalculating(false);
    }, 1500);
  };

  const handleReset = () => {
    setResult(null);
    setName1("");
    setName2("");
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 to-background -z-10" />
      
      <div className="max-w-xl w-full space-y-8 z-10 py-12">
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2"
          >
            <Heart className="w-8 h-8 text-primary fill-primary" />
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Dating Calculator – How Many People Fit Your Type?
          </h1>
          <p className="text-lg text-muted-foreground">
            Enter your names to discover your cosmic compatibility score.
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
              className="space-y-6"
            >
              <Card className="border-primary/20 shadow-xl shadow-primary/5 bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        Your Name
                      </label>
                      <Input
                        value={name1}
                        onChange={(e) => setName1(e.target.value)}
                        placeholder="e.g. Romeo"
                        className="h-12 text-lg"
                        required
                      />
                    </div>
                    
                    <div className="flex justify-center -my-2 relative z-10">
                      <div className="bg-background p-2 rounded-full border border-border shadow-sm">
                        <Heart className="w-5 h-5 text-primary" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        Their Name
                      </label>
                      <Input
                        value={name2}
                        onChange={(e) => setName2(e.target.value)}
                        placeholder="e.g. Juliet"
                        className="h-12 text-lg"
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-lg h-14 rounded-xl shadow-md group"
                    disabled={!name1.trim() || !name2.trim()}
                  >
                    Calculate Love Score
                    <Sparkles className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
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
              <div className="relative">
                <motion.div
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                />
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                >
                  <Heart className="w-24 h-24 text-primary fill-primary drop-shadow-lg" />
                </motion.div>
              </div>
              <p className="text-xl font-serif text-primary animate-pulse">Consulting the stars...</p>
            </motion.div>
          )}

          {result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="overflow-hidden border-primary/20 shadow-2xl shadow-primary/10">
                <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 p-8 text-center relative overflow-hidden">
                  {result.score >= 80 && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmNDNmNWUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMjAgMjF2LTIiPjwvcGF0aD48cGF0aCBkPSJNMjIgMTloLTIiPjwvcGF0aD48cGF0aCBkPSJNMTYgNnYtMiI+PC9wYXRoPjxwYXRoIGQ9Ik0xOCA0aC0yIj48L3BhdGg+PHBhdGggZD0iTTggMThWMTAuNWwyLjUtMi41IDMgMyA2LTYiPjwvcGF0aD48L3N2Zz4=')] opacity-10 animate-pulse"
                    />
                  )}
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <h2 className="text-2xl font-serif mb-2">
                      <span className="font-semibold text-primary">{name1}</span>
                      <span className="mx-3 text-muted-foreground">&</span>
                      <span className="font-semibold text-primary">{name2}</span>
                    </h2>
                    
                    <div className="relative my-6">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                        className="w-40 h-40 rounded-full bg-background flex items-center justify-center shadow-xl border-4 border-primary/20 relative"
                      >
                        <svg className="absolute inset-0 w-full h-full -rotate-90">
                          <circle
                            cx="76"
                            cy="76"
                            r="70"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="8"
                            className="text-muted/30"
                          />
                          <motion.circle
                            cx="76"
                            cy="76"
                            r="70"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="8"
                            strokeLinecap="round"
                            className="text-primary"
                            initial={{ strokeDasharray: "440", strokeDashoffset: "440" }}
                            animate={{ strokeDashoffset: 440 - (440 * result.score) / 100 }}
                            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                          />
                        </svg>
                        <div className="text-center">
                          <span className="text-5xl font-bold text-foreground">{result.score}%</span>
                        </div>
                      </motion.div>
                      
                      {result.score >= 80 && (
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 1 }}
                          className="absolute -right-4 -top-4 bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center shadow-lg rotate-12"
                        >
                          <Sparkles className="w-6 h-6" />
                        </motion.div>
                      )}
                    </div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <h3 className="text-xl font-bold mb-1">{getScoreMessage(result.score).title}</h3>
                      <p className="text-muted-foreground">{getScoreMessage(result.score).text}</p>
                    </motion.div>
                  </div>
                </div>
                
                <CardContent className="p-6 md:p-8">
                  <h4 className="font-serif text-lg font-semibold mb-6 flex items-center gap-2">
                    <Stars className="w-5 h-5 text-accent" />
                    Compatibility Breakdown
                  </h4>
                  
                  <div className="space-y-6">
                    {[
                      { label: "Chemistry", value: result.stats.chemistry },
                      { label: "Trust", value: result.stats.trust },
                      { label: "Passion", value: result.stats.passion },
                      { label: "Communication", value: result.stats.communication },
                    ].map((stat, i) => (
                      <div key={stat.label} className="space-y-2">
                        <div className="flex justify-between text-sm font-medium">
                          <span>{stat.label}</span>
                          <span className="text-muted-foreground">{stat.value}%</span>
                        </div>
                        <Progress value={stat.value} className="h-2" />
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 flex gap-4">
                    <Button variant="outline" className="flex-1" onClick={handleReset}>
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                    <Button className="flex-1">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}