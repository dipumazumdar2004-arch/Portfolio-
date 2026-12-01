import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Axioscript from './components/Axioscript';
import Projects from './components/Projects';
import EducationExperience from './components/EducationExperience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleSelectProjectInquiry = (projectTitle: string) => {
    setPrefilledSubject(`Inquiry regarding: ${projectTitle}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Axioscript />
        <Projects onSelectProjectInquiry={handleSelectProjectInquiry} />
        <EducationExperience />
        <Achievements />
        <Contact prefilledSubject={prefilledSubject} />
      </main>
      <Footer />
    </div>
  );
}
