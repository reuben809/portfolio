import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'
import { motion } from 'framer-motion'
import DATA from '../data'

export default function Home() {
  return (
    <motion.main initial={{opacity:0}} animate={{opacity:1}} className="min-h-[70vh] flex items-center">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold">{DATA.name}</h2>
          <p className="mt-2">{DATA.title}</p>
          <p className="mt-4 max-w-xl">{DATA.about}</p>
          <div className="flex gap-4 mt-6">
            <a href={DATA.linkedin}><FaLinkedin /></a>
            <a href={DATA.github}><FaGithub /></a>
            <a href={`mailto:${DATA.email}`}><FaEnvelope /></a>
          </div>
        </div>
        <div>
          <img src="/profile.jpg" alt="profile" className="rounded-xl shadow-lg" />
        </div>
      </div>
    </motion.main>
  )
}