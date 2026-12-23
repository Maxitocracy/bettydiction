const badges = [
  '15+ Years Teaching Experience',
  'Grades 1–12, Adults & Professionals',
  'JAMB • WAEC • BECE Preparation',
  'Diction & Phonetics Specialist',
  'Author, Parts of Speech Made Easy',
  'Free Assessment Available',
]

function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:sticky lg:top-28">
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] border-2 border-[#C5A15B]" />
            <img src="/images/betty-sunday.jpg" alt="Betty Sunday, founder of BettyDiction Academy" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-2xl" loading="lazy" />
            <div className="relative mt-8 rounded-2xl bg-[#172638] px-6 py-5 text-center shadow-lg">
              <p className="font-serif text-xl italic text-[#C5A15B]">LEARN. SPEAK. EXCEL.</p>
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">Meet Your Teacher</span>
            <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#172638] md:text-5xl">ABOUT BETTY SUNDAY</h2>
            <div className="mt-6 h-1 w-20 rounded-full bg-[#C5A15B]" />
            <div className="mt-8 space-y-5 text-base leading-8 text-[#555555]">
              <p>Betty Sunday is the founder of BettyDiction Academy and an English Language and Literature teacher with over 15 years of classroom experience across early years, primary and secondary levels, including more than four years teaching SS1–SS3 and over three years as Head of Department.</p>
              <p>She holds a B.A. (Ed.) in English Language (Second Class Upper) from the National Open University of Nigeria and has completed her M.Ed. in Educational Planning and Administration dissertation. She is also the author of <em>Parts of Speech Made Easy — A Practical English Guide</em>.</p>
              <p>At BettyDiction Academy, Betty teaches Grades 1–12, adults and professionals — English Language, Literature in English, diction and phonetics — in one-to-one and group online classes, available every day. Her approach is simple: clear explanations, plenty of practice, and patient correction, so every learner can master English and speak with confidence — clarity without losing your identity.</p>
              <p>Whether you are preparing for JAMB, WAEC or BECE, improving your spoken English for work, or a parent in the diaspora who wants your child to read, write and speak English excellently, Betty will meet you at your level and take you further.</p>
            </div>
            <ul className="mt-9 flex flex-wrap gap-3" aria-label="Betty Sunday highlights">
              {badges.map((badge) => (
                <li key={badge} className="rounded-full border border-[#C5A15B]/60 bg-[#C5A15B]/10 px-4 py-2 text-sm font-semibold text-[#172638]">{badge}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <a href="https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20register%20for%20online%20classes.%20Please%20send%20details." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full bg-[#172638] px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-lg transition hover:bg-[#C5A15B] hover:text-[#172638]">REGISTER FOR ONLINE CLASSES</a>
              <p className="text-sm font-medium text-[#555555]">Call <a href="tel:+2348038110031" className="font-semibold text-[#172638] underline decoration-[#C5A15B] decoration-2 underline-offset-4 hover:text-[#C5A15B]">+234 803 811 0031</a> | WhatsApp <a href="https://wa.me/2348032320712" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#172638] underline decoration-[#C5A15B] decoration-2 underline-offset-4 hover:text-[#C5A15B]">+234 803 232 0712</a></p>
            </div>
          </div>
        </div>
        <div className="mt-24 grid gap-8 md:grid-cols-2">
          <article className="rounded-[2rem] bg-[#172638] p-9 text-white shadow-xl md:p-11">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">Our Mission</h3>
            <p className="mt-5 text-lg leading-8 text-white/85">To help every learner read, write, and speak English with clarity and confidence through practical, engaging, and accessible instruction.</p>
          </article>
          <article className="rounded-[2rem] border border-[#C5A15B]/40 bg-[#C5A15B]/10 p-9 shadow-sm md:p-11">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">Our Vision</h3>
            <p className="mt-5 text-lg leading-8 text-[#555555]">A world where every learner communicates with confidence and reaches their full potential through excellent English education.</p>
          </article>
        </div>
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-semibold tracking-tight text-[#172638]">Why Choose BettyDiction Academy?</h3>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#C5A15B]" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Expert Instruction', 'Learn from an experienced English Language and Literature educator.'],
            ['Personalized Learning', 'Lessons are tailored to each learner’s level, pace, and goals.'],
            ['Practical Approach', 'Clear explanations, plenty of practice, and patient correction in every class.'],
            ['Flexible Online Classes', 'One-to-one and group online classes for learners everywhere, available every day.'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <h4 className="text-lg font-semibold text-[#172638]">{title}</h4>
              <p className="mt-3 leading-7 text-[#555555]">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
