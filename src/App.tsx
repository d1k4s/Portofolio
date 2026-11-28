import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { I18nProvider } from './context/I18nContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechStack } from './components/TechStack';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { FooterCrowd } from './components/FooterCrowd';
import { AskAI } from './components/AskAI';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="min-h-screen flex flex-col bg-[var(--sc-canvas)] text-[var(--sc-ink)]">
          <Navbar />
          <main className="flex-1">
            <Hero />
            <TechStack />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <FooterCrowd />
          <AskAI />
        </div>
      </I18nProvider>
    </ThemeProvider>
  );
};

export default App;
