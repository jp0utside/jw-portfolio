import React, { useEffect } from 'react';
import { personalInfo } from './data/personal';
import { education } from './data/education';
import { experience } from './data/experience';
import { projects } from './data/projects';
import { skills } from './data/skills';
import Personal from './components/sections/Personal';
import Education from './components/sections/Education';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Footer from './components/layout/Footer';
import DarkModeToggle from './components/ui/DarkModeToggle';
import { DarkModeProvider } from './contexts/DarkModeContext';
import './App.css';

function App() {
  // /projects is rewritten to the home page (see vercel.json); jump to the section.
  useEffect(() => {
    if (window.location.pathname.replace(/\/+$/, '') !== '/projects') return;
    const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
    scrollToProjects();
    // Images above the section can shift layout as they load, so re-align once loaded.
    if (document.readyState !== 'complete') {
      window.addEventListener('load', scrollToProjects, { once: true });
      return () => window.removeEventListener('load', scrollToProjects);
    }
  }, []);

  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Dark Mode Toggle */}
        <DarkModeToggle />
        
        {/* Personal Section */}
        <Personal personalInfo={personalInfo} />
        
        {/* Education Section */}
        <Education education={education} />
        
        {/* Experience Section */}
        <Experience experience={experience} />
        
        {/* Projects Section */}
        <Projects projects={projects} />
        
        {/* Skills Section */}
        <Skills skills={skills} />
        
        {/* Footer */}
        <Footer personalInfo={personalInfo} />
      </div>
    </DarkModeProvider>
  );
}

export default App;