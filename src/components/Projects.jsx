import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBuilding, FaMapMarkedAlt, FaGlobe, FaTree,
  FaBolt, FaChartLine, FaSatellite, FaCube,
  FaArrowRight, FaArrowLeft, FaTimes
} from "react-icons/fa";

const projectDefinitions = [
  { id: "1", jsonKey: "elDabaa", category: "Transport", icon: <FaBuilding />, image: "/assets/images/7.png" },
  { id: "2", jsonKey: "kalabsha", category: "Transport", icon: <FaMapMarkedAlt />, image: "/assets/images/8.png" },
  { id: "3", jsonKey: "qous", category: "Transport", icon: <FaGlobe />, image: "/assets/images/9.png" },
  { id: "4", jsonKey: "dahshour", category: "Transport", icon: <FaBolt />, image: "/assets/images/10.png" },
  { id: "5", jsonKey: "regionalRing", category: "Transport", icon: <FaChartLine />, image: "/assets/images/11.png" },
  { id: "6", jsonKey: "qenaLuxor", category: "Transport", icon: <FaSatellite />, image: "/assets/images/12.png" },
  { id: "7", jsonKey: "westUpperEgypt", category: "Environment", icon: <FaTree />, image: "/assets/images/13.png" },
  { id: "8", jsonKey: "medar", category: "Environment", icon: <FaSatellite />, image: "/assets/images/14.png" },
  { id: "9", jsonKey: "disposalKsa", category: "Environment", icon: <FaTree />, image: "/assets/images/15.png" },
  { id: "10", jsonKey: "rsKsa", category: "Environment", icon: <FaGlobe />, image: "/assets/images/16.jpg" },
  { id: "11", jsonKey: "tuwaik", category: "Private", icon: <FaGlobe />, image: "/assets/images/1.png" },
  { id: "12", jsonKey: "omanMarina", category: "Private", icon: <FaMapMarkedAlt />, image: "/assets/images/2.jpg" },
  { id: "13", jsonKey: "goldenBeach", category: "Private", icon: <FaCube />, image: "/assets/images/3.png" },
  { id: "14", jsonKey: "newObour", category: "NUCA", icon: <FaChartLine />, image: "/assets/images/4.png" },
  { id: "15", jsonKey: "newSuez", category: "NUCA", icon: <FaChartLine />, image: "/assets/images/5.png" },
  { id: "16", jsonKey: "mayCity", category: "NUCA", icon: <FaChartLine />, image: "/assets/images/6.png" }
];

