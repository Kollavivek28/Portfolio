import { motion, useReducedMotion } from 'framer-motion';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <section id="contact" className="relative">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-display font-bold text-text">Get In Touch</h2>
        <div className="h-px flex-1 bg-gradient-to-r from-text/10 to-transparent" />
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.form 
          className="grid gap-6 bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-text/5 shadow-glass"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          name="contact"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text/50 uppercase tracking-widest ml-1">Name</label>
              <input 
                type="text" 
                name="name" 
                placeholder="John Doe" 
                className="w-full bg-white border border-text/10 rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-text/50 uppercase tracking-widest ml-1">Email</label>
              <input 
                type="email" 
                name="email" 
                placeholder="john@example.com" 
                className="w-full bg-white border border-text/10 rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                required 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-text/50 uppercase tracking-widest ml-1">Message</label>
            <textarea 
              name="message" 
              placeholder="How can I help you?" 
              className="w-full bg-white border border-text/10 rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
              rows="5" 
              required
            ></textarea>
          </div>
          
          <motion.button
            type="submit"
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-premium hover:bg-primary-light transition-all active:scale-[0.98]"
            whileHover={prefersReducedMotion ? {} : { y: -2 }}
          >
            Send Message
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
