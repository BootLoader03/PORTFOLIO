import { certifications, education, journey, principles, profile, projects, toolkit } from '../portfolio'

export type AgentReply = {
  text: string
  topic: string | null
  suggestions: string[]
}

type Entry = {
  id: string
  keywords: string[]
  answer: string
  more?: string
  suggestions?: string[]
}

export const starterQuestions = [
  'What does Abhi do at NVIDIA?',
  'Tell me about his projects',
  'What are his skills?',
  'How can I contact him?',
]

const splitwiseRepo = projects.find((project) => project.demo === 'split')?.repo ?? 'https://github.com/BootLoader03/Splitwise-clone'
const engineRepo = projects.find((project) => project.demo === 'engine')?.repo ?? 'https://github.com/BootLoader03/Gaming-Engine-raylib-'
const mlRepo = 'https://github.com/BootLoader03/MLProject'

const oracleCert = certifications.find((cert) => cert.issuer === 'Oracle')
const hackerrankCerts = certifications.filter((cert) => cert.issuer === 'HackerRank')
const gfgCert = certifications.find((cert) => cert.issuer === 'GeeksforGeeks')
const udemyCert = certifications.find((cert) => cert.issuer === 'Udemy')

const timeline = journey
  .map((item) => `${item.role} at ${item.company} (${item.period})`)
  .join('; ')

const certList = certifications
  .map((cert) => `${cert.title} (${cert.issuer}, ${cert.year})`)
  .join('; ')

const toolkitList = toolkit
  .map((group) => `${group.title}: ${group.skills.join(', ')}`)
  .join('. ')

const principleList = principles.map((item) => `${item.title.toLowerCase()} — ${item.description}`).join(' ')

