import Navbar from "./components/Navbar/navbar";
import Hero from "./components/Hero/Hero";
import Features from "./components/features/features";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Assistant from "./components/Assistent/Assistent";
import Document from "./components/Documents/Document";
import Schemes from "./components/Schemes/Schemes";
import Scholarships from "./components/Scholarships/Scholarships";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <HowItWorks />

        <Features />

        <Assistant />

        <Document />

        <Schemes />

        <Scholarships />

        {/* Existing Pricing / Contact / Footer
            components can stay below these sections. */}
      </main>
    </>
  );
}

export default App;
