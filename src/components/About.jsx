import { FaUsers, FaLightbulb, FaCheckCircle, FaGlobe, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

export default function About() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const features = [
    {
      icon: <FaUsers size={24} className="text-indigo-500 dark:text-indigo-400" />,
      title: t("about.expertTeam"),
      desc: t("about.expertTeamDesc")
    },
    {
      icon: <FaLightbulb size={24} className="text-green-500 dark:text-green-400" />,
      title: t("about.innovativeSolutions"),
      desc: t("about.innovativeSolutionsDesc")
    },
    {
      icon: <FaCheckCircle size={24} className="text-yellow-500 dark:text-yellow-400" />,
      title: t("about.dataAccuracy"),
      desc: t("about.dataAccuracyDesc")
    },
    {
      icon: <FaGlobe size={24} className="text-purple-500 dark:text-purple-400" />,
      title: t("about.globalCoverage"),
      desc: t("about.globalCoverageDesc")
    }
  ];

  const images = [
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
    "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=400&fit=crop",
  ];

  return (
    <section
      id="about"
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 md:py-28 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row gap-10 lg:gap-16">
        
        {/* Text Content */}
        <div className="lg:w-1/2 flex flex-col gap-5 md:gap-6">
          <motion.div
             initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tighter text-indigo-600 dark:text-indigo-400">
                {t("about.title")}
            </h2>
            <div className="space-y-4 text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                <p>
                    {t("about.description")} <span className="font-bold text-indigo-600 dark:text-indigo-400">{t("about.companyName")}</span>, {t("about.descriptionIntro")}
                    <span className="font-semibold text-green-600 dark:text-green-400"> {t("about.gisSystems")}</span>، 
                    <span className="font-semibold text-yellow-600 dark:text-yellow-400"> {t("about.spatialDatabases")}</span>، 
                    {t("common.and")} <span className="font-semibold text-indigo-600 dark:text-indigo-400"> {t("about.smartMapping")}</span> {t("about.descriptionEnd")}
                </p>
                <p>{t("about.description2")}</p>
                <p className={`font-medium italic border-indigo-500 py-2 ${isRtl ? "border-r-4 pr-4" : "border-l-4 pl-4"}`}>
                    {t("about.description3")}
                </p>
            </div>
          </motion.div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-4">
            {features.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-5 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 flex flex-col gap-2"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-md md:text-lg">{card.title}</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-4 md:mt-6"
          >
            <Link
              to="/team"
              className="w-full sm:w-auto inline-flex justify-center items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              {t("about.meetOurTeam")} 
              <FaArrowRight className={isRtl ? "rotate-180" : ""} />
            </Link>
          </motion.div>
        </div>

        {/* Image Grid - Optimized for Mobile */}
        <div className="lg:w-1/2 grid grid-cols-2 gap-3 md:gap-4 order-first lg:order-last">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`overflow-hidden rounded-xl shadow-md ${
                idx === 0 ? "col-span-2 h-48 md:h-80 lg:h-96" : "h-32 md:h-48"
              }`}
            >
              <img
                src={src}
                alt={`Geo Image ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}