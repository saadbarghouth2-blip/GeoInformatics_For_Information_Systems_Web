import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonialsData = [
  { id: 1, rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=faces" },
  { id: 2, rating: 5, image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=faces" },
  { id: 3, rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" },
  { id: 4, rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces" },
  { id: 5, rating: 5, image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=faces" }
];

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const getEntry = (index) => ({
    name: t(`testimonials.items.${index}.name`),
    position: t(`testimonials.items.${index}.position`),
    company: t(`testimonials.items.${index}.company`),
    text: t(`testimonials.items.${index}.text`),
    project: t(`testimonials.items.${index}.project`)
  });

  const currentTestimonial = { ...testimonialsData[currentIndex], ...getEntry(currentIndex) };

  const nextTestimonial = () => {
    setDirection(isRtl ? -1 : 1);
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setDirection(isRtl ? 1 : -1);
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const goToTestimonial = (index) => {
    setDirection(index > currentIndex ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1));
    setCurrentIndex(index);
  };

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 md:py-32 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-900 dark:via-blue-950/20 dark:to-gray-900 transition-colors duration-500 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[200px] md:w-[600px] h-[200px] md:h-[600px] bg-blue-500/5 blur-[60px] md:blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[600px] h-[200px] md:h-[600px] bg-indigo-500/5 blur-[60px] md:blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-20">
          <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-4 md:mb-6"
          >
            {t("testimonials.badge")}
          </motion.div>

          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-2xl md:text-5xl font-black text-gray-900 dark:text-white tracking-tight mb-4 md:mb-6 px-4"
            dangerouslySetInnerHTML={{ __html: t("testimonials.title") }}
          />

          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-sm md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-2"
          >
            {t("testimonials.description")}
          </motion.p>
        </div>

        {/* Main Display Card */}
        <div className="relative max-w-4xl mx-auto mb-8 md:mb-16">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ opacity: 0, x: direction * 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -50 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative touch-pan-y"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = offset.x;
                if (swipe > 50) prevTestimonial();
                else if (swipe < -50) nextTestimonial();
              }}
            >
              <div className="bg-white dark:bg-gray-800/80 backdrop-blur-md rounded-[1.5rem] md:rounded-[3rem] p-6 md:p-16 shadow-xl md:shadow-2xl border border-gray-100 dark:border-gray-700">
                
                {/* Quote Icon */}
                <div className={`absolute top-4 md:top-8 ${isRtl ? 'right-4 md:right-8' : 'left-4 md:left-8'} text-blue-600/10 dark:text-blue-400/10`}>
                  <FaQuoteLeft className={`w-10 h-10 md:w-20 md:h-20 ${isRtl ? "scale-x-[-1]" : ""}`} />
                </div>

                <div className="relative z-10">
                  <div className="flex gap-1 mb-4 md:mb-8 justify-center md:justify-start">
                    {[...Array(currentTestimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>

                  <p className={`text-base md:text-3xl font-bold text-gray-900 dark:text-white mb-6 md:mb-12 leading-relaxed ${isRtl ? 'text-right' : 'text-left'}`}>
                    "{currentTestimonial.text}"
                  </p>

                  <div className="flex items-center gap-4 md:gap-6">
                    <div className="relative shrink-0">
                      <img
                        src={currentTestimonial.image}
                        alt={currentTestimonial.name}
                        className="w-12 h-12 md:w-20 md:h-20 rounded-xl md:rounded-2xl object-cover ring-4 ring-blue-50 dark:ring-blue-900/30"
                      />
                      <div className={`absolute -bottom-1 ${isRtl ? '-left-1' : '-right-1'} w-4 h-4 md:w-6 md:h-6 bg-blue-600 rounded-full border-2 border-white dark:border-gray-800`}></div>
                    </div>
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                      <h4 className="text-sm md:text-xl font-black text-gray-900 dark:text-white mb-0.5 md:mb-1 uppercase tracking-tight">
                        {currentTestimonial.name}
                      </h4>
                      <p className="text-[10px] md:text-sm font-bold text-gray-600 dark:text-gray-400">
                        {currentTestimonial.position}
                      </p>
                      <p className="text-[9px] md:text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-1">
                        {currentTestimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-6 md:mt-0">
            <button
              onClick={prevTestimonial}
              className={`md:absolute top-1/2 -translate-y-1/2 ${isRtl ? 'md:-right-20 rotate-180' : 'md:-left-20'} w-10 h-10 md:w-14 md:h-14 rounded-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition-all shadow-lg z-20`}
            >
              <FaArrowLeft size={16} />
            </button>
            <button
              onClick={nextTestimonial}
              className={`md:absolute top-1/2 -translate-y-1/2 ${isRtl ? 'md:-left-20 rotate-180' : 'md:-right-20'} w-10 h-10 md:w-14 md:h-14 rounded-full bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-blue-600 hover:text-white transition-all shadow-lg z-20`}
            >
              <FaArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Selection - Mobile Horizontal Scroller */}
        <div className="flex md:grid md:grid-cols-5 gap-3 md:gap-4 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-4">
          {testimonialsData.map((item, index) => {
            const trans = getEntry(index);
            const isActive = index === currentIndex;
            return (
              <motion.div
                key={item.id}
                onClick={() => goToTestimonial(index)}
                className={`min-w-[200px] md:min-w-0 p-4 md:p-5 rounded-xl md:rounded-2xl cursor-pointer transition-all border shrink-0 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg md:scale-105 border-transparent"
                    : "bg-white dark:bg-gray-800 text-gray-900 dark:text-white border-gray-100 dark:border-gray-700 hover:border-blue-200"
                }`}
              >
                <p className={`text-[10px] md:text-xs font-medium mb-3 line-clamp-2 ${isActive ? "text-white/90" : "text-gray-500"} ${isRtl ? 'text-right' : 'text-left'}`}>
                  "{trans.text.substring(0, 60)}..."
                </p>
                <div className="flex items-center gap-2">
                  <img src={item.image} alt="" className="w-6 h-6 md:w-8 md:h-8 rounded-lg object-cover" />
                  <div className={isRtl ? 'text-right' : 'text-left'}>
                    <p className={`text-[9px] md:text-[10px] font-black uppercase ${isActive ? "text-white" : "text-gray-900 dark:text-white"}`}>
                      {trans.name.split(' ')[0]}
                    </p>
                    <p className={`text-[7px] md:text-[8px] font-bold ${isActive ? "text-white/70" : "text-gray-500"}`}>
                      {trans.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bullet Indicators (Mobile only view improvement) */}
        <div className="flex justify-center gap-2 mt-4 md:hidden">
          {testimonialsData.map((_, index) => (
            <div 
              key={index}
              className={`h-1 rounded-full transition-all ${index === currentIndex ? 'bg-blue-600 w-4' : 'bg-gray-300 w-1'}`}
            />
          ))}
        </div>
      </div>
      
      {/* CSS for no-scrollbar */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  );
}