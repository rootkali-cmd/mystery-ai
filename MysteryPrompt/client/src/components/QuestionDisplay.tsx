import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuestionDisplayProps {
  question: string | null;
  isLoading: boolean;
  onGenerateNew: () => void;
  showInitial?: boolean;
}

export function QuestionDisplay({ 
  question, 
  isLoading, 
  onGenerateNew,
  showInitial = true 
}: QuestionDisplayProps) {
  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        {!question && showInitial ? (
          <motion.div
            key="initial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 arabic-leading"
              style={{
                textShadow: "0 0 30px rgba(139, 0, 0, 0.4), 0 0 60px rgba(139, 0, 0, 0.2)",
              }}
              data-text="اضغط لتوليد سؤال غامض..."
            >
              <span className="flicker">اضغط لتوليد سؤال غامض...</span>
            </motion.h1>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <Button
                onClick={onGenerateNew}
                disabled={isLoading}
                size="lg"
                data-testid="button-generate-question"
                className="relative px-12 py-8 text-xl font-bold rounded-lg transition-all duration-500 animate-pulse-glow"
                style={{
                  background: "linear-gradient(135deg, hsl(0 75% 25%) 0%, hsl(0 60% 18%) 100%)",
                  border: "1px solid rgba(139, 0, 0, 0.5)",
                }}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="w-6 h-6" />
                  </motion.div>
                ) : (
                  "توليد سؤال"
                )}
              </Button>
            </motion.div>
          </motion.div>
        ) : question ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            {/* Question card with glowing border */}
            <motion.div
              className="relative p-8 md:p-12 rounded-lg mb-8"
              style={{
                background: "rgba(0, 0, 0, 0.7)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(139, 0, 0, 0.3)",
                boxShadow: "0 0 40px rgba(139, 0, 0, 0.15), inset 0 0 60px rgba(0, 0, 0, 0.5)",
              }}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Glitch effect on the question */}
              <motion.p
                className="text-2xl md:text-3xl lg:text-4xl font-bold text-white arabic-leading relative"
                style={{
                  textShadow: "0 0 20px rgba(139, 0, 0, 0.3)",
                }}
                initial={{ x: -3 }}
                animate={{ x: [0, -2, 2, -1, 0] }}
                transition={{ duration: 0.3, delay: 0.2 }}
                data-testid="text-generated-question"
              >
                {question}
              </motion.p>

              {/* Decorative corner elements */}
              <div 
                className="absolute top-0 right-0 w-8 h-8"
                style={{
                  borderTop: "2px solid rgba(139, 0, 0, 0.5)",
                  borderRight: "2px solid rgba(139, 0, 0, 0.5)",
                }}
              />
              <div 
                className="absolute bottom-0 left-0 w-8 h-8"
                style={{
                  borderBottom: "2px solid rgba(139, 0, 0, 0.5)",
                  borderLeft: "2px solid rgba(139, 0, 0, 0.5)",
                }}
              />
            </motion.div>

            {/* Generate another button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <Button
                onClick={onGenerateNew}
                disabled={isLoading}
                variant="outline"
                size="lg"
                data-testid="button-generate-another"
                className="px-8 py-6 text-lg font-medium rounded-lg transition-all duration-300 gap-2"
                style={{
                  background: "rgba(0, 0, 0, 0.5)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "rgba(255, 255, 255, 0.8)",
                }}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    <span>توليد سؤال آخر</span>
                  </>
                )}
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