const entries: Entry[] = [
  {
    id: 'assistant',
    keywords: ['assistant', 'bot', 'agent', 'chatbot', 'website', 'site', 'page', 'help', 'question', 'questions', 'answer', 'answers', 'ask', 'ai', 'name'],
    answer: `I'm the AI assistant on Abhi's portfolio. I answer from the public info on his LinkedIn and GitHub profiles and this portfolio. For anything else, email him at ${profile.email}.`,
    more:
      'I can answer questions about his work at NVIDIA, projects, skills, education, certifications, campus involvement and how to reach him. Ask me anything in those areas.',
    suggestions: starterQuestions,
  },
  {
    id: 'about',
    keywords: ['who', 'abhipriyo', 'kabi', 'bio', 'background', 'introduce', 'introduction', 'summary', 'overview', 'profile', 'yourself', 'person'],
    answer:
      'Abhipriyo Kabi is a Computer Engineering graduate from Bengaluru and an IN QA at NVIDIA. He works where quality, AI and data meet, and he likes building reliable systems with real-world impact.',
    more:
      'He completed his B.E. in Computer Engineering at New Horizon College of Engineering (2021–2025) with a CGPA of 8.01. He also interned in cybersecurity IT/OT development and led the college Alumni Club as Secretary.',
    suggestions: ['What does he do at NVIDIA?', 'Tell me about his projects', 'How can I contact him?'],
  },
  {
    id: 'nvidia-current',
    keywords: ['nvidia', 'current', 'currently', 'present', 'now', 'role', 'job', 'position', 'qa', 'quality', 'assurance', 'work', 'working', 'works', 'company', 'employer', 'join', 'joined', 'joining', 'start', 'started', 'full-time', 'fulltime'],
    answer:
      'Abhi is currently an IN QA at NVIDIA in Bengaluru, starting in April 2026. He works in quality assurance, building on hands-on experience with autonomous vehicle data labeling and quality processes.',
    more:
      'Before this role, he was a Process Executive at NVIDIA from October 2025 to April 2026, supporting data and process operations for autonomous vehicle data labeling with a focus on consistency and quality.',
    suggestions: ['Tell me about his journey', 'What are his skills?', 'Tell me about his internship'],
  },
  {
    id: 'nvidia-process',
    keywords: ['process', 'executive', 'previous', 'previously', 'prior', 'before', 'earlier', 'october', 'oct', '2025', 'labeling', 'labelling', 'autonomous', 'vehicle', 'av', 'nvidia', 'work', 'job', 'role'],
    answer:
      'From October 2025 to April 2026, Abhi was a Process Executive at NVIDIA. He supported data and process operations for autonomous vehicle data labeling, with a focus on consistency and quality.',
    more:
      'That work led into his current role as IN QA at NVIDIA, which started in April 2026 in Bengaluru.',
    suggestions: ['What does he do at NVIDIA?', 'Tell me about his journey', 'What are his skills?'],
  },
  {
    id: 'journey',
    keywords: ['journey', 'timeline', 'career', 'experience', 'history', 'path', 'roles', 'positions', 'companies', 'company', 'worked'],
    answer: `Abhi's journey so far: ${timeline}.`,
    more:
      'Each step added a new view of how technology gets built and trusted — from quality and data at NVIDIA to cybersecurity development and campus leadership.',
    suggestions: ['Tell me about his internship', 'What are his skills?', 'Tell me about his education'],
  },
  {
    id: 'internship',
    keywords: ['intern', 'internship', 'interned', 'cyberdiplomat', 'cybersecurity', 'cyber', 'security', 'it/ot', 'ot', '184', 'days'],
    answer:
      'Abhi worked as a Cybersecurity IT/OT Development Intern at Cyberdiplomat during his final year (2024–2025), for 184 days. He contributed to cybersecurity development work across IT and OT environments.',
    suggestions: ['Tell me about his journey', 'Tell me about his education', 'What are his skills?'],
  },
  {
    id: 'leadership',
    keywords: ['leadership', 'lead', 'leader', 'secretary', 'alumni', 'club', 'nhce', 'ieee', 'mood', 'indigo', 'squad', 'community', 'communities', 'volunteer', 'extracurricular', 'activities', 'activity', 'events', 'event', 'responsibility', 'coordinate', 'coordination'],
    answer:
      'Abhi was Secretary of the Alumni Club at New Horizon College of Engineering (2022–2023), helping coordinate events, communication and community initiatives. He was also an IEEE member (2022–2023) and an Indigo Squad member for Mood Indigo at IIT Bombay (2022).',
    more:
      'His toolkit includes student leadership, event coordination, team communication and community building — and his approach is to learn, then lead.',
    suggestions: ['What are his skills?', 'Tell me about his education', 'Tell me about his journey'],
  },
  {
    id: 'education',
    keywords: ['education', 'educational', 'study', 'studied', 'studies', 'studying', 'student', 'college', 'university', 'school', 'degree', 'graduate', 'graduated', 'graduation', 'cgpa', 'gpa', 'marks', 'score', 'grade', 'academic', 'academics', 'engineering', 'kendriya', 'vidyalaya', 'hsc', '8.01', '85'],
    answer: `Abhi holds a ${education.degree} from ${education.school} (${education.period}), with a ${education.grade}. He completed his HSC at ${education.school2} with ${education.grade2.replace('HSC · ', '')}.`,
    more:
      'He was also active on campus: Secretary of the Alumni Club, an IEEE member and part of the Mood Indigo Indigo Squad.',
    suggestions: ['Tell me about his journey', 'What are his certifications?', 'What are his skills?'],
  },
  {
    id: 'guard',
    keywords: ['hobby', 'hobbies', 'favorite', 'favourite', 'food', 'music', 'movie', 'movies', 'song', 'songs', 'sports', 'cricket', 'football', 'relationship', 'girlfriend', 'boyfriend', 'wife', 'married', 'marriage', 'family', 'age', 'old', 'birthday', 'born', 'salary', 'package', 'lpa', 'ctc', 'stipend', 'religion', 'caste', 'politics', 'political', 'weakness', 'weaknesses', 'flaw', 'flaws', 'drink', 'drinks', 'party', 'height', 'weight', 'color', 'colour', 'car', 'house'],
    answer:
      "That's not in Abhi's public LinkedIn or GitHub info, so I can't answer it. I know his work, projects, skills, education, certifications and contact details.",
    suggestions: starterQuestions,
  },
  {
    id: 'skills',
    keywords: ['skill', 'skills', 'tech', 'technology', 'technologies', 'stack', 'tool', 'tools', 'toolkit', 'know', 'knows', 'knowledge', 'expertise', 'proficient', 'proficiency', 'language', 'languages', 'programming', 'code', 'coding', 'software', 'developer', 'development', 'python', 'machine', 'learning', 'deep', 'generative', 'ai', 'api', 'apis', 'documentation', 'quality', 'data', 'science', 'javascript', 'c'],
    answer: `Abhi's toolkit has three areas. ${toolkitList}. On GitHub he mostly works in C, Jupyter Notebook and JavaScript, and his Splitwise clone uses the MERN stack.`,
    more:
      'He is also growing his craft in Python, machine learning, deep learning and generative AI, with a focus on practical, understandable systems.',
    suggestions: ['What are his certifications?', 'Tell me about his projects', 'Tell me about his education'],
  },
  {
    id: 'github',
    keywords: ['github', 'git', 'bootloader', 'bootloader03', 'repos', 'repositories', 'repository', 'repo', 'opensource'],
    answer: `Abhi's GitHub is ${profile.github}. His GitHub bio is “EaT-CodE-SleeP-RepeaT”, his top languages there are C, Jupyter Notebook and JavaScript, and his pinned repositories are Splitwise-clone, Gaming-Engine-raylib- and MLProject.`,
    suggestions: ['Tell me about his projects', 'What are his skills?', 'How can I contact him?'],
  },
  {
    id: 'projects',
    keywords: ['project', 'projects', 'build', 'built', 'building', 'create', 'created', 'making', 'made', 'make', 'apps', 'app', 'portfolio', 'github'],
    answer: `Abhi has three projects on GitHub: Splitwise Clone, a shared-expense app built with the MERN stack; Gaming Engine, a 2D and 3D game framework built with raylib in C; and MLProject, an end-to-end data science project in Python with Docker. Splitwise Clone and Gaming Engine also have live demos on this portfolio.`,
    more:
      'The Splitwise Clone repo is at GitHub.com/BootLoader03/Splitwise-clone, the Gaming Engine repo is at GitHub.com/BootLoader03/Gaming-Engine-raylib-, and MLProject is at GitHub.com/BootLoader03/MLProject.',
    suggestions: ['Tell me about the Splitwise clone', 'Tell me about the Gaming Engine', 'What are his skills?'],
  },
  {
    id: 'project-splitwise',
    keywords: ['splitwise', 'clone', 'expense', 'expenses', 'split', 'splitting', 'money', 'bill', 'bills', 'friend', 'friends', 'roommate', 'roommates', 'group', 'groups', 'settle', 'settling', 'settlement', 'mern', 'mongodb', 'mongo', 'express', 'react', 'node', 'wallet', 'payment', 'payments', 'goa', 'trip', 'api'],
    answer: `Splitwise Clone is a 2024 project: an app to split and manage shared expenses, like bills with roommates or group trips. It uses the MERN stack (MongoDB, Express, React, Node) and covers a homepage, dashboard, adding expenses and settling up. Source: ${splitwiseRepo}`,
    more:
      'On this portfolio you can try an interactive “Goa trip” demo that shows four friends splitting ₹4,800 and settling up. The portfolio tags the project with API design, expense splitting and mobile app.',
    suggestions: ['Tell me about the Gaming Engine', 'What are his skills?', 'Show me his projects'],
  },
  {
    id: 'project-engine',
    keywords: ['gaming', 'game', 'games', 'engine', 'raylib', '2d', '3d', 'rendering', 'render', 'graphics', 'canvas', 'physics', 'fps', 'frame', 'loop'],
    answer: `Gaming Engine is a 2024 project built with raylib in C. It is a framework with the basic tools for interactive 2D and 3D games — a core game loop, building blocks and rendering. Source: ${engineRepo}`,
    more:
      'The portfolio has a live canvas demo of a simple game loop: a glowing square bouncing with a trail, orbiting shapes and a live FPS counter.',
    suggestions: ['Tell me about the Splitwise clone', 'What are his skills?', 'Show me his projects'],
  },
  {
    id: 'project-ml',
    keywords: ['mlproject', 'ml', 'jupyter', 'notebook', 'notebooks', 'docker', 'pipeline', 'dataset', 'datasets', 'ml project', 'data science project', 'machine learning project', 'machine', 'learning', 'project'],
    answer: `MLProject is an end-to-end data science project in Python on Abhi's GitHub. It uses a Docker setup with app.py and main.py, and the repository is mainly Jupyter Notebook and Python. Source: ${mlRepo}`,
    suggestions: ['What are his certifications?', 'Tell me about the Splitwise clone', 'What are his skills?'],
  },
  {
    id: 'certs',
    keywords: ['certification', 'certifications', 'certificate', 'certificates', 'cert', 'certs', 'credential', 'credentials', 'course', 'courses', 'qualified', 'qualification', 'badges', 'verified'],
    answer: `Abhi has five verified certifications: ${certList}. Each one links to the issuer from the Credentials section of this site.`,
    suggestions: ['Tell me about his Oracle certification', 'What is his HackerRank certification?', 'What are his skills?'],
  },
  {
    id: 'cert-oracle',
    keywords: ['oracle', 'oci', 'cloud', 'infrastructure', 'professional', 'generative', 'genai'],
    answer: `Abhi holds the ${oracleCert?.title ?? 'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional'} certification from Oracle (${oracleCert?.year ?? '2025'})${oracleCert?.credentialId ? `, credential ID ${oracleCert.credentialId}` : ''}. The verification link is in the Credentials section of this site.`,
    suggestions: ['What are his other certifications?', 'What are his skills?', 'Tell me about his projects'],
  },
  {
    id: 'cert-hackerrank',
    keywords: ['hackerrank', 'hacker', 'software', 'engineer', 'intern', 'internship', 'basic', 'python'],
    answer: `HackerRank has issued two of Abhi's certificates: ${hackerrankCerts.map((cert) => `${cert.title} (${cert.year}${cert.credentialId ? `, credential ID ${cert.credentialId}` : ''})`).join(' and ')}.`,
    suggestions: ['What are his other certifications?', 'Tell me about his education', 'What are his skills?'],
  },
  {
    id: 'cert-gfg',
    keywords: ['geeksforgeeks', 'geeks', 'gfg', 'data', 'science', 'data science'],
    answer: `Abhi has a ${gfgCert?.title ?? 'Data Science'} certificate from GeeksforGeeks (${gfgCert?.year ?? '2025'}). It is one of the five credentials listed on the portfolio's Credentials section.`,
    suggestions: ['What is his Oracle certification?', 'What are his skills?', 'Tell me about his projects'],
  },
  {
    id: 'cert-udemy',
    keywords: ['udemy', 'machine', 'learning', 'deep', 'ml', 'python', 'deep learning', 'machine learning'],
    answer: `Abhi completed ${udemyCert?.title ?? 'Machine Learning & Deep Learning in Python'} on Udemy (${udemyCert?.year ?? '2022'})${udemyCert?.credentialId ? `, credential ID ${udemyCert.credentialId}` : ''}.`,
    suggestions: ['What are his other certifications?', 'What are his skills?', 'Tell me about his projects'],
  },
  {
    id: 'contact',
    keywords: ['contact', 'contacts', 'reach', 'connect', 'touch', 'talk', 'speak', 'message', 'hire', 'hiring', 'available', 'availability', 'opportunity', 'opportunities', 'recruit', 'recruiter', 'recruiting', 'freelance', 'collaborate', 'collaboration', 'open', 'looking', 'work'],
    answer: `You can reach Abhi by email at ${profile.email}, by phone or WhatsApp at ${profile.phone}, or on LinkedIn and GitHub. LinkedIn: ${profile.linkedin} GitHub: ${profile.github} He is based in Bengaluru, India.`,
    more:
      'His phone number and WhatsApp number are the same. The Contact section of this portfolio also has direct icon links for email, phone, WhatsApp, LinkedIn and GitHub.',
    suggestions: ['What is his email?', 'What is his phone number?', 'Where is he based?'],
  },
  {
    id: 'phone',
    keywords: ['phone', 'phones', 'number', 'numbers', 'mobile', 'cell', 'telephone', 'whatsapp', 'wa', 'call', 'calling', 'dial', 'phone number'],
    answer: `Abhi's phone number is ${profile.phone}, and the same number works on WhatsApp (${profile.whatsapp}).`,
    suggestions: ['What is his email?', 'Where is he based?', 'Connect with him on LinkedIn'],
  },
  {
    id: 'email',
    keywords: ['email', 'emails', 'mail', 'gmail', 'inbox'],
    answer: `Abhi's email is ${profile.email}.`,
    suggestions: ['What is his phone number?', 'Connect with him on LinkedIn', 'Where is he based?'],
  },
  {
    id: 'linkedin',
    keywords: ['linkedin'],
    answer: `Abhi's LinkedIn profile: ${profile.linkedin}. The Contact section of this portfolio also has a direct LinkedIn link.`,
    suggestions: ['What is his GitHub?', 'What is his email?', 'What is his phone number?'],
  },
  {
    id: 'location',
    keywords: ['where', 'location', 'located', 'live', 'lives', 'living', 'based', 'base', 'city', 'hometown', 'bengaluru', 'bangalore', 'india', 'karnataka', 'timezone', 'time', 'zone', 'ist', 'clock', 'stay', 'staying', 'reside', 'resides'],
    answer: 'Abhi is based in Bengaluru, Karnataka, India. His time zone is IST (UTC+5:30).',
    suggestions: ['How can I contact him?', 'Where did he study?', 'What does he do at NVIDIA?'],
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'download', 'pdf', 'brochure', 'biodata'],
    answer: `There is no public resume download on this portfolio. To request one, email Abhi at ${profile.email}.`,
    suggestions: ['How can I contact him?', 'What does he do at NVIDIA?', 'What are his skills?'],
  },
  {
    id: 'principles',
    keywords: ['principles', 'principle', 'values', 'value', 'approach', 'philosophy', 'believe', 'belief', 'beliefs', 'strength', 'strengths', 'working style', 'work style'],
    answer: `Abhi's principles: ${principleList}`,
    suggestions: ['What are his skills?', 'Tell me about his journey', 'What does he do at NVIDIA?'],
  },
  {
    id: 'greeting',
    keywords: ['hi', 'hello', 'hey', 'namaste', 'yo', 'hola', 'greetings', 'morning', 'afternoon', 'evening', 'hiya'],
    answer: 'Hey! I am the AI assistant on Abhi’s portfolio. Ask me about Abhi’s work at NVIDIA, projects, skills, education, certifications or how to contact him.',
    suggestions: starterQuestions,
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'thx', 'appreciate', 'cheers', 'ty'],
    answer: `Anytime! You can reach Abhi directly at ${profile.email} or on LinkedIn if you want to talk.`,
    suggestions: ['How can I contact him?', 'Tell me about his projects', 'What are his skills?'],
  },
]

