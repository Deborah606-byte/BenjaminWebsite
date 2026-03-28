import { useState } from 'react'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- DATA ---
const peerReviewed = [
  {
    id: 1,
    type: 'Journal Article',
    access: 'Open Access',
    year: '2024',
    title:
      'Navigating the Digital Divide: Longitudinal Impacts of Hybrid Pedagogy on Global South Literacy Rates',
    citation:
      'Agyemang, B., Sutherland, L., & Chen, X. (2024). International Journal of Educational Technology. 18(4), 412-435.',
    doi: 'DOI: 10.1016/j.ijedutec.2024.01',
    pdfLink: '#',
  },
  {
    id: 2,
    type: 'Journal Article',
    access: null,
    year: '2023',
    title:
      'The Editorial Scholarship: Reimagining Peer Review for the Algorithmic Age',
    citation:
      'Agyemang, B. (2023). Journal of Scholarly Communication. 12(2), 89-105.',
    doi: 'DOI: 10.1016/j.jsc.2023.05',
    pdfLink: '#',
  },
]

const bookChapters = [
  {
    id: 1,
    chapter: 'Chapter 08',
    title: 'Ethics in Automated Content Curation',
    book: 'In: Digital Ethics in the e-umanities (Eds. Thompson, R.). Oxford University Press. pp. 156-178.',
    isbn: 'ISBN: 978-0-19-8871',
    publisherLink: '#',
  },
  {
    id: 2,
    chapter: 'Chapter 14',
    title: 'The Future of Academic Mentorship',
    book: 'In: Global Pedagogical Shifts (Eds. Marcus, D.). Routledge. pp. 210-225.',
    isbn: 'ISBN: 978-1-13-8890',
    publisherLink: '#',
  },
]

const conferncePapers = [
  {
    id: 1,
    month: 'OCT',
    year: '2023',
    title: 'Cross-Cultural Collaborative Models for Post-Pandemic Literacy',
    venue: 'Presented at the Global Education Summit, London, UK.',
    links: [
      { label: 'View Presentation', href: '#' },
      { label: 'Read Abstract', href: '#' },
    ],
  },
  {
    id: 2,
    month: 'JUL',
    year: '2023',
    title: 'Defining "Editorial" in Educational Leadership',
    venue: 'Keynote Address at The eHigher Ed Forum, Toronto, Canada.',
    links: [
      { label: 'Session Recording', href: '#' },
    ],
  },
]

const filters = ['All Work', 'Peer-Reviewed', 'Book Chapters', 'Conference Papers']

