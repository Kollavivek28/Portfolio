import { motion, useReducedMotion } from 'framer-motion';

const skills = [
  { name: 'Python', category: 'Backend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'HTML/CSS', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'REST APIs', category: 'Backend' },
  { name: 'AWS Cloud', category: 'Cloud' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'MySQL', category: 'Database' },
  { name: 'CI/CD', category: 'DevOps' },
   { name: 'Django', category: 'Backend' },
   { name: 'Linux', category: 'Os' },
   { name: 'Redis', category: 'DataBase' },
   { name: 'Docker', category: 'Containerzation'},
   { name: 'Github', category: 'Version control' },
];

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <section id="skills" className="relative">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-display font-bold text-text">Technical Skills</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-text/10 to-transparent" />
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            className="p-6 rounded-2xl bg-white border border-text/5 shadow-sm hover:shadow-premium hover:border-primary/20 transition-all group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ y: -5 }}
          >
            <div className="text-sm font-bold text-primary/50 mb-1 uppercase tracking-wider">{skill.category}</div>
            <div className="text-lg font-bold text-text group-hover:text-primary transition-colors">{skill.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