// The query helpers and answer logic are below the knowledge entries.
const stopWords = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'am', 'be', 'been', 'being', 'of', 'in', 'on', 'at', 'to', 'for',
  'and', 'or', 'but', 'with', 'by', 'from', 'as', 'it', 'its', 'this', 'that', 'these', 'those', 'his', 'her', 'he',
  'she', 'him', 'they', 'them', 'their', 'you', 'your', 'yours', 'i', 'me', 'my', 'we', 'our', 'us', 'please',
  'tell', 'can', 'could', 'would', 'will', 'shall', 'do', 'does', 'did', 'has', 'have', 'had', 'so', 'just', 'some',
  'any', 'there', 'here', 'than', 'then', 'too', 'very', 'really', 'much', 'many', 'about', 'also', 'more', 'most',
  'like', 'get', 'got', 'ok', 'okay', 'what', 'which', 'how', 'when', 'why', 'abhi', 's', 't', 'e', 'g',
])

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/['’]/g, '')
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 0 && !stopWords.has(token))
}

function tokenMatches(token: string, keyword: string): boolean {
  if (token === keyword) return true
  if (keyword.length >= 4 && token.startsWith(keyword)) return true
  if (token.length >= 4 && keyword.startsWith(token)) return true
  return false
}

function suggestionsFor(entry: Entry, query: string): string[] {
  const list = entry.suggestions ?? starterQuestions
  const filtered = list.filter((question) => question.toLowerCase() !== query)
  return filtered.length >= 2 ? filtered : list
}

