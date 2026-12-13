import type { Technology } from '../types.ts'

// Props: parent (App) theke ei data gula ashe
type Props = {
  tech: Technology
  isAdded: boolean
  onAdd: (tech: Technology) => void
}

function TechnologyCard({ tech, isAdded, onAdd }: Props) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-100 p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <img src={tech.icon} alt={`${tech.name} icon`} className="size-9" />
        <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-700">
          {tech.badge}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold">{tech.name}</h3>
      {/* flex-1 er jonno shob card er button ek line e thake */}
      <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-500">{tech.description}</p>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="rounded bg-slate-100 px-2 py-1 text-slate-700">{tech.category}</span>
        <span>{tech.difficulty}</span>
        <span className="font-semibold text-slate-700">
          <span className="text-amber-400">★</span> {tech.rating}
        </span>
      </div>

      {/* aria-disabled: button disabled dekhay, kintu click korle warning alert ashe */}
      <button
        onClick={() => onAdd(tech)}
        aria-disabled={isAdded}
        className={`mt-4 rounded-lg py-2.5 text-sm font-medium ${
          isAdded ? 'cursor-not-allowed! bg-slate-100 text-slate-400' : 'bg-slate-950 text-white hover:bg-slate-800'
        }`}
      >
        {isAdded ? '✓ Added to Stack' : 'Add to Stack'}
      </button>
    </article>
  )
}

export default TechnologyCard
