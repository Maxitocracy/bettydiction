
const products = [
  {
    id: 1,
    name: 'JAMB English and Lit-in-English Online Class',
    category: 'Online Classes',
    description:
      'Prepare for your JAMB examinations with structured online lessons in English Language and Literature-in-English.',
    price: 50000,
    buttonLabel: 'REGISTER',
    image:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
    paymentLink: 'https://paystack.shop/pay/jamb-english-literature',
    subscription: 'Monthly',
  },
  {
    id: 2,
    name: 'Adult Online English Lessons',
    category: 'Online Classes',
    description:
      'Improve your English communication and pronunciation skills through guided online lessons designed for adult learners.',
    price: 30000,
    buttonLabel: 'REGISTER',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
    paymentLink: 'https://paystack.shop/pay/adult-english-lessons',
    subscription: 'Monthly',
  },
  {
    id: 3,
    name: 'Diaspora Online English & Diction Classes',
    category: 'Online Classes',
    description:
      'Develop clearer pronunciation, confident speech and effective English communication through online classes.',
    price: 50000,
    buttonLabel: 'REGISTER',
    image:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
    paymentLink: 'https://paystack.shop/pay/diaspora-classes',
    subscription: 'Monthly',
  },
  {
    id: 4,
    name: "Concord Mastery Pack (Workbook + Teacher's Guide)",
    category: 'Digital Products',
    description:
      "EXPANDED 189-page pack: master the 12 laws of concord with worked examples and activities for every law, 50 mixed revision questions, error correction, timed test and explained answers — plus a full teacher's guide with 12 lesson plans, classroom games and assessments. Real value for learners and teachers. ₦3,500 / US$9 outside Nigeria — order on WhatsApp, sent after payment.",
    price: 3500,
    image: '/images/concord-mastery-pack.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20buy%20the%20Concord%20Mastery%20Pack%20(%E2%82%A63%2C500%20%2F%20US%249).%20Please%20send%20payment%20details.',
    subscription: 'One-time',
  },
  {
    id: 5,
    name: 'JAMB Use of English Score Pack and Past-Question Practice',
    category: 'Digital Products',
    description:
      'EXPANDED: 420 original JAMB-style practice questions with explained answers — comprehension, cloze, lexis and structure, idioms, oral forms, two full 60-question timed mocks and a 6-week study plan. ₦4,500 / US$12 outside Nigeria — order on WhatsApp, sent to you after payment.',
    price: 4500,
    image: '/images/jamb-score-pack.png',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20buy%20the%20JAMB%20Use%20of%20English%20Score%20Pack%20(%E2%82%A64%2C500%20%2F%20US%2412).%20Please%20send%20payment%20details.',
    subscription: 'One-time',
  },
  {
    id: 6,
    name: 'Parts of Speech Made Easy — A Practical English Guide',
    category: 'Digital Products',
    description:
      'A practical English guide by Betty Sunday covering nouns, pronouns, verbs, adjectives, adverbs, prepositions, conjunctions and interjections — made easy for students, teachers and parents. Approx. £2 / US$2 / C$3 / A$3 / AED 8 outside Nigeria. Order on WhatsApp.',
    price: 3000,
    image: '/images/parts-of-speech-made-easy.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20I%20want%20to%20buy%20Parts%20of%20Speech%20Made%20Easy%20(%E2%82%A63%2C000).%20Please%20send%20payment%20details.',
    subscription: 'One-time',
  },
  {
    id: 7,
    name: 'JSS 1 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed JSS 1 (Grade 7) English lesson plans for First, Second and Third Term based on the updated curriculum — Speech Work, Grammar, Reading & Comprehension, Composition and Literature, with evaluation questions and model essays. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/jss1-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20JSS%201%20English%20Studies%20Complete%20Lesson%20Plans%20(First%2C%20Second%20and%20Third%20Term).%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 8,
    name: 'JSS 2 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed JSS 2 (Grade 8) English lesson plans for First, Second and Third Term based on the updated curriculum — Speech Work, Grammar, Reading & Comprehension, Composition and Literature, with evaluation questions and model essays. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/jss2-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20JSS%202%20English%20Studies%20Complete%20Lesson%20Plans%20(First%2C%20Second%20and%20Third%20Term).%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 9,
    name: 'JSS 3 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed JSS 3 (Grade 9) English lesson plans for First, Second and Third Term based on the updated curriculum — Speech Work, Grammar, Reading & Comprehension, Composition and Literature, with evaluation questions, model essays and structured BECE revision in Third Term. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/jss3-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20JSS%203%20English%20Studies%20Complete%20Lesson%20Plans%20(First%2C%20Second%20and%20Third%20Term).%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 10,
    name: 'SSS 1 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 1 (Grade 10) English lesson plans for First, Second and Third Term based on the updated curriculum — Spoken English, Vocabulary, Grammar, Reading/Listening Comprehension and Continuous Writing, with evaluation questions and model essays, letters, speeches and articles. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss1-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%201%20English%20Studies%20Complete%20Lesson%20Plans%20(First%2C%20Second%20and%20Third%20Term).%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 11,
    name: 'SSS 2 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 2 (Grade 11) English lesson plans for First, Second and Third Term based on the updated curriculum — Grammar, Oral English, Summary, Vocabulary (including Words of the Week), Comprehension and Writing, with evaluation questions and model essays, letters, articles and speeches. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss2-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%202%20English%20Studies%20Complete%20Lesson%20Plans%20(First%2C%20Second%20and%20Third%20Term).%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 12,
    name: 'SSS 3 English Studies Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 3 (Grade 12) English lesson plans for First and Second Term based on the updated curriculum, plus Third Term WAEC/NECO revision with model essays, comprehension and summary practice, oral-test revision and mock papers with answer keys. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss3-english-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%203%20English%20Studies%20Complete%20Lesson%20Plans%20with%20WAEC%2FNECO%20revision.%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 13,
    name: 'SSS 1 Literature in English Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 1 Literature in English lesson plans for First, Second and Third Term based on the updated curriculum — literary appreciation and devices, Antony and Cleopatra, African and non-African drama, prose and poetry, with detailed explanations, evaluation questions, answers and essay marking guides. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss1-literature-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%201%20Literature%20in%20English%20Complete%20Lesson%20Plans.%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 14,
    name: 'SSS 2 Literature in English Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 2 Literature in English lesson plans for First, Second and Third Term based on the updated curriculum — African and non-African poetry, prose (Redemption Road, Path of Lucas) and drama (The Marriage of Anansewa, A Man for All Seasons, An Inspector Calls), with detailed explanations, evaluation questions, answers and essay marking guides. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss2-literature-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%202%20Literature%20in%20English%20Complete%20Lesson%20Plans.%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 15,
    name: 'SSS 3 Literature in English Complete Lesson Plans (Free)',
    category: 'Free Teacher Resources',
    description:
      'FREE download on request: detailed SSS 3 Literature in English lesson plans — Antony and Cleopatra act by act, unseen prose and poem, context questions, full revision of all prescribed drama, prose and poetry, original mocks with model answers and WAEC/NECO examination technique. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/sss3-literature-lesson-plans.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20SSS%203%20Literature%20in%20English%20Complete%20Lesson%20Plans.%20Thank%20you.',
    subscription: 'Free',
  },
  {
    id: 16,
    name: 'WAEC English Practice Questions — Papers 1, 2 & 3 with Answers (Free)',
    category: 'Past Questions & Practice',
    description:
      'FREE download on request: original WAEC-style English practice questions for May/June and Nov/Dec — Paper 1 (objective), Paper 2 (essay, comprehension and summary) and Paper 3 (Test of Orals), two complete sittings with full answers and explanations. Original practice written for BettyDiction Academy, not WAEC past questions. Tap Request Free Download and we will send it to you on WhatsApp.',
    price: 0,
    priceLabel: 'FREE',
    buttonLabel: 'Request Free Download →',
    image: '/images/waec-english-practice-questions.jpg',
    paymentLink:
      'https://wa.me/2348032320712?text=Hello%20BettyDiction%20Academy%2C%20please%20send%20me%20the%20FREE%20WAEC%20English%20Practice%20Questions%20Papers%201%2C%202%20and%203%20with%20Answers.%20Thank%20you.',
    subscription: 'Free',
  },
]

export default products
