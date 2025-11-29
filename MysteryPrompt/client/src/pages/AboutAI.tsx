import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Brain, Zap, Eye, Sparkles } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "الذكاء الاصطناعي المتقدم",
    description: "نستخدم أحدث نماذج الذكاء الاصطناعي لتوليد أسئلة فريدة ومثيرة للتفكير. كل سؤال يُنشأ بعناية ليثير مشاعر الغموض والتساؤل العميق.",
  },
  {
    icon: Zap,
    title: "توليد فوري",
    description: "تُولّد الأسئلة في لحظات معدودة. يعالج النموذج آلاف السيناريوهات المرعبة ويختار الأكثر إثارة للقلق والتفكير.",
  },
  {
    icon: Eye,
    title: "رؤية عميقة",
    description: "تستكشف الأسئلة المولدة أعماق الوعي البشري، وتتناول مواضيع وجودية وفلسفية قد لا تخطر على بال أحد.",
  },
  {
    icon: Sparkles,
    title: "إبداع لا محدود",
    description: "لا يتكرر سؤالان متشابهان. كل توليد يأتي بسؤال جديد وفريد من نوعه، مستوحى من أعماق الخيال المظلم.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "الإلهام",
    description: "يستلهم النظام من آلاف القصص المرعبة والسيناريوهات الغريبة",
  },
  {
    step: 2,
    title: "المعالجة",
    description: "يحلل الذكاء الاصطناعي السياق ويولد سؤالاً مناسباً",
  },
  {
    step: 3,
    title: "التنقيح",
    description: "يُصقل السؤال ليكون مثيراً للتفكير ومرعباً بشكل أنيق",
  },
  {
    step: 4,
    title: "التقديم",
    description: "يُعرض السؤال مع تأثيرات بصرية تعزز الشعور بالغموض",
  },
];

export default function AboutAI() {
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
            className="text-center mb-16"
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(139, 0, 0, 0.2) 0%, rgba(30, 58, 95, 0.2) 100%)",
                border: "1px solid rgba(139, 0, 0, 0.3)",
              }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(139, 0, 0, 0.2)",
                  "0 0 40px rgba(139, 0, 0, 0.3)",
                  "0 0 20px rgba(139, 0, 0, 0.2)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Brain className="w-10 h-10 text-white" />
            </motion.div>
            
            <h1 
              className="text-4xl md:text-5xl font-bold text-white mb-4 flicker"
              style={{ textShadow: "0 0 30px rgba(139, 0, 0, 0.3)" }}
              data-testid="text-about-title"
            >
              حول الذكاء الاصطناعي
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto arabic-leading">
              اكتشف كيف يعمل النظام الذي يولد أسئلة تفتح بوابات الخيال المظلم
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid md:grid-cols-2 gap-6 mb-16"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                >
                  <Card 
                    className="p-6 h-full cinematic-hover"
                    style={{
                      background: "rgba(0, 0, 0, 0.5)",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                    }}
                    data-testid={`card-feature-${index}`}
                  >
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                      style={{
                        background: "linear-gradient(135deg, rgba(139, 0, 0, 0.2) 0%, transparent 100%)",
                        border: "1px solid rgba(139, 0, 0, 0.2)",
                      }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground arabic-leading">{feature.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Process Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <h2 
              className="text-3xl font-bold text-white text-center mb-10"
              style={{ textShadow: "0 0 20px rgba(139, 0, 0, 0.2)" }}
            >
              كيف تُولّد الأسئلة؟
            </h2>

            <div className="relative">
              {/* Connection line */}
              <div 
                className="absolute top-0 bottom-0 right-6 w-px hidden md:block"
                style={{
                  background: "linear-gradient(180deg, transparent 0%, rgba(139, 0, 0, 0.3) 20%, rgba(139, 0, 0, 0.3) 80%, transparent 100%)",
                }}
              />

              <div className="space-y-6">
                {processSteps.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.15, duration: 0.5 }}
                    className="flex gap-4 items-start"
                    data-testid={`step-${item.step}`}
                  >
                    <div 
                      className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center relative z-10"
                      style={{
                        background: "linear-gradient(135deg, hsl(0 75% 25%) 0%, hsl(0 60% 15%) 100%)",
                        boxShadow: "0 0 20px rgba(139, 0, 0, 0.3)",
                      }}
                    >
                      <span className="text-white font-bold">{item.step}</span>
                    </div>
                    <div className="pt-2">
                      <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-muted-foreground arabic-leading">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quote Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="mt-16 text-center"
          >
            <div 
              className="inline-block p-8 rounded-lg"
              style={{
                background: "rgba(139, 0, 0, 0.05)",
                border: "1px solid rgba(139, 0, 0, 0.15)",
              }}
            >
              <p 
                className="text-xl text-white italic arabic-leading"
                style={{ textShadow: "0 0 15px rgba(139, 0, 0, 0.2)" }}
              >
                "السؤال الحقيقي ليس ما تعرفه... بل ما أنت مستعد لمواجهته"
              </p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
