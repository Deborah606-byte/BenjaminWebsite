import { Link } from 'react-router-dom'
import HOMEPIC from '../assets/HOMEPIC.jpeg'

const NAVY = '#111827' // Darker slate/navy for cards
const AMBER = '#F5A623'

const highlights = [
  {
    id: 1,
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M20 4L24 14H35L26 21L29 32L20 26L11 32L14 21L5 14H16L20 4Z" stroke="#F5A623" strokeWidth="2" fill="none"/></svg>,
    title: 'Research Excellence',
    description: 'Conducting rigorous peer-reviewed research at the intersection of educational technology, cognitive science, and human-centered design.',
  },
  {
    id: 2,
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="14" r="6" stroke="#F5A623" strokeWidth="2" fill="none"/><path d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" fill="none"/></svg>,
    title: 'Mentorship & Impact',
    description: 'Guiding the next generation of scholars through The Editorial Scholar Program — bridging academic rigor and public discourse.',
  },
  {
    id: 3,
    icon: <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><rect x="6" y="8" width="28" height="22" rx="3" stroke="#F5A623" strokeWidth="2" fill="none"/><path d="M13 20h14M13 25h8" stroke="#F5A623" strokeWidth="2" strokeLinecap="round"/><path d="M13 15h14" stroke="#F5A623" strokeWidth="2" strokeLinecap="round"/></svg>,
    title: 'Scholarly Publications',
    description: 'A curated archive of 24+ peer-reviewed articles, book chapters, and conference papers focused on digital pedagogy and equity.',
  },
]

const stats = [
  { value: '24+', label: 'Journal Articles' },
  { value: '1.2k+', label: 'Citations' },
  { value: '120+', label: 'Scholars Mentored' },
  { value: '15', label: 'Countries Reached' },
]

const SF = { fontFamily: 'Sora, sans-serif' }

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1 animate-fade-up">
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: AMBER, ...SF }}>Hello, Welcome</p>
            <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4" style={{ color: "white", ...SF }}>
              I'm Benjamin <br /> Agyemang
            </h1>
            <p className="text-lg italic mb-6 text-gray-400" style={SF}>Researcher · Educator · Designer</p>
            <p className="text-gray-300 text-base leading-relaxed max-w-md mb-8">
              I'm a researcher and educator passionate about creating innovative, human-centered solutions.
              Explore my work, publications, and projects that bridge research and real-world impact.
            </p>
            <Link to="/research" className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all" style={{ backgroundColor: AMBER, ...SF }}>
              EXPLORE MY WORK
            </Link>
          </div>
          <div className="flex-1 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '200ms' }}>
            <div className="w-72 h-96 md:w-80 md:h-[420px] rounded-3xl overflow-hidden bg-white/5" style={{ border: `2px solid ${NAVY}` }}>
              <img src={HOMEPIC} alt="Benjamin Agyemang" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold text-3xl md:text-4xl mb-2 animate-fade-up" style={{ color: "white", ...SF }}>Featured Highlights</h2>
          <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '1rem', animationDelay: '100ms' }} />
          <p className="text-gray-400 max-w-2xl leading-relaxed mb-12 animate-fade-up" style={{ animationDelay: '200ms' }}>
            A snapshot of the work, research, and programs that define my academic journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {highlights.map((item, idx) => (
              <div key={item.id} className="p-8 flex flex-col gap-5 rounded-2xl animate-fade-up hover:-translate-y-2 transition-transform duration-300" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: `${idx * 150 + 300}ms` }}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-white text-lg" style={SF}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>{item.description}</p>
              </div>
            ))}
          </div>
          <div className="animate-fade-up" style={{ animationDelay: '600ms' }}>
            <Link to="/about" className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all" style={{ backgroundColor: AMBER, ...SF }}>
              KNOW MORE
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-14 px-6 md:px-12" style={{ backgroundColor: '#111827' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={stat.label} className="animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
              <p className="font-bold text-4xl md:text-5xl mb-2" style={{ color: AMBER, ...SF }}>{stat.value}</p>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <div className="px-10 py-16 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="text-center md:text-left">
              <h2 className="font-bold text-white text-3xl md:text-4xl mb-3" style={SF}>
                Ready to collaborate on a <br className="hidden md:block" /> scholarly journey?
              </h2>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Open to research partnerships, editorial projects, and mentorship applications.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 shrink-0">
              <a href="mailto:benjamin@example.com" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 whitespace-nowrap" style={{ backgroundColor: AMBER, ...SF }}>
                Get In Touch
              </a>
              <Link to="/publications" className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold hover:bg-white hover:text-blue-900 whitespace-nowrap transition-all" style={{ border: '2px solid white', color: 'white', ...SF }}>
                View Publications
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}