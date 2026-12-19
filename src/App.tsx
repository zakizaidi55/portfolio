import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Experience, Skills, Projects, Education, Contact, Footer } from './components/PortfolioSections'
import BackToTop from './components/BackToTop'
import CustomCursor from './components/CustomCursor'

function App() {
  return (
    <div className="site-shell">
      <Navbar />
      <main id="main">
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
      <CustomCursor />
    </div>
  )
}

export default App
