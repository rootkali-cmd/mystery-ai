import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { FogBackground } from "@/components/FogBackground";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Mail, Send, CheckCircle } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  email: z.string().email("البريد الإلكتروني غير صالح"),
  message: z.string().min(10, "الرسالة يجب أن تكون 10 أحرف على الأقل"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return await response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      form.reset();
      toast({
        title: "تم إرسال رسالتك",
        description: "سنرد عليك في أقرب وقت ممكن",
      });
    },
    onError: () => {
      toast({
        title: "حدث خطأ",
        description: "فشل إرسال الرسالة، حاول مرة أخرى",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    submitMutation.mutate(data);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FogBackground />
      <Navigation />
      
      <main className="relative z-10 pt-28 pb-16 px-4">
        <div className="max-w-lg mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
              style={{
                background: "linear-gradient(135deg, rgba(30, 58, 95, 0.2) 0%, rgba(139, 0, 0, 0.2) 100%)",
                border: "1px solid rgba(30, 58, 95, 0.3)",
              }}
              animate={{
                boxShadow: [
                  "0 0 20px rgba(30, 58, 95, 0.2)",
                  "0 0 40px rgba(30, 58, 95, 0.3)",
                  "0 0 20px rgba(30, 58, 95, 0.2)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Mail className="w-10 h-10 text-white" />
            </motion.div>
            
            <h1 
              className="text-4xl md:text-5xl font-bold text-white mb-4 flicker"
              style={{ textShadow: "0 0 30px rgba(30, 58, 95, 0.4)" }}
              data-testid="text-contact-title"
            >
              تواصل معنا
            </h1>
            <p className="text-muted-foreground arabic-leading">
              هل لديك سؤال غامض تود مشاركته؟ أو اقتراح لتحسين البوابة؟
            </p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="p-8 rounded-lg"
            style={{
              background: "rgba(0, 0, 0, 0.5)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.5 }}
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                  style={{
                    background: "linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0.1) 100%)",
                    border: "1px solid rgba(34, 197, 94, 0.3)",
                  }}
                >
                  <CheckCircle className="w-8 h-8 text-green-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">تم إرسال رسالتك بنجاح</h3>
                <p className="text-muted-foreground mb-6">سنتواصل معك قريباً</p>
                <Button
                  variant="outline"
                  onClick={() => setSubmitted(false)}
                  data-testid="button-send-another"
                  style={{
                    background: "rgba(0, 0, 0, 0.3)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  إرسال رسالة أخرى
                </Button>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">الاسم</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="اسمك الكريم"
                            {...field}
                            data-testid="input-name"
                            className="bg-black/30 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary/50"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">البريد الإلكتروني</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="example@email.com"
                            {...field}
                            data-testid="input-email"
                            className="bg-black/30 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary/50"
                            dir="ltr"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">الرسالة</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="اكتب رسالتك هنا..."
                            {...field}
                            data-testid="input-message"
                            className="bg-black/30 border-white/10 text-white placeholder:text-muted-foreground focus:border-primary/50 min-h-[120px] resize-none"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={submitMutation.isPending}
                    data-testid="button-submit-contact"
                    className="w-full py-6 text-lg font-medium gap-2"
                    style={{
                      background: "linear-gradient(135deg, hsl(0 75% 25%) 0%, hsl(210 40% 20%) 100%)",
                      border: "1px solid rgba(139, 0, 0, 0.4)",
                    }}
                  >
                    {submitMutation.isPending ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Send className="w-5 h-5" />
                      </motion.div>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>إرسال الرسالة</span>
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            )}
          </motion.div>

          {/* Footer quote */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-center text-muted-foreground text-sm mt-8"
          >
            "البوابة مفتوحة دائماً لمن يجرؤ على الدخول..."
          </motion.p>
        </div>
      </main>
    </div>
  );
}
