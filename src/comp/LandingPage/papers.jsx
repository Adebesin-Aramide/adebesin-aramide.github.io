import { PapersSection } from "../../assets/styles";

const papers = [

   {
    id: 1,
    title: "NoiseLens Evaluating Denoising for Diagnostic Information Preservation in Breast Ultrasound Imaging",
    authors: "Adebesin, A., Tairu, Z.",
    venue: "WiML @ NeurIPS 2026",
    year: "2026",
    status: "Accepted",
    type: "Poster",
    links: [
      { text: "OpenReview", url: "https://openreview.net/group?id=NeurIPS.cc/2026/Workshop/WiML/Authors#your-submissions" },
    ]
  },

   {
    id: 2,
    title: "Hierarchical Task Framing for Prevention-Oriented Cervical Lesion Detection Using Nigerian Colposcopy Images",
    authors: "Adebesin, A., Ugbo, I., Ogundeji, O., Shiaki, N., Adegoke, S., Shiaki, T., Gbayisomore, T., Iorumbur, A., Raymond, C.",
    venue: "MIRASOL @ MICCAI 2026",
    year: "2026",
    status: "Accepted",
    type: "Workshop paper",
    links: [
      { text: "OpenReview", url: "https://openreview.net/group?id=MICCAI.org/2026/Workshop/MIRASOL/Authors&referrer=%5BHomepage%5D(%2F)" },
    ]
  },

   {
    id: 3,
    title: "Evaluating Retrieval-Augmented Generation for Medication Question Answering on Nigerian Drug Labels in Yorùbá",
    authors: "Adebesin, A., Tairu, Z.",
    venue: "LoResLM @ EACL 2026",
    year: "2026",
    status: "Published",
    type: "Workshop paper",
    links: [
      { text: "ACL Anthology", url: "https://aclanthology.org/2026.loreslm-1.8/" },
    ]
  },
];

const Papers = () => {
  const renderAuthorsWithBoldName = (authors) => {
    const nameToBold = "Adebesin, A.";
    const parts = authors.split(nameToBold);
    
    if (parts.length === 1) {
      // Name not found, return as is
      return authors;
    }
    
    const result = [];
    for (let i = 0; i < parts.length; i++) {
      if (parts[i]) {
        result.push(parts[i]);
      }
      if (i < parts.length - 1) {
        result.push(<strong key={i}>{nameToBold}</strong>);
      }
    }
    return result;
  };


  return (
    <PapersSection id="publications">
      <h1>Publications</h1>
      {papers.map((paper) => (
        <div key={paper.id} className="paper-item">
          <div className="paper-year">{paper.year}</div>
          <div className="paper-content">
            <h3 className="paper-title">{paper.title}</h3>
            <p className="paper-authors">{renderAuthorsWithBoldName(paper.authors)}</p>
            <p className="paper-venue">{paper.venue}</p>
            {(paper.status || paper.type) && (
              <div className="paper-tags">
                {paper.status && (
                  <span className={`chip chip-${paper.status.toLowerCase()}`}>{paper.status}</span>
                )}
                {paper.type && <span className="chip chip-type">{paper.type}</span>}
              </div>
            )}
            {paper.links && paper.links.length > 0 && (
              <div className="paper-links">
                {paper.links.map((link, index) => (
                  <a 
                    key={index}
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="paper-link"
                  >
                    {link.text}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </PapersSection>
  );
};

export default Papers;