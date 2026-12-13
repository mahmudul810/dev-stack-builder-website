import { useState } from 'react'
import Logo from './Logo.tsx'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Technologies', href: '#technologies' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false) // mobile menu khola na bondho

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white">
      <nav className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:px-8 lg:flex lg:justify-between">
        {/* Hamburger button: shudhu choto screen e */}
        <button
          className="justify-self-start text-2xl lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <Logo />

        {/* Desktop links */}
        <ul className="hidden gap-7 font-medium text-slate-600 lg:flex">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className={link.name === 'Home' ? 'text-pink-600' : 'hover:text-pink-600'}>
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 justify-self-end text-sm font-semibold whitespace-nowrap sm:gap-5">
          <button>Sign In</button>
          <button className="bg-gradient-brand rounded-full px-3 py-2 text-white sm:px-5 sm:py-2.5">
            Sign Up
          </button>
        </div>
      </nav>

      {/* Mobile menu: isOpen true hole dekhabe */}
      {isOpen && (
        <ul className="border-t border-slate-100 px-4 py-2 lg:hidden">
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="block py-2 font-medium" onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Navbar
