// Navbar ar Footer duitatei ei logo use hoy
function Logo() {
  return (
    <a href="#home" className="flex items-center gap-2">
      <span className="bg-gradient-brand grid size-8 place-items-center rounded-lg text-sm font-bold text-white">
        DS
      </span>
      {/* Khub choto mobile e jayga bachate naam ta lukano thake */}
      <span className="hidden font-heading text-xl font-extrabold whitespace-nowrap min-[420px]:inline">
        Dev <span className="text-gradient">Stack</span>
      </span>
    </a>
  )
}

export default Logo
