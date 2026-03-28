import { Link } from 'react-router-dom'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- DATA ---
const ongoingProjects = [
  {
    id: 1,
    tags: ['Research', 'Design'],
    title: 'Neuro-Inclusive Learning Interface',
    description:
      'Redesigning digital pedagogy environments for diverse cognitive processing styles and accessibility.',
    bg: '#4a9e8e',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
        <circle cx="24" cy="24" r="12" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" fill="none" />
        <circle cx="24" cy="24" r="4" fill="white" />
      </svg>
    ),
  },
  {
    id: 2,
    tags: ['Development', 'Research'],
    title: 'Digital Literacy in the Global South',
    description:
      'An ethnographic and technical study of infrastructure deployment and educational uptake in rural Ghana.',
    bg: '#2d5a3d',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <ellipse cx="24" cy="24" rx="20" ry="14" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" />
        <path d="M4 24h40M24 10c-5 4-8 9-8 14s3 10 8 14M24 10c5 4 8 9 8 14s-3 10-8 14" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
  {
    id: 3,
    tags: ['Design', 'Development'],
    title: 'Algorithmic Accountability Framework',
    description:
      'Developing transparent auditing tools for AI-driven admissions and scholarship evaluation systems.',
    bg: '#f0ede6',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <rect x="8" y="8" width="32" height="32" rx="4" stroke={NAVY} strokeWidth="1.5" fill="none" />
        <path d="M16 24h16M16 32h10M16 16h16" stroke={NAVY} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    dark: false,
  },
]

const caseStudies = [
  {
    id: 1,
    title: 'The CogniLearn Initiative',
    challenge:
      'Standardized learning management systems (LMS) often penalize students with ADHD and dyslexia through rigid navigational hierarchies and sensory overload.',
    approach:
      'Iterative user testing with neurodivergent cohorts to develop a "modular canvas" UI that allows users to customize information density and sensory inputs.',
    impact:
      'Implementation across three regional institutions resulted in a 22% increase in task completion rates among neurodivergent students.',
    imageBg: '#e8f0ee',
    imageRight: true,
  },
  {
    id: 2,
    title: 'CivicConnect Africa',
    challenge:
      'High data costs and inconsistent electricity in sub-Saharan rural areas prevent effective engagement with digital civic platforms.',
    approach:
      'Developed a progressive web app (PWA) optimized for 2G speeds with offline-first synchronization capabilities and SMS fallback protocols.',
    impact:
      'Successfully bridged communication between 45 local governance councils and over 12,000 previously unreached constituents.',
    imageBg: '#f5f0e8',
    imageRight: false,
  },
]

const archiveItems = [
  { title: 'OpenSource Pedagogy Bot', description: 'Slack-based integration for classroom management.', year: '2022', icon: '📦' },
  { title: 'Visualizing Data Ethics', description: 'Interactive gallery of biased training sets.', year: '2021', icon: '📊' },
  { title: 'Memory & UI Patterns', description: 'Exploratory whitepaper on mnemonic interface design.', year: '2020', icon: '🧠' },
  { title: 'Urban Tech Equity', description: 'Community-led mapping of municipal digital resources.', year: '2019', icon: '🗺️' },
]

// --- HERO ---
function ProjectsHero() {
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
            Strategic Projects &{' '}
            <span style={{ color: AMBER }}>Creative Inquiries</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-lg">
            An exploration of the intersection between cognitive science, digital
            equity, and human-centered design. Each project serves as a bridge
            between theoretical research and practical technological solutions.
          </p>
        </div>

        {/* Image + Badge */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <div className="relative animate-fade-up">
            <div className="w-64 h-52 md:w-72 md:h-60 rounded-2xl overflow-hidden bg-white/5">
              <img
                src="/assets/PROJECTSPIC.jpeg"
                alt="Projects"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #e8f0ee, #f0ede6)'
                  e.target.style.display = 'none'
                }}
              />
            </div>
            {/* Badge */}
            <div
              className="absolute -bottom-4 -right-4 px-5 py-3 rounded-xl backdrop-blur-md animate-fade-up"
              style={{ backgroundColor: `rgba(245, 166, 35, 0.9)`, border: `1px solid rgba(255, 255, 255, 0.2)`, boxShadow: '0 8px 32px rgba(0,0,0,0.3)' }}
            >
              <p className="font-bold text-2xl text-white" style={SF}>12+</p>
              <p className="text-xs font-medium text-white/90">Active Research Streams</p>
            </div>
          </div>
        </div>

      </div>
      </section>
    </>
  )
}

