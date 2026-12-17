/* =====================================================================
   ENGLISH PATHWAYS — CONTENT FILE
   ---------------------------------------------------------------------
   This is the ONLY file you need to edit to change the website's words.
   Rules to keep it working:
     • Keep text inside "double quotes".
     • Keep the commas between items.
     • If you need a quote mark inside text, use ’ or “ ” instead of ".
   After you save (commit) on GitHub, the site updates in about 1 minute.
   ===================================================================== */

const SITE = {
  name: "English Pathways",
  teacher: "Noha Basyouni",
  tagline: "Learn smarter. Practise purposefully. Perform confidently.",
  heroTitle: "From confident B1 to natural C1",
  heroText: "A complete 24-week self-study path with daily routines, shadowing, AI prompts and free tools. Twenty focused minutes a day is all it takes to start.",
  goldenRule: "Twenty focused minutes every day beats three hours once a week. Protect your daily streak like it’s a promise to yourself, because it is.",
  commitment: "Small steps, every day, lead to big results.",
  contact: "" // optional: e.g. "Questions? Message me on WhatsApp: +20 ..." (leave "" to hide)
};

/* ---------- STUDENT ACCOUNTS (Firebase) ----------
   Paste the config from your Firebase project here (see README).
   While apiKey is empty, the Sign in button is hidden and progress
   stays in each student's browser. */
const FIREBASE = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  appId: ""
};

/* ---------- TEACHER CORNER (shown on the home page) ----------
   Change these whenever you like. Set show:false to hide the box. */
const TEACHER_CORNER = {
  show: true,
  title: "This week’s challenge",
  message: "Record a 60-second voice note about your favourite place in your city. Listen back once, write down one thing to fix, then record it again. Notice how much smoother the second try sounds!",
  date: "December 2026"
};

/* ---------- TIPS FROM NOHA (one is shown each day) ---------- */
const TIPS = [
  "Stuck between two zones? Start at the lower one for two weeks. If it feels too easy, jump up. Reviewing what you half-know is how you make it truly yours.",
  "A little every day beats a lot once a week. Ten minutes of daily reading on topics you love will quietly build a huge vocabulary.",
  "Keep all your recordings in one folder. On the days you feel you’re not improving, and those days will come, listen to month one. The proof of your progress will silence the doubt.",
  "Use Sesame daily to lose the fear of speaking, then use ChatGPT or Gemini in text to polish accuracy, and ELSA Speak for pronunciation. Together, they replace an expensive tutor, for free.",
  "The best app is the one you actually open every day. Delete the ones you never touch. A clear phone is a clear mind, and a clear mind studies better.",
  "Don’t collect grammar rules like stamps. Learn a structure, then force it into your speaking that same week. A rule you’ve used out loud ten times is yours.",
  "Don’t wait to feel ready to speak. You become ready by speaking.",
  "Don’t just watch, shadow. Pause after a sentence, then say it out loud exactly like the speaker: same speed, same music, same stress.",
  "Write down your mistakes and study them. Call them “my mistakes, and proud.” Errors aren’t failures, they’re your syllabus.",
  "Treat English as a lifestyle, not a subject. A little, every single day."
];

/* ---------- THE 3 ZONES AND 24 WEEKS ----------
   Each week: [focus, grammar & vocabulary, skill focus, milestone] */
