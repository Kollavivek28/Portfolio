import { motion, useScroll, useSpring } from 'framer-motion';

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent origin-left z-[60]"
        style={{ scaleX }}
      />
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-4xl px-6 py-3 rounded-2xl bg-white/70 backdrop-blur-md border border-white/20 shadow-glass flex items-center justify-between">
        <div className="font-display font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Vivek Kolla
        </div>
        <ul className="flex gap-6 text-text/70 text-sm font-medium">
          <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
          <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
          <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
          <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
          <li>
            <a 
              href="/resume.pdf" 
              className="px-4 py-1.5 rounded-lg bg-primary text-white hover:bg-primary-light transition-all shadow-sm hover:shadow-md"
              download
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
