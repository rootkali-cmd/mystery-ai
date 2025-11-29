import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Home, Brain, Skull, Mail } from "lucide-react";

const navItems = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/about", label: "حول الذكاء", icon: Brain },
  { href: "/scariest", label: "أكثرها رعباً", icon: Skull },
  { href: "/contact", label: "تواصل معنا", icon: Mail },
];

export function Navigation() {
  const [location] = useLocation();

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="mx-auto max-w-5xl px-4 py-4">
        <div 
          className="flex items-center justify-between gap-2 rounded-lg px-4 py-3"
          style={{
            background: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          {/* Logo */}
          <Link href="/" data-testid="link-home-logo">
            <motion.div 
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="w-8 h-8 rounded-md flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, hsl(0 75% 25%) 0%, hsl(0 60% 15%) 100%)",
                  boxShadow: "0 0 15px rgba(139, 0, 0, 0.3)",
                }}
              >
                <span className="text-white text-lg font-bold">غ</span>
              </div>
              <span className="text-foreground font-bold text-lg hidden sm:block flicker">
                البوابة الغامضة
              </span>
            </motion.div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              
              return (
                <Link key={item.href} href={item.href} data-testid={`link-nav-${item.href.replace("/", "") || "home"}`}>
                  <motion.div
                    className={`relative flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer transition-colors duration-300 ${
                      isActive 
                        ? "text-white" 
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-md"
                        layoutId="activeNav"
                        style={{
                          background: "rgba(139, 0, 0, 0.2)",
                          border: "1px solid rgba(139, 0, 0, 0.3)",
                        }}
                        transition={{ type: "spring", duration: 0.5 }}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="text-sm font-medium relative z-10 hidden md:block">
                      {item.label}
                    </span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
