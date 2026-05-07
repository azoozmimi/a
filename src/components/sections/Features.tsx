import { motion } from "framer-motion";
import { Tv, Wifi, Film, Sparkles, Smartphone, Zap, RefreshCw, Headphones } from "lucide-react";

const FEATURES = [
  { icon: Tv, title: "بث مباشر سريع", desc: "بث فوري بأسرع السيرفرات العالمية" },
  { icon: Wifi, title: "سيرفرات مستقرة", desc: "اتصال متواصل بدون انقطاع أو تقطيع" },
  { icon: Film, title: "مكتبة ضخمة", desc: "آلاف الأفلام والمسلسلات بجميع اللغات" },
  { icon: Sparkles, title: "جودة 4K Ultra HD", desc: "تجربة سينمائية بأعلى جودة" },
  { icon: Smartphone, title: "كل الأجهزة", desc: "Smart TV, موبايل, أندرويد, آيفون" },
  { icon: Zap, title: "تشغيل فوري", desc: "تفعيل الاشتراك في دقائق معدودة" },
  { icon: RefreshCw, title: "تحديث يومي", desc: "محتوى جديد وقنوات مضافة باستمرار" },
  { icon: Headphones, title: "دعم 24/7", desc: "فريق دعم احترافي على مدار الساعة" },
];

export function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="مميزاتنا"
          title={<>لماذا <span className="text-gradient-primary">أبو نواف IPTV</span>؟</>}
          desc="كل ما تحتاجه لتجربة بث استثنائية، مصمم للمحترفين"
        />

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-4 sm:p-6 overflow-hidden"
            >
              <div className="absolute -inset-px rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-30 blur-xl transition-opacity" />
              <div className="relative">
                <div className="size-12 sm:size-14 rounded-xl bg-gradient-primary/20 border border-primary/30 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                  <f.icon className="size-6 sm:size-7 text-accent" />
                </div>
                <h3 className="font-bold text-sm sm:text-base mb-1">{f.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4">
        <Sparkles className="size-3.5 text-gold" />
        <span className="text-xs font-semibold text-muted-foreground tracking-wide">{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight">{title}</h2>
      {desc && <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">{desc}</p>}
    </motion.div>
  );
}
