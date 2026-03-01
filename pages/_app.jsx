import '@/styles/globals.css';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    // Smooth scroll behavior initialization
    document.documentElement.style.scrollBehavior = 'smooth';

    // Performance monitoring for 3D scenes
    const checkPerformance = () => {
      if ('performance' in window) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime);
      }
    };

    window.addEventListener('load', checkPerformance);

    return () => {
      window.removeEventListener('load', checkPerformance);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-dark overflow-x-hidden">
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
