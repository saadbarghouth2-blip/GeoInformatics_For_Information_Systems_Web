import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaCity, FaLeaf, FaTruck, FaSeedling, FaBolt, FaChartLine, 
  FaTimes, FaArrowRight, FaMicrochip, FaGlobeAmericas, FaSatellite 
} from "react-icons/fa";

// Static configuration for GIS Insight categories
const insightsStatic = [
  { 
    id: "urban", 
    icon: <FaCity />, 
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1470&q=80", 
    color: "#3b82f6", 
    stats: ["30% Traffic Reduction", "25% Power Saving", "Digital Twins"] 
  },
  { 
    id: "environment", 
    icon: <FaLeaf />, 
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1470&q=80", 
    color: "#10b981", 
    stats: ["Deforestation Alerts", "Carbon Auditing", "Remote Sensing"] 
  },
  { 
    id: "logistics", 
    icon: <FaTruck />, 
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1470&q=80", 
    color: "#f59e0b", 
    stats: ["15% Fuel Reduction", "99% Delivery Accuracy", "Network Analyst"] 
  },
  { 
    id: "agriculture", 
    icon: <FaSeedling />, 
    image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1470&q=80", 
    color: "#059669", 
    stats: ["40% Less Fertilizer", "20% Yield Increase", "Precision Ag"] 
  },
  { 
    id: "emergency", 
    icon: <FaBolt />, 
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1470&q=80", 
    color: "#ef4444", 
    stats: ["Fastest Response", "Risk Prediction", "Hazus-MH"] 
  },
  { 
    id: "strategy", 
    icon: <FaChartLine />, 
    image: "https://cdn.prod.website-files.com/661d3eb71206816721de681d/661d3eb71206816721de827d_How-to-Master-Retail-Location-Analysis-Using-Location-Data.png", 
    color: "#6366f1", 
    stats: ["High-Confidence ROI", "Market Gap Analysis", "Business Analyst"] 
  }
];