const ZONES = [
  { id: "B1", name: "Intermediate", title: "Everyday Confidence",
    goal: "Speak confidently in everyday situations and handle simple, familiar topics without freezing.",
    outcomes: ["Speak in everyday situations without freezing", "Control past, present, and future naturally", "Understand slow, clear speech and simple news", "Build vocabulary for common topics"],
    weeks: [
      ["Introducing yourself", "Present simple, personal info", "Speaking & listening basics", "Record a 1-minute self-introduction"],
      ["Daily routines", "Adverbs of frequency, time expressions", "Reading short routines", "Describe your day in 5 sentences"],
      ["People & places", "There is/are, prepositions of place", "Listening: directions", "Give directions to a partner"],
      ["Past experiences", "Past simple, irregular verbs", "Reading a short story", "Tell a story about last weekend"],
      ["Food & shopping", "Countable/uncountable, some/any", "Roleplay ordering food", "Order a meal in a mock roleplay"],
      ["Future plans", "Going to, will, present continuous", "Listening to plans & predictions", "Write your plans for next month"],
      ["Comparing things", "Comparatives & superlatives", "Reading product reviews", "Compare two cities you know"],
      ["Review & milestone", "Mixed review, 100 core words", "Mock B1 speaking test", "Complete the B1 can-do checklist"]
    ],
    startIf: ["Introduce yourself and talk about your daily routine", "Order food, ask directions, and shop in English", "Use present, past, and simple future tenses", "Understand short, slow videos with subtitles", "Read simple stories and short articles"],
    canDo: ["Talk about daily routines confidently", "Handle simple transactions (shops, cafés)", "Understand slow, clear conversations", "Write a short, simple paragraph", "Use past, present & future tenses"],
    grammar: "Present simple & continuous, past simple, present perfect (basic), going to / will, first conditional, comparatives, modals (should, must, have to), common phrasal verbs.",
    vocab: "1,500–2,500 everyday words. Topics: home, work, travel, health, food, routines. Basic connected speech and simple linking words (and, but, so, because).",
    topics: ["Describe your typical day, morning to night", "Your family and your closest friend", "Your favourite food and how you cook it", "A place in your city you love, and why", "Your last holiday: where, who, what you did", "Your hobbies and how you started them", "Describe your dream home, room by room", "What you do to relax after a hard day", "A person you admire and why", "Your plans for next weekend"]
  },
  { id: "B2", name: "Upper-Intermediate", title: "Real Conversation",
    goal: "Hold a real conversation, defend an opinion, and write clear, connected paragraphs.",
    outcomes: ["Hold a real conversation and defend an opinion", "Understand fast native speech and most films", "Write clear, connected paragraphs and emails", "Reduce translation: start thinking in English"],
    weeks: [
      ["Opinions & discussion", "Present perfect vs past simple", "Listening: interviews", "Give your opinion for 1 minute, unscripted"],
      ["Work & study life", "Modal verbs of obligation", "Reading workplace emails", "Write a professional email"],
      ["Media & news", "Reported speech", "Watch a short news clip", "Summarize a news story aloud"],
      ["Conditionals in life", "First & second conditional", "Roleplay: giving advice", "Give advice using conditionals"],
      ["Travel & culture", "Relative clauses", "Reading travel blogs", "Describe a cultural difference"],
      ["Technology & society", "Passive voice", "Listening: podcasts", "Discuss pros/cons of a technology"],
      ["Storytelling", "Narrative tenses, linking words", "Watch a short film scene", "Tell a 2-minute connected story"],
      ["Review & milestone", "Mixed review, phrasal verbs I", "Mock B2 speaking test", "Complete the B2 can-do checklist"]
    ],
    startIf: ["Keep a conversation going for a few minutes", "Give and explain your opinion on familiar topics", "Understand most TV series with subtitles on", "Write a clear email or a short essay", "Use present perfect and conditionals naturally"],
    canDo: ["Discuss familiar topics with opinions", "Understand native speech at normal speed", "Write structured emails and short essays", "Use conditionals and passive voice", "Follow the plot of TV shows"],
    grammar: "Present perfect vs past, all conditionals, passive voice, reported speech, relative clauses, used to / would, wider phrasal verbs, modals of deduction.",
    vocab: "3,000–4,000 words. Collocations, register (formal vs casual), discourse markers (however, although), common idioms, note-taking from fast audio.",
    topics: ["Is social media good or bad for young people?", "Should students learn a second language early?", "Working from home versus the office", "A film or book that changed how you think", "Big city or small town: which is better?", "How has technology changed how we talk?", "Money or passion: what should guide a career?", "A problem in your country, and how to fix it", "Should fast food be taxed more heavily?", "Is travel the best form of education?"]
  },
  { id: "C1", name: "Advanced", title: "Natural Fluency",
    goal: "Sound like yourself in English: fluent, nuanced, and natural in any register.",
    outcomes: ["Speak fluently and naturally in the right register", "Use idioms and phrasal verbs with ease", "Follow debates, lectures, and comedy", "Sound like you, in English, not a textbook"],
    weeks: [
      ["Abstract debate", "Advanced conditionals, hedging language", "Listening: debates", "Argue both sides of a topic"],
      ["Idioms in context", "Idioms & fixed expressions I", "Reading opinion articles", "Use 5 idioms naturally in speech"],
      ["Academic & formal register", "Nominalisation, formal linkers", "Reading academic abstracts", "Write a formal paragraph"],
      ["Nuance & tone", "Modal verbs of speculation", "Listening: podcasts at natural speed", "Speculate about a scenario for 2 min"],
      ["Humor & culture", "Idioms & phrasal verbs II", "Watch stand-up or sitcom clips", "Explain a joke’s wordplay"],
      ["Persuasion", "Advanced discourse markers", "Reading persuasive essays", "Deliver a 2-minute persuasive talk"],
      ["Fluency under pressure", "Self-correction in real time", "Unscripted AI conversation", "Hold a 5-minute unscripted talk"],
      ["Review & milestone", "Mixed review, register shifting", "Mock C1 speaking test", "Complete the C1 can-do checklist"]
    ],
    startIf: ["Discuss abstract topics and disagree politely", "Understand fast speech without subtitles", "Use phrasal verbs and some idioms correctly", "Read news and opinion articles comfortably", "Notice and fix most of your own mistakes"],
    canDo: ["Debate abstract topics fluently", "Understand fast, unscripted speech", "Write nuanced, well-organized texts", "Use idioms and register appropriately", "Self-correct most errors in real time"],
    grammar: "Perfect continuous forms, inversion & emphasis, advanced conditionals and hedging, mixed tenses for nuance, cleft sentences, precise articles & prepositions.",
    vocab: "5,000+ words. Near-synonyms and connotation, figurative language, idioms and humour, sophisticated cohesion, accent variety, your own personal style.",
    topics: ["Does freedom of speech have limits? Where?", "Can money buy happiness? Argue both sides", "The role of artificial intelligence in our future", "Is globalisation helping or harming cultures?", "Economy or environment: what comes first?", "What does success really mean to you?", "How should society balance privacy and security?", "Explain a complex idea from your field, simply", "Should voting be compulsory?", "Does social media make us more or less free?"]
  }
];

