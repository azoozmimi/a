import { motion } from "framer-motion";
import { Check, Crown, Star, Zap, Sparkles } from "lucide-react";
import { SectionHeader } from "./Features";
import { SITE } from "@/lib/site";

const PKGS = [
  {
    name: "شهر",
    sub: "تجربة مثالية للبداية",
    icon: Zap,
    features: ["جودة Full HD", "+15,000 قناة", "+50,000 فيلم ومسلسل", "دعم لجميع الأجهزة", "بدون تقطيع", "دعم فني سريع"],
  },
  {
    name: "3 أشهر",
    sub: "الأكثر طلباً",
    icon: Star,
    features: ["جودة 4K Ultra HD", "+15,000 قناة عالمية", "مكتبة أفلام ضخمة", "كل الدوريات الرياضية", "دعم لكل الأجهزة", "تحديثات مستمرة", "دعم فني 24/7"],
    popular: true,
  },
  {
    name: "6 أشهر",
    sub: "قيمة استثنائية",
    icon: Sparkles,
    features: ["جودة 4K Ultra HD", "كل القنوات العالمية", "مكتبة كاملة + Anime", "بث المباريات الحصرية", "تشغيل على عدة أجهزة", "بدون أي تقطيع", "أولوية الدعم الفني", "محتوى حصري"],
  },
  {
    name: "سنة كاملة",
    sub: "النخبة المطلقة",
    icon: Crown,
    features: ["جودة 4K Ultra HD", "كل القنوات والباقات", "مكتبة لا محدودة", "كل الدوريات والبطولات", "دعم متعدد الأجهزة", "استقرار 99.99%", "دعم VIP فوري", "تحديثات يومية", "محتوى حصري VIP"],
  },
];

export function Packages() {
  return (
    <section id="packages" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-primary/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="الباقات"
          title={<>اختر <span className="text-gradient-primary">باقتك المثالية</span></>}
          desc="باقات مرنة لكل احتياج، بأفضل المميزات وأقوى الأداء"
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PKGS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-3xl p-6 sm:p-7 overflow-hidden ${
                p.popular ? "glass-strong neon-border" : "glass"
              }`}
            >
              {p.popular && (
                <>
                  <div className="absolute -inset-px rounded-3xl bg-gradient-primary opacity-50 blur-2xl -z-10" />
                  <div className="absolute -top-px right-6 px-3 py-1 bg-gradient-primary rounded-b-xl text-[10px] font-black text-white tracking-widest">
                    الأكثر طلباً
                  </div>
                </>
              )}

              <div className={`size-14 rounded-2xl flex items-center justify-center mb-5 ${
                p.popular ? "bg-gradient-primary glow-primary" : "bg-primary/15 border border-primary/30"
              }`}>
                <p.icon className="size-7 text-white" />
              </div>

              <h3 className="text-2xl font-black">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{p.sub}</p>

              <div className="my-6 h-px bg-gradient-to-l from-transparent via-border to-transparent" />

              <ul className="space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <div className={`mt-0.5 size-5 rounded-full flex items-center justify-center shrink-0 ${
                      p.popular ? "bg-gradient-primary" : "bg-primary/20"
                    }`}>
                      <Check className="size-3 text-white" strokeWidth={3} />
                    </div>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 block text-center rounded-2xl py-3.5 font-bold transition-all hover:scale-[1.02] ${
                  p.popular
                    ? "bg-gradient-primary text-white glow-primary"
                    : "glass-strong border border-primary/30 hover:bg-primary/20"
                }`}
              >
                اشترك عبر واتساب
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          لمعرفة الأسعار وعروض اليوم، تواصل معنا مباشرة على واتساب.
        </p>
      </div>
    </section>
  );
}
