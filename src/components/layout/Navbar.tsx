import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

const NAV = [
  { id: "hero", label: "الرئيسية" },
  { id: "features", label: "المميزات" },
  { id: "servers", label: "السيرفرات" },
  { id: "categories", label: "المحتوى" },
  { id: "packages", label: "الباقات" },
  { id: "testimonials", label: "آراء العملاء" },
  { id: "payments", label: "الدفع" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className={`mx-auto max-w-7xl px-4 transition-all duration-500`}>
          <div className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 ${
            scrolled ? "glass-strong" : "glass"
          }`}>
            <button onClick={() => go("hero")} className="flex items-center gap-2 group">
              <div className="relative size-9 rounded-xl bg-gradient-primary flex items-center justify-center overflow-hidden glow-primary">
                <span className="font-display font-black text-sm">AN</span>
              </div>
              <div className="text-right leading-tight">
                <div className="font-extrabold text-sm sm:text-base text-gradient-primary">أبو نواف</div>
                <div className="text-[10px] text-muted-foreground -mt-0.5 font-display tracking-widest">IPTV</div>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => go(n.id)}
                  className="px-4 py-2 text-sm font-semibold rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
                >
                  {n.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-bold text-white glow-primary hover:scale-105 transition-transform"
              >
                <MessageCircle className="size-4" />
                اشترك الآن
              </a>
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden size-10 rounded-xl glass flex items-center justify-center"
                aria-label="القائمة"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 inset-x-0 z-40 lg:hidden px-4"
          >
            <div className="glass-strong rounded-2xl p-4 mx-auto max-w-7xl">
              <div className="flex flex-col gap-1">
                {NAV.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => go(n.id)}
                    className="w-full text-right px-4 py-3 rounded-xl font-semibold text-foreground hover:bg-primary/20 transition-colors"
                  >
                    {n.label}
                  </button>
                ))}
                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-center rounded-xl bg-gradient-primary px-4 py-3 font-bold text-white"
                >
                  اشترك عبر واتساب
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
