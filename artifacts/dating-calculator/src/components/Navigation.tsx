import { Link, useLocation } from "wouter";
import { Heart, CalendarHeart, Gift, Stars, ClipboardList, Moon, Sun, Menu, Target } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export default function Navigation() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "Find My Match", icon: Target },
    { href: "/love-calculator", label: "Love Calculator", icon: Heart },
    { href: "/birthday-compatibility", label: "Birthday Match", icon: CalendarHeart },
    { href: "/anniversary-tracker", label: "Anniversary", icon: Gift },
    { href: "/zodiac-compatibility", label: "Zodiac", icon: Stars },
    { href: "/love-language-quiz", label: "Love Language", icon: ClipboardList },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
            <Heart className="w-5 h-5 text-primary fill-primary" />
          </div>
          <span style={{ fontFamily: "'Pacifico', cursive", fontSize: "1.25rem", letterSpacing: "-0.01em" }}>
            <span className="text-foreground">Calculator</span><span className="text-primary">.Dating</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={`gap-2 ${isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}
                  data-testid={`button-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Button>
              </Link>
            );
          })}
          
          <div className="h-6 w-px bg-border mx-2" />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-muted-foreground"
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-muted-foreground"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col gap-6 mt-6">
                <Link href="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-primary fill-primary" />
                  <span style={{ fontFamily: "'Pacifico', cursive", fontSize: "1.25rem", letterSpacing: "-0.01em" }}>
            <span className="text-foreground">Calculator</span><span className="text-primary">.Dating</span>
          </span>
                </Link>
                <div className="flex flex-col gap-2">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location === link.href;
                    return (
                      <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                        <Button
                          variant={isActive ? "secondary" : "ghost"}
                          className={`w-full justify-start gap-3 ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}
                        >
                          <Icon className="w-4 h-4" />
                          {link.label}
                        </Button>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}