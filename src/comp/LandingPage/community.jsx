import { CommunitySection } from "../../assets/styles"

const groups = [
  {
    org: "Data Science Nigeria, OAU Chapter",
    role: "Community Lead",
    points: [
      "Selected as Community Lead to oversee engagement, planning and events (Jan 2025)",
      "Led a two-week physical bootcamp for 50+ participants (Feb 2025)",
      "Hosted a Deep Learning Indaba info session (Jan 2025)",
      "Chapter spotlighted by Data Science Nigeria (Feb 2025)",
    ],
  },
  {
    org: "Women in Data Science (WiDS) Ile-Ife",
    role: "Community Lead",
    points: [
      "Led and hosted the “Equity in Healthcare” datathon workshop (Feb 2024)",
      "Co-organised a LinkedIn and personal-brand session with DSN OAU (Mar 2025)",
      "Hosted a Deep Learning Indaba info session (Jan 2025)",
    ],
  },
  {
    org: "She Code Africa, OAU",
    role: "Volunteer speaker",
    points: [
      "Visited secondary schools on the STEM-A-GIRL outreach, reaching 800+ girls (Jan 2025)",
      "Invited to a fireside chat at the International Women’s Day Summit (Apr 2026)",
    ],
  },
  {
    org: "Microsoft Learn Student Ambassadors",
    role: "Speaker and facilitator",
    points: [
      "Delivered a talk on data preprocessing (Feb 2024)",
      "Ran a hands-on GitHub Copilot workshop (Sept 2024)",
    ],
  },
  {
    org: "Women in Health Tech Initiative",
    role: "Planning team",
    points: [
      "Helped plan “From Classroom to Impact: Building Your Tech Career”, a conference for students (June 2025)",
    ],
  },
  {
    org: "Tech Girls Advocacy Drive",
    role: "Advocate",
    points: [
      "Engaged students to promote STEM careers for girls, reaching 400+ girls (Oct 2023)",
      "Supported by Tech4Dev, with sponsorship from Microsoft and the Islamic Development Bank",
    ],
  },
]

const Community = () => {
  return (
    <CommunitySection id="community">
      <h1>Community &amp; Leadership</h1>
      <div className="community-grid">
        {groups.map((group) => (
          <article key={group.org} className="community-card">
            <span className="community-role">{group.role}</span>
            <h3>{group.org}</h3>
            <ul>
              {group.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </CommunitySection>
  )
}

export default Community