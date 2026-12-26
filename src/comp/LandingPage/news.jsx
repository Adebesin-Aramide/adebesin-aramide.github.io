import { useState } from "react";
import { NewsSection } from "../../assets/styles";
import useTimelineDraw from "../../hooks/useTimelineDraw";

const newsItems = [
  {
    date: "Oct 2026",
    category: "Award",
    description: (
      <>
        I received a $1,300 travel grant from Women in Machine Learning (WiML) to present our NoiseLens paper at WiML @ NeurIPS 2026 in Paris.
      </>
    ),
  },
  {
    date: "Sept 2026",
    category: "Paper",
    description: (
      <>
        Our paper &ldquo;NoiseLens Evaluating Denoising for Diagnostic Information Preservation in Breast Ultrasound Imaging&rdquo; was accepted to <a
          href="https://sites.google.com/wimlworkshop.org/wimlworkshopneurips2026/"
          target="_blank"
          rel="noopener noreferrer"
        >  WiML @ NeurIPS 2026</a>. This research was conducted in collaboration with <a
          href="https://www.linkedin.com/in/zainab-tairu/"
          target="_blank"
          rel="noopener noreferrer"
        > Zainab Tairu</a> 
      </>
    ),
  },

   {
    date: "Aug 2026",
    category: "Paper",
    description: (
      <>
        Our paper &ldquo;Hierarchical Task Framing for Prevention-Oriented Cervical Lesion Detection Using Nigerian Colposcopy Images&rdquo; was accepted at the <a
          href="https://mirasol.rise-miccai.org/"
          target="_blank"
          rel="noopener noreferrer"
        >  MICCAI MIRASOL Workshop!</a> I led this research as the lead for the Team Nigeria South-West at{" "}
        <a
          href="https://event.fourwaves.com/spark"
          target="_blank"
          rel="noopener noreferrer"
        >  SPARK Academy</a> 
      </>
    ),
  },

    {
    date: "Aug 2026",
    category: "Award",
    description: (
      <>
        I was selected to attend <a
          href="https://www.linkedin.com/company/deep-learning-indaba/posts/"
          target="_blank"
          rel="noopener noreferrer"
        > Deep Learning Indaba 2026</a>, at the  <a
          href="https://www.linkedin.com/school/pan-atlantic-university/home/"
          target="_blank"
          rel="noopener noreferrer"
        > Pan-Atlantic University (PAU)</a>, in Lagos, Nigeria making it my third time attending the conference.
      </>
    ),
  },

  {
    date: "June 2026",
    category: "Talk",
    description: (
      <>
        I represented <a
          href="https://www.linkedin.com/company/karimi-talent/posts/"
          target="_blank"
          rel="noopener noreferrer"
        > Karimi Talent</a>, at the  <a
          href="https://lnkd.in/p/eUfBhVhk"
          target="_blank"
          rel="noopener noreferrer"
        > OAU Career Fair and Workforce Conference</a>, alongside <a
          href="https://www.linkedin.com/in/tobi-komolafe/"
          target="_blank"
          rel="noopener noreferrer"
        > Tobi Komolafe</a>, where we spoke to students about how Karimi helps them find jobs and internships that actually fit.
      </>
    ),
  },

    {
    date: "April 2026",
    category: "Talk",
    description: (
      <>
        I was invited for a fireside chat by <a
          href="https://www.linkedin.com/company/sca-oau/posts/"
          target="_blank"
          rel="noopener noreferrer"
        > SheCode Africa OAU</a>, in celebration of the <a
          href="https://lnkd.in/p/enx4BDhv"
          target="_blank"
          rel="noopener noreferrer"
        > International Women&rsquo;s Day (IWD) Summit</a>, where I spoke on &ldquo;The Journey Behind the Title: Lessons, Setbacks, and Becoming in Tech.&rdquo;
      </>
    ),
  },

  {
    date: "Feb 2026",
    category: "Paper",
    description: (
      <>
        My first paper &ldquo;Evaluating Retrieval-Augmented Generation for Medication Question Answering on Nigerian Drug Labels in Yorùbá&rdquo; was accepted at the<a
          href="https://aclanthology.org/2026.loreslm-1.8/"
          target="_blank"
          rel="noopener noreferrer"
        >  LoResLM workshop at EACL</a>. This research was conducted in collaboration with <a
          href="https://www.linkedin.com/in/zainab-tairu/"
          target="_blank"
          rel="noopener noreferrer"
        > Zainab Tairu</a>.
      </>
    ),
  },

  {
    date: "Aug 2025",
    category: "Talk",
    description: (
      <>
        Selected to attend <a
          href="https://www.linkedin.com/posts/aramide-adebesin_urunana-activity-7372634505234436097-17LJ"
          target="_blank"
          rel="noopener noreferrer"
        > Deep Learning Indaba (DLI) 2025 in Kigali, Rwanda</a>, where I presented my research on supporting visually impaired individuals in medication management alongside Zainab Tairu. 
      </>
    ),
  },

  {
    date: "June 2025",
    category: "Community",
    description: (
      <>
        I served on the planning team for a career-focused conference organized by the Women in Health Tech Initiative, themed  <a
          href="https://www.linkedin.com/posts/aramide-adebesin_hello-fam-its-been-a-while-here-my-final-activity-7345213539730534400-Urei"
          target="_blank"
          rel="noopener noreferrer"
        >  “From Classroom to Impact: Building Your Tech Career.”</a> The event was designed to encourage students to explore career paths beyond the classroom and featured industry speakers across technology and innovation.
      </>
    ),
  },

  {
    date: "May 2025",
    category: "Talk",
    description: (
      <>
        I was featured as a guest on the <a
          href="https://www.linkedin.com/company/carpe-datum-podcast/posts/"
          target="_blank"
          rel="noopener noreferrer"
        > Carpe Datum Podcast.</a>, where I shared insights on balancing multiple projects, building an effective digital portfolio, navigating academics alongside tech careers, and leveraging diverse internship experiences for professional growth. I shared insights on how community, collaboration, and leadership shape personal and professional growth with a diverse academic audience. <a
        href="https://open.spotify.com/episode/47IXxpH6N3qBdGYzGYmDtz?si=e3e9ab9c20174c46&nd=1&dlsi=38e5dfcec2d74bbb"
        target="_blank"
        rel="noopener noreferrer"
      >Listen here!</a>
        
      </>
    ),
  },

  {
    date: "May 2025",
    category: "Talk",
    description: (
      <>
        I was invited as a panel speaker at OAU Finance Week ’25, contributing to a session titled <a
          href="https://www.linkedin.com/posts/oluwatomisin-ola-samuel-62674b1b4_financeweek2025-financialindependence-cowrywiseoau-ugcPost-7330859271582019585-n1dJ"
          target="_blank"
          rel="noopener noreferrer"
        >“The Quiet Power of Community in Personal Success.”</a> I shared insights on how community, collaboration, and leadership shape personal and professional growth with a diverse academic audience. 
        
      </>
    ),
  },

  {
    date: "May 2025",
    category: "Talk",
    description: (
      <>
        I spoke as a panelist at the STEM Conference organized by <a href="https://www.linkedin.com/showcase/stem-a-school-by-pha/about/" target="_blank" rel="noopener noreferrer"> STEM-A-SCHOOL by PHA</a> during an undergraduate panel session, on the topic <a href="https://www.linkedin.com/posts/stem-a-school-by-pha_stemcon3-stemconoau-stemcon2025-activity-7320806268665798657-N_cZ" target="_blank" rel="noopener noreferrer"> From Ideas to Impact: Driving STEM Innovation Across Africa</a> where I shared insights from my project Foodie Lens, discussed its inspiration and impact, and spoke on the importance of community in driving innovation 
      </>
    ),
  },

  {
    date: "April 2025",
    category: "Talk",
    description: (
      <>
        I spoke as a panelist at The Studentpreneur Conference, where I engaged undergraduate students in a career-focused discussion on <a href="https://www.linkedin.com/posts/aramide-adebesin_hello-fam-earlier-this-month-i-had-activity-7320381242997129219-6fpV" target="_blank" rel="noopener noreferrer"> Academics, Purpose and Life</a>, sharing practical guidance on navigating career paths, preparing for opportunities, and making intentional professional decisions.
       
      </>
    ),
  },

  {
    date: "March 2025",
    category: "Community",
    description: (
      <>
       Organized a professional development session on <a href="https://www.linkedin.com/posts/women-in-data-science-ile-ife_we-held-an-event-in-collaboration-with-dsn-ugcPost-7319082979056623616-z-Nf" target="_blank" rel="noopener noreferrer"> Effective Way of Using LinkedIn and How to Get Brand Visibility</a> as part of a collaboration between <a href="https://www.linkedin.com/company/dsn-oau/posts/?feedView=all" target="_blank" rel="noopener noreferrer"> Data Science Nigeria (DSN) OAU</a> and <a href="https://www.linkedin.com/company/women-in-data-science-ile-ife/about/?viewAsMember=true" target="_blank" rel="noopener noreferrer"> Women in Data Science (WiDS) Ile-Ife</a>, featuring an invited speaker and facilitating discussions on intentional brand building and career growth.
      </>
    ),
  },

  {
    date: "Feb 2025",
    category: "Community",
    description: (
      <>
        Led and coordinated a <a href="https://www.linkedin.com/posts/aramide-adebesin_hello-fam-these-past-2-weeks-i-have-activity-7314944833528193025-9ITp" target="_blank" rel="noopener noreferrer"> two-week physical bootcamp </a> focused on Data Analysis, Data Science/ML, and Deep Learning/AI, supporting 50+ participants in building strong technical foundations. I worked closely with a core team and volunteer tutors to deliver structured learning sessions and hands-on guidance. 
      </>
    ),
  },

  {
    date: "Feb 2025",
    category: "Award",
    description: (
      <>
        Data Science Nigeria (DSN) OAU Chapter, which I led, was officially <a href="https://www.linkedin.com/posts/dsnai_datasciencenigeria-dsncommunity-spotlights-activity-7303343728369324032-0jxP" target="_blank" rel="noopener noreferrer"> spotlighted</a> by Data Science Nigeria in recognition of its impactful programs, community growth, and contributions to advancing AI literacy and skills development. Under my leadership, the community has hosted technical events, info sessions, and initiatives connecting students to global AI opportunities.
      </>
    ),
  },

  {
    date: "Jan 2025",
    category: "Community",
    description: (
      <>
        As the Community Lead of <a href="https://www.linkedin.com/posts/adanmaiheanacho_womenindatascience-ileife-deeplearningindaba-activity-7293215555694522370-Zh1m" target="_blank" rel="noopener noreferrer"> Women in Data Science (WiDS) Ile-Ife </a>and <a href="https://www.linkedin.com/posts/aramide-adebesin_rwanda-machinelearning-datascience-activity-7292939136842264577-jl9O" target="_blank" rel="noopener noreferrer"> Data Science Nigeria OAU </a>, I hosted a Deep Learning Indaba Info Session, featuring guest speakes and facilitating discussions to guide participants through the conference opportunities and application process.
      </>
    ),
  },

  {
    date: "Jan 2025",
    category: "Role",
    description: (
      <>
        I was selected as the Community Lead of the <a href="https://www.linkedin.com/posts/aramide-adebesin_hi-fam-last-weekend-i-had-the-opportunity-activity-7293623768986349568-dgjJ" target="_blank" rel="noopener noreferrer">Data Science Nigeria (DSN) OAU Chapter</a>, where I oversee community engagement, strategic planning, and event coordination. As part of this role, I hosted a physical community meetup and guided discussions on community achievements and future goals.
      </>
    )
  },

  {
    date: "Jan, 2025",
    category: "Community",
    description: (
      <>
        Volunteered as a speaker with <a href="https://www.linkedin.com/company/sca-oau/about/" target="_blank" rel="noopener noreferrer"> She Code Africa (SCA) OAU </a>community during the <a href="https://www.linkedin.com/posts/aramide-adebesin_hi-fam-happy-new-month-my-month-of-activity-7292481152798351360-dtp-" target="_blank" rel="noopener noreferrer"> STEM-A-GIRL outreach program</a>, visiting multiple secondary schools to engage female students on STEM education and career pathways. The initiative reached over 800 girls, providing mentorship, inspiration, and guidance on opportunities in STEM.
    </>
    )
  },

  {
    date: "Nov 2024",
    category: "Award",
    description: (
      <>
        Was part of <a href="https://www.linkedin.com/posts/deep-learning-indaba_ideathon-winners-we-are-excited-activity-7287868619990966272-Ou7K" target="_blank" rel="noopener noreferrer"> Team TQuick</a>, which was part of the selected winners of the Deep Learning Indaba 2024 Ideathon, developing an AI-driven solution under expert mentorship. The project emerged victorious among multiple teams following a highly competitive ideation and evaluation process.
      </>
    ),
  },

  {
    date: "Oct 2024",
    category: "Award",
    description: (
      <>
         Participated as part of the Team WARP in the <a href="https://www.linkedin.com/posts/aramide-adebesin_hi-fam-i-come-bearing-good-news-activity-7268523727825358848-9GCv" target="_blank" rel="noopener noreferrer">MATLAB Nigeria Coding Challenge 2024</a>, progressing to the final stage and earning two special mentions.
      </>
    ),
  },

  {
    date: "Oct 2024",
    category: "Award",
    description: (
      <>
        Won <b>2nd Best Poster award</b> at the <a href="https://datasciencenigeria.org/ai-bootcamp/" target="_blank" rel="noopener noreferrer">Data Science Nigeria (DSN) AI Bootcamp 2024</a>, for my work on  Foodie Lens, an image recognition project that identifies African dishes from images and provides recipes and cooking instructions. <a href="https://drive.google.com/file/d/14HsvkIEGH4CZ5i16aAa4hzf_S2dr_E2r/view?usp=sharing" target="_blank" rel="noopener noreferrer">[poster]</a>
      </>
    ),
  },

  {
    date: "Oct 2024",
    category: "Award",
    description: (
      <>
        Selected through a competitive process to attend the all-expense-paid <a href="https://www.linkedin.com/posts/aramide-adebesin_dsnxmicrosoftng-dsnaibootcamp2024-aibootcamp2024-activity-7253684531872890880-mTys" target="_blank" rel="noopener noreferrer"> Data Science Nigeria (DSN) Artificial Intelligence Bootcamp 2024</a> ,engaging in intensive AI training alongside peers and industry experts.
      </>
    ),
  },

  {
    date: "Sept 2024",
    category: "Talk",
    description: (
      <>
        Facilitated a <a href="https://www.linkedin.com/posts/aramide-adebesin_boost-your-coding-with-github-copilot-activity-7241775373644943360-APAE" target="_blank" rel="noopener noreferrer"> hands-on workshop</a> on using GitHub Copilot with Python to improve coding efficiency, guiding participants through practical workflows and best practices as part of the Microsoft Learn Student Ambassadors program.
      </>
    ),
  },

  {
    date: "Aug 2024",
    category: "Award",
    description: (
      <>
        <a href="https://www.linkedin.com/posts/aramide-adebesin_hey-fam-for-a-while-its-been-raining-congratulations-activity-7205275089787842560-F3kJ" target="_blank" rel="noopener noreferrer">Selected </a>through a competitive application process to attend the <a href="https://deeplearningindaba.com/" target="_blank" rel="noopener noreferrer">Deep Learning Indaba Conference 2024</a> in Dakar, Senegal, and awarded travel and accommodation grants. Thank you to the DLI Committee for the full sponsorship!
      </> 
    ),
  },

  {
    date: "July 2024",
    category: "Talk",
    description: (
      <>
        Selected to<a href="https://www.linkedin.com/posts/pythonnigeria_pyconng-python-pythonconference-activity-7201234126127919104-UA82" target="_blank" rel="noopener noreferrer"> speak</a> at <a href="https://www.pynigeria.org/" target="_blank" rel="noopener noreferrer">PyCon Nigeria (PyConNG)</a>, on “Activation Functions Simplified: A Beginner’s Guide”, introducing core neural network concepts to a broad Python community audience.
      </>
    ), 
  },

  {
    date: "Feb 2024",
    category: "Community",
    description: (
      <>
        Led and hosted a <a href="https://www.linkedin.com/posts/women-in-data-science-ile-ife_wids2024-widsdatathon2024-activity-7149400330718420992-6Hng" target="_blank" rel="noopener noreferrer"> Datathon Workshop themed “Equity in Healthcare”</a> as the Community Lead of <a href="https://www.linkedin.com/company/women-in-data-science-ile-ife/about/?viewAsMember=true" target="_blank" rel="noopener noreferrer"> Women in Data Science (WiDS) Ile-Ife</a>, facilitating hands-on learning, mentorship access, and applied analytics for healthcare problem-solving.
      </>
    ),
  },

  {
    date: "Feb 2024",
    category: "Talk",
    description: (
      <>
        I delivered a talk on <a href="https://www.linkedin.com/posts/aramide-adebesin_embark-on-a-transformative-journey-into-the-activity-7162771620879626240-n7Ka" target="_blank" rel="noopener noreferrer"> Data Preprocessing </a> under the Microsoft Learn Student Ambassadors Program.
      </>
    ),
  },

  {
    date: "Nov 2023",
    category: "Award",
    description: (
      <>
        Selected as a <a href="https://www.linkedin.com/posts/aramide-adebesin_winners-nathanandaramide-activity-7097537173758840832-sROs" target="_blank" rel="noopener noreferrer"> Stage B Cash Prize Winner </a> in the <a href="https://hamoye.org/" target="_blank" rel="noopener noreferrer"> Hamoye Data Science</a> Cohort (Spring 2023), a competitive data science program recognizing outstanding performance and project execution.
      </>
    ),
  },

  {
    date: "Oct 2023",
    category: "Community",
    description: (
      <>
        Participated in the <a href="https://www.linkedin.com/posts/aramide-adebesin_hi-there-i-know-its-been-a-while-ive-activity-6992129670414503936--6kb" target="_blank" rel="noopener noreferrer">Tech Girls Advocacy Drive</a>, engaging directly with students to promote STEM education and career awareness for girls, reaching over 400 girls. The initiative was supported by <a href="https://tech4dev.com/" target="_blank" rel="noopener noreferrer">Tech4Dev</a>, with sponsorship from <a href="https://news.microsoft.com/source/" target="_blank" rel="noopener noreferrer">Microsoft </a>and the <a href="https://www.isdb.org/" target="_blank" rel="noopener noreferrer">Islamic Development Bank (IsDB)</a>.
      </>
    ),
  },

  {
    date: "Oct 2023",
    category: "Award",
    description: (
      <>
        Led a team of three to participate in the Datafest Africa Datathon organized by <a href="https://www.datacommunityafrica.org/">Data Community Africa</a> and secured the top-10 position as <a href="https://www.linkedin.com/posts/aramide-adebesin_teamdatatitans-activity-7118353731284262912-HuP1" target="_blank" rel="noopener noreferrer"> Team Data Titans</a>
      </>
    ),
  },

  {
    date: "Oct 2023",
    category: "Talk",
    description: (
      <>
       I  <a href="https://www.linkedin.com/posts/aramide-adebesin_hello-everyone-i-have-exciting-news-to-activity-7130955577525960704-3zzb" target="_blank" rel="noopener noreferrer">spoke</a> at the Data Science Masterclass hosted by <a href="https://www.regenesys.net/" target="_blank" rel="noopener noreferrer"> Digital Regenesys </a> (Regenesys Business School), reaching over 1,000 students and alumni 
      </>
    ),
  }
];

