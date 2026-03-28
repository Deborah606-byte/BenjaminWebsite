import { Link } from 'react-router-dom'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- DATA ---
const pillars = [
  {
    id: 1,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke={AMBER} strokeWidth="1.5" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Human-Centered Design (HCD)',
    description:
      'Analyzing how digital interactions impact pedagogical outcomes. We focus on neuro-inclusive design frameworks that prioritize cognitive accessibility for diverse learning populations.',
    tags: ['Cognitive Load', 'Accessibility', 'UX Research'],
    bg: 'white',
    dark: false,
    wide: true,
  },
  {
    id: 2,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="1.5" fill="none" />
        <rect x="14" y="3" width="7" height="7" rx="1" stroke="white" strokeWidth="1.5" fill="none" />
        <rect x="3" y="14" width="7" height="7" rx="1" stroke="white" strokeWidth="1.5" fill="none" />
        <path d="M14 17.5h7M17.5 14v7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Educational Tech',
    description:
      'Developing adaptive learning algorithms that respond to student feedback in real-time, bridging the gap between classroom instruction and personalized study.',
    tags: [],
    bg: NAVY,
    dark: true,
    wide: false,
  },
  {
    id: 3,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke={AMBER} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
    title: 'Data Ethics in EdTech',
    description:
      'Investigating the ethical implications of AI-driven analytics in higher education, focusing on student privacy and algorithmic bias mitigation.',
    tags: [],
    bg: '#111827',
    dark: true,
    wide: false,
  },
  {
    id: 4,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke={NAVY} strokeWidth="1.5" fill="none" />
        <path d="M2 12h20M12 2c-2.5 3-4 6.5-4 10s1.5 7 4 10M12 2c2.5 3 4 6.5 4 10s-1.5 7-4 10" stroke={NAVY} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    title: 'Multi-Modal Interaction',
    description:
      'Exploring how voice, gesture, and haptic feedback can enhance digital literacy tools for adult learners in transitioning economies.',
    tags: [],
    bg: 'white',
    dark: false,
    wide: false,
    hasLink: true,
  },
]

const activeResearch = [
  {
    id: 1,
    status: 'ONGOING',
    title: 'Project Insight-AI',
    description:
      'Developing a predictive model for identifying early-stage cognitive burnout in distance learning students using physiological markers and interface interaction patterns.',
    link: 'Project Portal',
    statusColor: AMBER,
  },
  {
    id: 2,
    status: 'COMPLETED',
    title: 'Edu-Interface V1',
    description:
      'A longitudinal study across 12 universities evaluating the impact of dark-mode UI on late-night retention rates for STEM undergraduate students.',
    link: 'Read Abstract',
    statusColor: '#22c55e',
  },
  {
    id: 3,
    status: 'ONGOING',
    title: 'Adaptive Syllabus',
    description:
      'Prototyping dynamic course structures that reorganize based on real-time class performance metrics and individual learning trajectories.',
    link: 'Collaborate',
    statusColor: AMBER,
  },
]

const funding = [
  {
    org: 'National Science Foundation',
    title: '$250k Research Grant (2023–2025)',
    subtitle: 'HCI and Educational Inclusion Stream',
  },
  {
    org: 'Gates Foundation',
    title: 'Digital Literacy Fellowship',
    subtitle: 'Global South Tech Infrastructure Initiative',
  },
]

const partners = ['MIT Media Lab', 'Stanford Ed', 'Oxford Robotics', 'CERN Digital']

