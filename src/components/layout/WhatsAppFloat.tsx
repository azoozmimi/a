import { motion } from "framer-motion";
import { SITE } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring" }}
      className="fixed bottom-5 left-5 z-50 size-14 sm:size-16 rounded-full flex items-center justify-center bg-[oklch(0.65_0.18_150)] animate-pulse-glow hover:scale-110 transition-transform"
      aria-label="تواصل واتساب"
    >
      <svg viewBox="0 0 32 32" className="size-7 sm:size-8 text-white" fill="currentColor">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.317.13-.578.108-.866-.04-.503-1.52-1.012-1.572-.835zm-3.213 5.804h-.043a9.815 9.815 0 0 1-5-1.376l-.36-.214-3.715.975.99-3.617-.236-.374a9.81 9.81 0 0 1-1.502-5.21c.001-5.42 4.413-9.83 9.834-9.83a9.766 9.766 0 0 1 6.96 2.882 9.764 9.764 0 0 1 2.876 6.96c-.002 5.42-4.413 9.83-9.832 9.83zm.054-21.39c-6.397.018-11.6 5.225-11.6 11.62 0 2.117.55 4.13 1.594 5.916l-1.677 6.117 6.318-1.604a11.65 11.65 0 0 0 5.42 1.376c6.398 0 11.61-5.21 11.61-11.61 0-3.106-1.21-6.022-3.4-8.218a11.6 11.6 0 0 0-8.246-3.43z"/>
      </svg>
      <span className="absolute -top-1 -right-1 size-4 bg-red-500 rounded-full border-2 border-background" />
    </motion.a>
  );
}
