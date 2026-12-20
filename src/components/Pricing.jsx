
const whatsapp = {
  assessment:
    'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20would%20like%20to%20book%20a%20free%20assessment.%20Name%3A%20%20Country%3A%20%20Class%20interest%3A%20%20Student%20age%2Flevel%3A%20%20Preferred%20days%20and%20times%20(my%20local%20time)%3A%20%20How%20I%20heard%20about%20BettyDiction%3A',
}

const classes = [
  {
    number: '01',
    name: 'Diaspora English + Diction',
    audience: 'Grades 1–12 · Children of African families abroad',
    description:
      'Clearer speech and confidence: grammar, reading, writing, pronunciation, vocabulary and diction, taught live online.',
    price: '₦50,000',
    equivalents: 'approx. £28 · US$36 · C$52 · A$56 · AED 133',
    paymentLink: 'https://paystack.shop/pay/diaspora-classes',
    registerLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20register%20for%20Diaspora%20English%20%2B%20Diction%20(%E2%82%A650%2C000%2Fmonth).%20Name%3A%20%20Country%3A%20%20Student%20age%2Fgrade%3A%20%20Preferred%20days%20and%20times%20(my%20local%20time)%3A%20%20How%20I%20heard%20about%20BettyDiction%3A',
  },
  {
    number: '02',
    name: 'JAMB English + Literature',
    audience: 'Senior secondary students and JAMB candidates',
    description:
      'Structured exam preparation in English Language and Literature-in-English, with WAEC/NECO-aligned English support.',
    price: '₦50,000',
    equivalents: 'approx. £28 · US$36 · C$52 · A$56 · AED 133',
    paymentLink: 'https://paystack.shop/pay/jamb-english-literature',
    registerLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20register%20for%20JAMB%20English%20%2B%20Literature%20(%E2%82%A650%2C000%2Fmonth).%20Name%3A%20%20Country%3A%20%20Student%20level%3A%20%20Preferred%20days%20and%20times%20(my%20local%20time)%3A%20%20How%20I%20heard%20about%20BettyDiction%3A',
  },
  {
    number: '03',
    name: 'Adult Online English Lessons',
    audience: 'Adults and professional English',
    description:
      'Communication, pronunciation and professional English for work, study, presentations, public speaking and everyday life.',
    price: '₦30,000',
    equivalents: 'approx. £17 · US$22 · C$31 · A$34 · AED 80',
    paymentLink: 'https://paystack.shop/pay/adult-english-lessons',
    registerLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20register%20for%20Adult%20Online%20English%20Lessons%20(%E2%82%A630%2C000%2Fmonth).%20Name%3A%20%20Country%3A%20%20My%20goal%20(fluency%2Fprofessional%20English%2Fdiction)%3A%20%20Preferred%20days%20and%20times%20(my%20local%20time)%3A%20%20How%20I%20heard%20about%20BettyDiction%3A',
  },
]

const included = [
  '8 sessions per month, 45 minutes each',
  'One-to-one and group classes available',
  'Every day, Sunday to Saturday, 24 hours (WAT)',
  'Bank transfer and card payment accepted',
]

const steps = [
  {
    title: 'Choose your class',
    text: 'Diaspora English + Diction, JAMB English + Literature, or Adult Online English Lessons.',
  },
  {
    title: 'Register on WhatsApp',
    text: 'Send your name, country, class, student age or level, preferred days and times in your local time, and how you heard about BettyDiction.',
  },
  {
    title: 'We confirm your place',
    text: 'We reply with class times in your timezone and payment details.',
  },
  {
    title: 'Pay and start learning',
    text: 'Pay by bank transfer or card. Your first class is scheduled once payment is confirmed.',
  },
]

const faqs = [
  {
    question: 'How much do classes cost?',
    answer:
      'Diaspora English + Diction and JAMB English + Literature are ₦50,000/month (approx. £28 / US$36 / C$52 / A$56 / AED 133). Adult Online English Lessons are ₦30,000/month (approx. £17 / US$22 / C$31 / A$34 / AED 80).',
  },
  {
    question: 'How do I pay from outside Nigeria?',
    answer:
      'We accept bank transfer and card payment. Payment details are sent when your place is confirmed.',
  },
  {
    question: 'What ages do you teach?',
    answer:
      'We teach Grades 1–12, as well as adults and professionals who want to improve their English, diction and professional communication.',
  },
  {
    question: 'When are classes held?',
    answer:
      'Classes are available every day, Sunday to Saturday, 24 hours, scheduled in West Africa Time (WAT). Tell us your country and preferred time, and we will confirm your class time in your local timezone.',
  },
  {
    question: 'Are classes group or one-to-one?',
    answer:
      'Both. Choose one-to-one lessons for personal attention, or group classes to learn alongside other students. Each month includes 8 sessions of 45 minutes.',
  },
  {
    question: 'Can we try before we commit?',
    answer:
      'Yes. Book a free assessment and we will check the student’s current level and recommend the right class before you register.',
  },
  {
    question: 'What does my child need?',
    answer:
      'A phone, tablet or computer with internet access, and a quiet place to learn.',
  },
]

