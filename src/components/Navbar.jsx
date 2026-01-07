import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Sun, Moon, Menu, X, ArrowRight, Zap } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";

export default function Navbar({ theme, setTheme }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const isArabic = i18n.language === "ar";

  const links = [
    { key: "home", path: "/" },
    { key: "services", path: "/services" },
    { key: "projects", path: "/projects" },
    { key: "gallery", path: "/gallery" },
    { key: "tech", path: "/technologies" },
    { key: "whyUs", path: "/about" },
    { key: "training", path: "/training" },
    { key: "blog", path: "/blog" },
    { key: "team", path: "/team" },
    { key: "faq", path: "/faq" },
  ];

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
  };

  // تحسين حركة اللوجو لتكون طفيفة جداً ومناسبة
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const dx = useSpring(mouseX, { damping: 20, stiffness: 300 });
  const dy = useSpring(mouseY, { damping: 20, stiffness: 300 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 1024) return; // تعطيل التأثير في الموبايل للأداء
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX - innerWidth / 2) / 40);
    mouseY.set((clientY - innerHeight / 2) / 40);
  };

  return (
    <header
      onMouseMove={handleMouseMove}
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 flex items-center justify-center ${
        scrolled || open
          ? "h-20 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 shadow-sm"
          : "h-20 md:h-28 bg-transparent"
      }`}
    >
      <div className="max-w-[1920px] w-full mx-auto px-5 md:px-10 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <motion.div
          style={{ x: dx, y: dy }}
          onClick={() => { navigate("/"); setOpen(false); }}
          className="flex items-center gap-3 md:gap-4 cursor-pointer group shrink-0 pointer-events-auto"
        >
          <div className="relative h-10 w-10 md:h-12 md:w-12 overflow-hidden rounded-xl shadow-md bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 transition-transform group-hover:scale-105">
            <img
              src="/assets/images/93227c_755d67bf670e44d78567525fdb27b6f1~mv2.avif"
              alt="Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <span className="font-bold text-lg md:text-2xl tracking-tight text-gray-900 dark:text-white leading-none">
              Geo<span className="text-blue-600 dark:text-blue-400">Informatics</span>
            </span>
            <span className="text-[9px] md:text-[11px] font-semibold tracking-[0.05em] text-gray-400 dark:text-gray-500 uppercase mt-1 md:mt-1.5 leading-none">
              {t("navbar.forInformationSystems")}
            </span>
          </div>
        </motion.div>

        {/* NAVIGATION - Desktop */}
        <nav className="hidden xl:flex items-center gap-1 bg-gray-50 dark:bg-gray-800/40 backdrop-blur-md p-1.5 rounded-2xl border border-gray-100 dark:border-gray-700/50">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => `
                relative px-4 py-2 text-[12px] 2xl:text-[13px] font-bold uppercase tracking-wide transition-all duration-300 rounded-xl
                ${isActive
                  ? "text-white"
                  : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"}
              `}
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{t(`navbar.${link.key}`)}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-blue-600 dark:bg-blue-500 rounded-xl"
                      transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 md:gap-4 shrink-0">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            className="w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700 font-bold text-xs md:text-sm"
          >
            {i18n.language === "en" ? "AR" : "EN"}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            onClick={() => navigate("/contact")}
            className="hidden lg:flex items-center gap-2 px-6 h-11 bg-blue-600 text-white rounded-xl font-bold text-[11px] uppercase tracking-widest shadow-lg shadow-blue-600/20"
          >
            {t("navbar.contact")} <Zap size={13} fill="currentColor" />
          </motion.button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden w-9 h-9 md:w-11 md:h-11 flex items-center justify-center rounded-xl bg-blue-600 text-white transition-transform active:scale-90"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 xl:hidden overflow-y-auto shadow-2xl max-h-[85vh]"
          >
            <div className="p-4 flex flex-col gap-1">
              {links.map((link, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={link.path}
                >
                  <NavLink
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `
                      flex items-center justify-between p-4 rounded-xl transition-all
                      ${isActive 
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400" 
                        : "hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"}
                      text-sm font-bold uppercase tracking-wide
                    `}
                  >
                    {t(`navbar.${link.key}`)}
                    <ArrowRight size={16} className={isArabic ? "rotate-180" : ""} />
                  </NavLink>
                </motion.div>
              ))}
              
              {/* Contact Button in Mobile Menu */}
              <button
                onClick={() => { navigate("/contact"); setOpen(false); }}
                className="mt-4 flex items-center justify-center gap-2 p-4 bg-blue-600 text-white rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-blue-600/20"
              >
                {t("navbar.contact")} <Zap size={16} fill="currentColor" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}