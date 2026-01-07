import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { FaBuilding, FaGlobe, FaIndustry, FaUniversity } from "react-icons/fa";

// البيانات كما هي
const partners = [
  { id: 1, name: "Ministry of Transport", category: "Government", logo: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=200&fit=crop", projects: 6 },
  { id: 2, name: "NUCA", category: "Government", logo: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=200&fit=crop", projects: 3 },
  { id: 3, name: "Environmental Compliance", category: "Government", logo: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400&h=200&fit=crop", projects: 4 },
  { id: 4, name: "Marafi Company", category: "Private", logo: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=200&fit=crop", projects: 2 },
  { id: 5, name: "Golden Beach", category: "Private", logo: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400&h=200&fit=crop", projects: 1 },
  { id: 6, name: "Universities", category: "Education", logo: "https://tse3.mm.bing.net/th/id/OIP.09RRrNHnYM_Gyd2BLdo9LgHaFj?rs=1&pid=ImgDetMain&o=7&rm=3", projects: 10 }
];

const categories = [
  { key: "Government", icon: <FaBuilding />, count: 13 },
  { key: "Private", icon: <FaIndustry />, count: 8 },
  { key: "Education", icon: <FaUniversity />, count: 10 },
  { key: "International", icon: <FaGlobe />, count: 5 }
];

export default function Partners() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <section className="relative py-16 md:py-32 bg-white dark:bg-gray-950 transition-colors duration-500 overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">
        
        {/* Header - Adjusted for mobile spacing */}
        <div className="text-center mb-12 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-widest mb-4 md:mb-6"
          >
            {t('partners.badge')}
          </motion.div>

          <h2 className="text-3xl md:text-6xl font-black text-gray-900 dark:text-white mb-4 md:mb-6 leading-tight">
            {t('partners.titlePrefix')} <span className="text-blue-600">{t('partners.titleMain')}</span>
          </h2>

          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-2">
            {t('partners.description')}
          </p>
        </div>

        {/* Stats Grid - Optimized for Mobile (2x2) and Desktop (4x1) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-16 md:mb-24">
          {categories.map((cat, idx) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="p-5 md:p-8 rounded-2xl md:rounded-[2rem] bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center"
            >
              <div className="text-blue-600 dark:text-blue-400 text-2xl md:text-3xl mb-3">{cat.icon}</div>
              <div className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white mb-1">{cat.count}+</div>
              <div className="text-[9px] md:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest leading-tight">
                {t(`partners.categories.${cat.key}`)}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Partners Grid - Multi-column responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white dark:bg-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 border border-slate-100 dark:border-slate-800 shadow-lg hover:shadow-2xl hover:border-blue-500/50 transition-all duration-500"
            >
              {/* Image Container - Responsive aspect ratio */}
              <div className="h-40 md:h-48 flex items-center justify-center mb-6 md:mb-8 bg-slate-100 dark:bg-slate-800 rounded-2xl md:rounded-[1.5rem] overflow-hidden">
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
              </div>

              <div className="space-y-3 md:space-y-4">
                <span className="inline-block text-[9px] md:text-[10px] font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/40 px-3 py-1 rounded-md uppercase tracking-wider">
                  {t(`partners.categories.${partner.category}`)}
                </span>
                <h3 className="text-lg md:text-xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors leading-snug">
                  {t(`partners.list.${partner.id}.name`)}
                </h3>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 font-medium">
                  {t(`partners.list.${partner.id}.desc`)}
                </p>
              </div>

              <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div className="shrink-0">
                  <div className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('partners.stats.projects')}</div>
                  <div className="text-lg md:text-xl font-black text-gray-900 dark:text-white">{partner.projects}</div>
                </div>
                <div className="text-end pl-2">
                  <div className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('partners.stats.location')}</div>
                  <div className="text-xs md:text-sm font-black text-gray-900 dark:text-white truncate max-w-[120px] md:max-w-none">
                    {t(`partners.list.${partner.id}.loc`)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}