/* ---------- THE DAILY KIT (30 minutes) ---------- */
const DAILY_KIT = [
  { name: "Warm Up: Pronunciation", minutes: 3, text: "Shadow one short clip. Copy the rhythm out loud, not just the words.", link: "#/shadow" },
  { name: "Input: Listen or Read", minutes: 8, text: "Watch a BBC 6 Minute English episode or read one article. Three passes: meaning, vocabulary, then repeat aloud.", link: "#/methods" },
  { name: "Vocabulary & Grammar", minutes: 7, text: "Learn 5 new words and use each in your own sentence. Practise this week’s grammar point.", link: "#/week" },
  { name: "AI Coach Practice", minutes: 7, text: "Open your AI tutor and run one prompt. Speak your answers out loud first.", link: "#/prompts" },
  { name: "Output: Speak", minutes: 3, text: "Talk about today’s topic on your own and record yourself.", link: "#/topics" },
  { name: "Close: Write", minutes: 2, text: "Write 2–3 sentences using today’s new words in your journal.", link: "#/progress" }
];

const STUDY_HABITS = [
  "Download Dictionary.com to check meaning and pronunciation on the go.",
  "Download Reverso for quick, natural translations.",
  "Start a Self-Study WhatsApp group to log new vocabulary and reminders.",
  "Write down your mistakes and study them: “my mistakes, and proud.”",
  "Treat English as a lifestyle, not a subject: a little, every single day."
];

const LEARNING_CYCLE = [
  ["Learn", "Discover ideas & foundations"],
  ["Practise", "Guided & independent drills"],
  ["Perform", "Real tasks & challenges"],
  ["Reflect", "Check progress, learn from slips"],
  ["Grow", "Build confidence, set new goals"]
];

const WEEKLY_REVIEW = [
  "What did I do consistently this week?",
  "Which of the six daily-kit blocks did I skip most?",
  "What’s one mistake I keep repeating?",
  "What will I focus on next week?"
];

