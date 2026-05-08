import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/useSEO";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, Heart, ArrowRight, Share2, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const QUESTIONS = [
  {
    text: "I feel most loved when my partner...",
    options: [
      { text: "Tells me how much they appreciate me", type: "words" },
      { text: "Helps me with my chores or errands", type: "acts" },
      { text: "Surprises me with a thoughtful little gift", type: "gifts" },
      { text: "Spends uninterrupted time just talking with me", type: "time" },
      { text: "Holds my hand or gives me a long hug", type: "touch" }
    ]
  },
  {
    text: "It means the world to me when...",
    options: [
      { text: "I receive an unexpected sweet text message", type: "words" },
      { text: "My partner makes me coffee or breakfast", type: "acts" },
      { text: "They bring me back something from their trip", type: "gifts" },
      { text: "We go on a date with no phones allowed", type: "time" },
      { text: "We cuddle on the couch watching a movie", type: "touch" }
    ]
  },
  {
    text: "When I've had a hard day, I want my partner to...",
    options: [
      { text: "Tell me I'm doing a great job", type: "words" },
      { text: "Take care of dinner so I can rest", type: "acts" },
      { text: "Bring me my favorite snack", type: "gifts" },
      { text: "Just sit with me and listen", type: "time" },
      { text: "Give me a back rub", type: "touch" }
    ]
  },
  {
    text: "The best way to show you care is to...",
    options: [
      { text: "Leave me a handwritten note", type: "words" },
      { text: "Fix something that's been broken", type: "acts" },
      { text: "Buy me flowers or something special", type: "gifts" },
      { text: "Plan a weekend getaway for just us", type: "time" },
      { text: "Kiss me randomly throughout the day", type: "touch" }
    ]
  },
  {
    text: "I feel disconnected when my partner...",
    options: [
      { text: "Criticizes me or uses harsh words", type: "words" },
      { text: "Breaks their promises to help out", type: "acts" },
      { text: "Forgets an important anniversary or birthday", type: "gifts" },
      { text: "Is distracted while I'm talking", type: "time" },
      { text: "Rejects my physical affection", type: "touch" }
    ]
  }
];

const RESULTS = {
  words: { title: "Words of Affirmation", desc: "You value verbal acknowledgments of affection, including frequent 'I love yous', compliments, words of appreciation, and verbal encouragement. Written notes and texts also mean the world to you." },
  acts: { title: "Acts of Service", desc: "For you, actions speak louder than words. You feel most loved when your partner does things to ease your responsibilities. Chores, errands, and helpful gestures are expressions of love." },
  gifts: { title: "Receiving Gifts", desc: "You thrive on the love, thoughtfulness, and effort behind a gift. It's not about the monetary value, but the fact that your partner was thinking of you and took the time to get something special." },
  time: { title: "Quality Time", desc: "You value undivided attention above all else. Being together with no distractions, engaging in deep conversations, and sharing activities make you feel truly seen and loved." },
  touch: { title: "Physical Touch", desc: "Physical presence and accessibility are crucial to you. Hugs, holding hands, kisses, and cuddling are your primary emotional currency and make you feel secure in the relationship." }
};

export default function LoveLanguageQuiz() {
  useSEO({
    title: "Love Language Quiz — Discover Your Love Language in 15 Questions | Calculator.Dating",
    description: "Take our free 15-question love language quiz. Find out if your love language is Words of Affirmation, Acts of Service, Gifts, Quality Time, or Physical Touch. Instant results!",
    keywords: "love language quiz, what is my love language, love language test, 5 love languages, love language calculator, words of affirmation, physical touch, quality time, acts of service, receiving gifts, love language for couples",
    canonical: "https://calculator.dating/love-language-quiz",
    ogTitle: "Love Language Quiz — Discover Your Love Language",
    ogDescription: "15 questions to reveal your primary love language. Are you Words of Affirmation, Physical Touch, Quality Time, Acts of Service, or Gifts? Find out free!",
  });

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({ words: 0, acts: 0, gifts: 0, time: 0, touch: 0 });
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (type: string) => {
    const newScores = { ...scores, [type]: scores[type] + 1 };
    setScores(newScores);

    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // Calculate winner
      const winner = Object.keys(newScores).reduce((a, b) => newScores[a] > newScores[b] ? a : b);
      setResult(winner);
    }
  };

  const handleReset = () => {
    setStarted(false);
    setCurrentQ(0);
    setScores({ words: 0, acts: 0, gifts: 0, time: 0, touch: 0 });
    setResult(null);
  };

  return (
    <div className="min-h-[calc(100vh-4rem-100px)] flex flex-col items-center justify-center p-4 py-12">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/50 to-background -z-10" />
      
      <div className="max-w-2xl w-full z-10">
        {!started ? (
          <div className="text-center space-y-8 py-12">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-2"
            >
              <ClipboardList className="w-12 h-12 text-primary" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Love Language Quiz
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Discover how you give and receive love. Understanding your love language can transform your relationships.
            </p>
            <Button size="lg" className="h-14 px-8 text-lg rounded-full" onClick={() => setStarted(true)}>
              Start the Quiz <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        ) : !result ? (
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-muted-foreground">
                <span>Question {currentQ + 1} of {QUESTIONS.length}</span>
                <span>{Math.round(((currentQ) / QUESTIONS.length) * 100)}%</span>
              </div>
              <Progress value={((currentQ) / QUESTIONS.length) * 100} className="h-2" />
            </div>

            <Card className="border-primary/20 shadow-xl bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6 md:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQ}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-serif font-semibold mb-8 text-center leading-snug">
                      {QUESTIONS[currentQ].text}
                    </h2>
                    <div className="space-y-3">
                      {QUESTIONS[currentQ].options.map((opt, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          className="w-full justify-start h-auto py-4 px-6 text-left whitespace-normal hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-all text-base"
                          onClick={() => handleAnswer(opt.type)}
                        >
                          {opt.text}
                        </Button>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <Card className="overflow-hidden border-primary/20 shadow-2xl">
              <div className="bg-primary p-8 text-center text-primary-foreground relative overflow-hidden">
                <div className="relative z-10 flex flex-col items-center">
                  <div className="bg-background/20 p-4 rounded-full mb-6 backdrop-blur-sm">
                    <Heart className="w-10 h-10 fill-current" />
                  </div>
                  <h2 className="text-sm font-medium uppercase tracking-widest mb-2 opacity-90">Your Primary Love Language</h2>
                  <h3 className="text-4xl font-serif font-bold">{RESULTS[result as keyof typeof RESULTS].title}</h3>
                </div>
              </div>
              <CardContent className="p-8 space-y-8 text-center">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {RESULTS[result as keyof typeof RESULTS].desc}
                </p>

                <div className="pt-8 border-t space-y-4">
                  <p className="font-serif font-medium text-lg">Your Full Breakdown</p>
                  <div className="space-y-4 max-w-sm mx-auto text-left">
                    {Object.entries(scores)
                      .sort((a, b) => b[1] - a[1])
                      .map(([key, val]) => (
                        <div key={key} className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="font-medium">{RESULTS[key as keyof typeof RESULTS].title}</span>
                            <span className="text-muted-foreground">{Math.round((val / QUESTIONS.length) * 100)}%</span>
                          </div>
                          <Progress value={(val / QUESTIONS.length) * 100} className="h-1.5" />
                        </div>
                      ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-4 justify-center">
                  <Button variant="outline" onClick={handleReset}>
                    <RefreshCcw className="w-4 h-4 mr-2" /> Retake Quiz
                  </Button>
                  <Button>
                    <Share2 className="w-4 h-4 mr-2" /> Share Result
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}