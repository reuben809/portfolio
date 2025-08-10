import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

export default function Footer({ linkedin, github, email, name }) {
  return (
    <footer className="py-6 border-t mt-12">
      <div className="container flex flex-col md:flex-row items-center justify-between">
        <div>© {new Date().getFullYear()} {name}</div>
        <div className="flex gap-4">
          <a href={linkedin} target="_blank" rel="noreferrer"><FaLinkedin /></a>
          <a href={github} target="_blank" rel="noreferrer"><FaGithub /></a>
          <a href={`mailto:${email}`}><FaEnvelope /></a>
        </div>
      </div>
    </footer>
  )
}