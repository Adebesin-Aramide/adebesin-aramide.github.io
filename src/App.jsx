import { useEffect, useRef } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import LandingPage from './pages/index.jsx'
import Blog from './pages/blog.jsx'

// Fades each page in when you move between them, and starts new pages at the top
function AnimatedRoutes() {
  const location = useLocation()
  const firstLoad = useRef(true)

  useEffect(() => {
    firstLoad.current = false
  }, [])

  useEffect(() => {
    // Going "home" to a specific section is handled by the nav, so only reset otherwise
    if (!(location.state && location.state.scrollTo)) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.state])

  return (
    <div key={location.pathname} className={firstLoad.current ? undefined : 'page-fade'}>
      <Routes location={location}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  )
}

export default App