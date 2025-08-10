import DATA from '../data'
import SectionTitle from '../components/SectionTitle'

export default function About() {
  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle>Education</SectionTitle>
        {DATA.education.map((e, i) => (
          <div key={i} className="mb-4 p-4 border rounded">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{e.school}</div>
                <div>{e.course}</div>
              </div>
              <div>{e.period}</div>
            </div>
            <p className="mt-2 text-sm text-slate-700">{e.detail}</p>
          </div>
        ))}
        <SectionTitle>Skills</SectionTitle>
        <div className="flex flex-wrap gap-2 mt-4">
          {DATA.skills.map((s, i) => (
            <span key={i} className="px-3 py-1 border rounded-full text-sm">{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}