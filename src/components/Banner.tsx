import bannerImage from '../assets/banner.png'

function Banner() {
  return (
    <section id="home" className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 text-center sm:px-8 md:grid-cols-2 md:py-24 md:text-left">
      <div>
        <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Build Your Ideal
          <span className="text-gradient block w-fit max-md:mx-auto">Development Stack</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 max-md:mx-auto">
          Explore frontend, backend, database, and tooling options, compare them side by side, and
          put together the stack that fits your next project.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
          <a href="#technologies" className="bg-gradient-brand rounded-lg px-5 py-3 text-sm font-semibold text-white">
            Explore Technologies
          </a>
          <a href="#about" className="rounded-lg border border-slate-200 px-12 py-3 text-sm font-medium hover:bg-slate-50">
            Learn More
          </a>
        </div>
      </div>

      <img src={bannerImage} alt="Layers of a development stack" className="mx-auto w-full max-w-md" />
    </section>
  )
}

export default Banner
