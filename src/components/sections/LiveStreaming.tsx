import { motion } from "framer-motion";
import { Play, Radio } from "lucide-react";
import { SectionHeader } from "./Features";
import sports from "@/assets/categories/sports.jpg";
import movies from "@/assets/categories/movies.jpg";
import series from "@/assets/categories/series.jpg";
import live from "@/assets/categories/live.jpg";
import goal from "@/assets/sports/goal.jpg";
import trophy from "@/assets/sports/trophy.jpg";

const STREAMS = [
  { img: sports, title: "الكلاسيكو", sub: "ريال مدريد × برشلونة", live: true },
  { img: trophy, title: "نهائي الأبطال", sub: "بث مباشر HD", live: true },
  { img: movies, title: "أفلام جديدة", sub: "Premiere الليلة", live: false },
  { img: series, title: "مسلسلات حصرية", sub: "كل الحلقات الجديدة", live: false },
  { img: goal, title: "ملخصات الأهداف", sub: "كل الدوريات", live: false },
  { img: live, title: "قنوات إخبارية", sub: "تغطية مباشرة 24/7", live: true },
];

export function LiveStreaming() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="البث المباشر"
          title={<>تجربة <span className="text-gradient-primary">سينمائية</span> حية</>}
          desc="يشبه Netflix، أقوى من OSN، أسرع من Shahid"
        />

        <div className="mt-14 -mx-4 sm:mx-0">
          <div className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide px-4 sm:px-0 snap-x snap-mandatory pb-4">
            {STREAMS.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="snap-start shrink-0 w-[260px] sm:w-[320px] group cursor-pointer"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/10">
                  <img src={s.img} alt={s.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                  {s.live && (
                    <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-600 text-white text-[10px] font-black tracking-wider">
                      <Radio className="size-3" /> LIVE
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-14 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="size-6 text-white fill-white" />
                    </div>
                  </div>
                </div>
                <div className="mt-3 px-1">
                  <h3 className="font-bold text-sm sm:text-base">{s.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
