import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaGlobeAmericas, FaSatellite, FaCube, 
  FaDatabase, FaArrowRight, FaCheckCircle, FaTimes, FaChartBar,
  FaShieldAlt, FaMicrochip, FaProjectDiagram, FaBolt, FaDraftingCompass,
  FaLayerGroup
} from "react-icons/fa";

const serviceDefinitions = [
  { id: "enterprise-gis", jsonKey: "enterpriseGis", icon: <FaGlobeAmericas />, image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200", tags: ["ArcGIS Enterprise", "PostGIS", "Cloud Native"] },
  { id: "remote-sensing", jsonKey: "remoteSensing", icon: <FaSatellite />, image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200", tags: ["Deep Learning", "Sentinel-2", "Object Detection"] },
  { id: "drone-mapping", jsonKey: "droneMapping", icon: <FaDraftingCompass />, image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1200", tags: ["LiDAR", "Photogrammetry", "RTK"] },
  { id: "digital-twins", jsonKey: "digitalTwins", icon: <FaCube />, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200", tags: ["CityEngine", "BIM", "IoT Integration"] },
  { id: "data-engineering", jsonKey: "dataEngineering", icon: <FaDatabase />, image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1200", tags: ["Big Data", "Data Cleaning", "Cloud"] },
  { id: "business-intelligence", jsonKey: "businessIntelligence", icon: <FaChartBar />, image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200", tags: ["Spatial Dashboards", "ROI", "Demographics"] }
];

export default function Services() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(null);
  const navigate = useNavigate();
  const { hash } = useLocation();
  const isRTL = i18n.language === "ar";

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const found = serviceDefinitions.find(s => s.id === targetId);
      if (found) {
        setTimeout(() => {
          handleOpenModal(found);
          document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 400);
      }
    }
  }, [hash]);

  const handleOpenModal = (service) => {
    const translatedData = {
      ...service,
      title: t(`services.items.${service.jsonKey}.title`),
      subtitle: t(`services.items.${service.jsonKey}.subtitle`),
      extendedContent: t(`services.items.${service.jsonKey}.extendedContent`),
      features: t(`services.items.${service.jsonKey}.features`, { returnObjects: true }) || [],
      process: t(`services.items.${service.jsonKey}.process`, { returnObjects: true }) || [],
      businessValue: t(`services.items.${service.jsonKey}.businessValue`)
    };
    setActive(translatedData);
  };

  return (
    <div className={`bg-white dark:bg-gray-950 transition-colors duration-500 min-h-screen font-sans ${isRTL ? 'rtl' : 'ltr'}`}>
      
      {/* Hero Section */}
      <section className="relative pt-32 md:pt-44 pb-12 md:pb-20 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-6 inline-block"
          >
            {t("services.pageTitle")}
          </motion.span>
          <h1 className="text-4xl md:text-7xl font-black text-gray-900 dark:text-white mb-6 md:mb-8 tracking-tighter uppercase leading-[1.1]">
            {t("services.pageSubtitle")} <span className="text-blue-600 italic block md:inline">{t("services.pageSubtitleHighlight")}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400 text-base md:text-xl font-medium leading-relaxed px-4">
            {t("services.pageDescription")}
          </p>
        </div>
      </section>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-6 pb-20 md:pb-40 space-y-20 md:space-y-32">
        {serviceDefinitions.map((service, index) => (
          <motion.div 
            key={service.id} id={service.id}
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 md:gap-16 items-center group`}
          >
            {/* Image Box */}
            <div className="w-full lg:w-1/2 relative">
              <div 
                onClick={() => handleOpenModal(service)}
                className="relative rounded-[2rem] md:rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-700 group-hover:scale-[1.02]"
              >
                <img src={service.image} alt={service.id} className="w-full h-[300px] md:h-[450px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-transparent to-transparent opacity-80" />
                <div className={`absolute bottom-6 md:bottom-10 ${isRTL ? 'right-6 md:right-10' : 'left-6 md:left-10'}`}>
                  <span className="text-white/70 font-mono text-[10px] md:text-sm tracking-widest uppercase mb-2 block">{t("services.focusArea")} // 0{index + 1}</span>
                  <h4 className="text-white text-2xl md:text-3xl font-black tracking-tighter uppercase italic leading-none">
                    {t(`services.items.${service.jsonKey}.subtitle`)}
                  </h4>
                </div>
              </div>
            </div>

            {/* Content Box */}
            <div className="w-full lg:w-1/2 space-y-6 md:space-y-8 text-start">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl md:text-3xl shadow-xl shadow-blue-600/20 shrink-0">
                  {service.icon}
                </div>
                <h2 className="text-2xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-tight">
                  {t(`services.items.${service.jsonKey}.title`)}
                </h2>
              </div>

              <p className={`text-gray-600 dark:text-gray-400 text-lg md:text-xl leading-relaxed font-medium italic border-blue-600 ${isRTL ? 'border-r-4 pr-6' : 'border-l-4 pl-6'}`}>
                {t(`services.items.${service.jsonKey}.description`)}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-[9px] md:text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest border border-gray-200 dark:border-gray-700">
                    {tag}
                  </span>
                ))}
              </div>

              <button 
                onClick={() => handleOpenModal(service)}
                className="group flex items-center gap-4 text-[10px] md:text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.3em] hover:gap-6 transition-all"
              >
                {t("services.launchTechnicalBrief")} <FaArrowRight className={isRTL ? 'rotate-180' : ''} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Technical Brief Modal - Optimized for Mobile */}
      <AnimatePresence>
        {active && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] bg-gray-950/95 backdrop-blur-xl flex items-center justify-center md:p-4"
            onClick={() => setActive(null)}
          >
            <motion.div 
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-white dark:bg-gray-900 w-full max-w-6xl h-full md:h-auto md:max-h-[92vh] md:rounded-[3.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-gray-200 dark:border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button - Sticky for Mobile */}
              <button 
                onClick={() => setActive(null)} 
                className={`absolute top-6 ${isRTL ? 'left-6' : 'right-6'} z-[310] w-12 h-12 rounded-full bg-gray-950/20 md:bg-gray-100 dark:md:bg-gray-800 text-white md:text-gray-500 flex items-center justify-center backdrop-blur-md`}
              >
                <FaTimes size={20} />
              </button>

              {/* Modal Sidebar (Specs) */}
              <div className="w-full lg:w-[35%] bg-gray-50 dark:bg-gray-800/40 p-8 md:p-10 flex flex-col border-r border-gray-100 dark:border-gray-800 overflow-y-auto max-h-[40vh] md:max-h-none shrink-0">
                <div className="hidden md:block relative rounded-[2rem] overflow-hidden mb-8 h-48 shadow-lg">
                  <img src={active.image} className="w-full h-full object-cover" alt="" />
                </div>
                
                <div className="space-y-6 md:space-y-8">
                  <div>
                    <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2 italic">
                      <FaMicrochip /> {t("services.techStack")}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {active.tags.map(t => (
                        <span key={t} className="px-3 py-1.5 bg-white dark:bg-gray-800 rounded-xl text-[10px] font-bold text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-gray-700">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4 flex items-center gap-2 italic">
                      <FaProjectDiagram /> {t("services.implementationProcess")}
                    </h5>
                    <div className="grid grid-cols-1 gap-3 text-start">
                      {active.process.map((step, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs font-bold text-gray-600 dark:text-gray-400">
                          <span className="w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center text-[10px] shrink-0">{i+1}</span>
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Main Content */}
              <div className="flex-1 p-8 md:p-16 overflow-y-auto relative text-start bg-white dark:bg-gray-900">
                <div className="flex items-center gap-4 mb-6">
                   <div className="text-blue-600 text-3xl md:text-4xl shrink-0">{active.icon}</div>
                   <h2 className="text-2xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic leading-none">{active.title}</h2>
                </div>
                
                <p className="text-gray-500 dark:text-gray-400 text-base md:text-xl leading-relaxed mb-10 font-medium">
                  {active.extendedContent}
                </p>

                <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.3em] mb-6 flex items-center gap-2 italic">
                  <FaLayerGroup /> {t("services.solutionCapabilities")}
                </h5>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-12">
                  {active.features.map(f => (
                    <div key={f} className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/40 border border-transparent">
                      <FaCheckCircle className="text-blue-500 mt-1 shrink-0" />
                      <span className="text-xs md:text-sm font-bold text-gray-700 dark:text-gray-300 leading-tight">{f}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-auto pb-10 md:pb-0">
                   <button 
                    onClick={() => navigate("/contact")}
                    className="flex-1 py-4 md:py-5 bg-gray-950 dark:bg-blue-600 text-white rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] shadow-2xl"
                   >
                    {t("services.requestTechnicalProposal")}
                   </button>
                   <button 
                    onClick={() => setActive(null)}
                    className="px-10 py-4 md:py-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em]"
                   >
                    {t("services.closeBrief")}
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}