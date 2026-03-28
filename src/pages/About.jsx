import { Link } from 'react-router-dom'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- DATA ---
const credentials = [
  { degree: 'PhD in Information Design', school: 'University of Global Excellence', year: '2021' },
  { degree: 'MSc in Human-Computer Interaction', school: 'Technology Institute of Arts', year: '2016' },
  { degree: 'BSc in Visual Communications', school: 'State Design University', year: '2013' },
]

const teachingPhilosophy = [
  'Inquiry-based Learning',
  'Multidisciplinary Synthesis',
  'Ethical Design Thinking',
]

const approach = [
  'Stakeholder Mapping',
  'Iterative Prototyping',
  'Cognitive Load Analysis',
]

const awards = [
  {
    year: '2023',
    title: 'Distinguished Researcher Excellence Award',
    org: 'Council of Academic Curators',
  },
  {
    year: '2021',
    title: 'Global Design Innovation Medal',
    org: 'International Design Association',
  },
  {
    year: '2019',
    title: 'Best Educator of the Year',
    org: 'Technology Institute of Arts',
  },
]

// --- HERO ---
function AboutHero() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10 md:gap-12">

        {/* Text */}
        <div className="flex-1 animate-fade-up">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
            style={{ backgroundColor: `${AMBER}20`, color: AMBER, ...SF }}
          >
            The Researcher
          </span>
          <h1 className="font-bold text-4xl md:text-5xl leading-tight mb-6" style={{ color: "white", ...SF }}>
            Bridging Knowledge <br /> through{' '}
            <span style={{ color: AMBER }}>Intentional</span> <br />
            Design.
          </h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-lg">
            Benjamin Agyemang is a multidisciplinary researcher and educator
            dedicated to the intersection of academic rigor and human-centered
            problem solving.
          </p>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div
            className="w-64 h-72 md:w-72 md:h-80 rounded-3xl overflow-hidden bg-gray-200 relative"
            style={{ boxShadow: `8px 8px 0px ${AMBER}` }}
          >
            {/* Replace with actual image */}
            <img
              src="/assets/ABOUTPIC.jpeg"
              alt="Benjamin Agyemang"
              className="w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="30" r="18" stroke={NAVY} strokeWidth="2" fill="none"/>
                <path d="M12 72c0-15.464 12.536-28 28-28s28 12.536 28 28" stroke={NAVY} strokeWidth="2" strokeLinecap="round" fill="none"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
      </section>
    </>
  )
}

// --- RESEARCH & APPROACH ---
function ResearchApproach() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl mb-2 animate-fade-up" style={{ color: "white", ...SF }}>Research</h2>
        <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2rem', animationDelay: '100ms' }} />

        <blockquote
          className="text-lg md:text-xl font-semibold leading-relaxed mb-8 max-w-4xl animate-fade-up"
          style={{ color: "white", animationDelay: '200ms', ...SF }}
        >
          "Research is not just about finding answers; it's about curating the
          questions that lead to meaningful change."
        </blockquote>

        <p className="text-gray-300 leading-relaxed max-w-3xl mb-6 animate-fade-up" style={{ animationDelay: '300ms' }}>
          With over a decade of experience in the academic and design spheres,
          Benjamin has cultivated a unique perspective that treats every project
          as an editorial journey. His work focuses on synthesizing complex data
          into accessible, human-centric narratives that empower learners and
          organizations alike.
        </p>
        <p className="text-gray-300 leading-relaxed max-w-3xl animate-fade-up" style={{ animationDelay: '400ms' }}>
          As an educator, he believes in the power of 'Intentional Asymmetry' —
          the idea that the most profound insights often come from the
          intersection of seemingly unrelated disciplines.
        </p>
      </div>
    </section>
  )
}

