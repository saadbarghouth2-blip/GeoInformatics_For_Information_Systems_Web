import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { FaEnvelope, FaCheckCircle, FaArrowRight, FaArrowLeft, FaBell } from "react-icons/fa";

export default function Newsletter() {
  const { t, i18n } = useTranslation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isRtl = i18n.language === "ar";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // محاكاة الاتصال بالـ API
    setTimeout(() => {
      setSubscribed(true);
      setIsSubmitting(false);
      setEmail("");
    }, 1000);
  };

  return (
    <section 
      className="relative py-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-700 dark:from-blue-900 dark:via-indigo-900 dark:to-blue-950 overflow-hidden"
      dir={isRtl ? "rtl" : "ltr"}
    >
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl mb-8"
          >
            <FaBell className="text-white text-3xl" />
          </motion.div>

          {/* Header */}
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight leading-tight">
            {t("newsletter.stayUpdated")} <br className="md:hidden" />
            <span className="text-blue-200"> {t("newsletter.geospatialInsights")}</span>
          </h2>

          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto font-medium opacity-90">
            {t("newsletter.description")}
          </p>

          {/* Form or Success Message */}
          {!subscribed ? (
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              onSubmit={handleSubmit}
              className="max-w-2xl mx-auto"
            >
              <div className="flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur-xl rounded-2xl p-2 border border-white/20">
                <div className="flex-1 flex items-center gap-3 px-6 py-4 bg-white/5 rounded-xl">
                  <FaEnvelope className="text-blue-200 flex-shrink-0" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("newsletter.enterBusinessEmail")}
                    required
                    className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-blue-200 font-bold text-lg"
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl font-black text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isSubmitting ? (
                    t("newsletter.subscribing")
                  ) : (
                    <>
                      {t("newsletter.subscribe")} 
                      {isRtl ? <FaArrowLeft /> : <FaArrowRight />}
                    </>
                  )}
                </motion.button>
              </div>

              <p className="text-sm text-blue-200 mt-4 font-medium italic">
                {t("newsletter.noSpam")}
              </p>
            </motion.form>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="max-w-md mx-auto bg-white/20 backdrop-blur-xl rounded-3xl p-12 border border-white/30"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <FaCheckCircle className="text-green-500 text-4xl" />
              </motion.div>
              <h3 className="text-2xl font-black text-white mb-4">{t("newsletter.successfullySubscribed")}</h3>
              <p className="text-blue-100 font-medium">
                {t("newsletter.thankYouMessage")}
              </p>
              <motion.button
                onClick={() => setSubscribed(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-6 px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-black text-sm uppercase tracking-wider transition-colors"
              >
                {t("newsletter.subscribeAnotherEmail")}
              </motion.button>
            </motion.div>
          )}

          {/* Benefits List */}
          {!subscribed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-16 grid md:grid-cols-3 gap-6"
            >
              {[
                { icon: "📊", title: t("newsletter.industryInsights"), desc: t("newsletter.industryInsightsDesc") },
                { icon: "🎓", title: t("newsletter.trainingUpdates"), desc: t("newsletter.trainingUpdatesDesc") },
                { icon: "📈", title: t("newsletter.caseStudies"), desc: t("newsletter.caseStudiesDesc") }
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{benefit.icon}</div>
                  <h4 className="text-lg font-black text-white mb-2">{benefit.title}</h4>
                  <p className="text-blue-100 text-sm font-medium leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}