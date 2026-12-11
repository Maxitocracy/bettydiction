
function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Introduction */}
        <div className="grid items-center gap-14 md:grid-cols-2 md:gap-20">

          {/* Left: About Content */}
          <div>

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">
              Get to know us
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#172638] md:text-5xl">
              More than English.
              <span className="mt-2 block font-serif italic text-[#C5A15B]">
                A foundation for confidence.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-[#555555]">
              BettyDiction Academy was founded on the belief that
              effective communication creates opportunities.
              We help learners develop the confidence and skills
              to express themselves clearly in every aspect of life.
            </p>

            <p className="mt-4 text-base leading-8 text-[#555555]">
              Through practical and engaging instruction, we make
              learning English, diction, grammar, reading and
              communication an enriching experience.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#172638] transition-colors hover:text-[#C5A15B]"
            >
              Get in touch
              <span>→</span>
            </a>

          </div>

          {/* Right: Visual Panel */}
          
        <div className="relative">
        <div className="relative min-h-[400px] overflow-hidden rounded-2xl md:min-h-[480px]">
            <img
            src="/images/about-teacher-guiding.png"
            alt="A teacher guiding a learner through an English lesson"
            className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#172638]/60 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-8 md:p-10">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5C47D]">
                BettyDiction Academy
            </span>

            <h3 className="mt-3 max-w-sm text-3xl font-semibold leading-tight text-white md:text-4xl">
                Confidence begins with communication.
            </h3>
            </div>
        </div>

        <div className="absolute -bottom-4 -right-4 -z-10 h-24 w-24 rounded-full border border-[#C5A15B]/40" />
        </div>


        </div>

        {/* Mission and Vision */}
        <div className="mt-24 grid gap-10 border-t border-[#E9E3D8] pt-12 md:grid-cols-2 md:gap-20">

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
              01 — Our Mission
            </span>

            <h3 className="mt-4 text-2xl font-semibold text-[#172638]">
              Empowering effective communication.
            </h3>

            <p className="mt-4 text-sm leading-8 text-[#555555]">
              To provide world-class English language, diction,
              grammar, reading, writing and communication training
              through innovative online and offline learning
              experiences.
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C5A15B]">
              02 — Our Vision
            </span>

            <h3 className="mt-4 text-2xl font-semibold text-[#172638]">
              Building Africa's confident communicators.
            </h3>

            <p className="mt-4 text-sm leading-8 text-[#555555]">
              To become Africa's most trusted English language
              learning academy, empowering millions of learners
              to communicate confidently and professionally.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
