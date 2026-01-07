import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom"; 
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaChevronDown, FaSearch, FaRobot, FaDatabase,
  FaLightbulb, FaTools, FaShieldAlt, FaInfoCircle, FaHeadset, FaRocket,
  FaNetworkWired, FaMicrochip, FaSatellite, FaCloudUploadAlt, FaCity, FaGlobeAmericas, FaPaperPlane
} from "react-icons/fa";

// Icon Mapping: Linking data IDs to specific React Icons
const iconMapping = {
  1: <FaNetworkWired />, 2: <FaGlobeAmericas />, 3: <FaCity />,
  4: <FaDatabase />, 5: <FaMicrochip />, 6: <FaRobot />,
  7: <FaShieldAlt />, 8: <FaTools />, 9: <FaDatabase />,
  10: <FaSatellite />, 11: <FaSatellite />, 12: <FaGlobeAmericas />,
  13: <FaCloudUploadAlt />, 14: <FaShieldAlt />, 15: <FaHeadset />,
  16: <FaInfoCircle />, 17: <FaRocket />, 18: <FaLightbulb />
};

export default function FAQ() {
  const { t, i18n } = useTranslation();
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all"); // Using programmatic key "all"
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const isRtl = i18n.language === "ar";

  // Fetching data from translation JSON
  const faqData = t("faq.questions", { returnObjects: true }) || [];
  const categoriesFromI18n = t("faq.categories", { returnObjects: true }) || {};

  // Convert categories object to keys array for easy mapping
  const categoryKeys = Object.keys(categoriesFromI18n);

  // Intelligent Filtering Logic
  const filteredFaqs = useMemo(() => {
    return faqData.map(faq => ({
      ...faq,
      icon: iconMapping[faq.id]
    })).filter(faq => {
      // Get the translated label of the currently selected filter
      const selectedCategoryLabel = categoriesFromI18n[filter];
      
      // Category Match: If filter is "all" or question category matches the translated filter label
      const matchesCategory = filter === "all" || faq.category === selectedCategoryLabel;
      
      // Search Match: Check if search term exists in question or answer
      const matchesSearch = 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
        
      return matchesCategory && matchesSearch;
    });
  }, [filter, searchTerm, faqData, categoriesFromI18n]);

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="relative py-32 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden font-sans">
      
      {/* Ambient Background Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-indigo-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] border border-blue-100 dark:border-blue-800"
          >
            {t("faq.ui.badge")}
          </motion.span>
          <h2 className="text-5xl md:text-8xl font-black text-gray-900 dark:text-white mt-8 tracking-tighter uppercase italic leading-none">
            {t("faq.ui.title")} <span className="text-blue-600">{t("faq.ui.titleHighlight")}</span>
          </h2>
          
          {/* Search Bar Container */}
          <div className="relative max-w-3xl mx-auto mt-12 group">
            <FaSearch className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 text-blue-600 z-10`} />
            <input 
              type="text"
              placeholder={t("faq.ui.searchPlaceholder")}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full ${isRtl ? 'pr-16 pl-8' : 'pl-16 pr-8'} py-7 bg-gray-50 dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 rounded-[2.5rem] focus:ring-4 focus:ring-blue-600/10 focus:border-blue-600 outline-none transition-all text-lg font-bold shadow-2xl dark:text-white`}
            />
          </div>
        </div>

        {/* Categories Navigation Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categoryKeys.map((key) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                filter === key 
                ? "bg-blue-600 text-white shadow-xl scale-105" 
                : "bg-white dark:bg-gray-900 text-gray-500 border border-gray-200 dark:border-gray-800 hover:border-blue-500"
              }`}
            >
              {categoriesFromI18n[key]}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List with Framer Motion Layout animations */}
        <div className="grid grid-cols-1 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={`group rounded-[2.5rem] border-2 transition-all duration-500 overflow-hidden ${
                    openId === faq.id 
                    ? "bg-blue-50/20 dark:bg-blue-900/10 border-blue-600/40 shadow-lg" 
                    : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
                  }`}
                >
                  {/* Accordion Trigger */}
                  <button
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full p-8 md:p-10 flex items-center justify-between"
                  >
                    <div className={`flex items-center gap-8 ${isRtl ? 'flex-row-reverse text-right' : 'text-left'}`}>
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-all duration-500 flex-shrink-0 ${
                        openId === faq.id ? "bg-blue-600 text-white shadow-lg rotate-[360deg]" : "bg-gray-100 dark:bg-gray-800 text-gray-400 group-hover:text-blue-600"
                      }`}>
                        {faq.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-blue-600 tracking-[0.3em] uppercase block mb-2">{faq.category}</span>
                        <h3 className={`text-xl md:text-2xl font-black transition-colors ${openId === faq.id ? "text-blue-600" : "text-gray-900 dark:text-white"}`}>
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <FaChevronDown className={`transition-transform duration-500 flex-shrink-0 ${openId === faq.id ? "rotate-180 text-blue-600" : "text-gray-400"}`} />
                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence>
                    {openId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                      >
                        <div className={`px-10 pb-12 ${isRtl ? 'md:mr-24' : 'md:ml-24'} border-t border-blue-100 dark:border-blue-900/20 pt-10`}>
                          <p className="text-gray-600 dark:text-gray-400 text-xl leading-relaxed font-medium max-w-4xl">
                            {faq.answer}
                          </p>
                          <div className="mt-8 flex gap-4">
                            <button className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-blue-600/20 hover:scale-105 transition-transform">{t("faq.ui.learnMore")}</button>
                            <button className="px-6 py-2 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-xl text-[10px] font-black uppercase italic">{t("faq.ui.techDocs")}</button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))
            ) : (
              /* No Results State */
              <div className="text-center py-20 bg-gray-50 dark:bg-gray-900 rounded-[3rem] border-4 border-dashed border-gray-100 dark:border-gray-800">
                <FaSearch className="mx-auto text-5xl text-gray-200 mb-6" />
                <h3 className="text-2xl font-black text-gray-400 uppercase tracking-tighter">{t("faq.ui.noResults")}</h3>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* --- Custom Question Submission Form Section --- */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 max-w-5xl mx-auto"
        >
          <div className="relative p-1 md:p-1.5 rounded-[3.5rem] bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 shadow-2xl">
            <div className="bg-white dark:bg-gray-900 rounded-[3.3rem] p-8 md:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                
                {/* Form Information */}
                <div className={isRtl ? 'text-right' : 'text-left'}>
                  <div className="w-20 h-20 bg-blue-600/10 rounded-[2rem] flex items-center justify-center text-blue-600 text-3xl mb-8">
                    <FaHeadset className="animate-pulse" />
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tighter leading-none">
                    {t("faq.form.title1")} <br /> <span className="text-blue-600 italic">{t("faq.form.title2")}</span>
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 font-medium text-lg mb-8 leading-relaxed">
                    {t("faq.form.desc")}
                  </p>
                  
                  <div className={`flex items-center gap-4 text-xs font-black text-blue-600 uppercase tracking-[0.3em] ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <span className="flex h-3 w-3 rounded-full bg-blue-600 animate-ping"></span>
                    {t("faq.form.status")}
                  </div>
                </div>

                {/* Form Input Fields */}
                <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Sent!"); }}>
                  <input type="text" placeholder={t("faq.form.inputName")} className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all" required />
                  <input type="email" placeholder={t("faq.form.inputEmail")} className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all" required />
                  <textarea placeholder={t("faq.form.inputMsg")} rows="4" className="w-full px-8 py-5 bg-gray-50 dark:bg-gray-800/50 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl text-gray-700 dark:text-white font-bold transition-all resize-none" required></textarea>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-6 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-[0.3em] shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-4 hover:bg-blue-700 transition-all text-xs">
                    {t("faq.form.btn")} <FaPaperPlane className={isRtl ? 'rotate-180' : ''} />
                  </motion.button>
                </form>

              </div>
            </div>
          </div>
        </motion.div>

        {/* Final Enterprise Call to Action (CTA) */}
        <div className="mt-20 bg-gray-900 dark:bg-blue-600 rounded-[3rem] p-10 md:p-16 text-center text-white relative shadow-2xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="relative z-10">
            <FaRocket className="mx-auto text-4xl mb-6 text-blue-400" />
            <h2 className="text-3xl md:text-5xl font-black mb-6 uppercase leading-tight tracking-tighter">
              {t("faq.cta.title")} <br /> 
              <span className="italic underline decoration-blue-400">{t("faq.cta.highlight")}</span>
            </h2>
            <p className="text-blue-100/70 mb-10 max-w-xl mx-auto text-sm font-medium uppercase tracking-widest">
              {t("faq.cta.desc")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => navigate('/contact')} className="px-8 py-4 bg-white text-blue-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl">
                {t("faq.cta.btnPrimary")}
              </button>
              <button className="px-8 py-4 bg-transparent border-2 border-white/20 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition-colors">
                {t("faq.cta.btnSecondary")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}