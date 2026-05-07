import { motion } from "framer-motion";
import { SectionHeader } from "./Features";
import { Check, CheckCheck } from "lucide-react";

type Msg = { text: string; time: string; sent?: boolean };
type Chat = {
  name: string;
  initials: string;
  color: string;
  messages: Msg[];
};

const CHATS: Chat[] = [
  {
    name: "أبو سلطان",
    initials: "أس",
    color: "from-purple-500 to-pink-500",
    messages: [
      { text: "السلام عليكم، الاشتراك يشتغل ولا روعة 🔥", time: "10:23 م" },
      { text: "وعليكم السلام، يسعدنا رضاك 🌟", time: "10:24 م", sent: true },
      { text: "والله جودة 4K خرافية، وما فيه أي تقطيع حتى بالمباريات", time: "10:24 م" },
      { text: "هذا اللي نسعى له دائماً 🙌", time: "10:25 م", sent: true },
    ],
  },
  {
    name: "محمد العتيبي",
    initials: "م ع",
    color: "from-blue-500 to-cyan-400",
    messages: [
      { text: "اخوي شفت مباراة الهلال أمس؟ بث نظيف 100%", time: "1:45 م" },
      { text: "الحمدلله، جميع السيرفرات شغالة ✅", time: "1:46 م", sent: true },
      { text: "أحسن اشتراك جربته، صراحة شي مذهل 👏👏", time: "1:46 م" },
      { text: "شكراً لك، ننتظر تجديدك معنا ❤️", time: "1:47 م", sent: true },
    ],
  },
  {
    name: "فهد الشمري",
    initials: "ف ش",
    color: "from-amber-500 to-orange-500",
    messages: [
      { text: "تم التفعيل خلال دقيقتين، سرعة الدعم رهيبة ⚡", time: "8:12 ص" },
      { text: "أهلاً بك معنا 🎉", time: "8:13 ص", sent: true },
      { text: "الأفلام والمسلسلات بكل اللغات، تجربة مذهلة فعلاً", time: "8:14 ص" },
    ],
  },
  {
    name: "خالد المطيري",
    initials: "خ م",
    color: "from-emerald-500 to-teal-400",
    messages: [
      { text: "والله من أحسن اشتراكات IPTV في الخليج 💎", time: "11:30 م" },
      { text: "نشكر ثقتك الغالية 🌹", time: "11:31 م", sent: true },
      { text: "بشترك سنة كاملة هالمرة، يستاهلون 🔥", time: "11:32 م" },
      { text: "الباقة السنوية فيها مفاجآت لك 🎁", time: "11:32 م", sent: true },
    ],
  },
  {
    name: "سعد القحطاني",
    initials: "س ق",
    color: "from-rose-500 to-red-500",
    messages: [
      { text: "أخيراً لقيت اشتراك ما يقطع بالمباريات ⚽", time: "5:50 م" },
      { text: "هذا وعدنا لك دائماً ✨", time: "5:51 م", sent: true },
      { text: "والصراحة الجودة 4K تفرق وايد، ما تتعوض", time: "5:52 م" },
    ],
  },
  {
    name: "ناصر الدوسري",
    initials: "ن د",
    color: "from-indigo-500 to-purple-500",
    messages: [
      { text: "مرحبا، فعلت الاشتراك على شاشتين بدون مشاكل ✅", time: "9:00 م" },
      { text: "أهلاً وسهلاً، تجربة سلسة دائماً 🚀", time: "9:01 م", sent: true },
      { text: "ممتاز، وحتى الأنمي والكرتون كامل، الأطفال مبسوطين 😍", time: "9:02 م" },
    ],
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="آراء العملاء"
          title={<>محادثات <span className="text-gradient-primary">حقيقية</span></>}
          desc="رضا عملائنا هو مقياس نجاحنا — هذه بعض رسائلهم الحقيقية"
        />

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHATS.map((chat, i) => (
            <ChatBubble key={i} chat={chat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ChatBubble({ chat, index }: { chat: Chat; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
      className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-[#0a1014]"
    >
      {/* WhatsApp header */}
      <div className="bg-[#1f2c33] px-4 py-3 flex items-center gap-3">
        <div className={`size-10 rounded-full bg-gradient-to-br ${chat.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
          {chat.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm text-white truncate">{chat.name}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-emerald-400" /> متصل الآن
          </div>
        </div>
      </div>

      {/* Chat body — WhatsApp-style background */}
      <div
        className="relative p-4 space-y-2 min-h-[260px]"
        style={{
          backgroundColor: "#0b141a",
          backgroundImage:
            "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.02) 0, transparent 50%), radial-gradient(circle at 75% 75%, rgba(255,255,255,0.02) 0, transparent 50%)",
        }}
      >
        {chat.messages.map((m, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.15 + 0.2 }}
            className={`flex ${m.sent ? "justify-start" : "justify-end"}`}
          >
            <div
              className={`relative max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                m.sent
                  ? "bg-[#005c4b] text-white rounded-br-sm"
                  : "bg-[#202c33] text-white rounded-bl-sm"
              }`}
            >
              <div className="leading-relaxed">{m.text}</div>
              <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-white/60">
                {m.time}
                {m.sent && <CheckCheck className="size-3 text-sky-400" />}
                {!m.sent && <Check className="size-3" />}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
