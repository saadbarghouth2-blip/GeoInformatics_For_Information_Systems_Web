import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import {
  FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram,
  FaGlobe, FaArrowUpRightFromSquare, FaCircle, FaLayerGroup,
  FaEnvelope, FaLocationDot
} from "react-icons/fa6";

export default function Footer() {
  const { t, i18n } = useTranslation();
  const currentYear = new Date().getFullYear();
  const isRtl = i18n.language === "ar";

  // Configuration Constants
  const websiteLink = "https://www.geoinformatics-for-information-systems.com/";
  const emailAddress = "Hr@geoinformatics-for-information-systems.com";
  const googleMapsLink = "https://maps.app.goo.gl/eoeeYkxYTUgkKDtU9";

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer 
      className="relative bg-white dark:bg-[#02040a] text-slate-700 dark:text-slate-500 transition-all duration-700 font-sans border-t border-slate-200 dark:border-white/[0.03]"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Floating Call to Action */}
        <div className="relative -mt-16 md:-mt-20 group">
          <div className="absolute inset-0 bg-blue-600 blur-[60px] md:blur-[100px] opacity-10 group-hover:opacity-20 transition-opacity duration-500 rounded-[2rem] md:rounded-[3rem]" />
          
          <div className="relative rounded-[2rem] md:rounded-[3rem] bg-white dark:bg-[#0d1117]/90 border border-slate-200 dark:border-white/[0.08] p-8 md:p-16 backdrop-blur-3xl shadow-2xl flex flex-col lg:flex-row justify-between items-center gap-8 md:gap-12">
            
            <div className={`max-w-xl text-center ${isRtl ? "lg:text-right" : "lg:text-left"}`}>
              <h3 className="text-3xl md:text-5xl font-black text-slate-950 dark:text-white tracking-tighter leading-tight mb-4 md:mb-6">
                {t("footer.readyToScale")} <br /> 
                <span className="text-blue-600 uppercase italic">{t("footer.spatialIntelligence")}</span>
              </h3>
              <p className="text-base md:text-lg font-bold text-slate-600 dark:text-slate-400 px-4 md:px-0">
                {t("footer.joinOrganizations")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-8 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-500/20"
              >
                {t("footer.contactSales")}
              </button>
              <div className="flex flex-1 bg-slate-100 dark:bg-white/[0.03] p-1.5 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
                <input 
                  type="email" 
                  placeholder={t("footer.businessEmail")}
                  className="bg-transparent border-none outline-none px-4 md:px-6 py-4 text-slate-950 dark:text-white text-xs md:text-sm w-full lg:w-56 placeholder:text-slate-400 font-black"
                />
                <button className="p-4 bg-white dark:bg-white/10 text-slate-950 dark:text-white rounded-xl shadow-sm hover:bg-blue-600 hover:text-white transition-all shrink-0">
                  <FaArrowUpRightFromSquare size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-20 md:pt-32 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-12 lg:gap-8">
          
          <div className="col-span-1 md:col-span-4 lg:col-span-4 space-y-8 flex flex-col items-center md:items-start text-center md:text-start">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-4 group cursor-pointer justify-center md:justify-start">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
                   <FaLayerGroup className="text-white text-xl md:text-2xl" />
                </div>
                <span className="text-xl md:text-2xl font-black text-slate-950 dark:text-white tracking-tighter uppercase group-hover:text-blue-600 transition-colors">
                  GeoInformatics
                </span>
              </Link>
              <p className={`text-sm md:text-base leading-relaxed max-w-sm font-bold text-slate-600 dark:text-slate-400 ${isRtl ? "md:text-right" : "md:text-left"}`}>
                {t("footer.tagline")}
              </p>
            </div>
            
            <div className="flex gap-3 md:gap-4">
              <SocialIcon icon={<FaLinkedinIn />} />
              <SocialIcon icon={<FaXTwitter />} />
              <SocialIcon icon={<FaInstagram />} />
              <SocialIcon icon={<FaFacebookF />} />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2 lg:ml-auto">
            <FooterColumn title={t("footer.columns.platform")} isRtl={isRtl}>
              <FooterLink isRtl={isRtl} onClick={() => scrollToSection('services')}>{t("footer.columns.links.enterpriseSdi")}</FooterLink>
              <FooterLink isRtl={isRtl} onClick={() => scrollToSection('training')}>{t("footer.columns.links.webGis")}</FooterLink>
              <FooterLink isRtl={isRtl} href="/technologies">{t("footer.columns.links.geoAi")}</FooterLink>
            </FooterColumn>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <FooterColumn title={t("footer.columns.resources")} isRtl={isRtl}>
              <FooterLink isRtl={isRtl} href="/team">{t("footer.columns.links.team")}</FooterLink>
              <FooterLink isRtl={isRtl} href="/testimonials">{t("footer.columns.links.testimonials")}</FooterLink>
              <FooterLink isRtl={isRtl} href="/partners">{t("footer.columns.links.partners")}</FooterLink>
              <FooterLink isRtl={isRtl} href="/faq">{t("footer.columns.links.faq")}</FooterLink>
            </FooterColumn>
          </div>

          <div className="col-span-1 md:col-span-4 lg:col-span-4">
            <FooterColumn title={t("footer.columns.connect")} isRtl={isRtl}>
              <div className="space-y-4">
                <motion.a href={googleMapsLink} target="_blank" rel="noopener noreferrer" whileHover={{ y: -5 }} className="block group">
                  <div className="p-5 md:p-6 rounded-[2rem] md:rounded-[2.5rem] bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] group-hover:border-blue-600 group-hover:bg-white transition-all shadow-sm">
                    <div className={`flex items-center gap-3 mb-3 ${isRtl ? "flex-row-reverse" : ""}`}>
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 shrink-0">
                        <FaLocationDot size={12} />
                      </div>
                      <span className="text-[9px] md:text-[10px] font-black uppercase text-blue-600 tracking-widest">{t("footer.headquarters")}</span>
                    </div>
                    <span className="block text-xs md:text-sm font-black text-slate-950 dark:text-slate-200 uppercase leading-tight group-hover:text-blue-600 transition-colors">
                      {t("footer.gizaCairoEgypt")}
                    </span>
                  </div>
                </motion.a>

                <a href={`mailto:${emailAddress}`} className="flex flex-col gap-2 p-2 md:p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors group text-center md:text-start">
                  <span className="text-[9px] font-black uppercase text-slate-400 dark:text-slate-600">{t("footer.emailInquiry")}</span>
                  <div className={`flex items-center gap-2 text-[11px] md:text-[13px] font-black text-slate-950 dark:text-blue-500 break-all underline underline-offset-8 decoration-slate-200 dark:decoration-blue-500/20 group-hover:text-blue-600 transition-colors justify-center md:justify-start ${isRtl ? "md:flex-row-reverse" : ""}`}>
                    <FaEnvelope size={12} className="text-blue-600 shrink-0" />
                    {emailAddress}
                  </div>
                </a>
              </div>
            </FooterColumn>
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div className="border-t border-slate-200 dark:border-white/[0.05] py-10 md:py-12 bg-slate-50/50 dark:bg-transparent">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-10">
          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-8">
            <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-blue-600 cursor-pointer">
              <FaGlobe size={14} />
              <span>{t("footer.international")}</span>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 2 }}>
                <FaCircle className="text-emerald-500 text-[8px]" />
              </motion.div>
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-900 dark:text-slate-400">{t("footer.systemsActive")}</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            <BottomLink href="/privacy">{t("footer.privacy")}</BottomLink>
            <BottomLink href="/terms">{t("footer.terms")}</BottomLink>
            <BottomLink href="/cookies">{t("footer.cookies")}</BottomLink>
          </div>

          <div className="text-[9px] md:text-[10px] font-black text-slate-950 dark:text-slate-800 uppercase tracking-widest text-center">
            © {currentYear} GEOINFORMATICS.
          </div>
        </div>
      </div>
    </footer>
  );
}