const CATEGORIES = ["All", "Paper", "Talk", "Award", "Role", "Community"];
const LIMIT = 8;

const yearOf = (date) => (date.match(/\d{4}/) || [""])[0];
const monthOf = (date) => date.replace(/,?\s*\d{4}/, "").trim();

const News = () => {
  const [category, setCategory] = useState("All");
  const [expanded, setExpanded] = useState(false);

  const filtered =
    category === "All" ? newsItems : newsItems.filter((item) => item.category === category);
  const visible = expanded ? filtered : filtered.slice(0, LIMIT);
  const canExpand = filtered.length > LIMIT;

  // Group the visible items by year, keeping the newest-first order
  const groups = [];
  visible.forEach((item, index) => {
    const year = yearOf(item.date);
    let group = groups[groups.length - 1];
    if (!group || group.year !== year) {
      group = { year, items: [] };
      groups.push(group);
    }
    group.items.push({ ...item, index });
  });

  // Draw the timeline lines as you scroll; recalculate when the list changes
  useTimelineDraw("#news .news-list", [category, expanded]);

  const countFor = (name) =>
    name === "All" ? newsItems.length : newsItems.filter((item) => item.category === name).length;

  const chooseCategory = (name) => {
    setCategory(name);
    setExpanded(false);
  };

  const toggleExpanded = () => {
    if (expanded) {
      const section = document.getElementById("news");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
    setExpanded(!expanded);
  };

  return (
    <NewsSection id="news">
      <h1>News</h1>

      <div className="news-filters" role="group" aria-label="Filter news by category">
        {CATEGORIES.map((name) => (
          <button
            key={name}
            type="button"
            className={category === name ? "active" : ""}
            aria-pressed={category === name}
            onClick={() => chooseCategory(name)}
          >
            {name}
            <span>{countFor(name)}</span>
          </button>
        ))}
      </div>

      {groups.map((group) => (
        <div key={group.year} className="news-group">
          <h2 className="news-year">{group.year}</h2>
          <ul className="news-list">
            {group.items.map((item) => (
              <li
                key={`${item.date}-${item.index}`}
                className={`news-item${expanded && item.index >= LIMIT ? " enter" : ""}`}
                style={
                  expanded && item.index >= LIMIT
                    ? { animationDelay: `${((item.index - LIMIT) % 8) * 50}ms` }
                    : undefined
                }
              >
                <div className="news-meta">
                  <span className="news-date">{monthOf(item.date)}</span>
                  <span className={`news-cat cat-${item.category.toLowerCase()}`}>{item.category}</span>
                </div>
                <p className="news-text">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {canExpand && (
        <div className="show-more-wrap">
          <button type="button" className="show-more" onClick={toggleExpanded} aria-expanded={expanded}>
            {expanded ? "Show fewer" : `Show all ${filtered.length} updates`}
            <span aria-hidden="true">{expanded ? "↑" : "↓"}</span>
          </button>
        </div>
      )}
    </NewsSection>
  );
};

export default News;