import React from "react";
import { useTranslation } from "react-i18next";

export default function QCAndAutomation() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const tocSections = t("qc_automation.toc.sections", { returnObjects: true });

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"}
      className="py-12 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500 rounded-3xl"
    >
      <div className="max-w-5xl mx-auto px-6 space-y-12">

        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-blue-600 dark:text-yellow-400">
            {t("qc_automation.title")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-xl font-medium">
            {t("qc_automation.subTitle")}
          </p>
        </div>

        {/* About & Goals Grid */}
        <div className="grid gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
              {t("qc_automation.about.title")}
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              {t("qc_automation.about.description")}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4">{t("qc_automation.goals.title")}</h2>
            <ul className={`space-y-3 text-gray-600 dark:text-gray-300 ${isRtl ? 'pr-2' : 'pl-2'}`}>
              {t("qc_automation.goals.items", { returnObjects: true }).map((goal, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-blue-600 font-bold">✓</span>
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Prerequisite */}
        <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-bold">{t("qc_automation.prerequisite.title")}</h2>
          <span className="bg-white/20 px-6 py-2 rounded-full font-bold backdrop-blur-md">
            {t("qc_automation.prerequisite.content")}
          </span>
        </div>

        {/* Table of Content */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-10 text-center">{t("qc_automation.toc.title")}</h2>

          <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {Array.isArray(tocSections) && tocSections.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h3 className="font-bold text-xl text-blue-600 dark:text-yellow-400">
                  {section.header}
                </h3>
                <ul className={`space-y-2 border-s-2 border-gray-100 dark:border-gray-700 ${isRtl ? 'pr-6' : 'pl-6'}`}>
                  {section.items.map((item, iIdx) => (
                    <li key={iIdx} className="text-gray-600 dark:text-gray-400 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}