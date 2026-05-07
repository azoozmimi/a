import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Servers } from "@/components/sections/Servers";
import { Categories } from "@/components/sections/Categories";
import { SportsShowcase } from "@/components/sections/SportsShowcase";
import { LiveStreaming } from "@/components/sections/LiveStreaming";
import { Packages } from "@/components/sections/Packages";
import { Testimonials } from "@/components/sections/Testimonials";
import { Payments } from "@/components/sections/Payments";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <SmoothScroll />
      <Navbar />
      <main className="relative">
        <Hero />
        <Packages />
        <Features />
        <Servers />
        <Categories />
        <SportsShowcase />
        <LiveStreaming />
        <Testimonials />
        <Payments />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
