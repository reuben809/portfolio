import DATA from '../data'
import SectionTitle from '../components/SectionTitle'

export default function Certifications() {
  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle>Certifications</SectionTitle>
        <ul className="list-disc ml-5">
          {DATA.certifications.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </div>
    </section>
  )
}