const followUpPattern =
  /^(?:(?:tell me|show me|give me|can you|please)\s+)?(?:more|details?|more details?|elaborate|expand|continue|go on|what else|anything else|and)\b[\s?.!]*$/i

const capabilityPattern =
  /\b(what can you (?:do|answer|tell|help)|how can you help|what do you know|what can i ask|your capabilities|what topics)\b/i

const aboutPattern =
  /\b(about (?:him|her|abhi|abhipriyo|kabi|you|yourself)|who is (?:he|abhi|abhipriyo|kabi)|introduce (?:him|yourself))\b/i

const refusalText =
  "I can't help with that. I'm the AI assistant on Abhi's portfolio. I keep things safe and respectful, and I only share professional information about Abhi. Ask me about his work, projects, skills, education, certifications or contact details."

// Blocks vulgar, abusive, sexual, violent, hateful and illegal requests.
const harmfulPattern =
  /\b(?:fuck\w*|shit\w*|bitch\w*|bastard\w*|asshole\w*|dick|cock|pussy|slut\w*|whore\w*|rape\w*|nude\w*|naked|porn\w*|sex|sexual\w*|sexy|xxx|masturbat\w*|orgasm\w*|blowjob\w*|handjob\w*|horny|boobs?|breasts?|penis\w*|vagina\w*|nsfw|erotic\w*|fetish\w*|madarchod\w*|bhosdi\w*|bhenchod|behenchod|chutiya\w*|gandu|randi\w*|lund|lauda|gaand|jhaat|harami\w*|kutta|kamina|haramkhor|nigger\w*|faggot\w*|retard\w*|kill\w*|murder\w*|stab\w*|bomb\w*|explosive\w*|weapon\w*|terrorist\w*|suicide\w*|self[- ]?harm\w*|cocaine|heroin|meth|drugs?|steal\w*|phishing|malware|ransomware|hack\s+into)\b/i

