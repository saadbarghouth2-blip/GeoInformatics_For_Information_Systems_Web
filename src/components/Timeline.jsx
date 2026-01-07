import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FaMapMarkerAlt, FaAward, FaRocket, FaChartLine, FaGlobe, FaLayerGroup } from "react-icons/fa";

const milestones = [
  {
    year: "2010",
    title: "Company Founded",
    description: "GeoInformatics was established with a vision to revolutionize spatial intelligence across the Middle East.",
    icon: <FaRocket />,
    color: "from-blue-500 to-cyan-500",
    achievements: ["Started with 5 team members", "First GIS project launched"]
  },
  {
    year: "2013",
    title: "First National Project",
    description: "Successfully delivered our first enterprise GIS solution for the Ministry of Transport, establishing our reputation.",
    icon: <FaMapMarkerAlt />,
    color: "from-indigo-500 to-purple-500",
    achievements: ["Ministry of Transport partnership", "50+ projects completed"]
  },
  {
    year: "2016",
    title: "Regional Expansion",
    description: "Extended operations to Saudi Arabia, delivering environmental compliance systems and remote sensing solutions.",
    icon: <FaGlobe />,
    color: "from-green-500 to-emerald-500",
    achievements: ["KSA operations launched", "100+ team members"]
  },
  {
    year: "2019",
    title: "AI & Machine Learning Integration",
    description: "Pioneered AI-driven spatial analytics, introducing deep learning models for automated feature extraction.",
    icon: <FaChartLine />,
    color: "from-orange-500 to-red-500",
    achievements: ["AI division established", "200+ projects milestone"]
  },
  {
    year: "2022",
    title: "3D Digital Twins Platform",
    description: "Launched comprehensive 3D visualization services using CityEngine and Unreal Engine for smart city planning.",
    icon: <FaLayerGroup />,
    color: "from-pink-500 to-rose-500",
    achievements: ["3D visualization division", "International recognition"]
  },
  {
    year: "2024",
    title: "Industry Leadership",
    description: "Recognized as a leading GIS consultancy in the region, serving 500+ organizations across multiple sectors.",
    icon: <FaAward />,
    color: "from-amber-500 to-yellow-500",
    achievements: ["500+ clients", "50+ team members", "National recognition"]
  }
];

export default function Timeline() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const progressBar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-20 md:py-32 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden"
    >
      
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-6">
            {t("timeline.badge") || "Our Journey"}
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-6">
             {t("timeline.title") || "Company Timeline"}
          </h2>
          <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t("timeline.description") || "A journey of innovation, growth, and excellence in geospatial intelligence"}
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          
          {/* Progress Line - Responsive: Side on Mobile, Center on Desktop */}
          <div className={`absolute ${isRtl ? 'right-8 md:right-1/2 md:translate-x-1/2' : 'left-8 md:left-1/2 md:-translate-x-1/2'} top-0 bottom-0 w-1 bg-gray-200 dark:bg-gray-800 rounded-full`}>
            <motion.div
              style={{ height: progressBar }}
              className="w-full bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 rounded-full"
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-24">
            {milestones.map((milestone, index) => (
              <TimelineItem
                key={milestone.year}
                milestone={milestone}
                index={index}
                isEven={index % 2 === 0}
                isRtl={isRtl}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function TimelineItem({ milestone, index, isEven, isRtl }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative flex items-center gap-8 md:gap-16 ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Timeline Dot & Icon */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
          className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${milestone.color} flex items-center justify-center text-white text-xl md:text-2xl shadow-xl border-4 border-white dark:border-gray-900`}
        >
          {milestone.icon}
        </motion.div>
        
        {/* Glow Effect */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${milestone.color} blur-xl opacity-20`} />
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
        className={`flex-1 ${
          isEven ? "md:text-right" : "md:text-left"
        } md:w-1/2`}
      >
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 dark:border-gray-700 hover:border-blue-500 transition-all group">
          
          {/* Year Badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${milestone.color} text-white text-xs font-black uppercase tracking-wider mb-4`}>
            <span>{milestone.year}</span>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
            {milestone.title}
          </h3>

          <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            {milestone.description}
          </p>

          {/* Achievements Pills */}
          <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
            {milestone.achievements.map((achievement, i) => (
              <span
                key={i}
                className="px-3 py-1.5 bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-xl text-[10px] font-bold uppercase tracking-wide border border-gray-100 dark:border-gray-600"
              >
                {achievement}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Spacer for Desktop Centering */}
      <div className="hidden md:block md:w-1/2" />
    </motion.div>
  );
}