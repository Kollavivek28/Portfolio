import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  
  const y = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <motion.section
      ref={ref}
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-[90vh] pt-32 pb-20 overflow-hidden"
    >
      <div className="z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase"
        >
          Available for Opportunities
        </motion.div>
        
        <motion.h1
          className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ y, opacity }}
        >
          <span className="block text-text">Vivek Kolla</span>
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-gradient">
            Full Stack Developer
          </span>
        </motion.h1>

        <motion.p
          className="max-w-2xl mx-auto text-xl text-text-muted mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        >
          Crafting scalable cloud systems and exceptional web experiences 
          with the MERN stack and AWS architecture.
        </motion.p>

        <motion.div 
          className="flex flex-wrap items-center justify-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
        >
          <motion.a
            href="#projects"
            className="px-8 py-4 bg-primary text-white rounded-2xl font-semibold shadow-premium hover:bg-primary-light transition-all flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Projects
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
          </motion.a>
          <motion.a
            href="/resume.pdf"
            className="px-8 py-4 bg-white text-text rounded-2xl font-semibold border border-text/10 shadow-sm hover:shadow-premium transition-all"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Download CV
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text/30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs font-bold tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-text/30 to-transparent" />
      </motion.div>
    </motion.section>
  );
}
