import { useState } from 'react'

const NAVY = '#111827'
const AMBER = '#F5A623'
const SF = { fontFamily: 'Sora, sans-serif' }

// --- ALL ARTICLES (9 total = 3 pages of 3) ---
const allArticles = [
  // PAGE 1
  {
    id: 4,
    category: 'Teaching Tips',
    categoryColor: AMBER,
    date: 'April 28, 2024',
    title: 'Scaffolding Success: Building Resilient Learning Frameworks',
    excerpt:
      'How modular course design allows students to pivot between interests without losing academic momentum. An editorial on student-centric pedagogy.',
    readTime: '6 min read',
    imageBg: '#2d2d2d',
  },
  {
    id: 5,
    category: 'Research Reflections',
    categoryColor: '#6366f1',
    date: 'April 10, 2024',
    title: 'The Quiet Lab: Reclaiming Focus in an Era of Infinite Pings',
    excerpt:
      'Strategies for deep work in academia, focusing on the psychological benefits of disconnected research blocks.',
    readTime: '9 min read',
    imageBg: '#1a1a1a',
  },
  {
    id: 6,
    category: 'Design Insights',
    categoryColor: AMBER,
    date: 'March 30, 2024',
    title: 'Data as Narrative: The Ethics of Visual Representation',
    excerpt:
      'Investigating how chart choice and color palette can inadvertently bias research findings in publication.',
    readTime: '12 min read',
    imageBg: '#f0ede6',
  },
  // PAGE 2
  {
    id: 7,
    category: 'Research Reflections',
    categoryColor: '#6366f1',
    date: 'March 15, 2024',
    title: 'The Invisible Curriculum: What Universities Fail to Teach',
    excerpt:
      'Examining the unspoken norms of academic culture that disadvantage first-generation scholars and researchers from the Global South.',
    readTime: '8 min read',
    imageBg: '#1B2E6B',
  },
  {
    id: 8,
    category: 'Teaching Tips',
    categoryColor: AMBER,
    date: 'March 01, 2024',
    title: 'Feedback as a Design Problem: Rethinking How We Critique Student Work',
    excerpt:
      'Applying UX principles to academic feedback loops — how structured critique frameworks improve student outcomes and reduce anxiety.',
    readTime: '7 min read',
    imageBg: '#2d4a3e',
  },
  {
    id: 9,
    category: 'Design Insights',
    categoryColor: AMBER,
    date: 'February 18, 2024',
    title: 'Whitespace is Not Empty: The Cognitive Role of Negative Space in Learning Materials',
    excerpt:
      'A deep exploration of how layout density affects information retention and why less is often more in academic slide design.',
    readTime: '10 min read',
    imageBg: '#3d3d3d',
  },
  // PAGE 3
  {
    id: 10,
    category: 'Research Reflections',
    categoryColor: '#6366f1',
    date: 'February 05, 2024',
    title: 'Peer Review in the Age of AI: Friend, Foe, or Both?',
    excerpt:
      'Exploring how large language models are reshaping the editorial process and what scholars must do to maintain intellectual integrity.',
    readTime: '11 min read',
    imageBg: '#1a1a2e',
  },
  {
    id: 11,
    category: 'Teaching Tips',
    categoryColor: AMBER,
    date: 'January 22, 2024',
    title: 'The Slow Seminar: Bringing Depth Back to Classroom Discourse',
    excerpt:
      'Against the culture of rapid-fire academic debate — a case for intentional pacing, long pauses, and the power of considered silence.',
    readTime: '6 min read',
    imageBg: '#2c3e50',
  },
  {
    id: 12,
    category: 'Design Insights',
    categoryColor: AMBER,
    date: 'January 08, 2024',
    title: 'Typography as Argument: How Font Choice Signals Credibility',
    excerpt:
      'Why the typeface you choose for your research outputs communicates authority, approachability, or ambiguity before a word is read.',
    readTime: '5 min read',
    imageBg: '#f5f0e8',
  },
]

const ARTICLES_PER_PAGE = 3

const featuredPost = {
  id: 1,
  category: 'Research Reflections',
  date: 'May 12, 2024',
  title: 'The Qualitative Shift: Navigating Modern Ethnography in Digital Spaces',
  excerpt:
    'A deep dive into how researchers are adapting traditional observation methods for increasingly fragmented online communities.',
  readLink: '#',
  bg: 'linear-gradient(135deg, #1B2E6B 0%, #2d4a9e 100%)',
}

const secondaryFeatured = {
  id: 2,
  category: 'Teaching Tips',
  date: 'June 02, 2024',
  title: 'The Mentorship Matrix: Balancing Rigor with Radical Empathy',
  bg: NAVY,
}

const sidebarPost = {
  id: 3,
  category: 'Design Insights',
  title: 'Beyond Accessibility: Designing for Cognitive Ease in Portfolios',
  excerpt:
    'How minimalist UI reduces the cognitive load for recruiters reviewing academic credentials.',
  readTime: '6 min read',
}

const categories = [
  { label: 'All Publications', count: 24 },
  { label: 'Research Reflections', count: 12 },
  { label: 'Teaching Tips', count: 8 },
  { label: 'Design Insights', count: 4 },
]

// --- HERO ---
function BlogHero() {
  return (
    <>
      {/* HERO */}
      <section className="pt-28 pb-12 md:pt-32 md:pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-up">
        <div>
          <span
            className="inline-block text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: AMBER, ...SF }}
          >
            Archive & Reflections
          </span>
          <h1 className="font-bold text-4xl md:text-5xl leading-tight" style={{ color: "white", ...SF }}>
            Curated{' '}
            <span style={{ color: AMBER }}>Insights</span>{' '}
            for the <br className="hidden md:block" />
            Modern Academic.
          </h1>
          <p className="text-gray-400 text-sm mt-4 max-w-lg leading-relaxed">
            Explorations at the intersection of rigorous research, intentional
            design, and the evolving landscape of higher education mentorship.
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-xs text-gray-400">Updated Weekly</p>
          <p className="text-xs text-gray-400">ISSN 2940-3412</p>
        </div>
      </div>
    </section>
    </>
  )
}

// --- FEATURED POST ---
function FeaturedPost() {
  return (
    <section className="pb-12 md:pb-16 px-6 md:px-12 lg:px-24 bg-transparent">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">

        {/* Main featured */}
        <div
          className="flex-1 relative rounded-2xl overflow-hidden flex flex-col justify-end p-8 animate-fade-up"
          style={{ background: featuredPost.bg, minHeight: '320px', animationDelay: '100ms' }}
        >
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)' }} />
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: AMBER, color: 'white', ...SF }}>
                {featuredPost.category}
              </span>
              <span className="text-xs text-white/70">{featuredPost.date}</span>
            </div>
            <h2 className="font-bold text-white text-xl md:text-2xl leading-snug mb-3" style={SF}>
              {featuredPost.title}
            </h2>
            <p className="text-white/75 text-sm leading-relaxed mb-4 max-w-lg">{featuredPost.excerpt}</p>
            <a href="#" className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: AMBER, ...SF }}>
              Read Full Thesis →
            </a>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6 lg:w-72 animate-fade-up" style={{ animationDelay: '200ms' }}>
          {/* Secondary */}
          <div className="rounded-2xl p-6 flex flex-col justify-between min-h-40" style={{ backgroundColor: NAVY }}>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full w-fit" style={{ backgroundColor: `${AMBER}30`, color: AMBER, ...SF }}>
              {secondaryFeatured.category}
            </span>
            <div>
              <h3 className="font-bold text-white text-base mt-4 mb-2 leading-snug" style={SF}>
                {secondaryFeatured.title}
              </h3>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>{secondaryFeatured.date}</p>
            </div>
            <div className="flex justify-end mt-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M8 3l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Sidebar post */}
          <div className="rounded-2xl p-6 flex flex-col gap-3" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full w-fit" style={{ backgroundColor: `${AMBER}20`, color: AMBER, ...SF }}>
              {sidebarPost.category}
            </span>
            <h3 className="font-bold text-sm leading-snug" style={{ color: "white", ...SF }}>{sidebarPost.title}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{sidebarPost.excerpt}</p>
            <div className="flex items-center justify-between mt-auto pt-2">
              <span className="text-xs text-gray-400">{sidebarPost.readTime}</span>
              <button className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: `${NAVY}10` }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2.5 7h9M7 2.5l4.5 4.5L7 11.5" stroke={NAVY} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

// --- MAIN CONTENT + SIDEBAR ---
function MainContent() {
  const [activeCategory, setActiveCategory] = useState('All Publications')
  const [currentPage, setCurrentPage] = useState(1)
  const [email, setEmail] = useState('')

  // Filter by category
  const filteredArticles = activeCategory === 'All Publications'
    ? allArticles
    : allArticles.filter((a) => a.category === activeCategory)

  // Paginate
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE)
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE
  const visibleArticles = filteredArticles.slice(startIndex, startIndex + ARTICLES_PER_PAGE)

  // Reset to page 1 when category changes
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat)
    setCurrentPage(1)
  }

  const handleSubscribe = () => {
    if (email) {
      alert(`Subscribed with ${email}!`)
      setEmail('')
    }
  }

  return (
    <section className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">

        {/* Sidebar */}
        <div className="lg:w-64 shrink-0 flex flex-col gap-6">

          {/* Categories */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: "white", ...SF }}>
              Categories
            </p>
            <div className="flex flex-col gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => handleCategoryChange(cat.label)}
                  className="flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all text-left"
                  style={{
                    backgroundColor: activeCategory === cat.label ? `${AMBER}15` : 'transparent',
                    color: activeCategory === cat.label ? AMBER : '#6b7280',
                    fontWeight: activeCategory === cat.label ? '600' : '400',
                    ...SF,
                  }}
                >
                  <span>{cat.label}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: activeCategory === cat.label ? `${AMBER}20` : '#f3f4f6',
                      color: activeCategory === cat.label ? AMBER : '#9ca3af',
                    }}
                  >
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="rounded-2xl p-5" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="font-bold text-sm mb-1" style={{ color: "white", ...SF }}>The Scholar's Digest</p>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Monthly reflections on the future of academia delivered to your inbox.
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full px-3 py-2.5 rounded-lg text-xs border border-white/20 text-white outline-none mb-3 bg-transparent placeholder-gray-500"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            />
            <button
              onClick={handleSubscribe}
              className="w-full py-2.5 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: AMBER, ...SF }}
            >
              SUBSCRIBE
            </button>
          </div>

        </div>

        {/* Articles */}
        <div className="flex-1 flex flex-col gap-8">
          {visibleArticles.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <p className="text-lg font-semibold" style={SF}>No articles in this category yet.</p>
            </div>
          ) : (
            visibleArticles.map((article, idx) => (
              <div
                key={article.id}
                className="flex flex-col md:flex-row gap-5 pb-8 border-b border-white/10 last:border-0 animate-fade-up"
                style={{ animationDelay: `${idx * 150 + 100}ms` }}
              >
                {/* Image */}
                <div
                  className="w-full md:w-40 h-36 md:h-28 rounded-xl shrink-0 flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: article.imageBg }}
                >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="4" y="4" width="24" height="24" rx="3" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
                    <path d="M10 16h12M10 21h8M10 11h12" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">{article.date}</span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${article.categoryColor}15`, color: article.categoryColor, ...SF }}
                    >
                      {article.category}
                    </span>
                  </div>
                  <h3
                    className="font-bold text-base leading-snug cursor-pointer hover:underline"
                    style={{ color: "white", ...SF }}
                  >
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{article.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto pt-1">
                    <a href="#" className="text-xs font-semibold border-b" style={{ color: "white", borderColor: NAVY, ...SF }}>
                      Read Article
                    </a>
                    <span className="text-xs text-gray-400">⏱ {article.readTime}</span>
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: currentPage === 1 ? '#d1d5db' : NAVY, ...SF }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Previous
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8 rounded-full text-sm font-semibold transition-all"
                    style={{
                      backgroundColor: page === currentPage ? NAVY : 'transparent',
                      color: page === currentPage ? 'white' : '#9ca3af',
                      ...SF,
                    }}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 text-sm font-semibold transition-colors"
                style={{ color: currentPage === totalPages ? '#d1d5db' : NAVY, ...SF }}
              >
                Next
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  )
}

// --- PAGE EXPORT ---
export default function Blog() {
  return (
    <>
      <BlogHero />
      <FeaturedPost />
      <MainContent />
      {/* NEWSLETTER CTA */}
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl p-10 md:p-16 text-center animate-fade-up" style={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h2 className="font-bold text-3xl md:text-4xl mb-4" style={{ color: "white", ...SF }}>
              Join the Conversation
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              Get monthly essays on the intersection of cognitive science, design,
              and education directly to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
              <button
                onClick={() => window.dispatchEvent(new CustomEvent('openContactModal'))}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full text-sm font-semibold text-white hover:opacity-90 transition-all"
                style={{ backgroundColor: AMBER, ...SF }}
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
