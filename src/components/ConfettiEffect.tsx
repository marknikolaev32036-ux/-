import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface ConfettiParticle {
  id: number;
  color: string;
  size: number;
  aspectRatio: number;
  borderRadius: string;
  rotateFrom: number;
  rotateTo: number;
  scaleFrom: number;
  scaleTo: number;
  duration: number;
  delay: number;
  randomXStart: number;
  randomXEnd: number;
}

const COLORS = [
  "#FF5E4D", // TaoFeiFei main brand red-orange
  "#FF7F6B", // coral
  "#FFD700", // gold
  "#34D399", // emerald
  "#38BDF8", // sky blue
  "#A78BFA", // lavender purple
  "#F472B6", // bright pink
  "#FB923C", // warm orange
];

export default function ConfettiEffect() {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    const generated: ConfettiParticle[] = [];
    const count = 100; // Optimal particle count for spectacular fountain visual

    for (let i = 0; i < count; i++) {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const size = 6 + Math.random() * 8; // Size between 6px and 14px
      
      // Determine shape: rectangle/ribbon, square, or circle
      const shapeRand = Math.random();
      let aspectRatio = 1;
      let borderRadius = "0px";
      if (shapeRand < 0.4) {
        // Long ribbon
        aspectRatio = 2 + Math.random() * 2.5;
        borderRadius = "1px";
      } else if (shapeRand < 0.7) {
        // Circle dot
        borderRadius = "9999px";
      } else {
        // Square
        borderRadius = "0px";
      }

      // Compute randomized fountain X-offsets to look like dynamic spraying
      // Concentrated near the center at the start, spreading wide at the end
      const randomXStart = Math.random() * 80 - 40; // Starts with small central dispersion
      const randomXEnd = randomXStart + (Math.random() * 600 - 300); // Spreads widely to the sides

      generated.push({
        id: i,
        color,
        size,
        aspectRatio,
        borderRadius,
        rotateFrom: Math.random() * 360,
        rotateTo: Math.random() * 1440 - 720,
        scaleFrom: 0.4 + Math.random() * 0.3,
        scaleTo: 0.8 + Math.random() * 0.6,
        duration: 1.5 + Math.random() * 1.5, // 1.5s to 3s flight time
        delay: Math.random() * 0.5, // staggered burst delay
        randomXStart,
        randomXEnd,
      });
    }

    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[250] rounded-3xl">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: `${p.size * p.aspectRatio}px`,
            borderRadius: p.borderRadius,
            left: "50%",
            bottom: "0px",
            transformOrigin: "center center",
          }}
          initial={{
            y: 50, // Initial position at bottom (as requested)
            x: p.randomXStart, // Random X start
            rotate: p.rotateFrom,
            scale: p.scaleFrom,
            opacity: 1,
          }}
          animate={{
            y: -200, // Destination at top (as requested)
            x: p.randomXEnd, // Random X offset at end
            rotate: p.rotateTo,
            scale: p.scaleTo,
            opacity: [1, 1, 0.8, 0], // fades out beautifully towards the top
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
