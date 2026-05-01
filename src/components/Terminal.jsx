import { motion } from 'framer-motion';

export default function Terminal() {
  const codeLines = [
    { text: 'class Developer {', color: 'text-accent' },
    { text: '  constructor() {', color: 'text-accent' },
    { text: '    this.name = "Vivek Kolla";', color: 'text-primary' },
    { text: '    this.traits = ["Passionate", "Creative"];', color: 'text-primary' },
    { text: '  }', color: 'text-accent' },
    { text: '  solve(problem) {', color: 'text-accent' },
    { text: '    return "Solution Built! 🚀";', color: 'text-primary' },
    { text: '  }', color: 'text-accent' },
    { text: '}', color: 'text-accent' },
  ];

  return (
    <motion.div
      className="w-full aspect-square md:aspect-video bg-[#0d1117] rounded-3xl border border-white/10 shadow-premium overflow-hidden font-mono text-sm md:text-base p-6 relative group"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
    >
      <div className="flex gap-2 mb-6">
        <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
      </div>
      
      <div className="space-y-1">
        {codeLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className={line.color}
          >
            {line.text}
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="absolute bottom-6 right-6 text-primary/20 text-8xl font-black select-none pointer-events-none group-hover:text-primary/30 transition-colors"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        JS
      </motion.div>
    </motion.div>
  );
}
