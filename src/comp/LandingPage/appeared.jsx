import { AppearedStrip } from "../../assets/styles"

const places = [
  "Deep Learning Indaba, Dakar",
  "Deep Learning Indaba, Kigali",
  "Deep Learning Indaba, Lagos",
  "EACL",
  "MICCAI",
  "NeurIPS",
]

const Appeared = () => {
  return (
    <AppearedStrip aria-label="Events and communities I have appeared at">
      <span className="label">Appeared at</span>
      <div className="viewport">
        <ul className="track">
          {places.map((place) => (
            <li key={place}>{place}</li>
          ))}
          {/* Second copy makes the scroll loop seamlessly; hidden from screen readers */}
          {places.map((place) => (
            <li key={`${place}-copy`} className="copy" aria-hidden="true">
              {place}
            </li>
          ))}
        </ul>
      </div>
    </AppearedStrip>
  )
}

export default Appeared