export default function Projects() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(null);
  const [filter, setFilter] = useState("All");
  const isRTL = i18n.language === "ar";

  const categories = [
    { id: "All", label: t("projects.all") },
    { id: "Transport", label: t("projects.transport") },
    { id: "Environment", label: t("projects.environment") },
    { id: "Private", label: t("projects.private") },
    { id: "NUCA", label: t("projects.nuca") }
  ];

  const getProjectWithTranslation = (p) => ({
    ...p,
    shortTitle: t(`projects.items.${p.jsonKey}.shortTitle`),
    title: t(`projects.items.${p.jsonKey}.title`),
    entity: t(`projects.items.${p.jsonKey}.entity`),
    description: t(`projects.items.${p.jsonKey}.description`),
    highlights: t(`projects.items.${p.jsonKey}.highlights`, { returnObjects: true }) || []
  });

  const filteredProjects = projectDefinitions.filter(p => filter === "All" || p.category === filter);

  const handleNext = () => {
    const currentIndex = projectDefinitions.findIndex(p => p.id === active.id);
    setActive(getProjectWithTranslation(projectDefinitions[(currentIndex + 1) % projectDefinitions.length]));
  };

  const handlePrev = () => {
    const currentIndex = projectDefinitions.findIndex(p => p.id === active.id);
    setActive(getProjectWithTranslation(projectDefinitions[(currentIndex - 1 + projectDefinitions.length) % projectDefinitions.length]));
  };

  return (
    <section className={`bg-slate-50 dark:bg-[#030712] py-32 transition-colors duration-700 relative ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em] mb-6">
            {t("projects.strategicPortfolio")}
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white leading-tight">
            {t("projects.delivering")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">{t("projects.spatialIntelligence")}</span> <br /> 
            {t("projects.atNationalScale")}
          </h2>
          <p className="mt-6 text-lg text-slate-500 dark:text-slate-400 leading-relaxed">{t("projects.pageDescription")}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-20">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${filter === cat.id ? "bg-blue-600 text-white shadow-xl scale-105" : "bg-white dark:bg-slate-900 text-slate-500"}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {filteredProjects.map((p) => {
            const project = getProjectWithTranslation(p);
            return (
              <motion.div
                key={p.id}
                layout
                onClick={() => setActive(project)}
                className="group relative bg-white dark:bg-slate-900 rounded-[3.5rem] overflow-hidden cursor-pointer border border-slate-100 dark:border-slate-800 shadow-2xl"
              >
                <div className="h-[380px] relative overflow-hidden">
                  <img src={p.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 opacity-90" />
                  <div className={`absolute top-8 ${isRTL ? 'right-8' : 'left-8'} w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[1.5rem] flex items-center justify-center text-white text-3xl group-hover:bg-blue-600 transition-all`}>
                    {p.icon}
                  </div>
                </div>
                <div className="p-12 relative">
                  <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.3em] mb-2 block">{project.entity}</span>
                  <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors">{project.shortTitle}</h3>
                  <p className="text-slate-500 dark:text-slate-400 line-clamp-2 text-lg mb-8">{project.description}</p>
                  <div className="flex items-center gap-3 font-black text-xs uppercase tracking-widest text-slate-900 dark:text-white">
                    {t("projects.exploreCaseStudy")} <FaArrowRight className={`${isRTL ? 'rotate-180' : ''} text-blue-600`} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {active && (
            <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} className="absolute inset-0 bg-slate-950/95 backdrop-blur-2xl" />
              <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className={`relative bg-white dark:bg-slate-900 w-full max-w-7xl h-full max-h-[90vh] rounded-[4rem] overflow-hidden flex flex-col md:flex-row shadow-2xl ${isRTL ? 'rtl' : 'ltr'}`}>
                
                <button onClick={() => setActive(null)} className={`absolute top-8 ${isRTL ? 'left-8' : 'right-8'} z-[110] w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all`}>
                  <FaTimes size={22} />
                </button>

                <div className="md:w-1/2 relative min-h-[300px]">
                  <img src={active.image} className="absolute inset-0 w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 p-12 flex flex-col justify-end">
                    <div className="text-blue-500 text-6xl mb-8">{active.icon}</div>
                    <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">{active.title}</h2>
                    <p className="text-white/60 font-bold uppercase tracking-[0.2em] text-sm">{active.entity}</p>
                  </div>
                </div>

                <div className="md:w-1/2 p-12 md:p-20 overflow-y-auto bg-white dark:bg-slate-900">
                  <div className="mb-12">
                    <h4 className="text-blue-600 font-black uppercase text-xs tracking-[0.3em] mb-6">{t("projects.strategicOverview")}</h4>
                    <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed font-medium">{active.description}</p>
                  </div>

                  <div className="mb-16">
                    <h4 className="text-blue-600 font-black uppercase text-xs tracking-[0.3em] mb-8">{t("projects.technicalHighlights")}</h4>
                    <div className="grid gap-5">
                      {active.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-5 p-5 bg-slate-50 dark:bg-slate-800/50 rounded-3xl border border-slate-100 dark:border-slate-800">
                          <div className="w-3 h-3 bg-blue-500 rounded-full shadow-blue-500/50 shadow-lg" />
                          <span className="font-bold text-slate-700 dark:text-slate-200 text-lg">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-12 border-t border-slate-100 dark:border-slate-800">
                    <button onClick={handlePrev} className="flex items-center gap-4 font-black text-sm uppercase hover:text-blue-600 transition-all">
                      <FaArrowLeft className={isRTL ? 'rotate-180' : ''} /> {t("projects.previous")}
                    </button>
                    <button onClick={handleNext} className="flex items-center gap-4 font-black text-sm uppercase hover:text-blue-600 transition-all">
                      {t("projects.next")} <FaArrowRight className={isRTL ? 'rotate-180' : ''} />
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