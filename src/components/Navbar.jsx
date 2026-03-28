import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import ContactModal from './ContactModal';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Research', path: '/research' },
  { label: 'Projects', path: '/projects' },
  { label: 'Mentorship', path: '/mentorship' },
  { label: 'Publications', path: '/publications' },
  { label: 'Blog', path: '/blog' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const location = useLocation()

  // Detect scroll for shadow effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Handle custom event to open modal from other components
  useEffect(() => {
    const handleOpenModal = () => setContactOpen(true);
    window.addEventListener('openContactModal', handleOpenModal);
    return () => window.removeEventListener('openContactModal', handleOpenModal);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#000424] shadow-md py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="font-bold text-lg tracking-tight"
          style={{ fontFamily: 'Sora, sans-serif' }}
        >
          <span style={{ color: "white" }}>BENJAMIN </span>
          <span style={{ color: '#F5A623' }}>AGYEMANG</span>
        </NavLink>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className="text-sm px-4 py-2 rounded-full transition-all duration-200 hover:bg-white/5"
              style={({ isActive }) => ({
                color: isActive ? "#F5A623" : "white",
                fontWeight: isActive ? '600' : '500',
                fontFamily: 'Sora, sans-serif',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Contact Button */}
        <button
          onClick={() => setContactOpen(true)}
          className="hidden lg:inline-flex items-center px-6 py-2.5 rounded-full text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          style={{ backgroundColor: '#F5A623', fontFamily: 'Sora, sans-serif' }}
        >
          CONTACT
        </button>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="flex flex-col px-6 pb-4 pt-2 gap-1 bg-[#000424] border-t border-gray-100/10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === '/'}
              className="text-sm px-4 py-3 rounded-xl hover:bg-transparent"
              style={({ isActive }) => ({
                color: isActive ? "#F5A623" : "white",
                fontFamily: 'Sora, sans-serif',
              })}
            >
              {link.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              setContactOpen(true);
              setMenuOpen(false);
            }}
            className="text-sm px-4 py-3 rounded-xl text-left mt-2"
            style={{ color: '#F5A623', fontFamily: 'Sora, sans-serif', fontWeight: '600', backgroundColor: 'rgba(245, 166, 35, 0.1)' }}
          >
            CONTACT
          </button>
        </nav>
      </div>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  )
}