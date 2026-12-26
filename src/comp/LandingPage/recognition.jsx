import { RecognitionSection } from "../../assets/styles"
import CountUp from "./countUp"

const stats = [
  {
    value: "3",
    label: "Deep Learning Indabas",
    note: "Dakar 2024, Kigali 2025, Lagos 2026",
  },
  {
    value: "3",
    label: "Papers accepted in 2026",
    note: "WiML @ NeurIPS, MIRASOL @ MICCAI, LoResLM @ EACL",
  },
  {
    value: "1,200+",
    label: "Girls reached through STEM outreach",
    note: "STEM-A-GIRL and the Tech Girls Advocacy Drive",
  },
]

const awards = [
  {
    when: "2026",
    title: "WiML travel grant, $1,300",
    detail: "Awarded by Women in Machine Learning to present NoiseLens at WiML @ NeurIPS 2026 in Paris.",
  },
  {
    when: "Feb 2025",
    title: "DSN OAU chapter spotlighted",
    detail: "Recognised by Data Science Nigeria for its programs and community growth under my leadership.",
    url: "https://www.linkedin.com/posts/dsnai_datasciencenigeria-dsncommunity-spotlights-activity-7303343728369324032-0jxP",
  },
  {
    when: "Nov 2024",
    title: "Deep Learning Indaba Ideathon winner",
    detail: "Part of Team TQuick, one of the selected winning teams of the 2024 Ideathon.",
    url: "https://www.linkedin.com/posts/deep-learning-indaba_ideathon-winners-we-are-excited-activity-7287868619990966272-Ou7K",
  },
  {
    when: "Oct 2024",
    title: "2nd Best Poster",
    detail: "Data Science Nigeria AI Bootcamp 2024, for Foodie Lens.",
    url: "https://drive.google.com/file/d/14HsvkIEGH4CZ5i16aAa4hzf_S2dr_E2r/view?usp=sharing",
  },
  {
    when: "Oct 2024",
    title: "MATLAB Nigeria Coding Challenge finalist",
    detail: "With Team WARP, reached the final stage and earned two special mentions.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_hi-fam-i-come-bearing-good-news-activity-7268523727825358848-9GCv",
  },
  {
    when: "Oct 2024",
    title: "Selected for the DSN AI Bootcamp",
    detail: "An all-expense-paid place, awarded through a competitive process.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_dsnxmicrosoftng-dsnaibootcamp2024-aibootcamp2024-activity-7253684531872890880-mTys",
  },
  {
    when: "Aug 2024",
    title: "Deep Learning Indaba travel grant",
    detail: "Travel and accommodation fully sponsored to attend the 2024 conference in Dakar.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_hey-fam-for-a-while-its-been-raining-congratulations-activity-7205275089787842560-F3kJ",
  },
  {
    when: "Nov 2023",
    title: "Hamoye Stage B Cash Prize Winner",
    detail: "Hamoye Data Science cohort, Spring 2023.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_winners-nathanandaramide-activity-7097537173758840832-sROs",
  },
  {
    when: "Oct 2023",
    title: "Datafest Africa Datathon, top 10",
    detail: "Led Team Data Titans, a team of three.",
    url: "https://www.linkedin.com/posts/aramide-adebesin_teamdatatitans-activity-7118353731284262912-HuP1",
  },
]

const Recognition = () => {
  return (
    <RecognitionSection id="recognition">
      <h1>Recognition</h1>

      <div className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="stat-card">
            <p className="stat-value">
              <CountUp value={stat.value} />
            </p>
            <p className="stat-label">{stat.label}</p>
            <p className="stat-note">{stat.note}</p>
          </div>
        ))}
      </div>

      <h2 className="sub-heading">Awards and honours</h2>
      <div className="award-grid">
        {awards.map((award) => (
          <article key={award.title} className="award-card">
            <span className="award-when">{award.when}</span>
            <h3>{award.title}</h3>
            <p>{award.detail}</p>
            {award.url && (
              <a href={award.url} target="_blank" rel="noopener noreferrer">
                View <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>

      <h2 className="sub-heading">Featured</h2>
      <article className="feature-card">
        <div>
          <span className="award-when">Podcast · May 2025</span>
          <h3>Guest on the Carpe Datum Podcast</h3>
          <p>
            Talked about balancing multiple projects, building a digital portfolio, combining
            academics with a tech career, and learning from different internships.
          </p>
        </div>
        <div className="feature-links">
          <a
            className="feature-button"
            href="https://open.spotify.com/episode/47IXxpH6N3qBdGYzGYmDtz"
            target="_blank"
            rel="noopener noreferrer"
          >
            Listen on Spotify <span aria-hidden="true">↗</span>
          </a>
          <a
            className="feature-button feature-button-ghost"
            href="https://www.linkedin.com/company/carpe-datum-podcast/posts/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Podcast page <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    </RecognitionSection>
  )
}

export default Recognition