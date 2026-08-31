import Hero from "../components/Hero/Hero";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Features from "../components/features/features";
import Assistant from "../components/Assistent/Assistent";
import Document from "../components/Documents/Document";
import Schemes from "../components/Schemes/Schemes";
import Scholarships from "../components/Scholarships/Scholarships";
import Pricing from "../components/pricing/pricing";
import Contact from "../components/contacts/contact";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[10%] top-20 h-72 w-72 rounded-full bg-cyan-400/5 blur-[120px]" />
        <div className="absolute right-[5%] top-[40%] h-96 w-96 rounded-full bg-blue-500/5 blur-[140px]" />
      </div>

      <Hero />
      <HowItWorks />
      <Features />
      <Assistant />
      <Document />
      <Schemes />
      <Scholarships />
      <Pricing />
      <Contact />
    </main>
  );
}
