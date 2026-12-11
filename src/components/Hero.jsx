
function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[#F8F6F0]"
    >
      {/* Background Image */}
      
<div className="absolute inset-0 -z-10 hidden md:block">
  <img
    src="/images/hero-student-reading.png"
    alt=""
    className="ml-auto h-full w-[78%] object-cover object-[60%_center]"
  />

  <div className="absolute inset-0 bg-linear-to-r from-[#F8F6F0] from-0% via-[#F8F6F0]/95 via-40% to-transparent to-85%" />
</div>


      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="max-w-xl">
          <span className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">
            Learn · Speak · Excel
          </span>

          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight text-[#172638] md:text-6xl lg:text-7xl">
            Master English.
            <span className="mt-2 block font-serif italic text-[#C5A15B]">
              Speak with Confidence.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-[#555555] md:text-lg">
            Building confident communicators through practical
            English language, diction and communication training.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="rounded-md bg-[#172638] px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-[#C5A15B]"
            >
              Explore Resources →
            </a>

            <a
              href="#about"
              className="rounded-md border border-[#172638]/20 px-7 py-4 text-sm font-medium text-[#172638] transition-all duration-300 hover:border-[#C5A15B] hover:text-[#C5A15B]"
            >
              About Us
            </a>
          </div>
        </div>

        {/* Mobile Image */}
        <div className="mt-12 overflow-hidden rounded-2xl md:hidden">
          <img
            src="/images/hero-student-reading.png"
            alt="A student reading an English learning book"
            className="h-360px w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