// --- CREDENTIALS + PHILOSOPHY ---
function CredentialsSection() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Academic Credentials */}
        <div className="bg-transparent rounded-2xl p-8 animate-fade-up" style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)' }}>
          <div className="flex items-center gap-3 mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke={NAVY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 12v5c3 3 9 3 12 0v-5" stroke={NAVY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h3 className="font-bold text-xl" style={{ color: "white", ...SF }}>Academic Credentials</h3>
          </div>
          <div className="flex flex-col gap-5">
            {credentials.map((c) => (
              <div key={c.degree} className="flex gap-3">
                <div className="w-1 rounded-full shrink-0 mt-1" style={{ backgroundColor: AMBER, minHeight: '2.5rem' }} />
                <div>
                  <p className="font-semibold text-sm" style={{ color: "white", ...SF }}>{c.degree}</p>
                  <p className="text-gray-400 text-sm">{c.school} • {c.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Teaching Philosophy */}
        <div className="rounded-2xl p-8 text-white animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-6">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke={AMBER} strokeWidth="1.5"/>
              <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <h3 className="font-bold text-xl" style={{ ...SF }}>Teaching Philosophy</h3>
          </div>
          <blockquote className="text-sm leading-relaxed mb-6 italic" style={{ color: 'rgba(255,255,255,0.8)' }}>
            "Education is the architecture of critical thinking. I aim to build
            frameworks where students don't just consume information, but actively
            design their own understanding."
          </blockquote>
          <div className="flex flex-col gap-3">
            {teachingPhilosophy.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: AMBER }} />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}

// --- HUMAN CENTERED APPROACH ---
function ApproachSection() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row gap-10 items-start bg-transparent animate-fade-up" style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)' }}>

          {/* Text */}
          <div className="flex-1">
            <h3 className="font-bold text-2xl mb-4" style={{ color: "white", ...SF }}>
              The Human-Centered Approach
            </h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Benjamin's design methodology is rooted in empathy and evidence. By
              utilizing 'Tonal Layering' in both visual and strategic planning, he
              ensures that the most vulnerable stakeholders are at the center of
              the solution.
            </p>
            <div className="flex flex-wrap gap-2">
              {approach.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full"
                  style={{ backgroundColor: `rgba(255,255,255,0.05)`, color: "white", ...SF }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Diagram */}
          <div className="shrink-0 flex items-center justify-center w-full md:w-64">
            <div className="relative flex items-center justify-center w-48 h-48">
              {/* Outer ring */}
              <div className="absolute w-44 h-44 rounded-full border-2 border-dashed" style={{ borderColor: `${NAVY}30` }} />
              {/* Middle ring */}
              <div className="absolute w-32 h-32 rounded-full" style={{ backgroundColor: `${NAVY}08` }} />
              {/* Center */}
              <div className="relative flex flex-col items-center justify-center w-20 h-20 rounded-full text-white z-10" style={{ backgroundColor: AMBER }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="1.5" fill="none"/>
                  <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                </svg>
                <p className="text-xs font-bold mt-0.5" style={SF}>The</p>
                <p className="text-xs font-bold" style={SF}>Individual</p>
              </div>
              <p className="absolute bottom-0 text-xs text-center text-gray-400 w-full">
                The focus of every scholarly endeavor
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// --- HONORS & AWARDS ---
function AwardsSection() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl mb-2 animate-fade-up" style={{ ...SF }}>
          <span style={{ color: "white" }}>Honors & </span>
          <span style={{ color: AMBER }}>Awards</span>
        </h2>
        <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2.5rem', animationDelay: '100ms' }} />

        <div className="flex flex-col divide-y divide-gray-100/10">
          {awards.map((award, idx) => (
            <div key={award.title} className="flex items-start justify-between py-6 group cursor-pointer animate-fade-up" style={{ animationDelay: `${idx * 150 + 200}ms` }}>
              <div className="flex gap-6 items-start">
                <span className="text-sm font-semibold shrink-0 mt-0.5" style={{ color: AMBER, ...SF }}>
                  {award.year}
                </span>
                <div>
                  <p className="font-semibold text-base mb-1 group-hover:text-amber-500 transition-colors" style={{ color: "white", ...SF }}>
                    {award.title}
                  </p>
                  <p className="text-sm text-gray-400">{award.org}</p>
                </div>
              </div>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0 mt-1 opacity-30 group-hover:opacity-100 transition-opacity">
                <path d="M4 10h12M10 4l6 6-6 6" stroke={NAVY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- CTA BANNER ---
function CTABanner() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div
          className="px-6 py-10 md:px-10 md:py-16 rounded-3xl text-center animate-fade-up"
          style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}
        >
          <h2 className="font-bold text-white text-3xl md:text-4xl mb-8" style={SF}>
            Ready to collaborate on a scholarly journey?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/assets/CV.pdf"
              download
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all"
              style={{ backgroundColor: AMBER, ...SF }}
            >
              Download Academic CV
            </a>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold transition-all hover:bg-[#F5A623] hover:border-[#F5A623] hover:text-white"
              style={{ border: '2px solid white', color: 'white', ...SF }}
            >
              Contact Benjamin
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- PAGE EXPORT ---
export default function About() {
  return (
    <>
      <AboutHero />
      <ResearchApproach />
      <CredentialsSection />
      <ApproachSection />
      <AwardsSection />
      <CTABanner />
    </>
  )
}