// --- HERO ---
function PublicationsHero() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start justify-between gap-8">

        {/* Left */}
        <div className="flex-1 animate-fade-up">
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: AMBER, ...SF }}
          >
            Knowledge Dissemination
          </span>
          <h1 className="font-bold text-4xl md:text-5xl leading-tight mb-6" style={{ color: "white", ...SF }}>
            Scholarly <br />
            <span style={{ color: AMBER }}>Contributions</span>
          </h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-lg">
            A curated archive of peer-reviewed research, theoretical explorations,
            and collaborative inquiries focused on the intersection of educational
            policy and digital pedagogical equity.
          </p>
        </div>

        {/* Citation Summary Card */}
        <div
          className="shrink-0 px-6 py-5 rounded-2xl flex items-center gap-5 animate-fade-up"
          style={{ backgroundColor: '#111827', border: `1px solid rgba(255,255,255,0.05)`, animationDelay: '200ms' }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${AMBER}20` }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="3" width="16" height="14" rx="2" stroke={AMBER} strokeWidth="1.5" fill="none" />
              <path d="M6 7h8M6 10h8M6 13h5" stroke={AMBER} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2" style={SF}>Citation Summary</p>
            <div className="flex gap-6">
              <div>
                <p className="font-bold text-2xl" style={{ color: "white", ...SF }}>24+</p>
                <p className="text-xs text-gray-400">Journal Articles</p>
              </div>
              <div>
                <p className="font-bold text-2xl" style={{ color: "white", ...SF }}>1.2k</p>
                <p className="text-xs text-gray-400">Citations</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
    </>
  )
}

// --- SEARCH + FILTER ---
function SearchFilter({ activeFilter, setActiveFilter, search, setSearch }) {
  return (
    <section className="pb-8 md:pb-12 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div
          className="flex flex-col md:flex-row items-center gap-4 p-4 rounded-2xl animate-fade-up"
          style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)', animationDelay: '300ms' }}
        >
          {/* Search */}
          <div className="flex items-center gap-3 flex-1 bg-white/5 rounded-xl px-4 py-3" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="8" cy="8" r="5.5" stroke="#9ca3af" strokeWidth="1.5" fill="none" />
              <path d="M12.5 12.5L16 16" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by keyword, year, or journal..."
              className="flex-1 text-sm outline-none bg-transparent text-gray-300"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            />
          </div>

          {/* Filter buttons */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-4 py-2 rounded-full text-xs font-semibold transition-all"
                style={{
                  backgroundColor: activeFilter === f ? AMBER : 'rgba(255,255,255,0.05)',
                  color: activeFilter === f ? 'white' : '#9ca3af',
                  ...SF,
                  border: activeFilter === f ? 'none' : '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// --- PEER REVIEWED ---
function PeerReviewedSection({ visible }) {
  if (!visible) return null
  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-6 animate-fade-up">
        <h2 className="font-bold text-2xl" style={{ color: "white", ...SF }}>
          Peer-Reviewed Journals
        </h2>
        <span className="font-bold text-lg" style={{ color: AMBER, ...SF }}>01</span>
      </div>

      <div className="flex flex-col gap-6">
        {peerReviewed.map((pub, idx) => (
          <div
            key={pub.id}
            className="p-6 rounded-2xl bg-transparent animate-fade-up"
            style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)', animationDelay: `${idx * 150 + 100}ms` }}
          >
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ backgroundColor: `${NAVY}10`, color: "white", ...SF }}
              >
                {pub.type}
              </span>
              {pub.access && (
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: '#dcfce7', color: '#16a34a', ...SF }}
                >
                  {pub.access}
                </span>
              )}
              <span className="text-xs text-gray-400 ml-1">{pub.year}</span>
            </div>

            {/* Title */}
            <h3
              className="font-bold text-base mb-2 leading-snug cursor-pointer hover:underline"
              style={{ color: AMBER, ...SF }}
            >
              {pub.title}
            </h3>

            {/* Citation */}
            <p className="text-sm text-gray-400 mb-3">{pub.citation}</p>

            {/* Links */}
            <div className="flex flex-wrap gap-4">
              <a
                href={pub.pdfLink}
                className="flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: "white", ...SF }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="2" y="1" width="10" height="12" rx="1.5" stroke={NAVY} strokeWidth="1.2" fill="none" />
                  <path d="M4 5h6M4 7.5h6M4 10h4" stroke={NAVY} strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                Full Text (PDF)
              </a>
              <a
                href="#"
                className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-gray-300"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 1v8M4 6l3 3 3-3M2 11h10v2H2v-2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {pub.doi}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- BOOK CHAPTERS ---
function BookChaptersSection({ visible }) {
  if (!visible) return null
  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-6 animate-fade-up">
        <h2 className="font-bold text-2xl" style={{ color: "white", ...SF }}>Book Chapters</h2>
        <span className="font-bold text-lg" style={{ color: AMBER, ...SF }}>02</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bookChapters.map((ch, idx) => (
          <div
            key={ch.id}
            className="p-6 rounded-2xl bg-transparent flex flex-col gap-3 animate-fade-up"
            style={{ boxShadow: '0 2px 20px rgba(27,46,107,0.08)', animationDelay: `${idx * 150 + 100}ms` }}
          >
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full w-fit"
              style={{ backgroundColor: `${AMBER}15`, color: AMBER, ...SF }}
            >
              {ch.chapter}
            </span>
            <h3 className="font-bold text-base" style={{ color: "white", ...SF }}>{ch.title}</h3>
            <p className="text-sm text-gray-400 leading-relaxed">{ch.book}</p>
            <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-400">{ch.isbn}</p>
              <a
                href={ch.publisherLink}
                className="text-xs font-semibold flex items-center gap-1"
                style={{ color: AMBER, ...SF }}
              >
                View Publisher →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- CONFERENCE PAPERS ---
function ConferencePapersSection({ visible }) {
  if (!visible) return null
  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-6 animate-fade-up">
        <h2 className="font-bold text-2xl" style={{ color: "white", ...SF }}>Conference Papers</h2>
        <span className="font-bold text-lg" style={{ color: AMBER, ...SF }}>03</span>
      </div>

      <div className="flex flex-col gap-4">
        {conferncePapers.map((paper, idx) => (
          <div
            key={paper.id}
            className="flex gap-5 items-start p-5 rounded-2xl bg-[#111827] border border-white/5 animate-fade-up"
            style={{ boxShadow: '0 10px 30px rgba(0,0,0,0.2)', animationDelay: `${idx * 150 + 100}ms` }}
          >
            {/* Date badge */}
            <div
              className="shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-white"
              style={{ backgroundColor: NAVY }}
            >
              <p className="text-xs font-bold" style={SF}>{paper.month}</p>
              <p className="text-sm font-bold" style={SF}>{paper.year}</p>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="font-bold text-sm mb-1" style={{ color: "white", ...SF }}>{paper.title}</h3>
              <p className="text-xs text-gray-400 mb-3">{paper.venue}</p>
              <div className="flex flex-wrap gap-3">
                {paper.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-1 text-xs font-semibold"
                    style={{ color: "white", ...SF }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6h8M6 2l4 4-4 4" stroke={NAVY} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- CTA BANNER ---
function CTABanner() {
  return (
    <section className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto">
          <div
            className="px-10 py-14 rounded-3xl text-center text-white animate-fade-up"
            style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}
          >
          <h2 className="font-bold text-2xl md:text-3xl mb-3" style={SF}>
            Looking for a specific manuscript or collaboration?
          </h2>
          <p className="text-sm mb-8 max-w-lg mx-auto" style={{ color: 'rgba(255,255,255,0.7)' }}>
            If you are unable to access any of the publications listed above,
            please reach out for a private copy or for potential research
            partnerships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold transition-all hover:bg-[#F5A623] hover:border-[#F5A623] hover:text-white whitespace-nowrap"
              style={{ border: '2px solid white', color: 'white', ...SF }}
            >
              Get In Touch
            </button>
            <a
              href="https://scholar.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-semibold transition-all hover:bg-transparent hover:text-blue-900 whitespace-nowrap"
              style={{ border: '2px solid white', color: 'white', ...SF }}
            >
              View Google Scholar Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// --- PAGE EXPORT ---
export default function Publications() {
  const [activeFilter, setActiveFilter] = useState('All Work')
  const [search, setSearch] = useState('')

  const showAll = activeFilter === 'All Work'
  const showPeer = showAll || activeFilter === 'Peer-Reviewed'
  const showChapters = showAll || activeFilter === 'Book Chapters'
  const showConference = showAll || activeFilter === 'Conference Papers'

  return (
    <>
      <PublicationsHero />
      <SearchFilter
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        search={search}
        setSearch={setSearch}
      />
      <section className="pb-12 md:pb-20 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto">
          <PeerReviewedSection visible={showPeer} />
          <BookChaptersSection visible={showChapters} />
          <ConferencePapersSection visible={showConference} />
        </div>
      </section>
      <CTABanner />
    </>
  )
}
