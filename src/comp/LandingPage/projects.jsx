import { useState } from 'react';
import { ProjectsSection } from '../../assets/styles';

const projectsData = [
  {
    name: "MediVoice",
    subtitle: "Multimodal AI for accessible medication management",
    category: "GenAI",
    tags: ["NLP", "Python", "Huggingface"],
    description:
      "MediVoice is a voice-based mobile app that helps visually impaired people manage their medications on their own. With this app, users can take a picture of a drug label and ask questions by speaking.",
    highlights: [
      "Improved medication access for visually impaired people",
      "Presented it as a poster at DLI 2025",
      "Developed it into a research paper",
    ],
    links: {
      github: "https://github.com/Adebesin-Aramide/Medivoice",
    },
  },
  {
    name: "Foodie Lens",
    subtitle: "Yoruba traditional dishes identification app",
    category: "Deep Learning",
    tags: ["Python", "Computer Vision", "Streamlit"],
    description:
      "Foodie Lens is a machine learning-based application designed to identify various traditional Yoruba dishes from images and provide the corresponding recipes and cooking instructions.",
    highlights: [
      "Achieved high accuracy in classification",
      "Curated a food dataset as a result of this project",
      "Presented it as a poster at DSN AI Bootcamp 2024 and won second best poster award",
    ],
    links: {
      github: "https://github.com/Adebesin-Aramide/Foodie_lens",
      website: "https://huggingface.co/spaces/Aramide/foodie_lens",
    },
  },
  {
    name: "UlcerMate",
    subtitle: "AI-powered ulcer management system",
    category: "Machine Learning",
    tags: ["Python", "Scikit learn", "ML"],
    description:
      "UlcerMate is an AI-powered app that helps users log meals, symptoms, and medications to identify personal ulcer triggers and detect risk patterns.",
    highlights: [
      "Improved healthcare for ulcer patients",
      "Used real data from actual ulcer patients to train the model",
    ],
    links: {
      github: "https://github.com/Adebesin-Aramide/Ulcer_Management_System",
    },
  },
];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = ['all', ...new Set(projectsData.map((project) => project.category))];

  const filteredProjects =
    activeFilter === 'all'
      ? projectsData
      : projectsData.filter((project) => project.category === activeFilter);

  return (
    <ProjectsSection id="projects">
      <h1>Featured Projects</h1>

      <div className="filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeFilter === category ? 'active' : ''}
            onClick={() => setActiveFilter(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => (
          <article key={project.name} className={`project-card tone-${index % 3}`}>
            <header className="project-top">
              <span className="project-category">{project.category}</span>
              <span className="project-number" aria-hidden="true">
                {String(projectsData.indexOf(project) + 1).padStart(2, '0')}
              </span>
              <h3>{project.name}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
            </header>

            <div className="project-content">
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <p className="project-description">{project.description}</p>

              <ul className="highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="highlight-item">
                    <span className="highlight-icon" aria-hidden="true">✦</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="project-actions">
                {project.links.github && (
                  <a
                    className="project-btn project-btn-solid"
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.links.website && (
                  <a
                    className="project-btn project-btn-ghost"
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Try it live <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.links.article && (
                  <a
                    className="project-btn project-btn-ghost"
                    href={project.links.article}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read article <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </ProjectsSection>
  );
};

export default Projects;