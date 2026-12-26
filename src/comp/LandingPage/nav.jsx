import { NavBar } from '../../assets/styles';
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'publications', label: 'Publications' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'recognition', label: 'Recognition', hidden: true },
  { id: 'community', label: 'Community', hidden: true },
  { id: 'writing', label: 'Writing', hidden: true },
  { id: 'news', label: 'News' },
];

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const onHome = location.pathname === '/';

  // Scroll effects: glass bar, progress line, active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (onHome) {
        // The active section is the last one whose top has passed the nav
        let current = 'hero';
        for (const { id } of SECTIONS) {
          const element = document.getElementById(id);
          if (element && element.getBoundingClientRect().top <= 120) current = id;
        }
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [onHome]);

  // Arriving from the blog page with a section to jump to
  useEffect(() => {
    const target = location.state && location.state.scrollTo;
    if (onHome && target) {
      const timer = setTimeout(() => {
        const element = document.getElementById(target);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [location, onHome]);

  // Close the phone menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const goTo = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    if (onHome) {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };

  return (
    <NavBar $isScrolled={isScrolled}>
      <div className="nav-content">
        <Link to="/" className="logo" onClick={(e) => goTo(e, 'hero')} aria-label="Aramide Adebesin, home">
          <span className="logo-mark" aria-hidden="true">A</span>
          <span className="logo-text">Aramide</span>
        </Link>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'open' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="site-menu" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {SECTIONS.filter((section) => !section.hidden).map(({ id, label }) => {
            const active = onHome && activeSection === id;
            return (
              <Link
                key={id}
                to="/"
                className={active ? 'active' : ''}
                aria-current={active ? 'location' : undefined}
                onClick={(e) => goTo(e, id)}
              >
                {label}
              </Link>
            );
          })}

          <Link
            to="/blog"
            className={location.pathname === '/blog' ? 'active' : ''}
            aria-current={location.pathname === '/blog' ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            Blog
          </Link>
        </nav>
      </div>

      <div className="progress" ref={progressRef} aria-hidden="true" />
    </NavBar>
  );
};

export default Nav;