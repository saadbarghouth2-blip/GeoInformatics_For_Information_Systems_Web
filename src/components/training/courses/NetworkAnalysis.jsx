import React from "react";
import { useTranslation } from "react-i18next";

export default function NetworkAnalysis() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <div 
      dir={isRtl ? "rtl" : "ltr"}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-8 border border-gray-100 dark:border-gray-700"
    >
      {/* Title & Description */}
      <div className="space-y-4">
        <h2 className="text-3xl font-black text-blue-600 dark:text-yellow-400">
          {t("network_analysis.title")}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
          {t("network_analysis.description")}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Goals List */}
        <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("network_analysis.goals.title")}
          </h3>
          <ul className={`space-y-3 ${isRtl ? 'pr-2' : 'pl-2'}`}>
            {t("network_analysis.goals.items", { returnObjects: true }).map((goal, idx) => (
              <li key={idx} className="flex gap-3 text-gray-700 dark:text-gray-300">
                <span className="text-blue-600 font-bold">•</span>
                {goal}
              </li>
            ))}
          </ul>
        </div>

        {/* Prerequisites */}
        <div className="p-6">
          <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
            {t("network_analysis.prerequisites.title")}
          </h3>
          <div className="p-4 border-l-4 border-yellow-400 bg-yellow-50 dark:bg-yellow-900/10 rounded-r-xl">
            <p className="text-gray-700 dark:text-gray-300 italic">
              {t("network_analysis.prerequisites.content")}
            </p>
          </div>
        </div>
      </div>

      {/* Course Content Grid */}
      <div>
        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white border-b pb-2">
          {t("network_analysis.content.title")}
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {t("network_analysis.content.items", { returnObjects: true }).map((item, idx) => (
            <div 
              key={idx} 
              className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-transparent hover:border-blue-500 transition-all flex items-start gap-3 group"
            >
              <span className="bg-blue-600 text-white w-6 h-6 rounded-lg flex-shrink-0 flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                {idx + 1}
              </span>
              <span className="text-gray-700 dark:text-gray-300 font-medium text-sm leading-snug">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}