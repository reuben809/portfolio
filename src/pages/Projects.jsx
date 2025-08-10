import DATA from '../data'
import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'

export default function Projects() {
  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DATA.projects.map((p, i) => (
            <motion.a key={i} href={p.link} target="_blank" rel="noreferrer" whileHover={{ scale: 1.02 }}
              className="p-4 border rounded hover:shadow">
              <div className="font-semibold">{p.title}</div>
              <p className="mt-2 text-sm">{p.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}