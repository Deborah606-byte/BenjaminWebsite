import { useState } from 'react'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- DATA ---
const philosophyPillars = [
  {
    id: 1,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7l10 5 10-5-10-5z" stroke={AMBER} strokeWidth="1.5" strokeLinejoin="round" fill="none" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
    title: 'Editorial Rigor',
    description:
      'Applying the highest standards of peer-review logic to personal professional development and career strategy.',
  },
  {
    id: 2,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="7" r="3" stroke={AMBER} strokeWidth="1.5" fill="none" />
        <circle cx="17" cy="7" r="3" stroke={AMBER} strokeWidth="1.5" fill="none" />
        <path d="M3 21c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M17 15c1.657 0 3 1.343 3 3v3" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    title: 'Intellectual Kinship',
    description:
      'Building a network of scholars who support one another through shared values and interdisciplinary curiosity.',
  },
  {
    id: 3,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke={AMBER} strokeWidth="1.5" fill="none" />
        <path d="M2 12h20M12 2c-3 4-4.5 7.5-4.5 10S9 18 12 22M12 2c3 4 4.5 7.5 4.5 10S15 18 12 22" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    title: 'Public Visibility',
    description:
      'Transforming complex academic work into accessible, impactful narratives for a broader global audience.',
  },
]

const stats = [
  { value: '120+', label: 'Scholars Mentored' },
  { value: '15', label: 'Countries Reached' },
  { value: '450+', label: 'Hours of Coaching' },
  { value: '92%', label: 'Publication Success' },
]

const successStories = [
  {
    id: 1,
    type: 'large',
    category: 'Global Policy',
    name: 'Dr. Sarah Chen',
    quote:
      '"The program helped me refine my research from a dense 400-page thesis into a series of actionable policy briefs that were adopted by the UN."',
    outcome: 'Policy Advisor @ UN',
    bg: '#f0ede6',
  },
  {
    id: 2,
    type: 'quote',
    quote:
      '"Benjamin\'s approach to structural editing redefined my entire perspective on scientific communication."',
    author: 'Marcus T.',
    role: 'Post-Doc Researcher, MIT',
    bg: NAVY,
  },
  {
    id: 3,
    type: 'small',
    category: 'Biotech Innovation',
    description:
      'Secured $1.2M in research funding following the Narrative Architecture workshop series.',
    bg: 'white',
  },
  {
    id: 4,
    type: 'highlight',
    title: 'Book Publishing Success',
    description:
      'Under the guidance of the Editorial Scholar Program, 12 mentees have published first-edition books with university presses in the last 24 months.',
    publishers: ['Oxford Press', 'Sage Publishing'],
    bg: '#FDF0E0',
  },
]

const eligibility = [
  'Ph.D. Candidates or Early Career',
  'Multi-disciplinary Focus',
  'Commitment to Public Impact',
]

