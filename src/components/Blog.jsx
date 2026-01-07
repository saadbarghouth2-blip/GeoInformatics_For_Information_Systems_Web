import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaTimes, FaTerminal } from "react-icons/fa";

import imgSaad from "/assets/images/1714372188644.jpg";
import imgBadawy from "/assets/images/1691794846858.jpg";
import imgAmr from "/assets/images/1649235665601.jpg";
import imgBadr from "/assets/images/1609580749773.jpg";
const imgKilolos = "/assets/images/1734470791454.jpg"; 

const techMapping = {
  p1:  { cat: "Data",       author: { name: "Saad Barghouth", avatar: imgSaad },    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800" },
  p2:  { cat: "Data",       author: { name: "Saad Barghouth", avatar: imgSaad },    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800" },
  p3:  { cat: "Data",       author: { name: "Saad Barghouth", avatar: imgSaad },    img: "https://images.unsplash.com/photo-1535376472810-5d229c65da09?w=800" },
  p4:  { cat: "Data",       author: { name: "Saad Barghouth", avatar: imgSaad },    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800" },
  p5:  { cat: "Surveying", author: { name: "Kilolos Talaat",  avatar: imgKilolos }, img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800" },
  p6:  { cat: "Surveying", author: { name: "Kilolos Talaat",  avatar: imgKilolos }, img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800" },
  p7:  { cat: "Surveying", author: { name: "Kilolos Talaat",  avatar: imgKilolos }, img: "https://images.unsplash.com/photo-1551219059-b5f8e7acee56?w=800" },
  p8:  { cat: "Surveying", author: { name: "Kilolos Talaat",  avatar: imgKilolos }, img: "https://images.unsplash.com/photo-1565120130276-dfbd9a7a3ad7?w=800" },
  p9:  { cat: "BIM",        author: { name: "Mohamed Badawy",  avatar: imgBadawy },  img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800" },
  p10: { cat: "BIM",        author: { name: "Mohamed Badawy",  avatar: imgBadawy },  img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800" },
  p11: { cat: "BIM",        author: { name: "Mohamed Badawy",  avatar: imgBadawy },  img: "https://images.unsplash.com/photo-1449156003053-c306a0482905?w=800" },
  p12: { cat: "BIM",        author: { name: "Mohamed Badawy",  avatar: imgBadawy },  img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800" },
  p13: { cat: "AI",        author: { name: "Badr Barfan",     avatar: imgBadr },    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800" },
  p14: { cat: "AI",        author: { name: "Badr Barfan",     avatar: imgBadr },    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800" },
  p15: { cat: "AI",        author: { name: "Badr Barfan",     avatar: imgBadr },    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800" },
  p16: { cat: "AI",        author: { name: "Badr Barfan",     avatar: imgBadr },    img: "https://images.unsplash.com/photo-1506796115724-999c235a89a5?w=800" },
  p17: { cat: "Automation",author: { name: "Amr Elsager",     avatar: imgAmr },     img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800" },
  p18: { cat: "Automation",author: { name: "Amr Elsager",     avatar: imgAmr },     img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800" },
  p19: { cat: "Automation",author: { name: "Amr Elsager",     avatar: imgAmr },     img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800" },
  p20: { cat: "Automation",author: { name: "Amr Elsager",     avatar: imgAmr },     img: "https://images.unsplash.com/photo-1524666041070-9d87656c25bb?w=800" },
};

export default function BlogSection() {
  const { t, i18n } = useTranslation();
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeTab, setActiveTab] = useState("All");

  const isRtl = i18n.language === "ar";

  const postsFromI18n = t('blog.posts', { returnObjects: true }) || {};
  const categoriesFromI18n = t('blog.categories', { returnObjects: true }) || {};

  const allPosts = Object.keys(postsFromI18n).map((id) => ({
    id,
    ...postsFromI18n[id],
    ...techMapping[id],
  }));

  const filteredPosts = activeTab === "All" 
    ? allPosts 
    : allPosts.filter((p) => p.cat === activeTab);

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="relative py-16 md:py-32 bg-white dark:bg-[#030712] transition-colors duration-500 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 md:px-10">
        
        {/* Header Section */}
        <div className="mb-12 md:mb-24 flex flex-col xl:flex-row items-start xl:items-end justify-between gap-10">
          <div className="flex-1">
            <div className="flex items-center gap-3 text-blue-600 font-black uppercase tracking-[0.3em] md:tracking-[0.6em] text-[10px] mb-6 md:mb-8">
              <FaTerminal /> {t('blog.hub')}
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-[8rem] font-black text-slate-950 dark:text-white tracking-tighter leading-[1.1] md:leading-[0.8]">
              {t('blog.title_main')} <span className="text-blue-600 italic block md:inline">{t('blog.title_sub')}</span>
            </h2>
          </div>
          
          {/* Categories Tab Bar */}
          <div className="w-full xl:w-auto overflow-x-auto md:overflow-visible pb-4 md:pb-0 no-scrollbar">
            <div className={`flex flex-nowrap md:flex-wrap gap-2 ${isRtl ? 'md:justify-start' : 'md:justify-end'} min-w-max md:min-w-0`}>
              {Object.keys(categoriesFromI18n).map((catKey) => (
                <button
                  key={catKey}
                  onClick={() => setActiveTab(catKey)}
                  className={`px-5 py-2.5 rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                    activeTab === catKey 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                      : "bg-slate-100 dark:bg-white/5 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/10"
                  }`}
                >
                  {categoriesFromI18n[catKey]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {filteredPosts.map((post) => (
            <motion.div
              key={post.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer bg-slate-50 dark:bg-white/[0.02] rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 dark:border-white/5 overflow-hidden flex flex-col hover:border-blue-600/40 transition-all duration-300"
            >
              <div className="h-56 md:h-64 overflow-hidden relative">
                <img src={post.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" loading="lazy" />
                <div className={`absolute top-4 ${isRtl ? 'right-4' : 'left-4'} px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-full text-[8px] font-black text-blue-600 uppercase shadow-sm`}>
                  {categoriesFromI18n[post.cat]}
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-black text-slate-950 dark:text-white mb-6 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <div className="mt-auto pt-6 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={post.author.avatar} className="w-8 h-8 rounded-lg object-cover" alt="" />
                    <p className="text-[9px] md:text-[10px] font-black text-slate-950 dark:text-white uppercase">{post.author.name}</p>
                  </div>
                  <FaArrowRight className={`text-slate-400 group-hover:text-blue-600 transition-all ${isRtl ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Post Modal Container */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white dark:bg-slate-950 overflow-y-auto"
          >
            {/* Close Button - Accessible and Fixed */}
            <button 
              onClick={() => setSelectedPost(null)} 
              className={`fixed top-5 md:top-10 ${isRtl ? 'left-5 md:left-10' : 'right-5 md:right-10'} p-3 md:p-4 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-full z-[120] hover:scale-110 active:scale-95 transition-all shadow-xl`}
            >
              <FaTimes />
            </button>

            <div className="max-w-4xl mx-auto px-6 py-20 md:py-28">
              <div className="mb-8 flex items-center gap-4">
                 <img src={selectedPost.author.avatar} className="w-12 h-12 rounded-xl border border-slate-200 dark:border-white/10" alt="" />
                 <div>
                    <p className="text-xs font-black text-blue-600 uppercase tracking-tighter">{selectedPost.author.name}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{categoriesFromI18n[selectedPost.cat]}</p>
                 </div>
              </div>

              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-8 md:mb-12 text-slate-900 dark:text-white leading-tight">
                {selectedPost.title}
              </h2>

              <div className="relative h-64 sm:h-80 md:h-[500px] w-full mb-10 overflow-hidden rounded-[2rem] md:rounded-[3rem] shadow-2xl">
                 <img src={selectedPost.img} className="w-full h-full object-cover" alt="" />
              </div>

              <div className="max-w-3xl mx-auto">
                <p className="text-xl md:text-2xl italic text-blue-600 mb-10 pl-4 border-l-4 border-blue-600 dark:border-blue-500 leading-relaxed font-medium">
                  {selectedPost.excerpt}
                </p>

                <div className="text-base md:text-xl leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line space-y-6">
                  {selectedPost.content}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}