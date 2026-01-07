import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

const clients = [
  { id: "Ministry of Transport - Egypt", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Logo_of_the_Ministry_of_Transport_%28Egypt%29.png/512px-Logo_of_the_Ministry_of_Transport_%28Egypt%29.png", color: "hover:bg-blue-50" },
  { id: "NUCA", logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/0/05/New_Urban_Communities_Authority_Logo.png/512px-New_Urban_Communities_Authority_Logo.png", color: "hover:bg-green-50" },
  { id: "CAPMAS", logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/0/07/CAPMAS_Logo.png/512px-CAPMAS_Logo.png", color: "hover:bg-red-50" },
  { id: "Suez Canal Authority", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Suez_Canal_Authority_logo.svg/512px-Suez_Canal_Authority_logo.svg.png", color: "hover:bg-blue-50" },
  { id: "Military Survey Egypt", logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/8/87/Military_Survey_Department_Logo.png/240px-Military_Survey_Department_Logo.png", color: "hover:bg-slate-100" },
  { id: "Saudi Aramco", logo: "https://cdn.simpleicons.org/saudiaramco/00A3E0", color: "hover:bg-blue-50" },
  { id: "NEOM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/NEOM_logo.svg/512px-NEOM_logo.svg.png", color: "hover:bg-amber-50" },
  { id: "Vision 2030", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Saudi_Vision_2030_logo.svg/512px-Saudi_Vision_2030_logo.svg.png", color: "hover:bg-purple-50" },
  { id: "SABIC", logo: "https://cdn.simpleicons.org/sabic/0086D6", color: "hover:bg-cyan-50" },
  { id: "GASGI", logo: "https://www.gasgi.gov.sa/Style%20Library/Logo_GASGI_Updated.png", color: "hover:bg-emerald-50" },
  { id: "Esri", logo: "https://cdn.simpleicons.org/esri/0079c1", color: "hover:bg-blue-50" },
  { id: "Google Cloud", logo: "https://cdn.simpleicons.org/googlecloud/4285F4", color: "hover:bg-blue-50" },
  { id: "Oracle", logo: "https://cdn.simpleicons.org/oracle/F80000", color: "hover:bg-red-50" },
  { id: "Autodesk", logo: "https://cdn.simpleicons.org/autodesk/0696D7", color: "hover:bg-sky-50" },
  { id: "Trimble", logo: "https://cdn.simpleicons.org/trimble/005F9G", color: "hover:bg-blue-50" },
  { id: "Bentley Systems", logo: "https://cdn.simpleicons.org/bentleysystems/0089D0", color: "hover:bg-indigo-50" },
  { id: "SAP", logo: "https://cdn.simpleicons.org/sap/008FD3", color: "hover:bg-blue-50" },
  { id: "Hexagon", logo: "https://cdn.simpleicons.org/hexagon/000000", color: "hover:bg-slate-100" },
  { id: "Microsoft", logo: "https://cdn.simpleicons.org/microsoft/5E5E5E", color: "hover:bg-slate-50" },
  { id: "AWS", logo: "https://cdn.simpleicons.org/amazonaws/232F3E", color: "hover:bg-orange-50" },
];

const row1 = clients.slice(0, 10);
const row2 = clients.slice(10);

export default function ClientLogos() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const getXRange = (count) => {
    const itemWidth = typeof window !== 'undefined' && window.innerWidth < 768 ? 160 : 240;
    return itemWidth * count;
  };

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"}
      className="relative py-16 md:py-24 bg-[#F8FAFC] dark:bg-[#030712] overflow-hidden border-y border-slate-200 dark:border-white/5"
    >
      {/* Header */}
      <div className="text-center mb-12 md:mb-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-600/20 text-blue-600 dark:text-blue-400 text-[10px] md:text-xs font-black uppercase tracking-widest mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
          {t("clients.badge")}
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight"
        >
          {t("clients.title")}
        </motion.h3>
      </div>

      <div className="flex flex-col gap-6 md:gap-8">
        {/* Row 1 */}
        <div className="flex overflow-hidden relative">
          <motion.div
            className="flex gap-4 md:gap-8 items-center"
            animate={{ x: isRtl ? [0, getXRange(row1.length)] : [0, -getXRange(row1.length)] }}
            transition={{ x: { repeat: Infinity, duration: 35, ease: "linear" } }}
          >
            {[...row1, ...row1].map((client, index) => (
              <LogoItem key={`r1-${index}`} client={client} />
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="flex overflow-hidden relative">
          <motion.div
            className="flex gap-4 md:gap-8 items-center"
            animate={{ x: isRtl ? [0, -getXRange(row2.length)] : [0, getXRange(row2.length)] }}
            transition={{ x: { repeat: Infinity, duration: 40, ease: "linear" } }}
          >
            {[...row2, ...row2].map((client, index) => (
              <LogoItem key={`r2-${index}`} client={client} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Gradients - Stronger for better blending */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-r from-[#F8FAFC] dark:from-[#030712] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-64 bg-gradient-to-l from-[#F8FAFC] dark:from-[#030712] to-transparent z-10 pointer-events-none" />
    </section>
  );
}

function LogoItem({ client }) {
  return (
    <div className={`flex-shrink-0 w-36 h-24 md:w-52 md:h-32 flex items-center justify-center bg-white dark:bg-white/5 backdrop-blur-md rounded-2xl md:rounded-[2.5rem] border border-slate-200 dark:border-white/10 p-5 md:p-8 transition-all duration-500 group shadow-sm hover:shadow-xl ${client.color} dark:hover:bg-white/10`}>
      <img
        src={client.logo}
        alt={client.id}
        className="max-w-full max-h-full object-contain transition-all duration-500 scale-90 group-hover:scale-105 filter drop-shadow-md"
        loading="lazy"
        onError={(e) => {
          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(client.id)}&background=random&color=fff`;
        }}
      />
    </div>
  );
}