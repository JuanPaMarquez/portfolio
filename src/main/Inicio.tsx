import './styles/inicio.css'
import Projects from '../components/projects/Projects'
import Social from '../components/socials/Social'
import Navegation from '../components/navegation/Navegation'
import Experience from '../components/experience/Experience'
import About from '../components/about/About'

function Inicio() {
  return (
    <>
      <Navegation />
      <main>
        <About />
        <Projects>
          <Experience />
        </Projects>
        <Social />
      </main>
    </>
  )
}

export default Inicio