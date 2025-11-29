import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Skull, Eye } from "lucide-react";
import type { Question } from "@shared/schema";

const sampleQuestions = [
  {
    id: "1",
    text: "ماذا لو كان رمز العين المحاطة بالمثلث على الدولار يراقب كل معاملاتك المالية؟",
    category: "masonic",
    views: 3247,
    isScary: true,
  },
  {
    id: "2",
    text: "ماذا لو كانت الأهرامات مجرد بوابات بناها البناؤون الأحرار للاتصال بكائنات من عوالم أخرى؟",
    category: "masonic",
    views: 2983,
    isScary: true,
  },
  {
    id: "3",
    text: "ماذا لو كان هناك 33 درجة من المعرفة السرية وأنت عالق في الجهل التام؟",
    category: "masonic",
    views: 2520,
    isScary: true,
  },
  {
    id: "4",
    text: "ماذا لو كان كل قادة العالم يجتمعون سراً في معابد تحت الأرض لرسم مصيرك؟",
    category: "conspiracy",
    views: 4876,
    isScary: true,
  },
  {
    id: "5",
    text: "ماذا لو كانت المصافحة السرية بين الغرباء تفتح أبواباً لعوالم خفية لا تعرف عنها شيئاً؟",
    category: "masonic",
    views: 2103,
    isScary: true,
  },
  {
    id: "6",
    text: "ماذا لو كان النظام العالمي الجديد قد بدأ منذ قرون وأنت مجرد بيدق في لعبتهم؟",
    category: "conspiracy",
    views: 3654,
    isScary: true,
  },
  {
    id: "7",
    text: "ماذا لو كانت العين التي تراها في كل مكان ليست رمزاً... بل كائن حقيقي يتابعك؟",
    category: "masonic",
    views: 5891,
    isScary: true,
  },
  {
    id: "8",
    text: "ماذا لو كان اسمك مكتوباً في سجل سري منذ ولادتك وقد حددوا مسار حياتك بالكامل؟",
    category: "conspiracy",
    views: 3432,
    isScary: true,
  },
];

function QuestionCard({ question, index }: { question: typeof sampleQuestions[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
    >
      <Card
        className="p-6 h-full group cinematic-hover"
        style={{
          background: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255, 255, 255, 0.05)",
        }}
        data-testid={`card-question-${question.id}`}
      >
        <div className="flex items-start gap-4">
          <div 
            className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 group-hover:scale-110"
            style={{
              background: "linear-gradient(135deg, rgba(139, 0, 0, 0.3) 0%, rgba(139, 0, 0, 0.1) 100%)",
              border: "1px solid rgba(139, 0, 0, 0.3)",
              boxShadow: "0 0 15px rgba(139, 0, 0, 0.2)",
            }}
          >
            <Skull className="w-5 h-5 text-red-400" />
          </div>
          <div className="flex-1">
            <p 
              className="text-lg text-white font-medium arabic-leading mb-3 leading-relaxed"
              style={{ textShadow: "0 0 10px rgba(139, 0, 0, 0.1)" }}
            >
              {question.text}
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{question.views.toLocaleString("ar-SA")}</span>
              </div>
              <span 
                className="px-2 py-0.5 rounded text-xs"
                style={{
                  background: "rgba(139, 0, 0, 0.15)",
                  border: "1px solid rgba(139, 0, 0, 0.2)",
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                {question.category === "horror" && "رعب"}
                {question.category === "mystery" && "غموض"}
                {question.category === "scifi" && "خيال علمي"}
                {question.category === "philosophy" && "فلسفة"}
                {question.category === "masonic" && "ماسونية"}
                {question.category === "conspiracy" && "مؤامرة"}
                {question.category === "generated" && "مولّد"}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {[1, 2, 3, 4].map((i) => (
        <Card
          key={i}
          className="p-6"
          style={{
            background: "rgba(0, 0, 0, 0.5)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <div className="flex items-start gap-4">
            <Skeleton className="w-10 h-10 rounded-lg" />
            <div className="flex-1 space-y-3">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-1/4" />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function ScariestQuestions() {
  const { data: questions, isLoading } = useQuery<Question[]>({
    queryKey: ["/api/questions/scariest"],
  });

  const displayQuestions = questions?.length ? questions : sampleQuestions;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FogBackground />
      <Navigation />
      
      <main className="relative z-10 pt-28 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(139, 0, 0, 0.3) 0%, rgba(60, 0, 0, 0.3) 100%)",
                border: "1px solid rgba(139, 0, 0, 0.4)",
              }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(139, 0, 0, 0.3)",
                  "0 0 50px rgba(139, 0, 0, 0.5)",
                  "0 0 20px rgba(139, 0, 0, 0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Skull className="w-10 h-10 text-red-400" />
            </motion.div>
            
            <h1 
              className="text-4xl md:text-5xl font-bold text-white mb-4 flicker"
              style={{ textShadow: "0 0 30px rgba(139, 0, 0, 0.4)" }}
              data-testid="text-scariest-title"
            >
              أكثر الأسئلة رُعبًا
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto arabic-leading">
              مجموعة من أغرب وأكثر الأسئلة إثارة للقلق التي ولّدها الذكاء الاصطناعي
            </p>
          </motion.div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex justify-center gap-8 mb-10"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{displayQuestions.length}</div>
              <div className="text-sm text-muted-foreground">سؤال مرعب</div>
            </div>
            <div 
              className="w-px"
              style={{ background: "rgba(255, 255, 255, 0.1)" }}
            />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">
                {displayQuestions.reduce((acc, q) => acc + q.views, 0).toLocaleString("ar-SA")}
              </div>
              <div className="text-sm text-muted-foreground">مشاهدة</div>
            </div>
          </motion.div>

          {/* Questions Grid */}
          {isLoading ? (
            <LoadingSkeleton />
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {displayQuestions.map((question, index) => (
                <QuestionCard 
                  key={question.id} 
                  question={question} 
                  index={index} 
                />
              ))}
            </div>
          )}

          {/* Footer note */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-center text-muted-foreground text-sm mt-12"
          >
            يتم تحديث هذه القائمة تلقائياً بأكثر الأسئلة رعباً
          </motion.p>
        </div>
      </main>
    </div>
  );
}
