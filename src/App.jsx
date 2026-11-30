import Hero from "./assets/Components/Hero"
import About from "./assets/Components/About"
import Skills from "./assets/Components/Skills"
import Projects from "./assets/Components/Projects"
import Contact from "./assets/Components/Contact"
import Footer from "./assets/Components/Footer"
import Navbar from "./assets/Components/Navbar"

const App = () => {
  return (
    <>
      <Navbar/>
      <main className="mt-[65px]">
        <Hero/>
        <About/>
        <Skills/>
        <Projects/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}

export default App