export default function GISInsightsUltra() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [selectedId, setSelectedId] = useState(null);
  const containerRef = useRef(null);

  // Merge static config with translation keys
  const insights = insightsStatic.map(item => ({
    ...item,
    title: t(`insights.items.${item.id}.title`),
    tagline: t(`insights.items.${item.id}.tagline`),
    shortDesc: t(`insights.items.${item.id}.shortDesc`),
    longDesc: t(`insights.items.${item.id}.longDesc`),
    features: t(`insights.items.${item.id}.features`, { returnObjects: true }) || []
  }));

  const activeInsight = insights.find((i) => i.id === selectedId);

  return (
    <section 
      ref={containerRef} 
      dir={isRtl ? "rtl" : "ltr"} 
      className="py-12 md:py-32 bg-slate-50 dark:bg-[#020617] transition-colors duration-700 relative overflow-hidden"
    >
      {/* Dynamic Background Glows - Adjusted for mobile */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 dark:opacity-30">
        <div className={`absolute top-[5%] ${isRtl ? 'right-[-10%]' : 'left-[-10%]'} w-64 h-64 md:w-[500px] md:h-[500px] bg-blue-600 rounded-full blur-[80px] md:blur-[150px]`} />
        <div className={`absolute bottom-[5%] ${isRtl ? 'left-[-10%]' : 'right-[-10%]'} w-64 h-64 md:w-[500px] md:h-[500px] bg-emerald-600 rounded-full blur-[80px] md:blur-[150px]`} />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="mb-10 md:mb-20 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className="flex justify-center mb-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-600/10 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-widest border border-blue-600/20">
              {t('insights.ui.badge')}
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} 
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-7xl lg:text-8xl font-black text-slate-900 dark:text-white tracking-tighter mb-6 leading-[1.1]"
          >
            {t('insights.ui.titleMain')} <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
              {t('insights.ui.titleHighlight')}
            </span>
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }} 
            whileInView={{ opacity: 1 }}
            className="text-sm md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t('insights.ui.description')}
          </motion.p>
        </div>

        {/* Insight Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {insights.map((item, index) => (
            <motion.div
              layoutId={`card-${item.id}`}
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedId(item.id)}
              className="group cursor-pointer bg-white dark:bg-slate-900/40 backdrop-blur-sm rounded-[2rem] p-4 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all shadow-lg hover:shadow-2xl"
            >
              {/* Card Image Container */}
              <div className="relative h-48 md:h-64 rounded-[1.5rem] overflow-hidden mb-5">
                <motion.img 
                  src={item.image} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                
                {/* Floating Icon */}
                <div className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 text-white text-xl group-hover:bg-blue-600 transition-colors`}>
                  {item.icon}
                </div>

                {/* Card Text Overlay */}
                <div className={`absolute bottom-5 ${isRtl ? 'right-5 text-right' : 'left-5 text-left'}`}>
                  <p className="text-blue-400 font-bold text-[10px] uppercase tracking-wider mb-1">{item.tagline}</p>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight">{item.title}</h3>
                </div>
              </div>

              {/* Card Footer Content */}
              <div className={`px-2 pb-2 ${isRtl ? 'text-right' : 'text-left'}`}>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-4">
                  {item.shortDesc}
                </p>
                <div className={`flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-[11px] uppercase tracking-tighter ${isRtl ? 'flex-row-reverse' : ''}`}>
                  {t('insights.ui.deepInsight')}
                  <FaArrowRight className={`text-[10px] group-hover:translate-x-1 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Overlay / Details View */}
        <AnimatePresence>
          {selectedId && activeInsight && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              />
              
              <motion.div 
                layoutId={`card-${selectedId}`}
                className="relative bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row"
              >
                {/* Close Button */}
                <button 
                  onClick={() => setSelectedId(null)} 
                  className={`absolute top-4 ${isRtl ? 'left-4' : 'right-4'} z-50 p-3 bg-slate-100 dark:bg-slate-800 hover:bg-red-500 hover:text-white rounded-full transition-all`}
                >
                  <FaTimes size={16} />
                </button>

                {/* Modal Visual Side */}
                <div className="lg:w-1/2 h-40 sm:h-52 lg:h-auto relative">
                  <img src={activeInsight.image} className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/60 to-transparent" />
                  <div className={`absolute bottom-6 ${isRtl ? 'right-6 text-right' : 'left-6 text-left'}`}>
                    <h2 className="text-2xl md:text-4xl font-black text-white leading-none uppercase tracking-tighter">
                      {activeInsight.title}
                    </h2>
                  </div>
                </div>

                {/* Modal Content Side */}
                <div className={`lg:w-1/2 p-6 md:p-12 overflow-y-auto custom-scrollbar ${isRtl ? 'text-right' : 'text-left'}`}>
                  {/* Technology Badge */}
                  <div className={`flex items-center gap-3 mb-6 ${isRtl ? 'flex-row-reverse' : ''}`}>
                    <FaSatellite className="text-2xl text-blue-600" />
                    <div>
                      <p className="text-slate-400 font-bold text-[9px] uppercase tracking-[0.2em]">{t('insights.ui.methodology')}</p>
                      <h4 className="text-sm font-black dark:text-white uppercase tracking-tight">{t('insights.ui.engineProtocol')}</h4>
                    </div>
                  </div>

                  {/* Main Description */}
                  <p className={`text-sm md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8 ${isRtl ? 'border-r-4 pr-4' : 'border-l-4 pl-4'} border-blue-600 font-medium`}>
                    {activeInsight.longDesc}
                  </p>

                  {/* Feature Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {activeInsight.features.map((feat, i) => (
                      <div 
                        key={i} className={`flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700 ${isRtl ? 'flex-row-reverse' : ''}`}
                      >
                        <FaMicrochip className="text-blue-600 text-xs shrink-0" />
                        <span className="font-bold text-[10px] md:text-[11px] dark:text-slate-200 uppercase">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons - Optimized for Mobile (Stacking) */}
                  <div className={`flex flex-col sm:flex-row gap-3 ${isRtl ? 'sm:flex-row-reverse' : ''}`}>
                    <button className="flex-1 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs md:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all">
                      {t('insights.ui.demoBtn')} <FaGlobeAmericas />
                    </button>
                    <button className="flex-1 py-4 border border-slate-200 dark:border-slate-700 dark:text-white rounded-xl font-bold text-xs md:text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                      {t('insights.ui.caseStudiesBtn')}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}