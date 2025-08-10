import React, { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaEnvelope, FaSun, FaMoon } from 'react-icons/fa'
import { motion } from 'framer-motion'

// Data pulled from your resume (edit as needed)
const DATA = {
  name: 'Reuben Sebastian Joseph',
  title: 'B.Tech in Artificial Intelligence & Data Science',
  email: 'reuben.joseph3112@gmail.com',
  phone: '+91 9886010336',
  linkedin: 'https://www.linkedin.com/in/reuben-joseph-452939291',
  github: 'https://github.com/reuben809',
  about: `AI & Data Science student with experience building ML-backed web apps, automation and API testing. Passionate about deploying applied ML solutions and building delightful user experiences.`,
  education: [
    { school: 'REVA University', course: 'B.Tech - AI & Data Science', period: 'Dec 2021 - Current', detail: 'CGPA: 9.3' },
    { school: "St. Joseph's Pre-University College", course: 'PCMB', period: 'May 2019 - June 2021', detail: '85%' },
  ],
  skills: ['Python','HTML/CSS','Java','SQL','Selenium','OpenCV','Feature Engineering','CI/CD','Postman'],
  experience: [
    {
      role: 'Software Engineer Intern - Motorola Solutions',
      period: 'Aug 2024 - Jan 2025',
      bullets: [
        'Developed and maintained automated test scripts using Postman for API testing.',
        'Configured and optimized Linux environments to support testing protocols.',
        'Executed 100+ test cases weekly with improved reliability.'
      ]
    },
    {
      role: 'Data Scientist Intern - Captain Fresh',
      period: 'Mar 2025',
      bullets: [
        'Built ML models for geospatial business insights.',
        'Automated data workflows with Python and SQL.',
        'Worked with cloud AI services and visualization tools.'
      ]
    }
  ],
  projects: [
    { title: 'NutriPal', desc: 'AI-driven nutrition web app. Increased dietary engagement by 40%.', link: 'https://github.com/reuben809/NutriPal_MP' },
    { title: 'Stock Sentiment Analysis', desc: 'Flask app to analyze financial news sentiment.', link: 'https://github.com/reuben809/Sentiment-Analysis-of-Stocks-from-Financial-News' },
    { title: 'Apparel Image Classification', desc: 'CNN on Fashion-MNIST for clothing classification.' }
  ],
  certifications: [
    'Google Cloud Cybersecurity Certificate',
    'Introduction to Generative AI - Google Cloud',
    'Prompt Design in Vertex AI - Google Cloud'
  ],
  extras: [
    'Sponsorship Lead - FACE (REVA University)',
    'Aperture Club Coordinator',
    'REVA HACK Organizer'
  ]
}

function Nav({dark, toggleDark}){
  return (
    <nav className={`w-full py-4 shadow-sm bg-opacity-60 ${dark? 'bg-slate-900 text-white':'bg-white text-slate-900'}`}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="font-bold">{DATA.name.split(' ')[0]}</Link>
        <div className="flex items-center gap-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/experience" className="hover:underline">Experience</Link>
          <Link to="/projects" className="hover:underline">Projects</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <button aria-label="toggle-theme" onClick={toggleDark} className="p-2 rounded">
            {dark ? <FaSun/> : <FaMoon/>}
          </button>
        </div>
      </div>
    </nav>
  )
}

function Home(){
  return (
    <motion.main initial={{opacity:0}} animate={{opacity:1}} className="min-h-[70vh] flex items-center">
      <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-4xl font-bold">{DATA.name}</h2>
          <p className="text-lg mt-2">{DATA.title}</p>
          <p className="mt-4 max-w-xl">{DATA.about}</p>

          <div className="flex items-center gap-4 mt-6">
            <a href={DATA.linkedin} target="_blank" rel="noreferrer" title="LinkedIn"><FaLinkedin size={22} /></a>
            <a href={DATA.github} target="_blank" rel="noreferrer" title="GitHub"><FaGithub size={22} /></a>
            <a href={`mailto:${DATA.email}`} title="Email"><FaEnvelope size={22} /></a>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="/resume.pdf" className="px-4 py-2 bg-accent text-white rounded" download>Download Resume</a>
            <a href="#projects" className="px-4 py-2 border rounded">View Projects</a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-56 h-56 rounded-xl overflow-hidden shadow-lg">
            <img src="/profile.jpg" alt="profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </motion.main>
  )
}

