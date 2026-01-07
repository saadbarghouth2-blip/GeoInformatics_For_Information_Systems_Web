import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaArrowLeft, FaArrowRight, FaTimes, FaPaperPlane } from "react-icons/fa";

const companyImages = [
  "/assets/images/Screenshot 2025-12-27 032044.jpg",
  "/assets/images/Screenshot 2025-12-27 032102.jpg",
  "/assets/images/Screenshot 2025-12-27 032027.jpg",
  "/assets/images/Screenshot 2025-12-27 031933.jpg"
];

export default function ContactUltraPro() {
  const { t, i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(null);
  const [formStatus, setFormStatus] = useState("idle");
  const isRtl = i18n.language === "ar";

  // Company Information Constants
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.0202!2d31.2115!3d30.0384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145846001586d399%3A0x665a5ee97a1b881d!2sGeoinformatics%20for%20Information%20Systems!5e0!3m2!1sen!2seg!4v1700000000000";
  const googleMapsLink = "https://maps.app.goo.gl/mdOGFQBHWBQRHYgbeu9eWmY";
  const phoneNumber = "+20 10 11789122";
  const address = "48 Giza St, Dokki, Giza Governorate";

  // Handle body scroll locking when lightbox is open
  useEffect(() => {
    if (currentIndex !== null) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [currentIndex]);

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % companyImages.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + companyImages.length) % companyImages.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("sending");
    // Simulate API call
    setTimeout(() => setFormStatus("success"), 2000);
  };

  return (
    <section 
      id="contact" 
      dir={isRtl ? "rtl" : "ltr"}
      className="py-16 md:py-32 bg-white dark:bg-[#020617] transition-colors duration-500 relative overflow-hidden"
    >
      
      {/* Visual Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] dark:opacity-[0.07]" 
             style={{ backgroundImage: `radial-gradient(#4f46e5 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="absolute top-10 left-10 w-48 md:w-96 h-48 md:h-96 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-[80px] md:blur-[120px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-indigo-600 dark:text-indigo-400 font-black text-[10px] md:text-xs uppercase tracking-[0.4em] mb-4 block">
              {t("contact.getInTouch")}
            </span>
            <h2 className="text-3xl md:text-7xl font-black mb-6 md:mb-8 text-slate-950 dark:text-white tracking-tighter leading-[1.1]">
              {t("contact.title")} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-600">{t("contact.titleHighlight")}</span> {t("contact.titleEnd")}
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-start">

          {/* Contact Details and Map Container */}
          <motion.div 
            initial={{ opacity: 0, x: isRtl ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 md:space-y-8"
          >
            <div className="bg-slate-50 dark:bg-slate-900/50 backdrop-blur-xl p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl border border-slate-200 dark:border-slate-800 space-y-8 md:space-y-10">
              
              <div className="grid gap-6 md:gap-8">
                <ContactItem 
                  icon={<FaMapMarkerAlt className="text-red-500" />} 
                  title={t("contact.globalHeadquarters")} 
                  content={address}
                  link={googleMapsLink} 
                  isRtl={isRtl}
                />
                <ContactItem 
                  icon={<FaPhoneAlt className="text-green-600" />} 
                  title={t("contact.directEngineeringLine")} 
                  content={phoneNumber} 
                  link={`tel:${phoneNumber}`}
                  isRtl={isRtl}
                />
                <ContactItem 
                  icon={<FaEnvelope className="text-blue-600" />} 
                  title={t("contact.enterpriseInquiries")} 
                  content="Hr@geoinformatics-for-information-systems.com"
                  link="mailto:Hr@geoinformatics-for-information-systems.com"
                  isRtl={isRtl}
                />
              </div>

              {/* Interactive Map with Radar Pulse Effect */}
              <div className="relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden group shadow-2xl h-[350px] md:h-[450px] border border-slate-200 dark:border-slate-700 bg-slate-900">
                
                {/* Embedded Live Google Map */}
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  className="opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale-[0.3] group-hover:grayscale-0 dark:invert-[0.9] dark:hue-rotate-180"
                ></iframe>

                {/* Radar Pulse Animation Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                   {[1, 2].map((circle) => (
                      <motion.div
                        key={circle}
                        initial={{ scale: 0.8, opacity: 0.6 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 2.5, delay: circle * 1, ease: "easeOut" }}
                        className="absolute w-24 h-24 border-2 border-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2"
                      />
                   ))}
                </div>

                {/* Gallery Quick Thumbnails Overlay */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-4">
                  {companyImages.map((src, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -8, scale: 1.1 }}
                      onClick={() => setCurrentIndex(idx)}
                      className="w-14 h-14 md:w-20 md:h-20 rounded-xl border-4 border-white/20 dark:border-slate-800 overflow-hidden cursor-pointer shadow-2xl backdrop-blur-md"
                    >
                      <img src={src} className="w-full h-full object-cover" alt="Gallery Preview" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Submission Form */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900/50 backdrop-blur-xl p-6 md:p-14 rounded-[2rem] md:rounded-[3.5rem] shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput label={t("contact.fullName")} placeholder={t("contact.namePlaceholder")} type="text" isRtl={isRtl} />
                <FormInput label={t("contact.emailAddress")} placeholder={t("contact.emailPlaceholder")} type="email" isRtl={isRtl} />
              </div>
              <FormInput label={t("contact.projectSubject")} placeholder={t("contact.projectSubjectPlaceholder")} type="text" isRtl={isRtl} />
              <div className="space-y-3">
                <textarea rows="4" placeholder={t("contact.detailedBriefPlaceholder")} className="w-full p-5 rounded-[1.5rem] bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-600 outline-none transition-all dark:text-white" />
              </div>
              <button disabled={formStatus !== "idle"} className={`w-full py-5 rounded-xl font-black uppercase tracking-widest flex items-center justify-center gap-4 transition-all ${formStatus === "success" ? "bg-green-600" : "bg-indigo-600 hover:bg-indigo-700"} text-white`}>
                {formStatus === "idle" && <><FaPaperPlane /> {t("contact.sendDigitalBrief")}</>}
                {formStatus === "sending" && <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />}
                {formStatus === "success" && t("contact.messageTransmitted")}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Lightbox Image Preview Modal */}
      <AnimatePresence>
        {currentIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-3xl flex items-center justify-center p-4"
            onClick={() => setCurrentIndex(null)}
          >
            <button className="absolute top-6 right-6 text-white p-4 bg-white/10 rounded-full"><FaTimes /></button>
            <motion.img 
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              src={companyImages[currentIndex]} 
              className="max-w-full max-h-[80vh] rounded-3xl shadow-2xl" 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-component: Individual Contact Item
function ContactItem({ icon, title, content, link, isRtl }) {
  return (
    <div className={`flex items-start gap-4 md:gap-6 group ${isRtl ? "text-right" : "text-left"}`}>
      <div className="flex-shrink-0 p-4 bg-white dark:bg-slate-800 rounded-xl text-xl shadow-sm border border-slate-100 dark:border-slate-700 group-hover:bg-indigo-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <div className="overflow-hidden">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{title}</h4>
        <a href={link} target="_blank" rel="noreferrer" className="text-base md:text-lg font-black text-slate-900 dark:text-white hover:text-indigo-600 transition-colors">
          {content}
        </a>
      </div>
    </div>
  );
}

// Sub-component: Reusable Form Input
function FormInput({ label, placeholder, type, isRtl }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-2">{label}</label>
      <input type={type} placeholder={placeholder} className="w-full p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-600 outline-none transition-all dark:text-white font-bold" />
    </div>
  );
}