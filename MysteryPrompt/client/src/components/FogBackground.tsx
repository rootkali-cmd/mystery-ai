import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface FloatingShadow {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: "red" | "blue";
}

export function FogBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  const [shadows, setShadows] = useState<FloatingShadow[]>([]);

  useEffect(() => {
    const generatedShadows: FloatingShadow[] = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 150 + Math.random() * 250,
      duration: 12 + Math.random() * 10,
      delay: Math.random() * 5,
      color: Math.random() > 0.5 ? "red" : "blue",
    }));
    setShadows(generatedShadows);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    setMousePosition({ x, y });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const parallaxX = (mousePosition.x - 0.5) * 20;
  const parallaxY = (mousePosition.y - 0.5) * 20;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* Base gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, hsl(0 0% 2%) 0%, hsl(0 0% 0%) 100%)",
        }}
      />

      {/* Floating shadows with parallax */}
      {shadows.map((shadow) => (
        <motion.div
          key={shadow.id}
          className="absolute rounded-full"
          style={{
            left: `${shadow.x}%`,
            top: `${shadow.y}%`,
            width: shadow.size,
            height: shadow.size,
            background: shadow.color === "red" 
              ? "radial-gradient(circle, rgba(139, 0, 0, 0.06) 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(30, 58, 95, 0.06) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0],
            scale: [1, 1.1, 0.9, 1],
            opacity: [0.4, 0.6, 0.3, 0.4],
          }}
          transition={{
            duration: shadow.duration,
            delay: shadow.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Fog layer with parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at ${20 + parallaxX * 0.5}% ${30 + parallaxY * 0.5}%, rgba(255, 255, 255, 0.02) 0%, transparent 50%),
            radial-gradient(ellipse at ${80 - parallaxX * 0.5}% ${70 - parallaxY * 0.5}%, rgba(255, 255, 255, 0.015) 0%, transparent 50%),
            radial-gradient(ellipse at ${50 + parallaxX * 0.3}% ${50 + parallaxY * 0.3}%, rgba(139, 0, 0, 0.02) 0%, transparent 60%)
          `,
        }}
        animate={{
          opacity: [0.6, 0.8, 0.5, 0.7, 0.6],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Red glow in center */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, rgba(139, 0, 0, 0.08) 0%, transparent 50%)",
          transform: `translate(${parallaxX}px, ${parallaxY}px)`,
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Vignette effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0, 0, 0, 0.7) 100%)",
        }}
      />

      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
