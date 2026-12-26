import Hero from "../comp/LandingPage/hero"
import Appeared from "../comp/LandingPage/appeared"
import News from "../comp/LandingPage/news"
import Papers from "../comp/LandingPage/papers"
import Experience from "../comp/LandingPage/experience"
import Projects from "../comp/LandingPage/projects"
import Speaking from "../comp/LandingPage/speaking"
import Recognition from "../comp/LandingPage/recognition"
import Community from "../comp/LandingPage/community"
import Writing from "../comp/LandingPage/writing"
import Contact from "../comp/LandingPage/contact"
import Footer from "../comp/LandingPage/footer"
import Nav from "../comp/LandingPage/nav"
import useReveal from "../hooks/useReveal"

const REVEAL_TARGETS =
  "section[id] > h1, .paper-item, .experience-card, .filters, .project-card, .speaking-card, .stat-card, .award-card, .feature-card, .community-card, .writing-card, .news-year, .contact-card"

const LandingPage = () => {
  useReveal(REVEAL_TARGETS)

  return (
    <>
      <Nav />
      <Hero />
      <Appeared />
      <Papers />
      <Experience />
      <Projects />
      <Speaking />
      <Recognition />
      <Community />
      <Writing/>
      <News />
      <Contact />
      <Footer />
    </>
  )
}

export default LandingPage