// --- ONGOING PROJECTS ---
function OngoingProjects() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-2xl mb-2" style={{ color: "white", ...SF }}>
          Ongoing Projects
        </h2>
        <div style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2.5rem' }} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ongoingProjects.map((project, idx) => (
            <div
              key={project.id}
              className="rounded-2xl overflow-hidden bg-[#111827] border border-white/5 flex flex-col hover:-translate-y-2 transition-transform duration-300 animate-fade-up"
              style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: `${idx * 100}ms` }}
            >
              {/* Image area */}
              <div
                className="h-40 flex items-center justify-center"
                style={{ backgroundColor: project.bg }}
              >
                {project.icon}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 gap-3">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: `${NAVY}10`, color: "white", ...SF }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-bold text-base" style={{ color: "white", ...SF }}>
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 leading-relaxed flex-1">
                  {project.description}
                </p>

                <a
                  href="#"
                  className="text-sm font-semibold inline-flex items-center gap-1 mt-1"
                  style={{ color: AMBER, ...SF }}
                >
                  View Project
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M8 3l5 5-5 5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- FLAGSHIP CASE STUDIES ---
function CaseStudies() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-2xl mb-2" style={{ color: "white", ...SF }}>
          Flagship Case Studies
        </h2>
        <div style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2.5rem' }} />

        <div className="flex flex-col gap-12">
          {caseStudies.map((study, idx) => (
            <div
              key={study.id}
              className={`flex flex-col ${study.imageRight ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center rounded-2xl overflow-hidden bg-[#111827] border border-white/5 animate-fade-up`}
              style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: `${idx * 150}ms` }}
            >
              {/* Image */}
              <div
                className="w-full lg:w-64 h-56 lg:h-full shrink-0 flex items-center justify-center"
                style={{ backgroundColor: study.imageBg, minHeight: '240px' }}
              >
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="30" r="16" stroke={NAVY} strokeWidth="1.5" strokeOpacity="0.3" fill="none" />
                  <path d="M16 68c0-13.255 10.745-24 24-24s24 10.745 24 24" stroke={NAVY} strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" fill="none" />
                </svg>
              </div>

              {/* Content */}
              <div className="flex-1 p-8">
                <h3 className="font-bold text-xl mb-6" style={{ color: "white", ...SF }}>
                  {study.title}
                </h3>

                <div className="flex flex-col gap-5">
                  {[
                    { label: 'Challenge', text: study.challenge },
                    { label: 'Approach', text: study.approach },
                    { label: 'Impact', text: study.impact },
                  ].map((item) => (
                    <div key={item.label}>
                      <p
                        className="text-xs font-bold tracking-widest uppercase mb-1"
                        style={{ color: AMBER, ...SF }}
                      >
                        {item.label}
                      </p>
                      <p className="text-sm text-gray-300 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- PROJECT ARCHIVE ---
function ProjectArchive() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-2xl mb-1" style={{ color: "white", ...SF }}>
          Project Archive
        </h2>
        <p className="text-gray-400 text-sm mb-2">Past collaborations and smaller research inquiries.</p>
        <div style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2rem' }} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {archiveItems.map((item, idx) => (
            <div
              key={item.title}
              className="flex items-start gap-4 p-5 rounded-xl bg-[#111827] border border-white/5 group cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all animate-fade-up"
              style={{ boxShadow: '0 4px 15px rgba(0,0,0,0.1)', animationDelay: `${idx * 100}ms` }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
                style={{ backgroundColor: `rgba(255,255,255,0.05)` }}
              >
                {item.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm" style={{ color: "white", ...SF }}>{item.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
              </div>
              <span className="text-xs text-gray-400 shrink-0 mt-0.5">{item.year}</span>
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
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="px-10 py-16 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left bg-[#111827] border border-white/5 animate-fade-up">
          <div>
            <h2 className="font-bold text-3xl md:text-4xl mb-3" style={{ color: "white", ...SF }}>
              Have a project in mind?
            </h2>
            <p className="text-gray-300 text-sm md:text-base max-w-xl">
              Whether it's curriculum design, data analysis, or a new research
              initiative, I am always open to exploring new frontiers.
            </p>
          </div>
          <div className="shrink-0">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all whitespace-nowrap"
              style={{ backgroundColor: AMBER, ...SF }}
            >
              Discuss a Project
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- PAGE EXPORT ---

export default function Projects() {
  return (
    <>
      <ProjectsHero />
      <OngoingProjects />
      <CaseStudies />
      <ProjectArchive />
      <CTABanner />
    </>
  )
}
