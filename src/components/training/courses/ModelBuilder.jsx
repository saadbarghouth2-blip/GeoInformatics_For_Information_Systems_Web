import React from "react";
import { useTranslation } from "react-i18next";

export default function ModelBuilder() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <div 
      dir={isRtl ? "rtl" : "ltr"}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl space-y-8 border border-gray-100 dark:border-gray-700"
    >
      {/* Header */}
      <div className="space-y-4">
        <h2 className="text-3xl font-black text-blue-600 dark:text-yellow-400 flex items-center gap-3">
          <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
          {t("model_builder.title")}
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
          {t("model_builder.description")}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Goals */}
        <div className="space-y-4 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-2">
            {t("model_builder.goals.title")}
          </h3>
          <ul className={`space-y-2 text-gray-700 dark:text-gray-300 ${isRtl ? 'list-inside' : 'list-disc ml-5'}`}>
            {t("model_builder.goals.items", { returnObjects: true }).map((goal, idx) => (
              <li key={idx} className="hover:text-blue-600 transition-colors">• {goal}</li>
            ))}
          </ul>
        </div>

        {/* Prerequisites */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white border-b pb-2">
            {t("model_builder.prerequisites.title")}
          </h3>
          <p className="text-gray-700 dark:text-gray-300 bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg italic">
            {t("model_builder.prerequisites.content")}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="pt-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-lg inline-block">
          {t("model_builder.content.title")}
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t("model_builder.content.items", { returnObjects: true }).map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                {idx + 1}
              </span>
              <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}