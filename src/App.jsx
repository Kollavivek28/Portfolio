import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Background from './components/Background';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans text-text selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <CustomCursor />
      <Background />
      <Navbar />
      <main className="flex-1 space-y-24 pb-24">
        <Hero />
        <div className="container mx-auto px-4 max-w-5xl space-y-48">
          <About />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
