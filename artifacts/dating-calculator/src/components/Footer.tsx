import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8 mt-auto z-10 relative">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-primary fill-primary" />
          <span style={{ fontFamily: "'Pacifico', cursive", fontSize: "1.2rem" }}>
            <span className="text-foreground">Calculator</span><span className="text-primary">.Dating</span>
          </span>
        </div>
        <p className="text-muted-foreground text-sm text-center max-w-md">
          Discover the magic of love with our fun, beautiful, and romantic relationship tools. Share your results with your loved ones!
        </p>
        <div className="text-xs text-muted-foreground/60 mt-4">
          © {new Date().getFullYear()} Dating Calculator. All rights reserved. For entertainment purposes only.
        </div>
      </div>
    </footer>
  );
}