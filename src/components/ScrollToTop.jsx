import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // 1. Force immediate scroll to top
    window.scrollTo(0, 0);
    
    // 2. Double check for mobile browsers (Safari/Chrome Mobile)
    document.documentElement.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Use instant instead of smooth for page transitions
    });
  }, [pathname]);

  return null;
}