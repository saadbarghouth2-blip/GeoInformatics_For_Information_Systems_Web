import React from "react";
import { useTranslation } from "react-i18next";

export default function GISFundamentals() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const tocSections = t("gis_fundamentals.toc.sections", { returnObjects: true });

  return (
    <div 
      dir={isRtl ? "rtl" : "ltr"}
      className="bg-white dark:bg-gray-800 p-6 md:p-10 rounded-2xl shadow-2xl space-y-10 transition-all duration-500"
    >
      {/* Title */}
      <div className="text-center border-b dark:border-gray-700 pb-8">
        <h3 className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-yellow-400 mb-2">
          {t("gis_fundamentals.courseTitle")}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 italic text-lg">
          {t("gis_fundamentals.subTitle")}
        </p>
      </div>

      {/* About */}
      <div className="bg-blue-50/50 dark:bg-gray-700/30 p-6 rounded-xl border-l-4 border-blue-600">
        <h4 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          {t("gis_fundamentals.about.title")}
        </h4>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
          {t("gis_fundamentals.about.description")}
        </p>
      </div>

      {/* Goals & Prerequisite Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-2xl font-semibold border-b dark:border-gray-700 pb-2">
            {t("gis_fundamentals.goals.title")}
          </h4>
          <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
            {t("gis_fundamentals.goals.items", { returnObjects: true }).map((goal, idx) => (
              <li key={idx}>{goal}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-2xl font-semibold border-b dark:border-gray-700 pb-2">
            {t("gis_fundamentals.prerequisite.title")}
          </h4>
          <p className="text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-900 p-4 rounded-lg italic">
            {t("gis_fundamentals.prerequisite.noPrereq")}
          </p>
        </div>
      </div>

      {/* Table of Content */}
      <div className="pt-6">
        <h4 className="text-2xl font-black mb-8 text-center uppercase tracking-widest text-blue-600 dark:text-yellow-400">
          {t("gis_fundamentals.toc.title")}
        </h4>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
          {Array.isArray(tocSections) && tocSections.map((section, idx) => (
            <div key={idx} className="group p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-xl transition-colors">
              <h5 className="font-bold text-lg text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-blue-600 rounded-full"></span>
                {section.header}
              </h5>
              <ul className={`space-y-1 border-s border-gray-200 dark:border-gray-600 ${isRtl ? 'pr-5' : 'pl-5'}`}>
                {section.items.map((item, iIdx) => (
                  <li key={iIdx} className="text-gray-600 dark:text-gray-400 text-sm hover:text-blue-600 dark:hover:text-yellow-400 transition-colors">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}