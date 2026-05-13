import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import IntroLoader from './components/IntroLoader'
import CustomCursor from './components/CustomCursor'
import ModeSwitcher from './components/ModeSwitcher'
import ExecMode from './components/ExecMode'
import ExecLoader from './components/ExecLoader'

function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [loaderType, setLoaderType] = useState<'dev' | 'exec'>('dev');
  const [mode, setMode] = useState<'dev' | 'exec'>('dev');
  const [pendingMode, setPendingMode] = useState<'dev' | 'exec' | null>(null);

  const handleModeChange = (newMode: 'dev' | 'exec') => {
    if (newMode !== mode) {
      setLoaderType(newMode);
      setShowLoader(true);
      setPendingMode(newMode);
    }
  };

  const handleLoaderComplete = () => {
    setShowLoader(false);
    if (pendingMode) {
      setMode(pendingMode);
      setPendingMode(null);
    }
  };

  return (
    <>
      <CustomCursor />
      {showLoader && loaderType === 'dev' && (
        <IntroLoader onComplete={handleLoaderComplete} />
      )}
      {showLoader && loaderType === 'exec' && (
        <ExecLoader onComplete={handleLoaderComplete} />
      )}
      
      <div style={{ 
        opacity: showLoader ? 0 : 1,
        transition: 'opacity 0.5s ease-in',
      }}>
        <ModeSwitcher mode={mode} onModeChange={handleModeChange} />
        
        {mode === 'dev' ? (
          <div className="min-h-screen w-full">
            <Navbar />
            <main className="w-full">
              <Hero />
              <About />
              <Experience />
              <Skills />
              <Projects />
              <Education />
              <Contact />
            </main>
            <Footer />
            <BackToTop />
          </div>
        ) : (
          <ExecMode />
        )}
      </div>
    </>
  )
}

export default App