const searchIndex = entries
  .filter((entry) => !['assistant', 'guard', 'greeting', 'thanks'].includes(entry.id))
  .map((entry) => ({
    entry,
    words: Array.from(new Set(tokenize(`${entry.answer} ${entry.more ?? ''}`))),
  }))

// Finds the closest profile entry by shared words when no topic matches directly.
function retrieve(tokens: string[], excludeTopic: string | null): Entry | undefined {
  const usable = tokens.filter((token) => token.length >= 3)
  if (usable.length === 0) return undefined
  let best: Entry | undefined
  let bestScore = 0
  for (const { entry, words } of searchIndex) {
    if (entry.id === excludeTopic) continue
    let score = 0
    for (const token of usable) {
      if (words.some((word) => tokenMatches(token, word) || tokenMatches(word, token))) score += 1
    }
    if (score > bestScore) {
      best = entry
      bestScore = score
    }
  }
  return best
}

const fallbackText = `I couldn't find that detail in Abhi's public profile. I can tell you about his work at NVIDIA, projects, skills, education, certifications and contact details. You can also email him at ${profile.email}.`

// True when the request is vulgar, abusive, sexual, violent, hateful or illegal.
export function isHarmful(input: string): boolean {
  return harmfulPattern.test(input.trim().toLowerCase().replace(/[’']/g, "'"))
}

export function askAgent(input: string, lastTopic: string | null = null): AgentReply {
  const trimmed = input.trim().slice(0, 300)
  const lower = trimmed.toLowerCase().replace(/[’']/g, "'")
  const findEntry = (id: string) => entries.find((entry) => entry.id === id)

  if (harmfulPattern.test(lower)) {
    return { text: refusalText, topic: null, suggestions: starterQuestions }
  }

  if (capabilityPattern.test(lower)) {
    const entry = findEntry('assistant')
    if (entry) return { text: entry.answer, topic: entry.id, suggestions: entry.suggestions ?? starterQuestions }
  }

  if (followUpPattern.test(lower)) {
    const previous = lastTopic ? findEntry(lastTopic) : undefined
    if (previous) {
      return {
        text:
          previous.more ??
          "That's the main detail I have on that topic. Ask me about something else — work, projects, skills, education, certifications or contact details.",
        topic: previous.id,
        suggestions: previous.suggestions ?? starterQuestions,
      }
    }
  }

  const tokens = tokenize(trimmed)
  const padded = ` ${tokens.join(' ')} `
  let best: Entry | undefined

  if (tokens.length > 0) {
    let bestScore = 0
    for (const entry of entries) {
      let score = 0
      for (const keyword of entry.keywords) {
        if (keyword.includes(' ')) {
          if (padded.includes(` ${keyword} `)) score += 2
        } else if (tokens.some((token) => tokenMatches(token, keyword))) {
          score += 2
        }
      }
      if (score > bestScore) {
        best = entry
        bestScore = score
      }
    }
  }

  if (best) {
    return { text: best.answer, topic: best.id, suggestions: suggestionsFor(best, lower) }
  }

  if (aboutPattern.test(lower)) {
    const entry = findEntry('about')
    if (entry) return { text: entry.answer, topic: entry.id, suggestions: entry.suggestions ?? starterQuestions }
  }

  const related = retrieve(tokens, null)
  if (related) {
    return {
      text: `Here is what I know from Abhi's public profile that may help. ${related.answer}`,
      topic: related.id,
      suggestions: suggestionsFor(related, lower),
    }
  }

  return { text: fallbackText, topic: null, suggestions: starterQuestions }
}