// --- HERO ---
function ResearchHero() {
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
            Advancing <br /> Knowledge Through <br />
            <span style={{ color: AMBER }}>Intentional Design.</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-lg">
            Benjamin Agyemang's research investigates the intersection of human
            cognitive patterns and digital environments, seeking to build more
            accessible and effective educational systems.
          </p>
        </div>

        {/* Image + Badge */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div className="relative">
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden bg-gray-900">
              <img
                src="/assets/RESEARCHPIC.jpeg"
                alt="Research"
                className="w-full h-full object-cover opacity-80"
                onError={(e) => {
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #111827, #0d1b3e)'
                  e.target.style.display = 'none'
                }}
              />
            </div>
            {/* Badge */}
            <div
              className="absolute -bottom-4 -left-4 px-5 py-3 rounded-xl backdrop-blur-md animate-fade-up"
              style={{ backgroundColor: `rgba(245, 166, 35, 0.9)`, border: `1px solid rgba(255, 255, 255, 0.2)`, boxShadow: '0 8px 32px rgba(0,0,0,0.3)', animationDelay: '400ms' }}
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

// --- CORE RESEARCH PILLARS ---
function ResearchPillars() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl mb-2 animate-fade-up" style={{ color: "white", ...SF }}>
          Core Research Pillars
        </h2>
        <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2.5rem', animationDelay: '100ms' }} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="rounded-2xl p-8 flex flex-col gap-4 animate-fade-up hover:-translate-y-1 transition-all duration-300"
              style={{
                backgroundColor: pillar.bg === 'white' ? '#111827' : pillar.bg,
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                animationDelay: `${idx * 150 + 200}ms`
              }}
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: pillar.dark ? 'rgba(255,255,255,0.15)' : `${NAVY}10` }}
              >
                {pillar.icon}
              </div>

              {/* Title */}
              <h3
                className="font-bold text-lg"
                style={{ color: pillar.dark ? 'white' : NAVY, ...SF }}
              >
                {pillar.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed"
                style={{ color: pillar.dark ? 'rgba(255,255,255,0.75)' : '#6b7280' }}
              >
                {pillar.description}
              </p>

              {/* Tags */}
              {pillar.tags && pillar.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ backgroundColor: `${NAVY}10`, color: "white", ...SF }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Link */}
              {pillar.hasLink && (
                <a
                  href="#"
                  className="text-sm font-semibold mt-1 inline-flex items-center gap-1"
                  style={{ color: AMBER, ...SF }}
                >
                  View Methodology
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M8 3l5 5-5 5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- ACTIVE RESEARCH ---
function ActiveResearch() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-2 animate-fade-up">
          <h2 className="font-bold text-3xl md:text-4xl" style={{ color: "white", ...SF }}>
            Active Research
          </h2>
          <div className="hidden md:flex items-center gap-4 text-xs font-semibold pb-1" style={SF}>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: AMBER }} />
              Ongoing
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              Completed
            </span>
          </div>
        </div>
        <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '0.75rem', animationDelay: '100ms' }} />
        <p className="text-gray-400 text-sm mb-10 animate-fade-up" style={{ animationDelay: '200ms' }}>Currently underway at the Intersection Lab.</p>

        <div className="flex flex-col divide-y divide-white/10">
          {activeResearch.map((item, idx) => (
            <div key={item.id} className="py-7 flex flex-col md:flex-row md:items-start gap-4 animate-fade-up" style={{ animationDelay: `${idx * 150 + 300}ms` }}>
              {/* Status + Title */}
              <div className="md:w-48 shrink-0">
                <span
                  className="inline-block text-xs font-bold px-2.5 py-1 rounded-full mb-2"
                  style={{
                    backgroundColor: `${item.statusColor}20`,
                    color: item.statusColor,
                    ...SF,
                  }}
                >
                  {item.status}
                </span>
                <p className="font-bold text-base" style={{ color: "white", ...SF }}>{item.title}</p>
              </div>

              {/* Description */}
              <p className="flex-1 text-gray-300 text-sm leading-relaxed">{item.description}</p>

              {/* Link */}
              <div className="shrink-0">
                <a
                  href="#"
                  className="inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold transition-all hover:opacity-80"
                  style={{ backgroundColor: `${NAVY}08`, color: "white", ...SF }}
                >
                  {item.link}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- FUNDING & PARTNERS ---
function FundingPartners() {
  return (
    <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Funding */}
        <div className="rounded-2xl p-8 text-white animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>
          <h3 className="font-bold text-xl mb-6" style={SF}>Funding & Grants</h3>
          <div className="flex flex-col gap-6">
            {funding.map((f) => (
              <div key={f.title}>
                <p
                  className="text-xs font-bold tracking-widest uppercase mb-1"
                  style={{ color: AMBER, ...SF }}
                >
                  {f.org}
                </p>
                <p className="font-semibold text-white text-base mb-0.5" style={SF}>{f.title}</p>
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>{f.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partners */}
          <div className="rounded-2xl p-8 bg-transparent animate-fade-up" style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)', animationDelay: '200ms' }}>
            <h3 className="font-bold text-xl mb-6" style={{ color: "white", ...SF }}>Institutional Partners</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {partners.map((p) => (
                <div
                  key={p}
                  className="flex items-center justify-center py-4 rounded-xl text-sm font-semibold text-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)', color: "white", ...SF }}
                >
                {p}
              </div>
            ))}
          </div>

          {/* Collaborate CTA */}
          <div
            className="rounded-xl p-4"
            style={{ backgroundColor: `${AMBER}12` }}
          >
            <p className="font-semibold text-sm mb-1" style={{ color: "white", ...SF }}>
              Interested in working together?
            </p>
            <p className="text-xs text-gray-400 mb-3">
              I am currently open to collaborative research projects focusing on AI ethics and UX.
            </p>
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
              className="text-sm font-semibold hover:text-white transition-colors"
              style={{ color: AMBER, ...SF }}
            >
              Get in touch →
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}

// --- PAGE EXPORT ---
export default function Research() {
  return (
    <>
      <ResearchHero />
      <ResearchPillars />
      <ActiveResearch />
      <FundingPartners />
    </>
  )
}
