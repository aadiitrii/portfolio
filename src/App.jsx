import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import About from './components/About.jsx'
import TechStack from './components/TechStack.jsx'
import GitHubActivity from './components/GitHubActivity.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Torn from './components/Torn.jsx'
import { useActiveSection, useReveal } from './hooks/useActiveSection.js'
import { navItems } from './data/socialLinks.js'
const ids = navItems.map((n) => n.id)
export default function App() {
  const active = useActiveSection(ids)
  useReveal()
  return (
    <>
      <Navbar active={active} />
      <main><Hero /><Ticker /><About /><Torn /><TechStack /><GitHubActivity /><Contact /></main>
      <Footer />
    </>
  )
}
