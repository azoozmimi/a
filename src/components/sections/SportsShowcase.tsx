import { motion } from "framer-motion";
import { SectionHeader } from "./Features";
import player1 from "@/assets/sports/player1.jpg";
import trophy from "@/assets/sports/trophy.jpg";
import crowd from "@/assets/sports/crowd.jpg";
import goal from "@/assets/sports/goal.jpg";
import { Trophy, Flame } from "lucide-react";

const LEAGUES = ["دوري أبطال أوروبا", "الدوري الإنجليزي", "الدوري الإسباني", "دوري روشن السعودي", "دوري إيطاليا", "كأس العالم", "الدوري الألماني", "كوبا أمريكا"];

export function SportsShowcase() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="الرياضة"
          title={<>عش <span className="text-gradient-gold">المباريات</span> بلا حدود</>}
          desc="جميع المباريات الحصرية، الدوريات العالمية والبطولات بجودة لا مثيل لها"
        />

        <div className="mt-14 grid lg:grid-cols-2 gap-4 sm:gap-6">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/5] sm:aspect-[5/6] rounded-3xl overflow-hidden ring-1 ring-white/10 group"
          >
            <img src={player1} alt="مباراة" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute top-4 right-4 inline-flex items-center gap-2 glass-strong rounded-full px-3 py-1.5">
              <span className="size-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold">LIVE</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8">
              <div className="text-xs sm:text-sm text-gold font-bold mb-2 flex items-center gap-2">
                <Flame className="size-4" /> اللحظات الحاسمة
              </div>
              <h3 className="text-2xl sm:text-4xl font-black mb-2">أهداف لا تُنسى</h3>
              <p className="text-sm text-muted-foreground max-w-md">بث مباشر بجودة 4K لكل مباراة، مع تعليق عربي وأجنبي وزوايا متعددة.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[trophy, goal, crowd, player1].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative aspect-square rounded-2xl overflow-hidden ring-1 ring-white/10 group"
              >
                <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Leagues marquee */}
        <div className="mt-12 relative overflow-hidden rounded-2xl glass py-5">
          <div className="flex gap-8 animate-scroll-x w-max">
            {[...LEAGUES, ...LEAGUES].map((l, i) => (
              <div key={i} className="flex items-center gap-3 text-base sm:text-lg font-bold whitespace-nowrap">
                <Trophy className="size-5 text-gold" />
                <span className="text-foreground">{l}</span>
                <span className="text-primary">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
