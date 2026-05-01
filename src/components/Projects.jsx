import { motion, useReducedMotion } from 'framer-motion';

const projects = [
  {
    title: 'Full-stack E-commerce Platform',
    description: 'A scalable e-commerce platform with authentication, order management, and optimized backend APIs.',
    features: [
      'Authentication and order management system',
      'Optimized backend APIs for faster performance',
      'Designed scalable architecture',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
    accent: 'primary',
  },
  {
    title: 'Email Processing System',
    description: 'Processes and organizes 200+ emails daily via external APIs, improving workflow management.',
    features: [
      'Handles 200+ emails via external APIs',
      'Implements efficient sorting and organization',
      'Improves email workflow management',
    ],
    tech: ['MERN', 'APIs'],
    accent: 'accent',
  },
];

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section id="projects" className="relative">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-display font-bold text-text">Featured Projects</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-text/10 to-transparent" />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            className="group relative bg-white rounded-3xl overflow-hidden border border-text/5 shadow-sm hover:shadow-premium transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
          >
            <div className={`h-2 w-full bg-${project.accent}`} />
            
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-display font-bold text-text group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <div className={`p-2 rounded-xl bg-${project.accent}/10 text-${project.accent}`}>
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>
                </div>
              </div>
              
              <p className="text-text-muted mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-text/80">
                    <svg className="w-5 h-5 text-primary mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {f}
                  </li>
                ))}
              </ul>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full bg-background border border-text/5 text-xs font-semibold text-text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
