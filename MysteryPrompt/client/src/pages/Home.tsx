import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Navigation } from "@/components/Navigation";
import { QuestionDisplay } from "@/components/QuestionDisplay";
import { apiRequest } from "@/lib/queryClient";
import type { GenerateQuestionResponse } from "@shared/schema";

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState<string | null>(null);

  const generateMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/questions/generate");
      return await response.json() as GenerateQuestionResponse;
    },
    onSuccess: (data) => {
      setCurrentQuestion(data.question);
    },
    onError: () => {
      setCurrentQuestion("حدث خطأ في توليد السؤال... حاول مرة أخرى");
    },
  });

  const handleGenerate = useCallback(() => {
    generateMutation.mutate();
  }, [generateMutation]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FogBackground />
      <Navigation />
      
      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <QuestionDisplay
            question={currentQuestion}
            isLoading={generateMutation.isPending}
            onGenerateNew={handleGenerate}
          />
        </motion.div>

        {/* Decorative floating elements */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <motion.p
            className="text-muted-foreground text-sm text-center"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity }}
            data-testid="text-footer-hint"
          >
            كل سؤال يفتح بوابة لعالم مجهول...
          </motion.p>
        </motion.div>
      </main>
    </div>
  );
}
