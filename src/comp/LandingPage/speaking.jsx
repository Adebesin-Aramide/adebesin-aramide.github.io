import { useState } from "react"
import { SpeakingSection } from "../../assets/styles"

const talks = [
  {
    type: "Talk",
    when: "June 2026",
    title: "How Karimi helps students find roles that fit",
    event: "OAU Career Fair and Workforce Conference",
    url: "https://lnkd.in/p/eUfBhVhk",
  },
  {
    type: "Fireside chat",
    when: "April 2026",
    title: "The Journey Behind the Title: Lessons, Setbacks, and Becoming in Tech",
    event: "SheCode Africa OAU, International Women’s Day Summit",
    url: "https://lnkd.in/p/enx4BDhv",
  },
  {
    type: "Poster",
    when: "Aug 2025",
    title: "MediVoice: Multimodal AI for Accessible Medication Management",
    event: "Deep Learning Indaba 2025, Kigali, Rwanda",
    url: "https://www.linkedin.com/posts/aramide-adebesin_urunana-activity-7372634505234436097-17LJ",
  },
  {
    type: "Panel",
    when: "May 2025",
    title: "The Quiet Power of Community in Personal Success",
    event: "OAU Finance Week ’25",
    url: "https://www.linkedin.com/posts/oluwatomisin-ola-samuel-62674b1b4_financeweek2025-financialindependence-cowrywiseoau-ugcPost-7330859271582019585-n1dJ",
  },
  {
    type: "Panel",
    when: "May 2025",
    title: "From Ideas to Impact: Driving STEM Innovation Across Africa",
    event: "STEM Conference, STEM-A-SCHOOL by PHA",
    note: "Shared the story behind Foodie Lens.",
    url: "https://www.linkedin.com/posts/stem-a-school-by-pha_stemcon3-stemconoau-stemcon2025-activity-7320806268665798657-N_cZ",
  },
  {
    type: "Panel",
    when: "April 2025",
    title: "Academics, Purpose and Life",
    event: "The Studentpreneur Conference",
    url: "https://www.linkedin.com/posts/aramide-adebesin_hello-fam-earlier-this-month-i-had-activity-7320381242997129219-6fpV",
  },
  {
    type: "Workshop",
    when: "Sept 2024",
    title: "Hands-on GitHub Copilot with Python",
    event: "Microsoft Learn Student Ambassadors",
    url: "https://www.linkedin.com/posts/aramide-adebesin_boost-your-coding-with-github-copilot-activity-7241775373644943360-APAE",
  },
  {
    type: "Talk",
    when: "July 2024",
    title: "Activation Functions Simplified: A Beginner’s Guide",
    event: "PyCon Nigeria (PyConNG)",
    url: "https://www.linkedin.com/posts/pythonnigeria_pyconng-python-pythonconference-activity-7201234126127919104-UA82",
  },
  {
    type: "Talk",
    when: "Feb 2024",
    title: "Data Preprocessing",
    event: "Microsoft Learn Student Ambassadors Program",
    url: "https://www.linkedin.com/posts/aramide-adebesin_embark-on-a-transformative-journey-into-the-activity-7162771620879626240-n7Ka",
  },
  {
    type: "Masterclass",
    when: "Oct 2023",
    title: "Data Science Masterclass",
    event: "Digital Regenesys (Regenesys Business School)",
    note: "Reached over 1,000 students and alumni.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_hello-everyone-i-have-exciting-news-to-activity-7130955577525960704-3zzb",
  },
]

const LIMIT = 6

const Speaking = () => {
  const [expanded, setExpanded] = useState(false)
  const visible = expanded ? talks : talks.slice(0, LIMIT)

  const toggle = () => {
    if (expanded) {
      const section = document.getElementById("speaking")
      if (section) section.scrollIntoView({ behavior: "smooth" })
    }
    setExpanded(!expanded)
  }

  return (
    <SpeakingSection id="speaking">
      <h1>Speaking</h1>
      <div className="speaking-grid">
        {visible.map((talk, index) => (
          <article
            key={talk.title}
            className={`speaking-card${expanded && index >= LIMIT ? " enter" : ""}`}
            style={
              expanded && index >= LIMIT
                ? { animationDelay: `${(index - LIMIT) * 60}ms` }
                : undefined
            }
          >
            <div className="speaking-top">
              <span className="speaking-type">{talk.type}</span>
              <span className="speaking-when">{talk.when}</span>
            </div>
            <h3>{talk.title}</h3>
            <p className="speaking-event">{talk.event}</p>
            {talk.note && <p className="speaking-note">{talk.note}</p>}
            <a className="speaking-link" href={talk.url} target="_blank" rel="noopener noreferrer">
              View post <span aria-hidden="true">→</span>
            </a>
          </article>
        ))}
      </div>

      {talks.length > LIMIT && (
        <div className="show-more-wrap">
          <button type="button" className="show-more" onClick={toggle} aria-expanded={expanded}>
            {expanded ? "Show fewer" : `Show all ${talks.length} talks`}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>
      )}
    </SpeakingSection>
  )
}

export default Speaking