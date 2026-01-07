import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  FaAward, FaShieldAlt, FaRocket, FaUsersCog, 
  FaMicrochip, FaChartLine, FaCloud, FaHandshake,
  FaCheck, FaLocationArrow
} from 'react-icons/fa';

const whyChooseUsData = [
  { id: 0, icon: <FaAward /> },
  { id: 1, icon: <FaShieldAlt /> },
  { id: 2, icon: <FaMicrochip /> },
  { id: 3, icon: <FaCloud /> },
  { id: 4, icon: <FaChartLine /> },
  { id: 5, icon: <FaRocket /> },
  { id: 6, icon: <FaUsersCog /> },
  { id: 7, icon: <FaHandshake /> }
];

const ParticleBackground = () => (
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(10)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-blue-500/40 rounded-full"
        initial={{ x: Math.random() * 100 + "%", y: Math.random() * 100 + "%" }}
        animate={{ 
          y: [null, "-100%"],
          opacity: [0, 1, 0]
        }}
        transition={{ 
          duration: Math.random() * 10 + 10, 
          repeat: Infinity, 
          ease: "linear",
          delay: Math.random() * 10 
        }}
      />
    ))}
  </div>
);

export default function WhyChooseUsFinal() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  return (
    <section 
      dir={isRtl ? 'rtl' : 'ltr'}
      className="relative min-h-screen bg-[#fcfdfe] dark:bg-[#020617] py-20 md:py-32 overflow-hidden font-sans transition-colors duration-500"
    >
      <ParticleBackground />
      
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07]" 
           style={{ backgroundImage: `linear-gradient(#2563eb 1.5px, transparent 1.5px), linear-gradient(90deg, #2563eb 1.5px, transparent 1.5px)`, backgroundSize: '60px 60px md:80px 80px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24 md:mb-56">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-blue-700 font-black text-[10px] md:text-xs uppercase tracking-[0.4em] md:tracking-[0.6em] block mb-4 md:mb-6">
              {t("whyChooseUs.subtitle")}
            </span>
            <h2 className="text-4xl md:text-8xl font-black text-slate-950 dark:text-white tracking-tighter uppercase leading-[1] md:leading-[0.85]">
              {t("whyChooseUs.title")} <span className="text-blue-700 italic">{t("whyChooseUs.partner")}</span> <br className="hidden md:block" /> {t("whyChooseUs.withUs")}
            </h2>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 md:gap-y-32">
          
          {/* Middle Decorative Line (Desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-700/50 to-transparent hidden md:block -translate-x-1/2" />
          
          {whyChooseUsData.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const title = t(`whyChooseUs.items.${idx}.title`);
            const highlight = t(`whyChooseUs.items.${idx}.highlight`);
            const desc = t(`whyChooseUs.items.${idx}.desc`);
            const tags = t(`whyChooseUs.items.${idx}.tags`, { returnObjects: true }) || [];

            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: isLeft ? (isRtl ? 40 : -40) : (isRtl ? -40 : 40) }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7 }}
                className={`relative bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl p-8 md:p-14 rounded-[2.5rem] md:rounded-[4rem] border border-slate-200 dark:border-white/5 shadow-sm group
                ${isLeft ? (isRtl ? 'md:ml-10' : 'md:mr-10') : (isRtl ? 'md:mr-10' : 'md:ml-10')}`}
              >
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8 md:mb-10">
                    <div className="relative shrink-0">
                      <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-950 dark:bg-blue-700 text-white rounded-2xl md:rounded-[2rem] flex items-center justify-center text-3xl md:text-4xl group-hover:rotate-[360deg] transition-transform duration-1000">
                        {item.icon}
                      </div>
                      <div className={`absolute -top-1 ${isRtl ? '-left-1' : '-right-1'} w-6 h-6 md:w-8 md:h-8 bg-blue-600 rounded-full flex items-center justify-center text-[8px] md:text-[10px] text-white border-2 md:border-4 border-white dark:border-[#020617]`}>
                         <FaLocationArrow className={isRtl ? "rotate-[-90deg]" : ""} />
                      </div>
                    </div>
                    <div className={isRtl ? "text-right" : "text-left"}>
                      <h3 className="text-xl md:text-3xl font-black text-slate-950 dark:text-white uppercase tracking-tighter leading-tight">{title}</h3>
                      <p className="text-blue-700 dark:text-blue-400 text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em] mt-2 md:mt-3 flex items-center gap-2">
                        <FaCheck className="text-[8px]" /> {highlight}
                      </p>
                    </div>
                </div>

                <p className={`text-slate-800 dark:text-slate-300 text-base md:text-lg font-bold leading-relaxed mb-8 md:mb-12 opacity-80 group-hover:opacity-100 transition-opacity ${isRtl ? "text-right" : "text-left"}`}>
                  {desc}
                </p>

                <div className="grid grid-cols-1 gap-3 md:gap-4 border-t border-slate-100 dark:border-white/10 pt-8 md:pt-10">
                  {Array.isArray(tags) && tags.map((tag, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ x: isRtl ? -5 : 5 }}
                      className={`flex items-center gap-3 md:gap-4 text-[9px] md:text-[10px] font-black text-slate-900 dark:text-slate-400 uppercase tracking-[0.15em] md:tracking-[0.25em] ${isRtl ? "flex-row-reverse text-right" : "text-left"}`}
                    >
                      <div className="w-2 h-2 md:w-2.5 md:h-2.5 bg-blue-700 rounded-sm rotate-45 shrink-0" />
                      {tag}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-32 md:mt-56 flex flex-col items-center">
            <div className="w-[1px] h-20 md:h-32 bg-gradient-to-b from-blue-700 to-transparent" />
            <p className="mt-8 text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] md:tracking-[0.8em] text-center px-4">
              {t("whyChooseUs.footer")}
            </p>
        </div>
      </div>
    </section>
  );
}