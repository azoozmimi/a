import { SITE } from "@/lib/site";
import { MessageCircle, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border/40 mt-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="size-12 rounded-2xl bg-gradient-primary flex items-center justify-center glow-primary">
                <Sparkles className="size-6 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-lg text-gradient-primary">{SITE.name}</div>
                <div className="text-xs text-muted-foreground font-display tracking-widest">PREMIUM IPTV</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              تجربة بث عالمية فاخرة. جميع القنوات، المباريات، الأفلام والمسلسلات بجودة 4K في مكان واحد.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {[
                ["hero", "الرئيسية"],
                ["servers", "السيرفرات"],
                ["packages", "الباقات"],
                ["testimonials", "آراء العملاء"],
                ["payments", "طرق الدفع"],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}
                    className="hover:text-primary transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-foreground">تواصل معنا</h4>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl bg-[oklch(0.65_0.18_150)]/15 border border-[oklch(0.65_0.18_150)]/30 px-4 py-3 text-sm font-semibold text-[oklch(0.85_0.18_150)] hover:bg-[oklch(0.65_0.18_150)]/25 transition-colors w-full"
            >
              <MessageCircle className="size-5" />
              <div className="text-right flex-1">
                <div>تواصل واتساب</div>
                <div className="text-xs text-muted-foreground" dir="ltr">{SITE.whatsapp}</div>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} {SITE.name}. جميع الحقوق محفوظة.</div>
          <div className="font-display tracking-widest">CINEMATIC IPTV EXPERIENCE</div>
        </div>
      </div>
    </footer>
  );
}
