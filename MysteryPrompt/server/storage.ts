import { 
  type User, 
  type InsertUser, 
  type Question, 
  type InsertQuestion,
  type ContactMessage,
  type InsertContactMessage 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Question methods
  createQuestion(question: InsertQuestion): Promise<Question>;
  getQuestions(): Promise<Question[]>;
  getScariestQuestions(): Promise<Question[]>;
  incrementQuestionViews(id: string): Promise<void>;
  
  // Contact methods
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private questions: Map<string, Question>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.users = new Map();
    this.questions = new Map();
    this.contactMessages = new Map();
    
    // Initialize with some sample scary questions
    const sampleQuestions: Question[] = [
      {
        id: randomUUID(),
        text: "ماذا لو استيقظت ووجدت نسخة أخرى منك تقف أمامك وتبتسم؟",
        category: "horror",
        views: 1247,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو اختفت الألوان من العالم فجأة وأنت الوحيد الذي يتذكرها؟",
        category: "mystery",
        views: 983,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كنت الوحيد الذي يستطيع سماع الأصوات القادمة من المستقبل؟",
        category: "scifi",
        views: 1520,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كانت المرايا تعكس نسخة بديلة من واقعك حيث لم تتخذ نفس القرارات؟",
        category: "philosophy",
        views: 876,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كان كل شخص تقابله يعرف سرك الأعمق لكنه يتظاهر بعدم معرفته؟",
        category: "horror",
        views: 2103,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كانت أحلامك ذكريات من حياة عشتها في عالم موازٍ؟",
        category: "mystery",
        views: 1654,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كان الظلام ليس غياباً للضوء... بل شيء آخر يراقبك؟",
        category: "horror",
        views: 2891,
        isScary: true,
      },
      {
        id: randomUUID(),
        text: "ماذا لو كانت الوحدة التي تشعر بها أحياناً هي إدراكك اللاواعي لأنك آخر البشر الحقيقيين؟",
        category: "philosophy",
        views: 1432,
        isScary: true,
      },
    ];
    
    sampleQuestions.forEach(q => this.questions.set(q.id, q));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Question methods
  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = { 
      id,
      text: insertQuestion.text,
      category: insertQuestion.category ?? "general",
      views: insertQuestion.views ?? 0,
      isScary: insertQuestion.isScary ?? false,
    };
    this.questions.set(id, question);
    return question;
  }

  async getQuestions(): Promise<Question[]> {
    return Array.from(this.questions.values());
  }

  async getScariestQuestions(): Promise<Question[]> {
    return Array.from(this.questions.values())
      .filter(q => q.isScary)
      .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
      .slice(0, 20);
  }

  async incrementQuestionViews(id: string): Promise<void> {
    const question = this.questions.get(id);
    if (question) {
      question.views = (question.views ?? 0) + 1;
      this.questions.set(id, question);
    }
  }

  // Contact methods
  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = { ...insertMessage, id };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }
}

export const storage = new MemStorage();
