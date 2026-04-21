import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type HoverType = 'none' | 'link' | 'button' | 'image' | 'text';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [hoverType, setHoverType] = useState<HoverType>('none');
  const [isVisible, setIsVisible] = useState(false);
  const [particles, setParticles] = useState<Array<{ x: number; y: number; id: number }>>([]);
  
  const particleId = useRef(0);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const getHoverTypeFromElement = useCallback((element: HTMLElement): HoverType => {
    const cursorAttr = element.closest('[data-cursor]')?.getAttribute('data-cursor');
    if (cursorAttr) {
      if (cursorAttr === 'image') return 'image';
      if (cursorAttr === 'button') return 'button';
      if (cursorAttr === 'link') return 'link';
    }
    
    if (element.tagName === 'IMG' || element.closest('img')) return 'image';
    if (element.tagName === 'BUTTON' || element.closest('button')) return 'button';
    if (element.tagName === 'A' || element.closest('a')) return 'link';
    
    return 'none';
  }, []);

  useEffect(() => {
    let rafId: number;
    
    const moveCursor = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      
      rafId = requestAnimationFrame(() => {
        cursorX.set(e.clientX - 12);
        cursorY.set(e.clientY - 12);
        
        if (!isVisible) setIsVisible(true);
        
        if (Math.random() > 0.92) {
          setParticles(prev => [...prev.slice(-2), { 
            x: e.clientX, 
            y: e.clientY, 
            id: particleId.current++ 
          }]);
        }
      });
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const type = getHoverTypeFromElement(target);
      setHoverType(type);
      setIsHovering(type !== 'none');
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible, getHoverTypeFromElement]);

  useEffect(() => {
    const timer = setInterval(() => {
      setParticles(prev => prev.slice(-2));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  const getSize = () => {
    switch(hoverType) {
      case 'image': return 56;
      case 'button': return 44;
      case 'link': return 40;
      default: return 28;
    }
  };

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="fixed pointer-events-none z-[9998] rounded-full bg-white"
          initial={{ x: p.x - 1, y: p.y - 1, width: 2, height: 2, opacity: 0.6 }}
          animate={{ x: p.x - 8, y: p.y - 8, width: 16, height: 16, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      ))}

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          width: getSize(),
          height: getSize(),
          opacity: isVisible ? 1 : 0,
          mixBlendMode: 'difference',
        }}
        animate={{ scale: isHovering ? 1.15 : 1 }}
        transition={{ scale: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
      >
        <div className="absolute inset-0 rounded-full bg-white" style={{ opacity: 0.9 }} />
        <div
          className="rounded-full bg-black"
          style={{
            width: hoverType === 'image' ? 6 : 4,
            height: hoverType === 'image' ? 6 : 4,
            opacity: 0.9,
          }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997] rounded-full bg-white"
        style={{
          x: useSpring(cursorX, { damping: 40, stiffness: 200 }),
          y: useSpring(cursorY, { damping: 40, stiffness: 200 }),
          width: getSize() * 0.6,
          height: getSize() * 0.6,
          opacity: isVisible ? 0.3 : 0,
          mixBlendMode: 'difference',
        }}
      />
    </>
  );
};

export default CustomCursor;