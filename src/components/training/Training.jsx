import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaMapMarkedAlt, FaProjectDiagram, FaNetworkWired, 
  FaLaptopCode, FaGlobe, FaCogs, FaTimes, 
  FaArrowRight, FaTerminal 
} from "react-icons/fa";

import GISFundamentals from "./courses/GISFundamentals";
import QCAndAutomation from "./courses/QCAndAutomation";
import ModelBuilder from "./courses/ModelBuilder";
import NetworkAnalysis from "./courses/NetworkAnalysis";
import SpatialAnalysis from "./courses/SpatialAnalysis";
import ArcGISOnline from "./courses/ArcGISOnline";

export default function TrainingCenterFinal() {
  const { t, i18n } = useTranslation();
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [filter, setFilter] = useState("All");
  const isRtl = i18n.language === "ar";

  const courses = [
    { id: "gis", category: "GIS", title: t("training.courses.gis.title"), longDesc: t("training.courses.gis.desc"), tools: ["ArcGIS Pro", "SDE", "Topology"], image: "https://fiveable.me/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fstatic.prod.fiveable.me%2Fsearch-images%252F%2522Geographic_Information_Systems_definition_components_hardware_software_data_analysis_coastal_resilience_engineering%2522-What-Is-Geographic-Information-Systems-Featured.jpg&w=3840&q=75", icon: <FaMapMarkedAlt />, component: GISFundamentals },
    { id: "qc", category: "Automation", title: t("training.courses.qc.title"), longDesc: t("training.courses.qc.desc"), tools: ["Python", "Data Reviewer", "FME"], image: "https://geospatialtraining.com/wp-content/uploads/2025/12/SAM3_B-scaled.jpg", icon: <FaCogs />, component: QCAndAutomation },
    { id: "network", category: "Analysis", title: t("training.courses.network.title"), longDesc: t("training.courses.network.desc"), tools: ["Network Analyst", "Route Solver"], image: "https://www.esri.com/content/dam/esrisites/en-us/arcgis/products/arcgis-network-analyst/redesign/assets/features/network-analyst-features-small-banner-fg.png", icon: <FaNetworkWired />, component: NetworkAnalysis },
    { id: "model", category: "Automation", title: t("training.courses.model.title"), longDesc: t("training.courses.model.desc"), tools: ["Iterators", "ModelBuilder", "Logic"], image: "https://community.esri.com/legacyfs/online/477797_model.jpg", icon: <FaProjectDiagram />, component: ModelBuilder },
    { id: "spatial", category: "Analysis", title: t("training.courses.spatial.title"), longDesc: t("training.courses.spatial.desc"), tools: ["Spatial Analyst", "Raster Math"], image: "https://www.esri.com/about/newsroom/app/uploads/files/2015/04/analysis-finding_sm.jpg", icon: <FaLaptopCode />, component: SpatialAnalysis },
    { id: "online", category: "Web GIS", title: t("training.courses.online.title"), longDesc: t("training.courses.online.desc"), tools: ["AGOL", "Dashboards", "Experience Builder"], image: "https://www.esri.com/content/dam/esrisites/en-us/arcgis/products/arcgis-online/assets/arcgis-online-social-share.jpg", icon: <FaGlobe />, component: ArcGISOnline },
  ];

  const categories = [
    { key: "All", label: t("training.all") },
    { key: "GIS", label: t("training.gis") },
    { key: "Analysis", label: t("training.analysis") },
    { key: "Automation", label: t("training.automation") },
    { key: "Web GIS", label: t("training.webGis") }
  ];

  const activeCourse = courses.find((c) => c.id === activeCourseId);
  const ActiveComponent = activeCourse ? activeCourse.component : null;

  useEffect(() => {
    document.body.style.overflow = activeCourseId ? "hidden" : "unset";
  }, [activeCourseId]);

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="py-16 md:py-24 bg-white dark:bg-[#020617] transition-colors duration-500 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            className="text-blue-600 font-black tracking-[0.2em] md:tracking-[0.3em] uppercase text-[9px] md:text-[10px] bg-blue-50 dark:bg-blue-900/20 px-4 py-2 rounded-full"
          >
            {t("training.academy")}
          </motion.span>
          <motion.h2 
            initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-7xl font-black text-slate-900 dark:text-white mt-6 mb-4 tracking-tighter leading-tight"
          >
            {t("training.title")} <span className="text-blue-600 italic">{t("training.titleItalic")}</span>
          </motion.h2>
        </div>

        {/* Category Navbar - Scrollable on mobile */}
        <div className="sticky top-4 z-40 flex justify-center mb-12 md:mb-20">
          <nav className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-white/10 p-1.5 rounded-2xl md:rounded-3xl shadow-2xl flex gap-1 overflow-x-auto no-scrollbar max-w-full">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className={`relative whitespace-nowrap px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl font-black text-[10px] md:text-[11px] uppercase tracking-widest transition-all duration-300
                  ${filter === cat.key ? "text-white" : "text-slate-500 hover:text-blue-600 dark:text-slate-400"}`}
              >
                {filter === cat.key && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-blue-600 rounded-xl md:rounded-2xl z-[-1]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {cat.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Courses Grid - Responsive columns */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          <AnimatePresence mode="popLayout">
            {courses
              .filter((c) => filter === "All" || c.category === filter)
              .map((course) => (
                <motion.div
                  layout key={course.id}
                  initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setActiveCourseId(course.id)}
                  className="group bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-white/5 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
                >
                  <div className="relative h-48 md:h-60 overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className={`absolute top-4 md:top-6 ${isRtl ? 'left-4 md:left-6' : 'right-4 md:right-6'} w-10 h-10 md:w-12 md:h-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-xl md:rounded-2xl flex items-center justify-center text-blue-600 shadow-xl`}>
                      {course.icon}
                    </div>
                  </div>

                  <div className="p-6 md:p-10">
                    <div className="flex items-center gap-2 mb-3 md:mb-4">
                      <FaTerminal className="text-blue-600 text-[10px]" />
                      <span className="text-blue-600 font-black text-[9px] md:text-[10px] uppercase tracking-widest">{course.category}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-3 md:mb-4 leading-tight uppercase tracking-tighter">{course.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm font-bold leading-relaxed mb-6 md:mb-8 line-clamp-2 italic">
                      {course.longDesc}
                    </p>
                    
                    <div className="flex items-center justify-between pt-5 md:pt-6 border-t border-slate-100 dark:border-white/5">
                      <span className="text-[9px] md:text-[10px] font-black text-slate-400 group-hover:text-blue-600 uppercase tracking-widest transition-colors">
                        {t("training.startLearning")}
                      </span>
                      <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg ${isRtl ? 'rotate-180' : ''}`}>
                        <FaArrowRight size={10} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal - Full screen on mobile */}
        <AnimatePresence>
          {activeCourseId && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-2xl flex items-center justify-center p-0 md:p-10"
              onClick={() => setActiveCourseId(null)}
            >
              <motion.div 
                initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "100%", opacity: 0 }}
                className="bg-white dark:bg-slate-900 w-full md:max-w-6xl h-full md:h-auto md:max-h-[90vh] md:rounded-[3rem] shadow-3xl overflow-y-auto relative border-t md:border border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Fixed Close Button for Mobile */}
                <div className={`sticky top-0 ${isRtl ? 'text-left' : 'text-right'} p-4 md:p-8 z-50 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md`}>
                    <button 
                    onClick={() => setActiveCourseId(null)} 
                    className="p-3 md:p-4 bg-slate-100 dark:bg-white/10 rounded-full text-slate-500 hover:text-red-500 transition-all shadow-xl"
                    >
                    <FaTimes size={18} />
                    </button>
                </div>

                <div className="px-6 pb-12 md:px-20 md:pb-20">
                  {ActiveComponent ? (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                      <ActiveComponent />
                    </motion.div>
                  ) : (
                    <div className="text-center text-slate-500 py-20">{t("training.updating")}</div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}