function About(){
  return (
    <section className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold">Education</h3>
        <div className="mt-4 space-y-4">
          {DATA.education.map((e,i)=> (
            <div key={i} className="p-4 border rounded hover:shadow">
              <div className="flex justify-between">
                <div>
                  <div className="font-semibold">{e.school}</div>
                  <div className="text-sm">{e.course}</div>
                </div>
                <div className="text-sm text-slate-500">{e.period}</div>
              </div>
              <div className="mt-2 text-sm text-slate-700">{e.detail}</div>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-semibold mt-8">Skills</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {DATA.skills.map((s,i)=> (
            <span key={i} className="px-3 py-1 border rounded-full text-sm">{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience(){
  return (
    <section className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold">Experience</h3>
        <div className="mt-4 space-y-6">
          {DATA.experience.map((exp,i)=> (
            <motion.div key={i} whileHover={{y:-4}} className="p-4 border rounded">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-semibold">{exp.role}</div>
                  <div className="text-sm text-slate-500">{exp.period}</div>
                </div>
              </div>
              <ul className="list-disc ml-5 mt-2 text-sm">
                {exp.bullets.map((b,idx)=> <li key={idx}>{b}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects(){
  return (
    <section id="projects" className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold">Projects</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {DATA.projects.map((p,i)=> (
            <motion.a key={i} href={p.link||'#'} target="_blank" rel="noreferrer" whileHover={{scale:1.02}} className="p-4 border rounded hover:shadow">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm mt-2">{p.desc}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

function Certifications(){
  return (
    <section className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold">Certifications</h3>
        <ul className="mt-4 list-disc ml-5">
          {DATA.certifications.map((c,i)=> <li key={i}>{c}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Contact(){
  return (
    <section className="py-12">
      <div className="container">
        <h3 className="text-2xl font-semibold">Contact</h3>
        <p className="mt-2">Email: <a className="underline" href={`mailto:${DATA.email}`}>{DATA.email}</a></p>
        <p>Phone: {DATA.phone}</p>

        <div className="mt-6">
          <form onSubmit={(e)=>{e.preventDefault(); alert('Thanks! Please email or message me directly.')}} className="max-w-xl">
            <input required placeholder="Your name" className="w-full p-2 border rounded" />
            <input required type="email" placeholder="Your email" className="w-full p-2 border rounded mt-2" />
            <textarea required placeholder="Message" className="w-full p-2 border rounded mt-2" rows={5} />
            <div className="mt-3">
              <button className="px-4 py-2 bg-accent text-white rounded">Send</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer(){
  return (
    <footer className="py-6 border-t mt-12">
      <div className="container flex flex-col md:flex-row items-center justify-between">
        <div>© {new Date().getFullYear()} {DATA.name}</div>
        <div className="flex gap-4 items-center mt-3 md:mt-0">
          <a href={DATA.linkedin} target="_blank" rel="noreferrer"><FaLinkedin/></a>
          <a href={DATA.github} target="_blank" rel="noreferrer"><FaGithub/></a>
          <a href={`mailto:${DATA.email}`}><FaEnvelope/></a>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  const [dark, setDark] = useState(false)
  const toggle = ()=> setDark(d => !d)

  return (
    <div className={dark? 'dark':''}>
      <div className={dark? 'bg-slate-900 text-white min-h-screen':'bg-white text-slate-900 min-h-screen'}>
        <Nav dark={dark} toggleDark={toggle} />
        <div className="container py-8">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/experience" element={<Experience/>} />
            <Route path="/projects" element={<Projects/>} />
            <Route path="/certifications" element={<Certifications/>} />
            <Route path="/contact" element={<Contact/>} />
          </Routes>
        </div>
        <Footer />
      </div>
    </div>
  )
}