/* ---------- TECHNIQUES (the "How to" pages) ---------- */
const METHODS = [
  { title: "The Shadowing Masterclass", intro: "Shadowing means speaking along with a recording, copying its rhythm, stress, and melody. Your mouth learns the music of English by moving, not by listening.",
    steps: ["Choose a short clip: 20–40 seconds of a clear speaker, with a transcript or subtitles.", "Listen once, for meaning only. Don’t speak yet, and don’t translate in your head.", "Read the transcript aloud. Mark where the speaker stresses words and where sounds link.", "Repeat sentence by sentence. Pause, say it back, match speed and melody. 3–5 reps each.", "Record yourself. This step is not optional: your ear can’t judge your mouth without it.", "Shadow live: speak along with the speaker in real time.", "Compare and fix one thing. Small wins compound."],
    extra: ["Week 1: sentence by sentence, transcript in hand", "Week 2: same method, slightly faster clips", "Week 3: shadow live, transcript still visible", "Week 4: shadow live, no transcript, ear only"] },
  { title: "How to Learn From Any Video", intro: "Working a video in five short passes turns 10 minutes of watching into real, lasting English.",
    steps: ["Watch for the gist: subtitles on, in English. Don’t pause.", "Mine the words: pause at new words, a maximum of 5. Note one example sentence each.", "Shadow a slice: pick one 20-second section and shadow it out loud.", "Test your ear: subtitles off, watch that section again.", "Speak and save: say what it was about in 3 sentences. Add your 5 words to Anki."],
    extra: ["Never look up every word: cap it at 5", "Never watch the same pass twice: every pass has one job", "Always end by speaking: input only becomes output when you use it"] },
  { title: "How to Read for Real Progress", intro: "Reading builds vocabulary faster than almost anything, but only if you read the right way.",
    steps: ["Pick a text at your level. B1: graded readers. B2: short real articles. C1: full opinion pieces.", "First read for meaning only. Guess new words from context and keep going.", "Underline 5–8 unknown words, but only look them up after you finish.", "Look up and re-read the paragraphs now that you understand them.", "Summarise out loud in 3 sentences.", "Save the best five to Anki, each with the sentence you found it in."],
    extra: ["A blog on a topic you love: one entry a day", "The Guardian or The Economist for real-world reading", "Graded readers at News in Levels for B1–B2"] },
  { title: "How to Record & Review Your Speaking", intro: "Your phone is your speaking coach. Recording yourself feels strange for the first week, then it becomes your most honest feedback. Do this two or three times a week.",
    steps: ["Set up and choose a topic from the Speaking Topics bank.", "Speak without stopping for 1–3 minutes. Don’t stop to fix mistakes.", "Listen once for fluency: where did you pause, repeat, or freeze?", "Listen again for accuracy: write down 2 grammar slips and 1 pronunciation slip.", "Fix out loud, three times. Your mouth learns the fix, not just your eyes.", "Compare monthly: re-record the same topic and play both versions."],
    extra: [] },
  { title: "How to Build Vocabulary That Sticks", intro: "Spaced repetition shows you a word right before you’d forget it. Anki does this automatically, and it’s free.",
    steps: ["Install Anki (desktop), AnkiDroid (Android) or use ankiweb.net on iPhone. Create a deck called “English.”", "Only add words you meet in your real reading, videos and lessons.", "Front: the word plus a gap sentence. Back: simple meaning, one example, one collocation, the stressed syllable.", "Review your due cards every day, saying each word aloud in a sentence.", "Add only 5–10 new cards a day.", "Delete cards you know cold every week."],
    extra: [] },
  { title: "How to Use Your AI Tutor", intro: "A free AI is a patient tutor available any hour, but it only helps if you run it the right way.",
    steps: ["Open any free AI: ChatGPT or Gemini.", "Tell it who you are: “I am a B2 learner, correct me and push my vocabulary higher.”", "Paste a prompt from the AI Prompts page, changing the words in [brackets].", "Speak first, then type. The goal is your mouth, not your keyboard.", "Always ask why, so you learn the rule, not just copy the fix.", "Ask for a natural version: “How would a native say this more naturally?”", "Turn every correction into a flashcard.", "End with: “Give me 3 sentences to practise tomorrow.”"],
    extra: [] },
  { title: "How to Practise Speaking With Sesame AI", intro: "Sesame AI is a free voice partner you talk to out loud, in real time. For a learner who feels shy with real people, it’s the safest place to find your voice.",
    steps: ["Go to app.sesame.com and allow the microphone.", "Pick a voice and press call.", "Set the rules: “I am learning English. Please talk with me naturally, speak a little slowly, and gently correct my biggest mistakes.”", "Pick a topic from the Speaking Topics bank and let the conversation flow.", "Push yourself: ask it to disagree with you or roleplay a job interview.", "Before you hang up, ask for your 3 biggest mistakes and better versions."],
    extra: [] }
];

