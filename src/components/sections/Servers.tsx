import { motion } from "framer-motion";
import { SectionHeader } from "./Features";
import falcon from "@/assets/servers/falcon.jpg";
import hulk from "@/assets/servers/hulk.jpg";
import vulture from "@/assets/servers/vulture.jpg";
import alfa from "@/assets/servers/alfa.jpg";
import shark from "@/assets/servers/shark.jpg";
import gulfar from "@/assets/servers/gulfar.jpg";
import universe from "@/assets/servers/universe.jpg";
import nwe4k from "@/assets/servers/nwe4k.jpg";

const SERVERS = [
  { img: falcon, name: "Falcon", tag: "السرعة الفائقة", desc: "سرعة بث استثنائية مع استقرار عالي وزمن استجابة منعدم" },
  { img: hulk, name: "Hulk The German", tag: "القوة الألمانية", desc: "قوة سيرفر ألماني مع تغطية أوروبية شاملة لكل القنوات" },
  { img: vulture, name: "Vulture", tag: "النخبة المتقدمة", desc: "تقنية متطورة لبث 4K بدون تقطيع وبأقل استهلاك للإنترنت" },
  { img: alfa, name: "Alfa", tag: "الريادة الذكية", desc: "ذكاء اصطناعي يضمن تجربة سلسة وتشغيل فوري للمحتوى" },
  { img: shark, name: "Shark", tag: "الافتراس السريع", desc: "صيد فوري لأقوى المباريات والقنوات الرياضية الحصرية" },
  { img: gulfar, name: "Gulfar", tag: "الفخامة الخليجية", desc: "تغطية شاملة لقنوات الخليج والشرق الأوسط بجودة عالية" },
  { img: universe, name: "Universe", tag: "العالمية الكاملة", desc: "كل قنوات العالم في مكان واحد من جميع القارات" },
  { img: nwe4k, name: "NWE 4K", tag: "الجيل الجديد", desc: "تقنية الجيل الجديد بجودة 4K Ultra HD وصوت سينمائي" },
];

export function Servers() {
  return (
    <section id="servers" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-1/2 right-0 size-96 rounded-full bg-primary/20 blur-3xl -translate-y-1/2" />
      <div className="absolute top-0 left-0 size-96 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="السيرفرات"
          title={<>أقوى <span className="text-gradient-primary">السيرفرات</span> العالمية</>}
          desc="شبكة كاملة من السيرفرات الحصرية لضمان أعلى جودة وأقل تقطيع"
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {SERVERS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
              whileHover={{ y: -8, rotateX: 5, rotateY: -5 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
              className="group relative glass rounded-2xl p-3 sm:p-4 overflow-hidden"
            >
              <div className="absolute -inset-1 rounded-2xl bg-gradient-primary opacity-0 group-hover:opacity-40 blur-xl transition-opacity" />
              <div className="relative aspect-square rounded-xl overflow-hidden bg-black mb-3 ring-1 ring-white/10">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute bottom-2 right-2 left-2 flex items-center justify-between text-[10px]">
                  <span className="px-2 py-0.5 rounded-full bg-[oklch(0.65_0.18_150)]/80 text-white font-bold">ONLINE</span>
                  <span className="font-display tracking-widest text-muted-foreground">99.9%</span>
                </div>
              </div>
              <div className="relative">
                <div className="font-display font-black text-sm sm:text-base text-gradient-primary">{s.name}</div>
                <div className="text-[11px] sm:text-xs font-semibold text-accent mt-0.5">{s.tag}</div>
                <p className="text-[11px] sm:text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-2">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
