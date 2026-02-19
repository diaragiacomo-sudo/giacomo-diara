
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import ProjectDetail from './components/ProjectDetail';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      setCurrentPath(hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderContent = () => {
    if (currentPath.startsWith('#project/')) {
      return <ProjectDetail projectId={currentPath.split('/')[1]} />;
    }

    switch (currentPath) {
      case '#about': return <About />;
      case '#skills': return <Skills />;
      case '#projects': return <Projects />;
      case '#vision': return <Vision />;
      case '#contact': return <Contact />;
      case '#home':
      default: return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-600 flex flex-col">
      <Navbar isScrolled={isScrolled} currentPath={currentPath} />
      
      <main className="flex-grow pt-20">
        <div className="animate-in fade-in duration-700">
          {renderContent()}
        </div>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
};

export default App;
