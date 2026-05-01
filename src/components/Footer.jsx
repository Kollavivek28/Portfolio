export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-text/5 bg-white/30 backdrop-blur-sm mt-24">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-display font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Vivek Kolla
          </span>
          <p className="text-sm text-text-muted">
            Building the future, one line at a time.
          </p>
        </div>
        
        <div className="flex items-center gap-8">
          <a 
            href="https://github.com/Kollavivek28" 
            className="text-text/60 hover:text-primary transition-all flex items-center gap-2 font-medium" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/kolla-vivek-6b8750260" 
            className="text-text/60 hover:text-primary transition-all flex items-center gap-2 font-medium" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
          </a>
        </div>
        
        <div className="text-xs font-bold text-text/30 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
