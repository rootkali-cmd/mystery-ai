import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import OpenAI from "openai";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
// Initialize OpenAI only if API key is available
let openai: OpenAI | null = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

// Fallback questions in case OpenAI is not available - Masonic/Secret Society themed
const fallbackQuestions = [
  "ماذا لو كان رمز العين المحاطة بالمثلث يراقبك فعلاً من كل دولار تلمسه؟",
  "ماذا لو كانت الأهرامات مجرد بوابات بناها البناؤون الأحرار للاتصال بكائنات أخرى؟",
  "ماذا لو كان كل قادة العالم يجتمعون سراً في معابد تحت الأرض؟",
  "ماذا لو كانت الأرقام 3 و 7 و 13 رموزاً لطقوس قديمة تتحكم في مصيرك؟",
  "ماذا لو كانت المصافحة السرية بين الغرباء تفتح أبواباً لعوالم خفية؟",
  "ماذا لو كان هناك 33 درجة من المعرفة وأنت عالق في الدرجة الأولى؟",
  "ماذا لو كانت الكاتدرائيات القديمة مبنية وفق هندسة سرية تتحكم في عقلك؟",
  "ماذا لو كان النظام العالمي الجديد قد بدأ منذ قرون وأنت مجرد بيدق؟",
  "ماذا لو كانت العين التي تراها في كل مكان ليست رمزاً بل كائن حقيقي؟",
  "ماذا لو كان الإنترنت اختُرع ليجمع كل أسرارك لصالح المحفل الأكبر؟",
  "ماذا لو كانت الطقوس التي تراها في الأفلام حقيقية ويمارسونها في الظلام؟",
  "ماذا لو كان اسمك مكتوباً في سجل سري منذ ولادتك؟",
  "ماذا لو كانت العملات الورقية تحمل رسائل مشفرة لا يفهمها إلا المنتمون؟",
  "ماذا لو كان المثلث والعين يظهران في أحلامك لأنهم يستدعونك؟",
  "ماذا لو كانت الجمعيات السرية تختار من سيحكم العالم قبل أن يولد؟",
  "ماذا لو كان البناء الحر الذي مر بجوارك اليوم يعرف عنك أكثر مما تعرف عن نفسك؟",
  "ماذا لو كانت المكتبات القديمة تخفي كتباً محرمة تكشف حقيقة السيطرة؟",
  "ماذا لو كان كل حادث تاريخي كبير مخططاً له منذ قرون في محافل سرية؟",
];

async function generateQuestionWithAI(): Promise<string> {
  try {
    if (!openai) {
      // Return a random fallback question if no API key
      return fallbackQuestions[Math.floor(Math.random() * fallbackQuestions.length)];
    }

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: `أنت مولد أسئلة غامضة ومرعبة بالعربية الفصحى متخصص في نظريات المؤامرة والماسونية والجمعيات السرية. مهمتك توليد سؤال واحد فقط يبدأ بـ "ماذا لو" ويتناول موضوعات مثل:
- الماسونية والبناؤون الأحرار
- النظام العالمي الجديد
- الرموز السرية (العين والمثلث، الأرقام المقدسة)
- المحافل السرية والطقوس الخفية
- السيطرة على العالم والحكومات الخفية
- الأسرار القديمة والمعرفة المحرمة

القواعد:
- السؤال يجب أن يكون بالعربية الفصحى
- يجب أن يبدأ بـ "ماذا لو"
- يجب أن يثير الفضول والقلق حول الجمعيات السرية
- يجب أن يكون قصيراً وموجزاً (جملة واحدة)
- لا تكتب أي شيء قبل أو بعد السؤال
- فقط اكتب السؤال

أمثلة:
- ماذا لو كان رمز العين المحاطة بالمثلث يراقبك فعلاً؟
- ماذا لو كان كل قادة العالم ينتمون لمحفل واحد سري؟
- ماذا لو كانت الأهرامات بُنيت وفق مخطط ماسوني قديم؟`,
        },
        {
          role: "user",
          content: "ولّد سؤالاً غامضاً ومرعباً واحداً فقط عن الماسونية أو الجمعيات السرية.",
        },
      ],
      max_completion_tokens: 150,
    });

    const question = response.choices[0]?.message?.content?.trim();
    return question || fallbackQuestions[Math.floor(Math.random() * fallbackQuestions.length)];
  } catch (error) {
    console.error("Error generating question with AI:", error);
    return fallbackQuestions[Math.floor(Math.random() * fallbackQuestions.length)];
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Generate a new mysterious question
  app.post("/api/questions/generate", async (_req, res) => {
    try {
      const question = await generateQuestionWithAI();
      
      // Store the generated question
      const savedQuestion = await storage.createQuestion({
        text: question,
        category: "generated",
        views: 1,
        isScary: true,
      });

      res.json({ question, id: savedQuestion.id });
    } catch (error) {
      console.error("Error generating question:", error);
      res.status(500).json({ message: "فشل في توليد السؤال" });
    }
  });

  // Get all questions
  app.get("/api/questions", async (_req, res) => {
    try {
      const questions = await storage.getQuestions();
      res.json(questions);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ message: "فشل في جلب الأسئلة" });
    }
  });

  // Get scariest questions
  app.get("/api/questions/scariest", async (_req, res) => {
    try {
      const questions = await storage.getScariestQuestions();
      res.json(questions);
    } catch (error) {
      console.error("Error fetching scariest questions:", error);
      res.status(500).json({ message: "فشل في جلب أكثر الأسئلة رعباً" });
    }
  });

  // Submit contact form
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.parse(req.body);
      const message = await storage.createContactMessage(validatedData);
      res.json({ success: true, id: message.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "بيانات غير صالحة", errors: error.errors });
      } else {
        console.error("Error submitting contact:", error);
        res.status(500).json({ message: "فشل في إرسال الرسالة" });
      }
    }
  });

  return httpServer;
}
