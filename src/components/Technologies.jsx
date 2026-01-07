import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FaNodeJs, FaPython, FaServer, FaAws, FaDocker, FaCode, FaTimes, FaSearch, FaChevronRight 
} from "react-icons/fa";
import { 
  SiArcgis, SiQgis, SiTailwindcss, SiPostgresql, SiTerraform, SiKubernetes, 
  SiMapbox, SiOpenlayers, SiApachespark, SiTypescript, SiNextdotjs, SiFlutter, 
  SiLeaflet, SiMongodb, SiRedis, SiElasticsearch, SiFigma, SiGithubactions,
  SiGooglecloud, SiGraphql
} from "react-icons/si";

function Technologies() {
  const { t, i18n } = useTranslation();
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState(null);
  const isRtl = i18n.language === "ar";

  const technologies = [
    { name: "ArcGIS Pro", icon: <SiArcgis />, color: "#007AC2", category: "Geospatial", key: "arcgis", features: ["enterprise", "security", "cloud"] },
    { name: "Mapbox GL JS", icon: <SiMapbox />, color: "#4264fb", category: "Geospatial", key: "mapbox", features: ["performance", "frontend", "vector"] },
    { name: "PostGIS", icon: <SiPostgresql />, color: "#336791", category: "Geospatial", key: "postgis", features: ["database", "spatial", "opensource"] },
    { name: "GeoServer", icon: <FaServer />, color: "#62A0D3", category: "Geospatial", key: "geoserver", features: ["ogc", "server", "interoperable"] },
    { name: "OpenLayers", icon: <SiOpenlayers />, color: "#273B81", category: "Geospatial", key: "openlayers", features: ["advanced", "web", "robust"] },
    { name: "Leaflet", icon: <SiLeaflet />, color: "#199900", category: "Geospatial", key: "leaflet", features: ["lightweight", "mobile", "simple"] },
    { name: "QGIS Desktop", icon: <SiQgis />, color: "#589632", category: "Geospatial", key: "qgis", features: ["desktop", "analysis", "plugins"] },
    { name: "Next.js", icon: <SiNextdotjs />, color: "#000000", category: "Frontend", key: "nextjs", features: ["ssr", "performance", "fullstack"] },
    { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", category: "Frontend", key: "typescript", features: ["typesafe", "robust", "scalable"] },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "#06B6D4", category: "Frontend", key: "tailwind", features: ["styling", "responsive", "modern"] },
    { name: "GraphQL", icon: <SiGraphql />, color: "#E10098", category: "Frontend", key: "graphql", features: ["api", "query", "efficient"] },
    { name: "Figma", icon: <SiFigma />, color: "#F24E1E", category: "Frontend", key: "figma", features: ["design", "prototype", "collaboration"] },
    { name: "Node.js", icon: <FaNodeJs />, color: "#339933", category: "Backend", key: "nodejs", features: ["realtime", "backend", "scalable"] },
    { name: "Python / AI", icon: <FaPython />, color: "#3776AB", category: "Backend", key: "python", features: ["automation", "ai", "data"] },
    { name: "Apache Spark", icon: <SiApachespark />, color: "#E25A1C", category: "Backend", key: "spark", features: ["bigdata", "analytics", "distributed"] },
    { name: "Elasticsearch", icon: <SiElasticsearch />, color: "#005571", category: "Backend", key: "elastic", features: ["search", "indexing", "fast"] },
    { name: "Redis", icon: <SiRedis />, color: "#DC382D", category: "Backend", key: "redis", features: ["caching", "performance", "inmemory"] },
    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", category: "Backend", key: "mongodb", features: ["nosql", "flexible", "document"] },
    { name: "AWS", icon: <FaAws />, color: "#FF9900", category: "Cloud & DevOps", key: "aws", features: ["cloud", "infrastructure", "global"] },
    { name: "Google Cloud", icon: <SiGooglecloud />, color: "#4285F4", category: "Cloud & DevOps", key: "gcp", features: ["cloud", "analytics", "hosting"] },
    { name: "Kubernetes", icon: <SiKubernetes />, color: "#326CE5", category: "Cloud & DevOps", key: "k8s", features: ["orchestration", "containers", "devops"] },
    { name: "Docker", icon: <FaDocker />, color: "#2496ED", category: "Cloud & DevOps", key: "docker", features: ["containers", "isolated", "portable"] },
    { name: "Terraform", icon: <SiTerraform />, color: "#7B42BC", category: "Cloud & DevOps", key: "terraform", features: ["iac", "automation", "multicloud"] },
    { name: "GitHub Actions", icon: <SiGithubactions />, color: "#2088FF", category: "Cloud & DevOps", key: "github_actions", features: ["cicd", "automation", "workflow"] },
    { name: "Flutter", icon: <SiFlutter />, color: "#02569B", category: "Mobile", key: "flutter", features: ["crossplatform", "mobile", "performance"] },
  ];

  const categories = ["All", "Geospatial", "Frontend", "Backend", "Cloud & DevOps", "Mobile"];

  const filteredItems = useMemo(() => {
    return technologies.filter((t_item) => {
      const matchesSearch = t_item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === "All" || t_item.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="py-12 md:py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-500 min-h-screen">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        
        {/* Header Section - Responsive Layout */}
        <div className="flex flex-col xl:flex-row justify-between items-start gap-8 mb-12 md:mb-16">
          <div className="w-full xl:max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-blue-600 font-black text-[10px] md:text-xs uppercase tracking-[0.3em] block mb-3 text-center md:text-left">
                {t("tech.subheading")}
              </span>
              <h2 className="text-3xl md:text-6xl font-black text-gray-900 dark:text-white mb-6 tracking-tighter leading-tight uppercase text-center md:text-left">
                {t("tech.title_part1")} <span className="text-blue-600">{t("tech.title_part2")}</span>
              </h2>
            </motion.div>
            
            {/* Horizontal Scroll Categories for Mobile */}
            <div className="flex overflow-x-auto pb-4 md:pb-0 md:flex-wrap gap-2 no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest border ${activeFilter === cat ? "bg-blue-600 text-white border-transparent shadow-lg shadow-blue-600/30" : "bg-white dark:bg-gray-900 text-gray-500 border-gray-100 dark:border-gray-800"}`}
                >
                  {t(`tech_categories.${cat}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar - Full width on mobile */}
          <div className="relative w-full xl:w-96">
            <FaSearch className={`absolute ${isRtl ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-gray-400`} />
            <input 
              type="text" 
              placeholder={t("tech.search_placeholder")} 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-4 md:py-5 bg-white dark:bg-gray-900 border-2 border-transparent focus:border-blue-600 outline-none rounded-2xl shadow-sm dark:text-white font-bold text-xs uppercase tracking-widest"
            />
          </div>
        </div>

        {/* Grid & Inspector Area */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Grid Container - Dynamic Columns */}
          <div className={`w-full transition-all duration-500 grid gap-4 md:gap-6 
            ${selectedTech 
              ? 'lg:w-2/3 grid-cols-2 sm:grid-cols-3' 
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'}`}>
            
            <AnimatePresence mode="popLayout">
              {filteredItems.map((tech) => (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedTech(tech)}
                  style={{ 
                    borderColor: selectedTech?.name === tech.name ? tech.color : 'transparent',
                    backgroundColor: selectedTech?.name === tech.name ? `${tech.color}10` : ''
                  }}
                  className={`group relative p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] cursor-pointer border-2 transition-all aspect-square flex flex-col items-center justify-center text-center 
                    ${selectedTech?.name === tech.name 
                      ? "bg-white dark:bg-gray-900 shadow-xl" 
                      : "bg-white dark:bg-gray-900/50 text-gray-800 dark:text-white border-gray-100 dark:border-gray-800"}`}
                >
                  <div className="text-3xl md:text-5xl mb-4 transition-transform group-hover:scale-110" style={{ color: tech.color }}>
                    {tech.icon}
                  </div>
                  <h4 className="font-black text-sm md:text-lg leading-tight uppercase tracking-tighter">{tech.name}</h4>
                  <p className="text-[8px] md:text-[9px] font-black uppercase tracking-widest mt-2 opacity-40">{tech.category}</p>
                  
                  {/* Selected Indicator for Desktop */}
                  {selectedTech?.name === tech.name && (
                    <motion.div layoutId="active-glow" className="absolute inset-0 rounded-[1.5rem] md:rounded-[2rem] ring-2 ring-blue-600 pointer-events-none" />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Sidebar / Mobile Bottom Sheet */}
          <AnimatePresence>
            {selectedTech && (
              <>
                {/* Mobile Backdrop */}
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setSelectedTech(null)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] lg:hidden"
                />
                
                <motion.div
                  initial={window.innerWidth < 1024 ? { y: "100%" } : { x: 100, opacity: 0 }}
                  animate={window.innerWidth < 1024 ? { y: 0 } : { x: 0, opacity: 1 }}
                  exit={window.innerWidth < 1024 ? { y: "100%" } : { x: 100, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="fixed bottom-0 left-0 right-0 z-[101] lg:relative lg:z-10 lg:w-1/3 w-full bg-white dark:bg-gray-900 p-8 md:p-10 rounded-t-[2.5rem] lg:rounded-[3.5rem] shadow-2xl border-t lg:border border-gray-100 dark:border-gray-800 lg:sticky lg:top-10 max-h-[85vh] overflow-y-auto"
                >
                  {/* Mobile Handle */}
                  <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-8 lg:hidden" onClick={() => setSelectedTech(null)} />
                  
                  <button onClick={() => setSelectedTech(null)} className="absolute top-8 right-8 text-gray-400 hover:text-red-500 transition-colors hidden lg:block">
                    <FaTimes size={24} />
                  </button>

                  <div className="flex flex-col items-center text-center mb-8 md:mb-10">
                    <div className="p-6 md:p-8 bg-gray-50 dark:bg-gray-950 rounded-[2rem] md:rounded-[3rem] text-6xl md:text-8xl mb-6 shadow-inner" style={{ color: selectedTech.color }}>
                      {selectedTech.icon}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tighter">
                      {selectedTech.name}
                    </h3>
                    <span className="bg-blue-50 dark:bg-blue-900/20 text-blue-600 px-4 py-1 rounded-full font-black text-[9px] uppercase tracking-widest mt-4">
                      Expertise Level: High
                    </span>
                  </div>

                  <div className="space-y-6 md:space-y-8">
                    <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg leading-relaxed text-center font-medium italic">
                      "{t(`tech_desc.${selectedTech.key}`)}"
                    </p>
                    <div className="grid gap-3">
                      {selectedTech.features.map((fKey) => (
                        <div key={fKey} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-950 rounded-2xl border border-transparent hover:border-blue-500/30 transition-all">
                          <FaCode className="text-blue-600 shrink-0" /> 
                          <span className="text-xs md:text-sm font-bold dark:text-gray-200 uppercase tracking-tight">
                            {t(`tech_features.${fKey}`)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Close Button */}
                  <button 
                    onClick={() => setSelectedTech(null)}
                    className="w-full mt-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-2xl font-black text-xs uppercase tracking-[0.2em] lg:hidden"
                  >
                    {isRtl ? "إغلاق" : "Close Details"}
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Technologies;