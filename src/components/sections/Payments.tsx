import { motion } from "framer-motion";
import { SectionHeader } from "./Features";
import { Building2, Globe, Wallet, ArrowLeftRight, Shield, Zap } from "lucide-react";

const METHODS = [
  { icon: Building2, title: "البنوك السعودية", desc: "الراجحي، الأهلي، الإنماء، الرياض، ساب وغيرها", color: "from-emerald-500 to-teal-500" },
  { icon: Globe, title: "البنوك الدولية", desc: "تحويلات بنكية من جميع دول العالم", color: "from-blue-500 to-cyan-500" },
  { icon: ArrowLeftRight, title: "تحويل بنكي", desc: "تحويل سريع وآمن من حسابك مباشرة", color: "from-purple-500 to-pink-500" },
  { icon: Wallet, title: "محافظ إلكترونية", desc: "STC Pay، Apple Pay، PayPal والمزيد", color: "from-amber-500 to-orange-500" },
];

const PERKS = [
  { icon: Shield, label: "دفع آمن 100%" },
  { icon: Zap, label: "تفعيل فوري" },
];

export function Payments() {
  return (
    <section id="payments" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="الدفع"
          title={<>طرق دفع <span className="text-gradient-primary">آمنة ومرنة</span></>}
          desc="نوفر جميع خيارات الدفع داخل المملكة وخارجها لراحتك"
        />

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METHODS.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-5 sm:p-6 overflow-hidden"
            >
              <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${m.color} opacity-0 group-hover:opacity-30 blur-2xl transition-opacity`} />
              <div className="relative">
                <div className={`size-14 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <m.icon className="size-7 text-white" />
                </div>
                <h3 className="font-bold text-base sm:text-lg mb-1">{m.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {PERKS.map((p) => (
            <div key={p.label} className="inline-flex items-center gap-2 glass rounded-full px-4 py-2">
              <p.icon className="size-4 text-accent" />
              <span className="text-sm font-semibold">{p.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
