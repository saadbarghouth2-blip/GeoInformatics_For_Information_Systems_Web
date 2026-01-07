import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhyChooseUs from "./components/WhyChooseUs";
import Stats from "./components/Stats";
import Technologies from "./components/Technologies";
import GISInsights from "./components/GISInsights";
import Training from "./components/training/Training";
import ScrollToTop from "./components/ScrollToTop";
import Testimonials from "./components/Testimonials";
import Team from "./components/Team";
import FAQ from "./components/FAQ";
import Partners from "./components/Partners";
import Newsletter from "./components/Newsletter";
import Timeline from "./components/Timeline";
import AnimatedStats from "./components/AnimatedStats";
import InteractiveMap from "./components/InteractiveMap";
import Blog from "./components/Blog";
import ClientLogos from "./components/ClientLogos";
import ServicesShowcase from "./components/ServicesShowcase";

export default function App() {
  const { i18n } = useTranslation();

  // Initialize theme: Defaulting to 'dark' for first-time visitors
  const [theme, setTheme] = useState(() => {
    // Check local storage; if no preference is found, default to "dark"
    return localStorage.getItem("theme") || "dark";
  });

  // Handle theme switching: Toggle 'dark' class on the HTML element and sync with local storage
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Handle document direction (RTL/LTR) and language attribute based on i18next state
  useEffect(() => {
    const currentLang = i18n.language || "en";
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = currentLang;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#020617] text-black dark:text-white transition-colors duration-500">
      {/* Global Navigation and Utilities */}
      <Navbar theme={theme} setTheme={setTheme} />
      <ScrollToTop />

      <Routes>
        {/* Main Landing Page Route */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <ClientLogos />
              <ServicesShowcase />
              <GISInsights />
              <WhyChooseUs />
              <Stats />
              <AnimatedStats />
              <Testimonials />
              <Partners />
              <Newsletter />
            </>
          }
        />

        {/* Inner Pages Routes */}
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/training" element={<Training />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/locations" element={<InteractiveMap />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/Technologies" element={<Technologies />} />
        <Route path="/GISInsights" element={<GISInsights />} />
      </Routes>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}