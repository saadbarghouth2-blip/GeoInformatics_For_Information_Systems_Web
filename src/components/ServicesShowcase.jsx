import { useState, useRef, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  FaGlobeAmericas, FaDatabase, FaChartBar, FaArrowRight, 
  FaSatellite, FaDraftingCompass, FaCube, FaChevronRight, FaChevronLeft
} from "react-icons/fa";

export default function ServicesShowcase() {
  const { t, i18n } = useTranslation();
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const isRtl = i18n.language === "ar";
  const scrollRef = useRef(null);

  const services = useMemo(() => [
    { id: "enterprise-gis", icon: <FaGlobeAmericas />, color: "from-blue-600 to-cyan-500", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000" },
    { id: "remote-sensing", icon: <FaSatellite />, color: "from-indigo-600 to-purple-500", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1000" },
    { id: "drone-mapping", icon: <FaDraftingCompass />, color: "from-green-600 to-emerald-500", img: "https://images.unsplash.com/photo-1473960104372-8af718d7c20f?auto=format&fit=crop&q=80&w=1000" },
    { id: "digital-twins", icon: <FaCube />, color: "from-orange-600 to-red-500", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" },
    { id: "data-engineering", icon: <FaDatabase />, color: "from-pink-600 to-rose-500", img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1000" },
    { id: "business-intelligence", icon: <FaChartBar />, color: "from-amber-600 to-yellow-500", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" }
  ], []);

  const currentId = services[selected].id;

  // تأثير التمرير التلقائي للكروت على الموبايل عند اختيار خدمة
  useEffect(() => {
    if (window.innerWidth < 768 && scrollRef.current) {
      const activeCard = scrollRef.current.children[selected];
      activeCard.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [selected]);

  return (
    <section className={`relative py-20 md:py-32 bg-white dark:bg-[#030712] transition-colors duration-700 overflow-hidden font-sans ${isRtl ? 'rtl' : 'ltr'}`}>
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden opacity-30 dark:opacity-50">
        <div className={`absolute top-[-10%] ${isRtl ? 'right-[-10%]' : 'left-[-10%]'} w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px]`} />
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-6 relative z-10">
        
        {/* Header - More Scannable */}
        <div className="mb-12 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-[2px] w-12 bg-blue-600"></span>
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px] md:text-xs">
              {t("servicesShowcase.ourCoreExpertise")}
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-gray-900 dark:text-white uppercase tracking-tighter leading-none"
          >
            {t("servicesShowcase.coreExpertiseHighlight")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500 italic">Solutions.</span>
          </motion.h2>
        </div>

        {/* Horizontal Scroll for Mobile / Grid for Desktop */}
        <div 
          ref={scrollRef}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 overflow-x-auto md:overflow-visible pb-8 md:pb-0 scrollbar-hide snap-x snap-mandatory"
        >
          {services.map((service, index) => (
            <div key={service.id} className="snap-center min-w-[280px] md:min-w-full">
              <ServiceCard
                service={service}
                title={t(`servicesShowcase.items.${service.id}.title`)}
                desc={t(`servicesShowcase.items.${service.id}.description`)}
                isSelected={selected === index}
                onSelect={() => setSelected(index)}
                isRtl={isRtl}
              />
            </div>
          ))}
        </div>

        {/* Hero-Style Detailed Display Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: "circOut" }}
            className="mt-12 md:mt-16 overflow-hidden rounded-[2.5rem] md:rounded-[4rem] bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-white/5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-none"
          >
            <div className={`flex flex-col lg:flex-row min-h-[500px] md:min-h-[600px]`}>
              
              {/* Image Side with Overlay */}
              <div className="lg:w-1/2 relative h-64 md:h-80 lg:h-auto overflow-hidden">
                <motion.img 
                  key={`img-${selected}`}
                  initial={{ scale: 1.2, filter: "blur(10px)" }}
                  animate={{ scale: 1, filter: "blur(0px)" }}
                  src={services[selected].img} 
                  className="w-full h-full object-cover shadow-inner" 
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-gray-900 opacity-60`} />
              </div>
              
              {/* Content Side */}
              <div className="lg:w-1/2 p-8 md:p-16 lg:p-20 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-8">
                  <div className={`w-14 h-14 md:w-20 md:h-20 rounded-[1.5rem] md:rounded-[2rem] bg-gradient-to-br ${services[selected].color} text-white flex items-center justify-center text-3xl md:text-4xl shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)]`}>
                    {services[selected].icon}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tighter italic leading-none">
                      {t(`servicesShowcase.items.${currentId}.title`)}
                    </h3>
                    <div className="h-1 w-12 bg-blue-600 mt-2"></div>
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 text-lg md:text-2xl leading-relaxed mb-10 font-medium max-w-xl">
                  {t(`servicesShowcase.items.${currentId}.description`)}
                </p>

                <div className="flex flex-wrap gap-3 mb-12">
                  {t(`servicesShowcase.items.${currentId}.features`, { returnObjects: true }).map((f, i) => (
                    <span key={i} className="text-[10px] md:text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-4 py-2.5 rounded-full border border-blue-100/50 dark:border-blue-500/20">
                      {f}
                    </span>
                  ))}
                </div>

                <motion.button
                  onClick={() => navigate(`/services#${currentId}`)}
                  whileHover={{ gap: "2rem" }}
                  className="inline-flex items-center gap-6 text-xs md:text-sm font-black uppercase tracking-[0.4em] text-gray-950 dark:text-white group w-fit"
                >
                  <span className="border-b-2 border-blue-600 pb-1">{t("servicesShowcase.exploreDetailedAnalysis")}</span>
                  <div className="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                    <FaArrowRight className={isRtl ? "rotate-180" : ""} />
                  </div>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function ServiceCard({ service, title, desc, isSelected, onSelect, isRtl }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 25 });
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-12deg", "12deg"]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        if (window.innerWidth < 1024) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={onSelect}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`group relative p-8 md:p-10 h-full rounded-[2.5rem] md:rounded-[3rem] cursor-pointer transition-all duration-500 border-2 ${
        isSelected 
          ? "bg-white dark:bg-gray-900 border-blue-600 shadow-[0_24px_48px_-12px_rgba(37,99,235,0.2)] scale-[1.02]" 
          : "bg-white dark:bg-gray-900/40 border-gray-100 dark:border-gray-800 hover:border-blue-400/50 shadow-sm opacity-90"
      }`}
    >
      <div 
        style={{ transform: "translateZ(50px)" }}
        className={`w-14 h-14 md:w-16 md:h-16 rounded-[1.2rem] md:rounded-[1.5rem] bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-2xl md:text-3xl mb-8 shadow-lg transition-transform duration-500 group-hover:scale-110`}
      >
        {service.icon}
      </div>
      
      <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white mb-4 uppercase tracking-tighter leading-tight">
        {title}
      </h3>
      
      <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base leading-relaxed font-semibold line-clamp-2 md:line-clamp-3">
        {desc}
      </p>

      {/* Indicator Dot */}
      <div className={`absolute bottom-8 ${isRtl ? 'left-8' : 'right-8'} w-2 h-2 rounded-full transition-all duration-500 ${isSelected ? 'bg-blue-600 scale-150' : 'bg-gray-300 dark:bg-gray-700'}`} />
    </motion.div>
  );
}