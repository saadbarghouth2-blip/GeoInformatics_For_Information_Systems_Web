import React from "react";
import { useTranslation } from "react-i18next";

export default function ArcGISOnline() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === "ar";

  const renderList = (path) => {
    const items = t(path, { returnObjects: true });
    return (
      <ul className={`list-disc list-inside space-y-1 ${isRtl ? 'mr-2' : 'ml-2'}`}>
        {Array.isArray(items) && items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  };

  return (
    <section 
      dir={isRtl ? "rtl" : "ltr"} 
      className="course-details space-y-6 text-gray-800 dark:text-gray-100"
    >
      {/* Course Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-blue-600 dark:text-yellow-400">
        {t("agol_course.mainTitle")}
      </h1>

      {/* Intro */}
      <p className="course-intro text-lg text-center max-w-3xl mx-auto leading-relaxed">
        {t("agol_course.intro")}
      </p>

      {/* Sections */}
      <div className="space-y-8 mt-8">
        
        {/* Intro Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-3 border-b-2 border-blue-600 dark:border-yellow-400 pb-1">
            {t("agol_course.sections.intro.title")}
          </h2>
          {renderList("agol_course.sections.intro.items")}
        </div>

        {/* Creating Maps */}
        <div>
          <h2 className="text-2xl font-semibold mb-3 border-b-2 border-blue-600 dark:border-yellow-400 pb-1">
            {t("agol_course.sections.creatingMaps.title")}
          </h2>
          {renderList("agol_course.sections.creatingMaps.items")}
        </div>

        {/* Spatial Analysis */}
        <div>
          <h2 className="text-2xl font-semibold mb-3 border-b-2 border-blue-600 dark:border-yellow-400 pb-1">
            {t("agol_course.sections.analysis.title")}
          </h2>
          {renderList("agol_course.sections.analysis.items")}
        </div>

        {/* Layers & Services */}
        <div>
          <h2 className="text-2xl font-semibold mb-3 border-b-2 border-blue-600 dark:border-yellow-400 pb-1">
            {t("agol_course.sections.layers.title")}
          </h2>
          {renderList("agol_course.sections.layers.items")}
        </div>

        {/* Applications */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 border-b-2 border-blue-600 dark:border-yellow-400 pb-1">
            {t("agol_course.sections.apps.title")}
          </h2>

          <div className={`space-y-4 ${isRtl ? 'mr-2' : 'ml-2'}`}>
            <div>
              <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400">{t("agol_course.sections.apps.webAppBuilder.title")}</h3>
              <p className="mt-1">{t("agol_course.sections.apps.webAppBuilder.desc")}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400">{t("agol_course.sections.apps.expBuilder.title")}</h3>
              <p className="mt-1">{t("agol_course.sections.apps.expBuilder.desc")}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400">{t("agol_course.sections.apps.dashboards.title")}</h3>
              <p className="mt-1">{t("agol_course.sections.apps.dashboards.desc")}</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400 mb-2">{t("agol_course.sections.apps.fieldApps.title")}</h3>
              {renderList("agol_course.sections.apps.fieldApps.items")}
            </div>

            <div>
              <h3 className="text-xl font-bold text-blue-600 dark:text-yellow-400">{t("agol_course.sections.apps.storyMaps.title")}</h3>
              <p className="mt-1">{t("agol_course.sections.apps.storyMaps.desc")}</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}