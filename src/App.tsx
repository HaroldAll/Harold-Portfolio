
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/footer'

import Hero from './components/sections/hero'
import About from './components/sections/about'
import Projects from './components/sections/project'
import AIEvaluation from './components/sections/ai-evaluation'
import AICaseStudy from './components/sections/ai-case-study'
import InstructionEvaluation from './components/sections/instruction-evaluation'
import FactualEvaluation from './components/sections/factual-evaluation'
import CodeReview from './components/sections/code-review'
import Skills from './components/sections/skills'
import Contact from './components/sections/contact'

function App() {
  return (
    <main className="min-h-screen bg-[#080d18] text-white">
      <Navbar />

      <Hero />
      <About />
      <Projects />

      <AIEvaluation />
      <AICaseStudy />
      <InstructionEvaluation />
      <FactualEvaluation />

      <CodeReview />
      <Skills />
      <Contact />

      <Footer />
    </main>
  )
}

export default App
