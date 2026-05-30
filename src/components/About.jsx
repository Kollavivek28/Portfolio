import { motion, useReducedMotion } from 'framer-motion';
import Terminal from './Terminal';

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <section id="about" className="relative">
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-16 items-center">
        <div>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-text">About My Journey</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-text/10 to-transparent" />
          </div>
          
          <div className="space-y-6 text-xl text-text-muted leading-relaxed">
            <p>
              I am a <span className="text-primary font-semibold">Computer Science student</span> with a deep passion for building robust digital solutions. 
              My journey is fueled by a desire to solve complex problems at scale.
            </p>
            <p>
              With specialized experience in <span className="text-accent font-semibold">full-stack development</span> and <span className="text-primary font-semibold">cloud architecture</span>, 
              I've successfully designed and deployed systems that handle real-world traffic using AWS and the Full stack ecosystem.
            </p>
            <p>
              I thrive at the intersection of performance optimization and user experience, 
              constantly pushing the boundaries of what's possible with modern web technologies.
            </p>
          </div>
        </div>
        
        <div className="relative">
          <Terminal />
          
        </div>
      </div>
    </section>
  );
}
