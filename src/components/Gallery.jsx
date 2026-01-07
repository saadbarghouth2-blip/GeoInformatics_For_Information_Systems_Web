import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaExpandAlt, FaTimes, FaLayerGroup, FaInfoCircle, 
  FaArrowRight, FaMicrochip, FaDatabase, FaCompass 
} from "react-icons/fa";

// Project Data Repository
const galleryData = [
  { id: "elDabaa", section: "Transport", src: "/assets/images/7.png" },
  { id: "kalabsha", section: "Transport", src: "/assets/images/8.png" },
  { id: "qous", section: "Transport", src: "/assets/images/9.png" },
  { id: "dahshour", section: "Transport", src: "/assets/images/10.png" },
  { id: "regionalRing", section: "Transport", src: "/assets/images/11.png" },
  { id: "qenaLuxor", section: "Transport", src: "/assets/images/12.png" },
  { id: "westUpperEgypt", section: "Environment", src: "/assets/images/13.png" },
  { id: "medar", section: "Environment", src: "/assets/images/14.png" },
  { id: "disposalKsa", section: "Environment", src: "/assets/images/15.png" },
  { id: "rsKsa", section: "Environment", src: "/assets/images/16.jpg" },
  { id: "tuwaik", section: "Private", src: "/assets/images/1.png" },
  { id: "omanMarina", section: "Private", src: "/assets/images/2.jpg" },
  { id: "goldenBeach", section: "Private", src: "/assets/images/3.png" },
  { id: "newObour", section: "NUCA", src: "/assets/images/4.png" },
  { id: "newSuez", section: "NUCA", src: "/assets/images/5.png" },
  { id: "mayCity", section: "NUCA", src: "/assets/images/6.png" },
];