function Pricing() {
  return (
    <section id="pricing" className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C5A15B]">
            Pricing &amp; Registration
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#172638] md:text-5xl">
            Find the class that
            <span className="mt-2 block font-serif italic text-[#C5A15B]">
              fits your goals.
            </span>
          </h2>
          <p className="mt-6 text-base leading-8 text-[#555555]">
            Live online English and diction classes for Grades 1–12, adults and
            professionals — learn from anywhere in the world. Not sure which
            class fits? Book a free assessment and we will recommend the right
            class and level.
          </p>
          <a
            href={whatsapp.assessment}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-md bg-[#172638] px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-[#C5A15B]"
          >
            Book a Free Assessment →
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {classes.map((item) => (
            <article
              key={item.number}
              className="flex flex-col rounded-xl border border-[#E9E3D8] bg-[#F8F6F0] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A15B]/50 hover:shadow-xl"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#172638] text-sm font-bold text-[#C5A15B]">
                {item.number}
              </span>
              <h3 className="mt-6 text-2xl font-semibold text-[#172638]">
                {item.name}
              </h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#8A6D36]">
                {item.audience}
              </p>
              <p className="mt-4 text-sm leading-7 text-[#555555]">
                {item.description}
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#555555]">
                {included.map((point) => (
                  <li key={point}>✓ {point}</li>
                ))}
              </ul>
              <div className="mt-8">
                <span className="text-3xl font-bold text-[#172638]">
                  {item.price}
                </span>
                <span className="text-sm text-[#8A6D36]"> / month</span>
                <p className="mt-2 text-sm text-[#555555]">
                  {item.equivalents} per month
                </p>
              </div>
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={item.registerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-[#172638] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#C5A15B]"
                >
                  Register on WhatsApp →
                </a>
                <a
                  href={item.paymentLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md border border-[#172638]/20 px-5 py-3 text-center text-sm font-medium text-[#172638] transition-colors hover:border-[#C5A15B] hover:text-[#C5A15B]"
                >
                  Pay by Card (Paystack)
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm leading-7 text-[#555555]">
          Prices are charged in Nigerian naira. Equivalents in other
          currencies are approximate guides only and may vary slightly with
          exchange rates and bank charges.
        </p>

        <div className="mt-20">
          <h3 className="text-3xl font-semibold tracking-tight text-[#172638]">
            How registration works
          </h3>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title}>
                <span className="text-sm font-bold text-[#C5A15B]">
                  Step {index + 1}
                </span>
                <h4 className="mt-3 text-lg font-semibold text-[#172638]">
                  {step.title}
                </h4>
                <p className="mt-3 text-sm leading-7 text-[#555555]">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="text-3xl font-semibold tracking-tight text-[#172638]">
              Frequently asked questions
            </h3>
            <div className="mt-8 space-y-7">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h4 className="font-semibold text-[#172638]">
                    {faq.question}
                  </h4>
                  <p className="mt-2 text-sm leading-7 text-[#555555]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#172638] p-8 text-white md:p-10">
            <h3 className="text-3xl font-semibold">
              Your next level of English starts here.
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Register for online classes today, or book a free assessment
              first. Enquiries: Call{' '}
              <a href="tel:+2348038110031" className="text-[#C5A15B]">
                +234 803 811 0031
              </a>{' '}
              · WhatsApp{' '}
              <a
                href="https://wa.me/2348032320712"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C5A15B]"
              >
                +234 803 232 0712
              </a>
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <a
                href={whatsapp.assessment}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-[#C5A15B] px-6 py-4 text-center text-sm font-medium text-[#172638] transition-colors hover:bg-white"
              >
                Book a Free Assessment →
              </a>
              <a
                href="#contact"
                className="rounded-md border border-white/25 px-6 py-4 text-center text-sm font-medium text-white transition-colors hover:border-[#C5A15B] hover:text-[#C5A15B]"
              >
                Send Us a Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing
