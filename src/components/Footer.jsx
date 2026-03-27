import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#000424] border-t border-white/10 py-8 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link to="/" className="font-bold text-base" style={{ fontFamily: 'Sora, sans-serif' }}>
          <span style={{ color: "white" }}>BENJAMIN </span>
          <span style={{ color: '#F5A623' }}>AGYEMANG</span>
        </Link>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {['Privacy Policy', 'Terms of Service', 'LinkedIn', 'ORCID'].map((label) => (
            <a key={label} href="#" className="text-sm text-gray-400 hover:text-gray-200 transition-colors">{label}</a>
          ))}
        </nav>
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Benjamin Agyemang. All rights reserved.</p>
      </div>
    </footer>
  )
}