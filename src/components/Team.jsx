import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { 
  FaLinkedinIn, FaEnvelope, FaMapMarkerAlt, 
  FaAward, FaGraduationCap, FaTimes, 
  FaChevronRight, FaChevronLeft 
} from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Team() {
  const { t, i18n } = useTranslation();
  const [selectedMember, setSelectedMember] = useState(null);
  const isRtl = i18n.language === "ar";

  const teamMembers = t("team.members", { returnObjects: true }) || [];
  const stats = t("team.stats", { returnObjects: true }) || [];

  // Prevent scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedMember ? "hidden" : "unset";
  }, [selectedMember]);

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"} 
      className="relative py-20 md:py-32 bg-slate-50 dark:bg-[#020617] transition-colors duration-700 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-100/50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-8"
          >
            {t("team.ui.badge")}
          </motion.div>
          
          <h2 className="text-4xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter mb-8 leading-[1]">
            {t("team.ui.title")} <br className="hidden md:block"/>
            <span className="text-blue-600 italic">
              {t("team.ui.titleHighlight")}
            </span>
          </h2>
        </div>

        {/* --- Team Display --- */}
        
        {/* 1. Mobile List - Full Color */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedMember(member)}
              className="flex items-center bg-white dark:bg-slate-900 p-4 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none"
            >
              <img src={member.image} alt="" className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
              <div className={`flex-1 ${isRtl ? 'mr-5 text-right' : 'ml-5 text-left'}`}>
                <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">{member.name}</h3>
                <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">{member.role}</p>
              </div>
              <div className="text-slate-300">
                {isRtl ? <FaChevronLeft size={18}/> : <FaChevronRight size={18}/>}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 2. Desktop Grid - Full Color */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedMember(member)}
              className="group relative bg-white dark:bg-slate-900 rounded-[3rem] p-4 cursor-pointer border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative mb-8 aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-100 dark:bg-slate-800 shadow-inner">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110" 
                />
              </div>
              <div className={`px-4 pb-4 ${isRtl ? 'text-right' : 'text-left'}`}>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">{member.name}</h3>
                <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] mb-4">{member.role}</p>
                <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase">
                  <FaMapMarkerAlt className="text-blue-500" /> <span>{member.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white dark:bg-slate-900/50 backdrop-blur-sm p-8 md:p-12 rounded-[2.5rem] text-center border border-slate-100 dark:border-slate-800">
              <div className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-2">{stat.value}</div>
              <div className="text-[9px] md:text-[11px] font-black text-blue-600 uppercase tracking-[0.2em]">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Modal / Bottom Sheet */}
        <AnimatePresence>
          {selectedMember && (
            <div className="fixed inset-0 z-[1000] flex items-end md:items-center justify-center">
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                onClick={() => setSelectedMember(null)} 
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl" 
              />
              
              <motion.div
                initial={window.innerWidth < 768 ? { y: "100%" } : { y: 50, opacity: 0 }}
                animate={window.innerWidth < 768 ? { y: 0 } : { y: 0, opacity: 1 }}
                exit={window.innerWidth < 768 ? { y: "100%" } : { y: 50, opacity: 0 }}
                className="relative w-full md:max-w-6xl bg-white dark:bg-[#0b0f1a] rounded-t-[3rem] md:rounded-[4rem] overflow-hidden flex flex-col md:flex-row max-h-[92vh] md:max-h-[85vh] shadow-2xl"
              >
                {/* Repositioned Close Button - Lowered and more reachable on Mobile */}
                <button 
                  onClick={() => setSelectedMember(null)} 
                  className={`absolute top-8 md:top-10 ${isRtl ? 'left-8 md:left-12' : 'right-8 md:right-12'} z-[70] w-12 h-12 md:w-14 md:h-14 rounded-full bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-md flex items-center justify-center text-slate-900 dark:text-white hover:bg-red-500 hover:text-white transition-all shadow-2xl`}
                >
                  <FaTimes size={20} />
                </button>

                {/* Member Visual */}
                <div className="w-full md:w-[45%] h-[40vh] md:h-auto relative shrink-0">
                  <img src={selectedMember.image} className="w-full h-full object-cover" alt="" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0b0f1a] via-transparent md:hidden" />
                </div>

                {/* Member Details */}
                <div className={`flex-1 p-8 md:p-20 overflow-y-auto custom-scrollbar ${isRtl ? 'text-right' : 'text-left'}`}>
                  <span className="text-blue-600 font-black text-[11px] tracking-[0.3em] uppercase mb-4 block">
                    {selectedMember.role}
                  </span>
                  <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-8 leading-tight uppercase">
                    {selectedMember.name}
                  </h2>
                  
                  <div className="space-y-10">
                    <div>
                      <h5 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-4">Biography</h5>
                      <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-medium italic leading-relaxed">
                        "{selectedMember.bio}"
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center text-blue-600 shadow-sm"><FaGraduationCap size={20}/></div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase">Academic</p>
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-200">{selectedMember.education}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                        <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 shadow-sm"><FaMapMarkerAlt size={20}/></div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase">Location</p>
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-200">{selectedMember.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-6">
                      <a href={selectedMember.linkedin} target="_blank" rel="noreferrer" className="flex-1 py-5 bg-[#0077b5] text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20 active:scale-95 transition-transform">
                        <FaLinkedinIn size={18}/> LinkedIn Profile
                      </a>
                      <a href={`mailto:${selectedMember.email}`} className="flex-1 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-xl">
                        <FaEnvelope size={18}/> Contact Expert
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 10px; }
      `}} />
    </section>
  );
}