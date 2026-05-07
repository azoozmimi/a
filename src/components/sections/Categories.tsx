import { motion } from "framer-motion";
import { SectionHeader } from "./Features";
import movies from "@/assets/categories/movies.jpg";
import sports from "@/assets/categories/sports.jpg";
import series from "@/assets/categories/series.jpg";
import kids from "@/assets/categories/kids.jpg";
import world from "@/assets/categories/world.jpg";
import uhd from "@/assets/categories/uhd.jpg";
import anime from "@/assets/categories/anime.jpg";
import live from "@/assets/categories/live.jpg";

const CATS = [
  { img: movies, label: "أفلام عالمية", count: "+25,000", icon: "🎬" },
  { img: sports, label: "قنوات رياضية", count: "+800", icon: "⚽" },
  { img: series, label: "مسلسلات Netflix", count: "+15,000", icon: "📺" },
  { img: kids, label: "محتوى أطفال", count: "+5,000", icon: "🎈" },
  { img: world, label: "قنوات عالمية", count: "+15,000", icon: "🌍" },
  { img: uhd, label: "محتوى 4K", count: "+10,000", icon: "💎" },
  { img: anime, label: "أنمي ياباني", count: "+3,000", icon: "🎌" },
  { img: live, label: "بث مباشر", count: "24/7", icon: "🔴" },
];

export function Categories() {
  return (
    <section id="categories" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="المحتوى"
          title={<>محتوى <span className="text-gradient-primary">لا ينتهي</span></>}
          desc="كل ما تحبه في عالم الترفيه، من أحدث الأفلام إلى أقوى المباريات"
        />

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {CATS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: (i % 4) * 0.07, duration: 0.5 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-white/10 cursor-pointer"
            >
              <img src={c.img} alt={c.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors" />

              <div className="absolute top-3 right-3 size-9 sm:size-10 rounded-xl glass-strong flex items-center justify-center text-lg">
                {c.icon}
              </div>

              <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4">
                <div className="text-xs text-accent font-bold mb-1">{c.count}</div>
                <h3 className="font-extrabold text-sm sm:text-lg text-white drop-shadow-lg">{c.label}</h3>
              </div>

              <div className="absolute inset-0 ring-2 ring-primary/0 group-hover:ring-primary/60 rounded-2xl transition-all" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
