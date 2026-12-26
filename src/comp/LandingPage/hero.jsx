import { HeroContainer } from "../../assets/styles"
import profile from "../../assets/img/profile_pic.png"
import TypedTagline from "./typedTagline"

const interests = [
  "Medical Imaging",
  "Computer Vision",
  "NLP",
  "Recommendation Systems",
  "HR Technology",
]

const Hero = () => {
  return (
    <HeroContainer id="hero">
      {/* Decorative background shapes */}
      <div className="hero-bg" aria-hidden="true">
        <span className="blob blob-purple" />
        <span className="blob blob-accent" />
        <span className="ring" />
        <span className="dot" />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-text">
            <p className="eyebrow">Hi, I&rsquo;m</p>
            <h1>
              Aramide <span className="gradient-text">Adebesin</span>
            </h1>
            <TypedTagline />

            <ul className="interests" aria-label="Areas of interest">
              {interests.map((item, index) => (
                <li key={item} className={`interest interest-${index + 1}`}>
                  {item}
                </li>
              ))}
            </ul>

            <div className="social-links">
              <a href="mailto:adebesinaramide@gmail.com" target="_blank" rel="noopener noreferrer">Email</a>
              <a href="https://drive.google.com/file/d/1zfo1qMiF0SwVEHC4IYKH-d2EmVARPGu3/view?usp=sharing" target="_blank" rel="noopener noreferrer">CV</a>
              <a href="https://github.com/Adebesin-Aramide" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/aramide-adebesin/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://x.com/hara__myde" target="_blank" rel="noopener noreferrer">Twitter</a>
            </div>
          </div>

          <div className="hero-image">
            <div className="photo-frame">
              <div className="photo-card" />
              <img src={profile} alt="Aramide Adebesin" />
              <span className="deco deco-a" aria-hidden="true" />
              <span className="deco deco-b" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </HeroContainer>
  );
};

export default Hero;