// Sub-components
function FooterColumn({ title, children, isRtl }) {
  return (
    <div className={`space-y-6 md:space-y-8 text-center ${isRtl ? "md:text-right" : "md:text-left"}`}>
      <h4 className="text-[10px] md:text-[11px] font-black text-slate-950 dark:text-white uppercase tracking-[0.3em] md:tracking-[0.4em] border-b border-slate-100 dark:border-white/[0.03] pb-4 inline-block md:block">
        {title}
      </h4>
      <ul className="space-y-3 md:space-y-4">{children}</ul>
    </div>
  );
}

function FooterLink({ children, href = "#", onClick, isRtl }) {
  const isInternalLink = href && href.startsWith("/") && !href.startsWith("http");
  const content = (
    <motion.span 
      whileHover={{ x: isRtl ? -5 : 5, color: "#2563eb" }} 
      className="text-xs md:text-[13px] font-black cursor-pointer text-slate-500 hover:text-blue-600 transition-all block no-underline uppercase"
    >
      {children}
    </motion.span>
  );

  if (onClick) return <li><button onClick={onClick} className="w-full text-center md:text-start">{content}</button></li>;
  return (
    <li>
      {isInternalLink ? (
        <Link to={href} className="no-underline">{content}</Link>
      ) : (
        <a href={href} className="no-underline">{content}</a>
      )}
    </li>
  );
}

function BottomLink({ children, href = "#" }) {
  const isInternal = href.startsWith("/");
  const baseClass = "cursor-pointer hover:text-blue-600 transition-all no-underline shrink-0";
  return isInternal ? (
    <Link to={href} className={baseClass}>{children}</Link>
  ) : (
    <a href={href} className={baseClass}>{children}</a>
  );
}

function SocialIcon({ icon, href = "#" }) {
  return (
    <motion.a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      whileHover={{ y: -5, scale: 1.1, backgroundColor: "#2563eb", color: "#fff" }} 
      className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-500 dark:text-slate-400 shadow-sm transition-all duration-300"
    >
      {React.cloneElement(icon, { size: 16 })}
    </motion.a>
  );
}