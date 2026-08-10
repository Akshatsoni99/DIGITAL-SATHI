import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/navbar";
import Features from "./components/features/features";
import Pricing from "./components/pricing/pricing";
import Contact from "./components/contacts/contact";
import Footer from "./components/footer/footer";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import Assistant from "./components/Assistent/Assistent";
import Documents from "./components/Documents/Document";
import Schemes from "./components/Schemes/Schemes";
import Scholarships from "./components/Scholarships/Scholarships";
import FAQ from "./components/FAQ/FAQ";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Assistant />
      <Documents />
      <Schemes />
      <Scholarships />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
