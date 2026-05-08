import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export default function HeartParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate random particles
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100 + 100, // Start below screen
          size: Math.random() * 15 + 10,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 10,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-primary/10"
          initial={{ 
            x: `${particle.x}vw`, 
            y: "110vh",
            rotate: 0,
            opacity: 0
          }}
          animate={{ 
            y: "-10vh",
            rotate: 360,
            opacity: [0, 0.5, 0.5, 0]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <Heart size={particle.size} className="fill-primary/20" />
        </motion.div>
      ))}
    </div>
  );
}