/* ---------- PRONUNCIATION FOR ARABIC SPEAKERS ----------
   pairs: words students can hear and compare. */
const PRONUNCIATION = [
  { title: "P vs B", text: "There is no P in Arabic. Feel the puff of air on P.", pairs: [["pat","bat"],["pin","bin"],["cap","cab"],["pea","bee"],["pull","bull"]] },
  { title: "V vs F", text: "V is voiced, F is not. Touch teeth to lip and turn your voice on for V.", pairs: [["van","fan"],["vine","fine"],["very","ferry"],["vast","fast"],["view","few"]] },
  { title: "TH (think / this)", text: "Tongue lightly between the teeth. Don’t turn it into S or Z.", pairs: [["think","sink"],["three","tree"],["then","zen"],["thank","sank"],["mouth","mouse"]] },
  { title: "Short i vs long ee", text: "Short i is quick and relaxed; ee is long and tense.", pairs: [["ship","sheep"],["bit","beat"],["live","leave"],["fill","feel"],["sit","seat"]] },
  { title: "The Schwa", text: "The lazy “uh” in unstressed syllables: banana, about, problem. English rhythm lives here.", pairs: [] , words: ["banana","about","problem","teacher","support"] },
  { title: "Consonant Clusters", text: "Don’t add a vowel inside: street, not is-treet; spring, not is-pring.", pairs: [], words: ["street","spring","strong","school","splash"] },
  { title: "Word Stress", text: "English stresses one syllable hard: PHOtograph, phoTOgrapher.", pairs: [], words: ["photograph","photographer","photographic","economy","economic"] },
  { title: "Linking", text: "Real speech links words: “an apple” sounds like “a-napple.” Copy this from shadowing.", pairs: [], words: ["an apple","pick it up","turn it off","not at all","an hour"] }
];

/* ---------- AI PROMPTS ----------
   Words in [square brackets] become boxes the learner can fill in. */
