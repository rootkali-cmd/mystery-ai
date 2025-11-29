import { Link } from "wouter";
import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Ghost, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <FogBackground />
      <Navigation />
      
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            className="inline-flex items-center justify-center w-24 h-24 rounded-full mb-8"
            style={{
              background: "linear-gradient(135deg, rgba(139, 0, 0, 0.2) 0%, rgba(30, 58, 95, 0.2) 100%)",
              border: "1px solid rgba(139, 0, 0, 0.3)",
            }}
            animate={{
              boxShadow: [
                "0 0 20px rgba(139, 0, 0, 0.2)",
                "0 0 50px rgba(139, 0, 0, 0.4)",
                "0 0 20px rgba(139, 0, 0, 0.2)",
              ],
              y: [0, -10, 0],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Ghost className="w-12 h-12 text-white" />
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl font-bold text-white mb-4 flicker"
            style={{ textShadow: "0 0 40px rgba(139, 0, 0, 0.5)" }}
            data-testid="text-404-title"
          >
            ٤٠٤
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-8 arabic-leading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            الصفحة التي تبحث عنها قد اختفت في الظلام...
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Link href="/">
              <Button
                size="lg"
                data-testid="button-back-home"
                className="px-8 py-6 text-lg font-medium gap-2"
                style={{
                  background: "linear-gradient(135deg, hsl(0 75% 25%) 0%, hsl(0 60% 18%) 100%)",
                  border: "1px solid rgba(139, 0, 0, 0.4)",
                }}
              >
                <Home className="w-5 h-5" />
                <span>العودة للبوابة</span>
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating whisper */}
        <motion.p
          className="absolute bottom-10 text-muted-foreground text-sm"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          بعض البوابات تظل مغلقة للأبد...
        </motion.p>
      </main>
    </div>
  );
}