export default function UnifiedPortfolio() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const [active, setActive] = useState(null);
  
  const sections = ["Transport", "Environment", "Private", "NUCA"];

  return (
    <section 
      dir={isRTL ? "rtl" : "ltr"} 
      className={`bg-gray-50 dark:bg-gray-950 py-12 md:py-32 transition-colors duration-500 relative overflow-hidden ${isRTL ? 'font-arabic' : ''}`}
    >
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* HEADER - Responsive sizing for Mobile vs Desktop */}
        <div className="text-center mb-12 md:mb-28">
          <motion.div 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4 md:mb-6 border border-blue-100 dark:border-blue-800"
          >
            <FaCompass className={isRTL ? "" : "md:animate-spin-slow"} /> {t("gallery.strategicRepository")}
          </motion.div>
          <h2 className="text-2xl md:text-6xl font-black mb-4 md:mb-6 tracking-tight dark:text-white">
            {t("gallery.spatial")} <span className="text-blue-600">{t("gallery.intelligence")}</span> <span className="hidden md:inline">{t("gallery.index")}</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-xs md:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("gallery.portfolioDescription")}
          </p>
        </div>

        {sections.map((sec, sIdx) => {
          const sectionImages = galleryData.filter((img) => img.section === sec);
          return (
            <div key={sec} className="mb-16 md:mb-32">
              {/* SECTION TITLES & PROGRESS INDICATORS */}
              <div className="flex items-center gap-3 md:gap-6 mb-8 md:mb-12">
                <h3 className="text-lg md:text-3xl font-black uppercase tracking-tight italic flex items-center gap-2 md:gap-4 dark:text-white">
                   <span className="text-blue-600 text-sm md:text-3xl">#0{sIdx + 1}</span> {t(`gallery.${sec.toLowerCase()}`)}
                </h3>
                <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800" />
                <span className="text-gray-400 font-bold text-[8px] md:text-xs uppercase tracking-widest">{sectionImages.length} <span className="hidden md:inline">{t("gallery.deployments")}</span></span>
              </div>

              {/* PROJECT GRID - Optimized for scannability */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                {sectionImages.map((img) => (
                  <motion.div
                    key={img.id}
                    onClick={() => setActive(img)}
                    whileHover={{ y: -10 }}
                    className="group bg-white dark:bg-gray-800 rounded-2xl md:rounded-[2.5rem] overflow-hidden cursor-pointer border border-gray-100 dark:border-gray-700 shadow-md md:shadow-xl flex flex-col h-full hover:border-blue-500/30 transition-all"
                  >
                    {/* Image Container with Zoom Effect */}
                    <div className="aspect-video md:aspect-[4/3] overflow-hidden relative">
                      <img src={img.src} alt="Project" className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/60 transition-all flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 px-4 py-2 md:px-6 md:py-3 bg-white text-blue-600 font-black text-[9px] md:text-xs uppercase tracking-widest rounded-full flex items-center gap-2">
                           <FaExpandAlt /> {t("gallery.fullSpecs")}
                        </span>
                      </div>
                    </div>

                    {/* CARD CONTENT */}
                    <div className="p-5 md:p-10 flex flex-col flex-grow text-start">
                      <div className="flex items-center justify-between mb-3 md:mb-4">
                        <span className="text-blue-600 font-black text-[8px] md:text-[10px] uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 bg-blue-50 dark:bg-blue-900/50 rounded-lg">
                          {t(`gallery.items.${img.id}.tech`)}
                        </span>
                        <FaLayerGroup className="text-gray-200 dark:text-gray-700 hidden md:block" />
                      </div>
                      <h4 className="text-base md:text-2xl font-black mb-2 md:mb-4 dark:text-white">{t(`gallery.items.${img.id}.title`)}</h4>
                      <p className="text-gray-500 dark:text-gray-400 text-[10px] md:text-sm line-clamp-2 md:line-clamp-3 mb-4 md:mb-8">{t(`gallery.items.${img.id}.description`)}</p>
                      
                      <div className="mt-auto pt-4 md:pt-6 border-t border-gray-50 dark:border-gray-700 flex items-center justify-between">
                         <span className="text-[8px] md:text-[10px] font-black uppercase text-gray-400 group-hover:text-blue-600 tracking-widest">{t("gallery.caseStudyAnalysis")}</span>
                         <FaArrowRight size={12} className={`text-gray-300 group-hover:text-blue-600 transition-all ${isRTL ? 'rotate-180' : ''}`} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}

        {/* FULLSCREEN MODAL - Premium Experience */}
        <AnimatePresence>
          {active && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="fixed inset-0 z-[100] bg-gray-950/95 backdrop-blur-md md:backdrop-blur-xl flex items-center justify-center p-2 md:p-4"
            >
              <div className="absolute inset-0" onClick={() => setActive(null)} />
              
              <motion.div 
                initial={{ scale: 0.9, y: 20 }} 
                animate={{ scale: 1, y: 0 }} 
                className="relative max-w-6xl w-full bg-white dark:bg-gray-800 rounded-3xl md:rounded-[3.5rem] overflow-hidden flex flex-col lg:flex-row h-auto max-h-[95vh] text-start shadow-2xl"
              >
                
                {/* Modal Visual Content */}
                <div className="lg:w-1/2 bg-gray-100 dark:bg-gray-950 p-4 flex items-center justify-center h-48 md:h-auto">
                  <img src={active.src} className="max-h-full lg:max-h-[80vh] rounded-xl md:rounded-2xl object-contain" alt="Project detail" />
                </div>

                {/* Modal Descriptive Content */}
                <div className="lg:w-1/2 p-6 md:p-16 flex flex-col overflow-y-auto">
                  <span className="text-blue-600 font-black text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] mb-2 md:mb-4">
                    {t("gallery.deploymentPhaseReport")}
                  </span>
                  <h3 className="text-xl md:text-4xl font-black mb-4 md:mb-8 dark:text-white leading-tight">
                    {t(`gallery.items.${active.id}.title`)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-xs md:text-lg mb-6 md:mb-10 leading-relaxed">
                    {t(`gallery.items.${active.id}.description`)}
                  </p>
                  
                  {/* Technical Specifications Grid */}
                  <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-10">
                    <div className="p-3 md:p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                       <FaMicrochip className="text-blue-600 mb-2 md:mb-3 size-3 md:size-4" />
                       <h6 className="text-[7px] md:text-[10px] font-black text-gray-400 uppercase">{t("gallery.architecture")}</h6>
                       <p className="text-[10px] md:text-sm font-bold dark:text-white">{t(`gallery.items.${active.id}.tech`)}</p>
                    </div>
                    <div className="p-3 md:p-5 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700">
                       <FaDatabase className="text-blue-600 mb-2 md:mb-3 size-3 md:size-4" />
                       <h6 className="text-[7px] md:text-[10px] font-black text-gray-400 uppercase">{t("gallery.category")}</h6>
                       <p className="text-[10px] md:text-sm font-bold dark:text-white">{t(`gallery.${active.section.toLowerCase()}`)}</p>
                    </div>
                  </div>

                  {/* Strategic Insights Box */}
                  <div className="p-4 md:p-8 bg-blue-600 rounded-2xl md:rounded-[2.5rem] text-white mb-6 md:mb-10 shadow-xl shadow-blue-600/20">
                    <h5 className="flex items-center gap-2 uppercase text-[7px] md:text-[10px] font-black tracking-widest mb-2 md:mb-4">
                       <FaInfoCircle /> {t("gallery.strategicOutcome")}
                    </h5>
                    <p className="text-[10px] md:text-sm italic font-bold leading-relaxed">"{t(`gallery.items.${active.id}.extra`)}"</p>
                  </div>

                  {/* Primary Action Button */}
                  <button 
                    onClick={() => setActive(null)} 
                    className="w-full py-4 md:py-6 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl md:rounded-3xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] hover:scale-105 transition-all"
                  >
                    {t("gallery.returnToGallery")}
                  </button>
                </div>

                {/* Close Button - Lowered for better accessibility */}
                <button 
                  onClick={() => setActive(null)} 
                  className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'} md:top-10 md:right-10 text-gray-400 p-2 md:p-3 bg-gray-100 dark:bg-gray-700 rounded-full hover:text-red-500 transition-colors shadow-lg`}
                >
                  <FaTimes size={18} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}