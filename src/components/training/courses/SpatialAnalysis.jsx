import React from "react";
import { useTranslation } from "react-i18next";

export default function SpatialAnalysis() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="py-12 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500 rounded-3xl">
      <div className="max-w-5xl mx-auto px-6 space-y-12">

        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl font-black text-blue-600 dark:text-yellow-400 mb-4">
            {t("spatial_analysis.title")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {t("spatial_analysis.subTitle")}
          </p>
        </div>

        {/* Description & Objectives Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-yellow-400">{t("spatial_analysis.description.title")}</h2>
            <p className="leading-relaxed">{t("spatial_analysis.description.content")}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-yellow-400">{t("spatial_analysis.objectives.title")}</h2>
            <ul className="space-y-2">
              {t("spatial_analysis.objectives.items", { returnObjects: true }).map((obj, i) => (
                <li key={i} className="flex gap-2"><span>•</span>{obj}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modules - Dynamic Grid */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm">
          <h2 className="text-3xl font-bold mb-8 text-center">{t("spatial_analysis.modules.title")}</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {t("spatial_analysis.modules.items", { returnObjects: true }).map((module, idx) => (
              <div key={idx} className="border-s-4 border-blue-600 dark:border-yellow-400 px-6 py-2">
                <h3 className="font-bold text-xl mb-3">{module.title}</h3>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  {module.list.map((li, i) => <li key={i}>- {li}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Final Project & Deliverables */}
        <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-lg">
                <h2 className="text-2xl font-bold mb-4">{t("spatial_analysis.finalProject.title")}</h2>
                <p>{t("spatial_analysis.finalProject.content")}</p>
            </div>
            <div className="bg-gray-800 text-white p-8 rounded-3xl shadow-lg">
                <h2 className="text-2xl font-bold mb-4 text-yellow-400">{t("spatial_analysis.deliverables.title")}</h2>
                <ul className="space-y-1 text-sm">
                    {t("spatial_analysis.deliverables.items", { returnObjects: true }).map((item, i) => (
                        <li key={i}>• {item}</li>
                    ))}
                </ul>
            </div>
        </div>

      </div>
    </section>
  );
}