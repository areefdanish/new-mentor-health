import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));
    ScrollTrigger.clearScrollMemory();
    document.body.style.overflow = '';
    document.body.style.height = '';
  }, [pathname]);

  return null;
};

export default ScrollManager;
