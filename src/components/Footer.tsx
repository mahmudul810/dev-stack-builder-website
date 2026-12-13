import Logo from './Logo.tsx'

// Link gula ek jaygay rakha, jate sohoje change kora jay
const groups = [
  {
    title: 'Product',
    links: [
      { name: 'Home', href: '#home' },
      { name: 'Technologies', href: '#technologies' },
      { name: 'Projects', href: '#projects' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '#about' },
      { name: 'Contact', href: '#contact' },
      { name: 'Careers', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  },
]

const socials = [
  { name: 'GitHub', href: 'https://github.com' },
  { name: 'Twitter', href: 'https://twitter.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
]

function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div id="about" className="sm:col-span-3 lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">
              Curated tools, technologies, and resources for developers building modern software.
            </p>
            <div className="mt-5 flex gap-4 text-sm font-semibold">
              {socials.map((social) => (
                <a key={social.name} href={social.href} target="_blank" rel="noreferrer" className="hover:text-pink-600">
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-bold uppercase">{group.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-500">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-pink-600">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-slate-100 pt-8 text-sm text-slate-400">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
