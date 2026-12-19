import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './sections/Hero'
import { Story } from './sections/Story'
import { Products } from './sections/Products'
import { Advantage } from './sections/Advantage'
import { Process } from './sections/Process'
import { ClosingCta } from './sections/ClosingCta'
import { useLenis } from './hooks/useLenis'
import { useScrollReveal } from './hooks/useScrollReveal'

function App() {
  useLenis()
  useScrollReveal()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Products />
        <Advantage />
        <Process />
        <ClosingCta />
      </main>
      <Footer />
    </>
  )
}

export default App