// --- HERO ---
function MentorshipHero() {
  return (
    <section className="pt-32 pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-12">

        {/* Text */}
        <div className="flex-1 animate-fade-up">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full mb-6"
            style={{ backgroundColor: `${AMBER}20`, color: AMBER, ...SF }}
          >
            Mentorship & Impact
          </span>
          <h1 className="font-bold text-4xl md:text-5xl leading-tight mb-6" style={{ color: "white", ...SF }}>
            The Editorial <br />
            <span style={{ color: AMBER }}>Scholar Program</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-lg mb-8">
            Bridging the gap between academic research and public discourse. We
            nurture the next generation of thought leaders through rigorous
            editorial standards and multidisciplinary collaboration.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#apply"
              className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all"
              style={{ backgroundColor: AMBER, ...SF }}
            >
              Apply for Mentorship →
            </a>
            <a
              href="#stories"
              className="inline-flex items-center px-6 py-3 rounded-full text-sm font-semibold transition-all hover:bg-white hover:text-navy"
              style={{ border: `2px solid white`, color: "white", ...SF }}
            >
              View Impact Stories
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="flex-1 flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: '200ms' }}>
          <div className="relative">
            <div
              className="w-64 h-72 md:w-72 md:h-80 rounded-3xl overflow-hidden bg-gray-200"
            >
              <img
                src="/assets/MENTORPIC.jpeg"
                alt="Mentorship"
                className="w-full h-full object-cover grayscale"
                onError={(e) => {
                  e.target.parentElement.style.background = '#e5e7eb'
                  e.target.style.display = 'none'
                }}
              />
            </div>
            {/* Decorative blob */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full -z-10"
              style={{ backgroundColor: `${AMBER}30` }}
            />
          </div>
        </div>

      </div>
    </section>
  )
}

// --- PHILOSOPHY ---
function Philosophy() {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="font-bold text-3xl md:text-4xl mb-3" style={{ color: "white", ...SF }}>
            Philosophy of Curated Growth
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Mentorship is not just knowledge transfer; It is a collaborative
            curation of one's professional identity and research narrative.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {philosophyPillars.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="rounded-2xl p-8 flex flex-col gap-4 animate-fade-up hover:-translate-y-1 transition-all duration-300"
              style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: `${idx * 150 + 200}ms` }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${AMBER}15` }}
              >
                {pillar.icon}
              </div>
              <h3 className="font-bold text-lg" style={{ color: "white", ...SF }}>{pillar.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// --- STATS ---
function StatsStrip() {
  return (
    <section className="py-14 px-6 md:px-12" style={{ backgroundColor: '#111827' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((stat, idx) => (
          <div key={stat.label} className="animate-fade-up" style={{ animationDelay: `${idx * 100}ms` }}>
            <p className="font-bold text-4xl md:text-5xl mb-2" style={{ color: AMBER, ...SF }}>
              {stat.value}
            </p>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// --- SUCCESS STORIES ---
function SuccessStories() {
  return (
    <section id="stories" className="py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-2 animate-fade-up">
          <h2 className="font-bold text-3xl md:text-4xl" style={{ color: "white", ...SF }}>
            Success Stories
          </h2>
          <a href="#" className="text-sm font-semibold hidden md:block" style={{ color: AMBER, ...SF }}>
            Read All Case Studies ↗
          </a>
        </div>
        <p className="text-gray-400 text-sm mb-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
          Explore how the Editorial Scholar Program has shaped trajectories across diverse fields.
        </p>
        <div className="animate-fade-up" style={{ width: '3rem', height: '3px', backgroundColor: AMBER, marginBottom: '2.5rem', animationDelay: '200ms' }} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Large story — Dr. Sarah Chen */}
          <div className="rounded-2xl overflow-hidden flex flex-col md:flex-row animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: '300ms' }}>
            {/* Avatar area */}
            <div className="w-full md:w-40 h-48 md:h-auto bg-white/5 flex items-center justify-center shrink-0">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="24" r="14" fill="white" fillOpacity="0.1" />
                  <path d="M10 56c0-12.15 9.85-22 22-22s22 9.85 22 22" fill="white" fillOpacity="0.05" />
                </svg>
            </div>
            <div className="p-6 flex flex-col gap-3">
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: AMBER, ...SF }}
              >
                Global Policy
              </span>
              <h3 className="font-bold text-lg" style={{ color: "white", ...SF }}>Dr. Sarah Chen</h3>
              <p className="text-sm text-gray-300 leading-relaxed italic">
                "The program helped me refine my research from a dense 400-page
                thesis into a series of actionable policy briefs that were adopted
                by the UN."
              </p>
              <p
                className="text-xs font-bold tracking-widest uppercase mt-auto"
                style={{ color: AMBER, ...SF }}
              >
                Outcome: Policy Advisor @ UN
              </p>
            </div>
          </div>

          {/* Quote card */}
          <div
            className="rounded-2xl p-8 flex flex-col justify-between animate-fade-up"
            style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: '400ms' }}
          >
            <p className="text-5xl font-bold mb-4" style={{ color: AMBER }}>99</p>
            <p className="text-white text-base leading-relaxed italic flex-1">
              "Benjamin's approach to structural editing redefined my entire
              perspective on scientific communication."
            </p>
            <div className="mt-6">
              <p className="font-semibold text-white text-sm" style={SF}>Marcus T.</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Post-Doc Researcher, MIT</p>
            </div>
          </div>

          {/* Biotech small card */}
          <div
            className="rounded-2xl p-6 bg-transparent flex gap-4 items-start animate-fade-up"
            style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)', animationDelay: '500ms' }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ backgroundColor: `rgba(255,255,255,0.05)` }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="8" r="4" stroke="white" strokeWidth="1.5" fill="none" />
                <path d="M3 18c0-3.866 3.134-7 7-7s7 3.134 7 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest uppercase" style={{ color: AMBER, ...SF }}>
                Biotech Innovation
              </span>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                Secured $1.2M in research funding following the Narrative
                Architecture workshop series.
              </p>
              <a href="#" className="text-xs font-semibold mt-2 inline-block" style={{ color: "white", ...SF }}>
                Case Study →
              </a>
            </div>
          </div>

          {/* Book publishing card */}
          <div className="rounded-2xl p-6 flex gap-4 items-start animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: '600ms' }}>
            <div
              className="w-12 h-16 rounded-lg shrink-0 flex items-center justify-center"
              style={{ backgroundColor: `${AMBER}20` }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="2" width="16" height="20" rx="2" stroke={AMBER} strokeWidth="1.5" fill="none" />
                <path d="M8 7h8M8 11h8M8 15h5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-base mb-1" style={{ color: "white", ...SF }}>
                Book Publishing Success
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-3">
                Under the guidance of the Editorial Scholar Program, 12 mentees
                have published first-edition books with university presses in the
                last 24 months.
              </p>
              <div className="flex gap-2">
                {['Oxford Press', 'Sage Publishing'].map((pub) => (
                  <span
                    key={pub}
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ backgroundColor: `${NAVY}10`, color: "white", ...SF }}
                  >
                    {pub}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

// --- APPLICATION FORM ---
function ApplicationForm() {
  const [form, setForm] = useState({
    fullName: '',
    institution: '',
    researchFocus: '',
    statement: '',
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    alert('Application submitted! Benjamin will be in touch soon.')
    setForm({ fullName: '', institution: '', researchFocus: '', statement: '' })
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.1)',
    fontSize: '14px',
    fontFamily: 'DM Sans, sans-serif',
    outline: 'none',
    backgroundColor: 'rgba(255,255,255,0.05)',
    color: 'white',
  }

  return (
    <section id="apply" className="py-20 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl overflow-hidden flex flex-col lg:flex-row animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>

          {/* Left — Info */}
          <div className="lg:w-96 p-10 text-white flex flex-col gap-6" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
            <h2 className="font-bold text-2xl" style={SF}>Apply for the 2025 Cohort</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Limited to 10 scholars annually to ensure deep engagement and
              rigorous editorial feedback.
            </p>
            <div className="flex flex-col gap-3 mt-2">
              {eligibility.map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${AMBER}30` }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2 4-4" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="flex-1 p-10 bg-transparent">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "white", ...SF }}>
                  Full Name
                </label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  style={inputStyle}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "white", ...SF }}>
                  Academic Institution
                </label>
                <input
                  name="institution"
                  value={form.institution}
                  onChange={handleChange}
                  placeholder="University of ..."
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "white", ...SF }}>
                Research Focus
              </label>
              <input
                name="researchFocus"
                value={form.researchFocus}
                onChange={handleChange}
                placeholder="e.g. Digital Ethics in AI"
                style={inputStyle}
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "white", ...SF }}>
                Statement of Intent (Short)
              </label>
              <textarea
                name="statement"
                value={form.statement}
                onChange={handleChange}
                placeholder="Tell us about the impact you want to make..."
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>

            <button
              onClick={handleSubmit}
              className="w-full py-3.5 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all"
              style={{ backgroundColor: AMBER, ...SF }}
            >
              Submit Application
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}

// --- PAGE EXPORT ---
export default function Mentorship() {
  return (
    <>
      <MentorshipHero />
      <Philosophy />
      <StatsStrip />
      <SuccessStories />
      <ApplicationForm />
    </>
  )
}