const PROMPTS = [
  { group: "Grammar & Vocabulary", items: [
    ["Fix My Grammar & Teach Me", "You are my English tutor. I will send sentences. Correct any mistakes, then explain each fix in one simple line. Keep my meaning and my voice. First sentence: [paste your sentence]."],
    ["Make My Sentence Sound Natural", "Rewrite this to sound like a natural English speaker, then show exactly what you changed and why. Give one neutral version and one casual version. My sentence: [paste]."],
    ["Daily Grammar Drill at My Level", "I am a [B1] learner. Give me 5 short exercises on [the present perfect]. Ask one at a time, wait for my answer, correct me, then explain."],
    ["Build Vocabulary I Will Use", "Give me 8 useful [B2]-level words about [work and careers]. For each: the word, a simple meaning, one natural example, and one collocation. Then quiz me on 3."],
    ["Learn One Word Deeply", "Teach me the word [reluctant] the way a native uses it. Show 3 examples, 2 collocations, the opposite, and one common learner mistake. Then ask me to use it in my own sentence."]
  ]},
  { group: "Fluency & Speaking", items: [
    ["Roleplay a Real Situation", "Let’s roleplay. You are a [barista in a busy café] and I am a customer. Speak naturally. Afterward, list 3 phrases I could have said more naturally, and 1 grammar fix."],
    ["Be My Speaking Coach", "Ask me one open question about [my weekend]. I will answer. Then give feedback in this order: what was good, one grammar fix, one more natural phrasing, and a follow-up question."],
    ["Push Me One Level Up", "I am a [B2] learner aiming for C1. Discuss [technology and privacy] with me using natural C1 vocabulary. When I use a simple word, suggest a stronger one."],
    ["Fluency Warm-Up: Think Fast", "Give me a random everyday topic. I have 60 seconds to speak (I’ll type what I said). Tell me if I hesitated, repeated words, or could connect ideas better."],
    ["Stop Me Sounding Translated", "I sometimes translate from [Arabic] and it sounds off. I’ll send sentences I built in my head. Tell me which ones sound translated, and give the natural English version."]
  ]},
  { group: "Writing, Listening & Review", items: [
    ["Get Feedback on My Writing", "Here is a short text I wrote. Give me: my approximate CEFR level, 3 things I did well, and 3 improvements with examples. My text: [paste]."],
    ["Explain Fast Speech I Missed", "I heard this phrase and couldn’t understand it: [paste]. Explain what it means, why it sounds different from the spelling, and give 2 similar examples."],
    ["Turn Mistakes Into Flashcards", "Here are 5 mistakes I made this week: [paste]. For each, give the correction, a one-line rule, and a fresh example sentence for Anki."],
    ["Weekly Review Quiz", "Quiz me on the words and grammar I studied this week: [paste list]. Ask 8 mixed questions one at a time, score me at the end, and tell me what to review most."],
    ["Write It the Professional Way", "I need to write [an email asking my manager for a day off]. First ask me 2 questions, then write a clear, polite version, then a more formal version."]
  ]},
  { group: "More Speaking Practice", items: [
    ["Everyday Situation Generator", "Give me a random real-life situation (airport check-in, pharmacy, returning a product). You play the other person, I play me. Afterward give me 3 more natural phrases and 1 fix."],
    ["The 3-2-1 Fluency Drill", "Give me one topic. I’ll speak about it for 3 minutes, then 2 minutes, then 1 minute, each time tighter and smoother. Give one short tip after each round."],
    ["Debate Me Politely", "Take the opposite side of my opinion on [social media]. Argue back so I must defend my view, and teach me two natural phrases for agreeing/disagreeing."],
    ["Describe and Guess", "I’ll describe an object, job, or place without naming it. You guess what it is, then we swap roles. Great for explaining things when you don’t know the exact word."],
    ["Job Interview Simulator", "Act as an interviewer for [a customer service role]. Ask me 5 common questions, one at a time. Afterward, give feedback and stronger phrases I could have used."],
    ["Tell Me a Story, Then Quiz Me", "Tell me a short, simple story at my [B1] level. Ask me 5 questions about it, then let me retell it in my own words. Correct my retelling gently."]
  ]},
  { group: "Writing Mastery", items: [
    ["The Redraft Loop", "Here is my paragraph. Don’t rewrite it for me. Point out 3 things I could improve, then let me try again. Repeat until it’s strong. My paragraph: [paste]."],
    ["Email in the Right Tone", "Help me write [an email to a client who is unhappy]. Ask me 2 questions first, then give a polite version and a more formal version, and explain the difference."],
    ["Essay Structure Coach", "I’m writing a [B2] opinion essay on [remote work]. Give me a clear 4-paragraph structure, useful linking phrases, and 5 strong words. Don’t write the essay for me."],
    ["Upgrade My Basic Words", "Here is my text. Find every basic word and suggest a stronger, natural one that keeps my meaning. Mark each change so I can learn the upgrade. [paste]."],
    ["Name My Grammar Mistakes", "Correct this text, and for each fix, name the grammar point in two or three words (e.g. article, verb tense, preposition) so I know exactly what to study."],
    ["Sound Human, Not Robotic", "Rewrite this to sound warm and natural, not stiff. Then tell me the 3 habits that made mine sound stiff, so I can avoid them next time. [paste]."]
  ]}
];

