import type { Technology } from '../types.ts'

type Props = {
  stack: Technology[]
  onRemove: (tech: Technology) => void
  onRemoveAll: () => void
}

function YourStack({ stack, onRemove, onRemoveAll }: Props) {
  return (
    <aside id="projects" className="rounded-2xl border border-slate-100 p-5 shadow-sm lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
      <h3 className="text-lg font-bold">Your Stack</h3>
      <p className="text-sm text-slate-400">{stack.length} Technology Selected</p>

      {/* Conditional rendering: stack khali hole message, na hole list */}
      {stack.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-slate-200 p-6 text-center text-sm text-slate-400">
          Your stack is empty. Add a technology to get started.
        </p>
      ) : (
        <>
          <ul className="mt-4 space-y-2">
            {stack.map((tech) => (
              <li key={tech.id} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                <img src={tech.icon} alt="" className="size-7" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{tech.name}</p>
                  <p className="text-xs text-slate-400">{tech.category}</p>
                </div>
                <button onClick={() => onRemove(tech)} aria-label={`Remove ${tech.name}`} className="p-1 text-slate-400 hover:text-red-600">
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <button onClick={onRemoveAll} className="mt-6 w-full rounded-lg border border-red-200 py-2 text-sm font-semibold text-red-600 hover:bg-red-50">
            Remove All
          </button>
        </>
      )}
    </aside>
  )
}

export default YourStack
