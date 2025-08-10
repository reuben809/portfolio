import DATA from '../data'
import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'

export default function Experience() {
  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle>Experience</SectionTitle>
        {DATA.experience.map((exp, i) => (
          <motion.div key={i} whileHover={{ y: -4 }} className="mb-4 p-4 border rounded">
            <div className="flex justify-between">
              <div>
                <div className="font-semibold">{exp.role}</div>
                <div className="text-sm text-slate-500">{exp.period}</div>
              </div>
            </div>
            <ul className="list-disc ml-5 mt-2 text-sm">
              {exp.bullets.map((b, idx) => <li key={idx}>{b}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}