/* ---------- FREE TOOLKIT ---------- */
const TOOLKIT = [
  { group: "Grammar & Lessons", items: [
    ["Test-English", "https://test-english.com", "A1–C1 quizzes"],
    ["Perfect English Grammar", "https://www.perfect-english-grammar.com", "Clear rules & drills"],
    ["British Council LearnEnglish", "https://learnenglish.britishcouncil.org", "Full free courses"],
    ["BBC Learning English", "https://www.bbc.co.uk/learningenglish", "Daily lessons"] ]},
  { group: "Listening & Reading", items: [
    ["News in Levels", "https://www.newsinlevels.com", "One story, 3 levels"],
    ["Breaking News English", "https://breakingnewsenglish.com", "One story, 7 levels"],
    ["VOA Learning English", "https://learningenglish.voanews.com", "Slow, clear news"],
    ["Randall’s ESL Lab", "https://www.esl-lab.com", "Graded listening quizzes"],
    ["ELLLO", "https://elllo.org", "Real-conversation audio"] ]},
  { group: "Writing, Pronunciation & Words", items: [
    ["Write & Improve (Cambridge)", "https://writeandimprove.com", "Instant writing feedback"],
    ["YouGlish", "https://youglish.com", "Hear real usage"],
    ["Cambridge Dictionary", "https://dictionary.cambridge.org", "Meaning & audio"],
    ["LyricsTraining", "https://lyricstraining.com", "Fill gaps in songs"] ]},
  { group: "Apps to Install", items: [
    ["Anki / AnkiDroid", "https://apps.ankiweb.net", "Spaced-repetition cards"],
    ["ELSA Speak", "https://elsaspeak.com", "AI pronunciation feedback"],
    ["Speechling", "https://speechling.com", "Free speaking feedback"],
    ["HelloTalk / Tandem", "https://www.hellotalk.com", "Chat with natives"] ]},
  { group: "AI Tutors & Voice Practice", items: [
    ["ChatGPT", "https://chatgpt.com", "Text tutor, drills, roleplay"],
    ["Gemini", "https://gemini.google.com", "Text tutor, drills, roleplay"],
    ["Sesame AI", "https://app.sesame.com", "Real-time voice partner"] ]}
];

const VIDEO_LIBRARY = [
  { group: "Pronunciation & Natural English", items: [["Rachel’s English", "the gold standard for American sounds and rhythm"], ["Hadar Shemesh", "speak clearly and confidently as a non-native"], ["Speak English With Vanessa", "friendly, everyday American English"], ["mmmEnglish", "clear speaking and pronunciation"]] },
  { group: "Grammar & Clear Lessons", items: [["BBC Learning English", "short, clean lessons"], ["English with Lucy", "well-organised grammar & pronunciation"], ["engVid", "many teachers, one place, any topic"]] },
  { group: "Fluency & Real Listening", items: [["Learn English With TV Series", "real scenes broken down"], ["RealLife English", "connected speech & confidence"], ["To Fluency", "habits to speak without translating"], ["Bob the Canadian", "calm, clear real-life lessons"], ["TED-Ed", "short, fascinating lessons"]] }
];

/* ---------- SHADOWING CLIPS ----------
   Short starter clips from VOA Learning English “Let’s Learn English”
   (credit: learningenglish.voanews.com). Add your own: put an .mp3 in
   the clips folder and add a line here. */
const CLIPS = [
  ["clips/1.mp3", "Lesson 1: Welcome! (part 1)", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html"],
  ["clips/2.mp3", "Lesson 1: Welcome! (part 2)", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html"],
  ["clips/3.mp3", "Lesson 2: Hello!", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-2-hello/3113733.html"],
  ["clips/4.mp3", "Lesson 4", "https://learningenglish.voanews.com/amp/lets-learn-english-lesson-4/3168920.html"],
  ["clips/5.mp3", "Lesson 5: Where Are You?", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-5-where-are-you/3168971.html"],
  ["clips/6.mp3", "Lesson 6: Where Is the Gym?", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-6-where-is-the-gym/3225958.html"],
  ["clips/7.mp3", "Lesson 7: What Are You Doing?", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-7-what-are-you-doing/3240468.html"],
  ["clips/8.mp3", "Lesson 8: Are You Busy?", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-8-are-you-busy/3253185.html"],
  ["clips/9.mp3", "Lesson 9: Is It Cold?", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-9-is-it-cold/3261789.html"],
  ["clips/10.mp3", "Lesson 10 (part 1)", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-10/3285228.html"],
  ["clips/11.mp3", "Lesson 10 (part 2)", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-10/3285228.html"],
  ["clips/12.mp3", "Lesson 12: Meet My Family", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-12-meet-my-family/3301733.html"],
  ["clips/13.mp3", "Lesson 13: Happy Birthday, William Shakespeare", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-13-happy-birthday-william-shakespeare/3312239.html"],
  ["clips/14.mp3", "Lesson 14: How About This?", "https://learningenglish.voanews.com/amp/lets-learn-english-lesson-14-how-about-this/3323771.html"],
  ["clips/15.mp3", "Lesson 15: I Love People-Watching", "https://learningenglish.voanews.com/a/lets-learn-english-lesson-15-i-love-people-watching/3343720.html"]
];
