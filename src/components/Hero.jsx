import React, { Suspense, useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars, PerspectiveCamera, Sparkles, Float } from "@react-three/drei";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import * as THREE from "three";

const EARTH_TEXTURE = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_atmos_2048.jpg";
const EARTH_NIGHT = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_lights_2048.png";

export default function Hero() {
  const { t, i18n } = useTranslation();
  const [isDark, setIsDark] = useState(false);

  const isArabic = i18n.language.startsWith('ar');

  useEffect(() => {
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;

    const checkDark = () => setIsDark(document.documentElement.classList.contains('dark'));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, [isArabic, i18n.language]);

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center bg-[#ffffff] dark:bg-[#00050a] transition-colors duration-700 font-sans overflow-hidden"
    >
      
      <div className="absolute inset-0 z-0">
        <Canvas shadows gl={{ antialias: true }}>
          <PerspectiveCamera makeDefault position={[isArabic ? -15 : 15, 10, 35]} fov={40} />
          <fog attach="fog" args={[isDark ? "#00050a" : "#ffffff", 20, 80]} />
          
          <Suspense fallback={null}>
            <SceneContent isDark={isDark} position={[isArabic ? -12 : 12, -2, 0]} />
            
            <OrbitControls 
                enableZoom={false} 
                enablePan={false} 
                autoRotate={true} 
                autoRotateSpeed={0.3} 
                minDistance={15} 
                maxDistance={50} 
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-12 pointer-events-none">
        
        <div className={`flex w-full ${isArabic ? 'flex-row-reverse' : 'flex-row'}`}>
          
          <div className={`w-full md:w-1/2 space-y-10 animate-fadeIn pointer-events-auto ${isArabic ? 'text-right' : 'text-left'}`}>
            
            <div className="space-y-5">
               <div className={`flex items-center gap-3 ${isArabic ? 'flex-row-reverse' : ''}`}>
                  <span className="h-1 w-10 bg-blue-700 dark:bg-blue-500 rounded-full"></span>
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-blue-700 dark:text-blue-400">
                    {t("hero.badge")}
                  </span>
               </div>
               
               <h1 className="text-4xl md:text-6xl font-bold leading-[1.15] text-slate-950 dark:text-white tracking-tight">
                  {t("hero.title")} <br />
                  <span className="text-blue-700 dark:text-blue-500 underline decoration-blue-200 dark:decoration-transparent">
                    {t("hero.titleHighlight")}
                  </span>
               </h1>

               <p className="text-lg md:text-xl text-slate-900 dark:text-slate-300 max-w-xl font-normal leading-relaxed">
                  {t("hero.description")} 
                  <span className="text-blue-700 dark:text-blue-400 font-semibold mx-1">{t("hero.remoteSensing")}</span> 
                  {t("hero.and")} 
                  <span className="text-blue-700 dark:text-blue-400 font-semibold mx-1">{t("hero.gisFrameworks")}</span>
               </p>
            </div>

            <div className="space-y-8">
              {[1, 2, 3].map((i) => (
                <div key={i} 
                  className={`group transition-all ${isArabic ? 'border-r-4 pr-6 text-right border-blue-700/20 hover:border-blue-700' : 'border-l-4 pl-6 text-left border-blue-700/20 hover:border-blue-700'}`}
                >
                  <h4 className="text-slate-950 dark:text-slate-100 font-bold text-xl mb-1 tracking-tight">
                    {t(`hero.capability${i}Title`)}
                  </h4>
                  <p className="text-sm md:text-base text-slate-800 dark:text-slate-400 leading-snug">
                    {t(`hero.capability${i}Desc`)}
                  </p>
                </div>
              ))}
            </div>

            <div className={`flex flex-wrap gap-5 pt-6 ${isArabic ? 'justify-start' : 'justify-start'}`}>
              <Link to="/contact" className="bg-blue-700 text-white px-10 py-4 rounded-md font-bold text-sm uppercase tracking-widest hover:bg-blue-800 shadow-xl shadow-blue-700/30 transition-all">
                {t("hero.launchSystem")}
              </Link>
              <Link to="/projects" className="border-2 border-slate-950 dark:border-blue-500/50 text-slate-950 dark:text-blue-400 px-8 py-4 rounded-md font-bold text-sm uppercase tracking-widest hover:bg-slate-950 hover:text-white dark:hover:bg-blue-500/10 transition-all backdrop-blur-md">
                {t("hero.portfolio")}
              </Link>
            </div>

          </div>

          <div className="hidden md:block md:w-1/2"></div>
        </div>
      </div>
    </section>
  );
}

function SceneContent({ isDark, position }) {
  const earthRef = useRef();
  const [dayMap, nightMap] = useLoader(THREE.TextureLoader, [EARTH_TEXTURE, EARTH_NIGHT]);

  useFrame(({ clock }) => {
    if (earthRef.current) earthRef.current.rotation.y = clock.getElapsedTime() * 0.03;
  });

  return (
    <group position={position}>
      <ambientLight intensity={isDark ? 0.4 : 0.8} />
      <pointLight position={[50, 20, 50]} intensity={isDark ? 5000 : 10000} color="#ffffff" />
      
      {isDark ? (
        <Stars radius={300} count={7000} factor={7} fade />
      ) : (
        <Sparkles count={500} scale={60} size={1.8} opacity={0.5} color="#3b82f6" />
      )}

      <mesh ref={earthRef}>
        <sphereGeometry args={[10, 64, 64]} />
        <meshStandardMaterial 
            map={dayMap} 
            emissiveMap={isDark ? nightMap : null} 
            emissive={isDark ? new THREE.Color("#0044ff") : new THREE.Color("#000000")} 
            emissiveIntensity={isDark ? 2.5 : 0} 
            roughness={0.7}
        />
        <mesh scale={1.002}>
          <sphereGeometry args={[10, 50, 50]} />
          <meshBasicMaterial color="#3b82f6" wireframe transparent opacity={isDark ? 0.15 : 0.05} />
        </mesh>
      </mesh>
    </group>
  );
}