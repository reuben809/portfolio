import DATA from '../data'
import SectionTitle from '../components/SectionTitle'

export default function Contact() {
  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle>Contact</SectionTitle>
        <p>Email: <a className="underline" href={`mailto:${DATA.email}`}>{DATA.email}</a></p>
        <p>Phone: {DATA.phone}</p>
        <form onSubmit={(e) => { e.preventDefault(); alert('Message form submitted'); }} className="max-w-xl mt-6">
          <input placeholder="Your Name" className="w-full p-2 border rounded mb-2" required />
          <input type="email" placeholder="Your Email" className="w-full p-2 border rounded mb-2" required />
          <textarea placeholder="Message" rows="5" className="w-full p-2 border rounded mb-2" required></textarea>
          <button className="px-4 py-2 bg-accent text-white rounded">Send</button>
        </form>
      </div>
    </section>
  )
}