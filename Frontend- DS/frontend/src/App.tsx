import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/navbar";
import Footer from "./components/footer/footer";

import Home from "./pages/Home";
import AssistantPage from "./pages/Assistant";
import SchemesPage from "./pages/Schemes";
import ScholarshipsPage from "./pages/Scholarships";
import DocumentsPage from "./pages/Documents";
import PricingPage from "./pages/Pricing";
import ContactPage from "./pages/Contact";
import LoginPage from "./pages/Login";
import SignupPage from "./pages/Signup";
import DashboardPage from "./pages/Dashboard";
import NotFoundPage from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/schemes" element={<SchemesPage />} />
          <Route path="/scholarships" element={<ScholarshipsPage />} />
          <Route path="/documents" element={<DocumentsPage />} />

          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
