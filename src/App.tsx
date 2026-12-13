import { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Banner from './components/Banner.tsx'
import Footer from './components/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import TechnologyCard from './components/TechnologyCard.tsx'
import YourStack from './components/YourStack.tsx'
import type { Technology } from './types.ts'

function App() {
  const [technologies, setTechnologies] = useState<Technology[]>([]) // shob technology
  const [stack, setStack] = useState<Technology[]>([]) // user je gula add korche
  const [loading, setLoading] = useState(true) // data ashche kina

  // Page prothom bar load hole JSON file theke data ano
  useEffect(() => {
    fetch('/technologies.json')
      .then((response) => {
        if (!response.ok) throw new Error('File not found')
        return response.json()
      })
      .then((data: Technology[]) => setTechnologies(data))
      .catch(() => toast.error('Could not load technologies'))
      .finally(() => setLoading(false))
  }, [])

  function addToStack(tech: Technology) {
    // Age thekei thakle warning dao, abar add koro na
    const alreadyAdded = stack.some((item) => item.id === tech.id)
    if (alreadyAdded) {
      toast.warning(`${tech.name} is already in your stack`)
      return
    }
    setStack([...stack, tech])
    toast.success(`${tech.name} added to your stack`)
  }

  function removeFromStack(tech: Technology) {
    // Je item ta remove korbo, seta chara baki gula rakho
    setStack(stack.filter((item) => item.id !== tech.id))
    toast.info(`${tech.name} removed from your stack`)
  }

  function removeAll() {
    setStack([])
    toast.info('All technologies removed')
  }

  return (
    <>
      <Navbar />

      <main>
        <Banner />

        <section id="technologies" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Explore the <span className="text-gradient">Technologies</span>
          </h2>
          <p className="mt-2 text-slate-500">
            Pick one technology per category to build your ideal stack.
          </p>

          {/* Boro screen e: bame cards, dane Your Stack */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_280px]">
            {loading ? (
              <div className="flex flex-col items-center gap-3 py-20">
                <div className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-pink-600" />
                <p className="text-slate-500">Loading technologies...</p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {technologies.map((tech) => (
                  <TechnologyCard
                    key={tech.id}
                    tech={tech}
                    isAdded={stack.some((item) => item.id === tech.id)}
                    onAdd={addToStack}
                  />
                ))}
              </div>
            )}

            <YourStack stack={stack} onRemove={removeFromStack} onRemoveAll={removeAll} />
          </div>
        </section>
      </main>

      <Footer />
      <ToastContainer position="bottom-right" autoClose={2000} />
    </>
  )
}

export default App
