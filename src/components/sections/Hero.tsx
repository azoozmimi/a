import { motion } from "framer-motion";
import { MessageCircle, Play, Sparkles, Zap } from "lucide-react";
import heroBg from "@/assets/hero/hero-bg.jpg";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 grid-bg opacity-40" />
      <motion.img
        src={heroBg}
        alt=""
        aria-hidden
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.5 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 w-full h-full object-cover"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-10 size-64 rounded-full bg-primary/30 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 size-72 rounded-full bg-accent/30 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 text-xs sm:text-sm"
            >
              <span className="size-2 rounded-full bg-[oklch(0.65_0.18_150)] animate-pulse" />
              <span className="text-muted-foreground">الأقوى في عالم IPTV</span>
              <Sparkles className="size-3.5 text-gold" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6"
            >
              <span className="block">أقوى اشتراك</span>
              <span className="block text-gradient-primary mt-2">IPTV عربي وعالمي</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              جميع القنوات العالمية، المباريات الحصرية، الأفلام، المسلسلات، والجودة الخارقة 4K Ultra HD في مكان واحد. تجربة بث سينمائية بدون تقطيع.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-3 justify-center lg:justify-start"
            >
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-primary px-7 py-4 font-bold text-white glow-primary hover:scale-105 transition-transform"
              >
                <Zap className="size-5" />
                اشترك الآن
              </a>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl glass-strong border border-[oklch(0.65_0.18_150)]/40 px-7 py-4 font-bold text-foreground hover:bg-[oklch(0.65_0.18_150)]/20 transition-colors"
              >
                <MessageCircle className="size-5 text-[oklch(0.85_0.18_150)]" />
                تواصل واتساب
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg mx-auto lg:mx-0"
            >
              {[
                ["+15K", "قناة"],
                ["50K+", "فيلم ومسلسل"],
                ["4K", "جودة"],
              ].map(([num, label]) => (
                <div key={label} className="glass rounded-2xl px-3 py-3 text-center">
                  <div className="text-xl sm:text-2xl font-black text-gradient-primary">{num}</div>
                  <div className="text-[11px] sm:text-xs text-muted-foreground mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Floating screens */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[460px] hidden md:block">
            <FloatingScreen
              delay={0.5}
              className="absolute top-0 right-0 w-56 sm:w-64 rotate-6"
              gradient="from-purple-600 to-pink-500"
              label="LIVE"
              title="مباريات حصرية"
            />
            <FloatingScreen
              delay={0.8}
              className="absolute top-32 left-0 w-52 sm:w-60 -rotate-6"
              gradient="from-blue-500 to-cyan-400"
              label="4K"
              title="أفلام عالمية"
            />
            <FloatingScreen
              delay={1.1}
              className="absolute bottom-0 right-12 w-56 sm:w-64 rotate-3"
              gradient="from-amber-500 to-orange-500"
              label="HD"
              title="مسلسلات Netflix"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingScreen({
  delay, className, gradient, label, title,
}: { delay: number; className: string; gradient: string; label: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8, type: "spring" }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
        className="glass-strong rounded-2xl p-3 shadow-2xl"
      >
        <div className={`relative aspect-video rounded-xl bg-gradient-to-br ${gradient} overflow-hidden`}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-red-600 text-[10px] font-black text-white tracking-wider">{label}</div>
          <Play className="absolute inset-0 m-auto size-10 text-white/90" />
        </div>
        <div className="px-1 pt-2 pb-1 text-xs font-bold text-foreground">{title}</div>
      </motion.div>
    </motion.div>
  );
}
