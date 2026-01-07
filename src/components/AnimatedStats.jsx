import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { 
  FaProjectDiagram, 
  FaUsers, 
  FaGlobe, 
  FaAward, 
  FaChartLine, 
  FaDatabase 
} from "react-icons/fa";

function NumberTicker({ value, suffix }) {
  const ref = useRef(null);
  const { i18n } = useTranslation();
  const isInView = useInView(ref, { once: true });
  
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50, 
    stiffness: 90
  });

  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      const formatted = new Intl.NumberFormat(i18n.language).format(Math.round(latest));
      setDisplayValue(formatted);
    });
  }, [springValue, i18n.language]);

  return (
    <span ref={ref} className="inline-flex items-center gap-1 font-black" dir="ltr">
      {i18n.language === 'ar' ? (
        <>
          <span className="text-blue-400">{suffix}</span>
          <span>{displayValue}</span>
        </>
      ) : (
        <>
          <span>{displayValue}</span>
          <span className="text-blue-400">{suffix}</span>
        </>
      )}
    </span>
  );
}

export default function AnimatedStats() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" }); // تقليل الهامش للموبايل

  const stats = [
    { icon: <FaProjectDiagram />, value: 200, suffix: t("AnimatedNumber.suffixes.plus"), label: t("AnimatedNumber.labels.projectsCompleted"), description: t("AnimatedNumber.descriptions.projects"), color: "from-blue-500 to-cyan-500" },
    { icon: <FaUsers />, value: 500, suffix: t("AnimatedNumber.suffixes.plus"), label: t("AnimatedNumber.labels.happyClients"), description: t("AnimatedNumber.descriptions.clients"), color: "from-indigo-500 to-purple-500" },
    { icon: <FaGlobe />, value: 15, suffix: t("AnimatedNumber.suffixes.plus"), label: t("AnimatedNumber.labels.countries"), description: t("AnimatedNumber.descriptions.countries"), color: "from-green-500 to-emerald-500" },
    { icon: <FaAward />, value: 100, suffix: t("AnimatedNumber.suffixes.plus"), label: t("AnimatedNumber.labels.certifications"), description: t("AnimatedNumber.descriptions.certifications"), color: "from-orange-500 to-red-500" },
    { icon: <FaChartLine />, value: 98, suffix: t("AnimatedNumber.suffixes.percent"), label: t("AnimatedNumber.labels.clientSatisfaction"), description: t("AnimatedNumber.descriptions.satisfaction"), color: "from-pink-500 to-rose-500" },
    { icon: <FaDatabase />, value: 50, suffix: t("AnimatedNumber.suffixes.plus"), label: t("AnimatedNumber.labels.teamMembers"), description: t("AnimatedNumber.descriptions.team"), color: "from-amber-500 to-yellow-500" }
  ];

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 md:py-32 bg-gray-900 dark:bg-black overflow-hidden"
    >
      {/* Background patterns - Optimized for mobile */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[size:30px_30px] md:bg-[size:40px_40px]" />
      <div className="absolute top-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] -translate-x-1/2 -translate-y-1/2" />

      <div ref={containerRef} className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4 md:mb-6">
            {t("AnimatedNumber.byTheNumbers")}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 md:mb-6 leading-tight">
            {t("AnimatedNumber.our")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">{t("AnimatedNumber.achievements")}</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg px-4">
            {t("AnimatedNumber.quantifyingImpact")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="relative p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-300 group"
            >
              <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white text-2xl md:text-3xl mb-6 md:mb-8 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                {stat.icon}
              </div>

              <div className="text-4xl md:text-6xl font-black text-white mb-2 md:mb-3 tracking-tighter">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </div>
              
              <h3 className="text-lg md:text-xl font-bold text-white mb-2 md:mb-3 group-hover:text-blue-400 transition-colors">
                {stat.label}
              </h3>
              
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                {stat.description}
              </p>

              {/* Hover effect - Hidden on mobile for better performance */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 rounded-[2rem] md:rounded-[2.5rem] transition-opacity pointer-events-none hidden md:block" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="mt-16 md:mt-24 text-center px-4"
        >
          <a
            href="/contact"
            className="w-full sm:w-auto inline-flex justify-center items-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl md:rounded-2xl font-black text-xs md:text-sm uppercase tracking-widest shadow-lg shadow-blue-500/20 transition-all active:scale-95"
          >
            {t("AnimatedNumber.cta")}
          </a>
        </motion.div>

      </div>
    </section>
  );
}