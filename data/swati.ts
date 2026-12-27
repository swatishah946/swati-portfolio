// Single source of truth for the portfolio. Every fact here comes from
// Swati's resume or her project READMEs — edit this file to update the site.

export type Project = {
  id: string;
  name: string;
  /** One line: what it is. */
  tagline: string;
  status: "Live" | "Open source" | "Team project";
  period?: string;
  /** Who it's for. */
  audience: string;
  /** Two sentences at most. */
  summary: string;
  /** How a request moves through the system, as short labels. */
  flow: string[];
  highlights: string[];
  proof?: { value: string; label: string }[];
  credit?: string;
  stack: string[];
  links: { live?: string; github?: string };
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  /** The project built during this role, linked to its entry in Selected work. */
  project: { name: string; id: string; live?: string };
  points: string[];
  stack: string[];
};

export const profile = {
  name: "Swati Shah",
  firstName: "Swati",
  role: "Full-stack and AI developer",
  location: "Kota, Rajasthan",
  availability: "Open to full-stack, AI and ML roles",
  intro:
    "I’m a full-stack and AI developer in my final year of computer science at IIIT Kota. I build web applications, LLM-powered products and machine learning models, and take them all the way to deployment.",
 about: [
  "I’m a final-year Computer Science student at IIIT Kota. I work across full-stack development, generative AI and machine learning, from the interface and APIs to the background jobs and the model behind them.",
  "I’m drawn to practical problems and thoughtful engineering. I like understanding how people work, then creating software that makes everyday tasks simpler and more reliable.",
],
  facts: [
    { label: "Based in", value: "Kota, Rajasthan" },
    { label: "Studying", value: "B.Tech CSE, IIIT Kota" },
    { label: "Interested in", value: "Full-stack, GenAI and ML" },
    { label: "Looking for", value: "Full-stack, AI and ML roles" },
  ],
  email: "swati.shah034306@gmail.com",
  resume: "/Swati_Shah_Resume.pdf",
  social: {
    github: "https://github.com/swatishah946",
    linkedin: "https://linkedin.com/in/swati-shah-544977286",
    leetcode: "https://leetcode.com/u/shahswati946/",
    codeforces: "https://codeforces.com/profile/swatishah_321",
    codechef: "https://www.codechef.com/users/shahswati946",
    codolio: "https://codolio.com/profile/shahswati946",
  },
};

export const experience: Experience[] = [
  {
    company: "Moonstack Private Limited",
    role: "Full Stack Developer Intern",
    period: "May – Jun 2026",
    project: { name: "VedaAI", id: "vedaai", live: "https://veda-ai-ai-asssessment-creator.vercel.app/" },
    points: [
      "Built VedaAI, an AI platform that uses Gemini to create exam papers from teachers’ PDF notes, with Next.js and Node.js.",
      "Moved slow Gemini generation jobs to a BullMQ worker so the API responds instantly, with Socket.IO telling teachers when a paper is ready.",
      "Added question review, PDF export and Redis caching that serves saved assignments in under 20 ms.",
    ],
    stack: ["Next.js", "Node.js", "Gemini API", "BullMQ", "Socket.IO", "Redis"],
  },
];

export const projects: Project[] = [
  {
    id: "baysync",
    name: "BaySync",
    tagline: "Workshop scheduling and recovery for car dealerships",
    status: "Live",
    period: "Nov – Dec 2026",
    audience: "Dealership service managers, technicians, parts counters and customers",
    summary:
      "When a technician takes leave, a part arrives late or a customer doesn’t show up, BaySync finds the affected visits and proposes recovery plans. The service manager sees the effect on each customer before publishing a change.",
    flow: ["Disruption", "FastAPI", "OR-Tools CP-SAT", "Rule validator", "Manager approval", "Redis Streams", "WebSockets"],
    highlights: [
      "The OR-Tools CP-SAT solver allocates technicians and bays, checking skills, certifications, shifts and parts, and generates recovery plans in seconds.",
      "Every plan is checked against safety rules by an independent validator before the manager approves it.",
      "Gemini drafts repair findings from photos and answers questions from live workshop data, with guards that block AI-invented numbers and a rule-based fallback.",
      "A transactional outbox, Redis Streams and WebSockets keep all four role-based apps in sync, so no schedule change is lost.",
    ],
    proof: [
      { value: "46 → 4 min", label: "average pickup delay, simulated" },
      { value: "4", label: "role-based workspaces" },
      { value: "3", label: "recovery strategies" },
    ],
    credit: "Built by team Hersheys (Mragakshi Garg, Advika Tiwari and Swati Shah) for Tekion’s Tek-Qubit: Women of Impact 2026 hackathon.",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "OR-Tools", "Redis", "WebSockets", "Gemini API", "Docker"],
    links: { live: "https://bay-sync.vercel.app/", github: "https://github.com/swatishah946/BaySync" },
  },
  {
    id: "navigat",
    name: "NaviGAT",
    tagline: "Finds a phone indoors, even when Wi-Fi drops",
    status: "Live",
    period: "Dec 2026",
    audience: "Anyone exploring indoor positioning where GPS is weak",
    summary:
      "GPS is weak inside buildings, so NaviGAT estimates a phone’s position from its Wi-Fi, motion and magnetic sensors. In the live demo you can replay a real walk, switch Wi-Fi off and watch how far the estimate drifts.",
    flow: ["Phone sensors", "Time alignment", "Sensor graph", "Graph attention", "ONNX", "FastAPI", "Live map"],
    highlights: [
      "A graph attention network in PyTorch reads 10 seconds of sensor data and reaches 3.24 m mean error on 29 unseen walks, 36% lower than kNN and 21% lower than LightGBM.",
      "Training with simulated sensor failures cut the error after 5 seconds without Wi-Fi from 4.61 m to 3.97 m.",
      "Benchmarked against a GRU, which was slightly more accurate at 3.03 m. Time context and failure training mattered more than the choice of network.",
      "Rebuilt the dataset by time-aligning raw phone logs with position data after finding zeroed Wi-Fi values.",
    ],
    proof: [
      { value: "3.24 m", label: "mean error, unseen walks" },
      { value: "36%", label: "lower error than kNN" },
      { value: "3.97 m", label: "error after 5 s without Wi-Fi" },
    ],
    credit: "Trained on the public IMUWiFine dataset (Nurpeiissov et al., 2022, CC BY 4.0). These results are separate from the NAVIGAT paper accepted at MAI 2026.",
    stack: ["Python", "PyTorch", "LightGBM", "scikit-learn", "ONNX", "FastAPI", "Docker"],
    links: { live: "https://navigat.onrender.com/", github: "https://github.com/swatishah946/NaviGAT" },
  },
  {
    id: "voicekhata",
    name: "VoiceKhata",
    tagline: "WhatsApp voice notes become ledger entries",
    status: "Live",
    period: "May – Jul 2026",
    audience: "Stone merchants, wholesalers and hardware shops",
    summary:
      "A shop owner sends a Hindi or Hinglish voice note on WhatsApp. VoiceKhata turns it into a ledger entry, and the owner confirms before any balance changes.",
    flow: ["WhatsApp", "Webhook", "PostgreSQL", "BullMQ", "Groq Whisper", "Gemini", "Owner confirms"],
    highlights: [
      "Twilio, Groq Whisper and Gemini turn voice notes into PostgreSQL entries, with AI output validated by Zod.",
      "Durable, idempotent webhook pipeline on Express and BullMQ: a replay of 3,000 deliveries produced zero duplicate messages.",
      "Crash-safe: each message is stored before queueing, a sweeper re-queues lost or stalled jobs within 60 s, and row-locked transactions with integer-paise math keep balances exact.",
      "Twilio signature checks, registered-sender access, bcrypt and rate-limited login.",
      "290+ automated tests across the backend, frontend and browser, with backend tests in GitHub Actions CI.",
    ],
    proof: [
      { value: "3,000", label: "deliveries replayed" },
      { value: "0", label: "duplicate messages" },
      { value: "47.6 ms", label: "p95 acknowledgement" },
    ],
    stack: ["Node.js", "TypeScript", "Express.js", "Next.js", "PostgreSQL", "Redis", "BullMQ", "Twilio", "Groq Whisper", "Gemini API", "Zod"],
    links: { live: "https://voice-khata.vercel.app/", github: "https://github.com/swatishah946/VoiceKhata" },
  },
  {
    id: "nowledgehub",
    name: "NowledgeHub",
    tagline: "A study platform with chat-with-your-PDF and live study rooms",
    status: "Live",
    period: "Jan – Feb 2026",
    audience: "Students studying alone or in groups",
    summary:
      "Students upload their PDFs and get answers cited by file and page. A Deep Research mode writes cited reports from the web, and study rooms let groups work together live.",
    flow: ["PDF upload", "Embeddings", "Vector Search", "LangChain.js", "Gemini"],
    highlights: [
      "Multi-user RAG with LangChain.js, Gemini embeddings and MongoDB Atlas Vector Search answers questions from your PDFs, citing the file and page.",
      "Deep Research mode: the Tavily API searches the web and Gemini condenses the top 5 sources into a cited, downloadable Markdown report, with 60 s timeouts and backoff retries on every AI call.",
      "Socket.IO study rooms checked per connection with JWT; bcrypt passwords, email OTP and per-user rate limiting.",
    ],
    stack: ["Node.js", "Express.js", "React.js", "MongoDB", "Vector Search", "LangChain.js", "Gemini API", "Socket.IO", "JWT"],
    links: { live: "https://nowledgehub.vercel.app/", github: "https://github.com/swatishah946/NowledgeHub" },
  },
  {
    id: "vedaai",
    name: "VedaAI",
    tagline: "Exam papers generated from a teacher’s own material",
    status: "Live",
    period: "May – Jun 2026",
    audience: "Teachers preparing assessments",
    summary:
      "A teacher uploads a PDF and sets the subject, questions and marks. VedaAI returns an editable paper that exports as an A4 PDF.",
    flow: ["Next.js", "Express", "BullMQ", "Gemini", "MongoDB", "Socket.IO"],
    highlights: [
      "Generation runs as a BullMQ job: the API replies 202 right away and Socket.IO tells the page when the paper is ready.",
      "Gemini 2.5 Flash returns a typed JSON paper grounded in the uploaded PDF.",
      "A review step lets teachers edit questions and marks before publishing.",
    ],
    proof: [{ value: "<20 ms", label: "cached history loads" }],
    credit: "Built during my Full Stack Developer internship at Moonstack Private Limited.",
    stack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redis", "BullMQ", "Gemini API", "Socket.IO"],
    links: { live: "https://veda-ai-ai-asssessment-creator.vercel.app/", github: "https://github.com/swatishah946/VedaAI-AI-Asssessment-Creator" },
  },
  {
    id: "nexusdesk",
    name: "NexusDesk",
    tagline: "A helpdesk with deadlines, smart routing and an AI copilot",
    status: "Open source",
    period: "Mar – Apr 2026",
    audience: "Support teams: customers, agents and admins",
    summary:
      "Tickets get deadlines by priority, go to the least busy agent with the right skills, and update live for everyone without a refresh.",
    flow: ["React", "nginx", "Django REST", "Redis", "Celery", "Gemini"],
    highlights: [
      "AI suggests a category and priority while the customer types, and drafts agent replies from similar solved tickets.",
      "Fixed an N+1 query pattern: the ticket list went from 303 queries for 51 tickets to 2 per page.",
      "Runs with Docker Compose behind nginx, with httpOnly cookies and origin-checked WebSockets.",
    ],
    proof: [
      { value: "98", label: "automated tests" },
      { value: "97%", label: "backend coverage" },
      { value: "−40%", label: "dashboard query latency" },
    ],
    stack: ["Python", "Django", "React.js", "PostgreSQL", "Redis", "Celery", "Docker", "Nginx", "Gemini API", "CI/CD"],
    links: { github: "https://github.com/swatishah946/SupportTicketSystem" },
  },
  {
    id: "bondspace",
    name: "BondSpace",
    tagline: "Voice-first roommate matching for women’s co-living spaces",
    status: "Team project",
    audience: "Residents and admins of women’s co-living spaces",
    summary:
      "New residents answer a short voice survey instead of a long form. BondSpace suggests roommates with a visible compatibility score and the reasons behind it.",
    flow: ["Voice survey", "Profile", "Matching", "Room allocation", "Re-match"],
    highlights: [
      "Five-question conversational intake through Omnidim.io voice AI.",
      "Explainable matching: every match shows its score and reasons, and criteria such as race or religion are never used.",
      "Room allocation, real-time chat over Socket.IO, re-matching with feedback, and an admin dashboard with manual overrides.",
    ],
    credit: "Built with team Huntrix: Anishka Verma, Advika Tiwari and Swati Shah.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO", "JWT", "Tailwind CSS", "Cloudinary"],
    links: { github: "https://github.com/anishka7755/BondSpace" },
  },
];

export const alsoBuilt = [
  {
    name: "EmailService",
    note: "A resilient email API in Node.js using exponential backoff and a circuit breaker.",
    href: "https://github.com/swatishah946",
  },
  {
    name: "Ochi design study",
    note: "An animation-heavy front-end build with Framer Motion and Locomotive Scroll.",
    href: "https://github.com/swatishah946",
  },
];

export const skillGroups = [
  { name: "Languages", items: ["C/C++", "Python", "JavaScript", "TypeScript", "SQL"] },
  { name: "Frontend", items: ["React.js", "Next.js", "React Native", "Expo", "Tailwind CSS"] },
  {
    name: "Backend",
    items: ["Node.js", "Express.js", "Django", "Django REST Framework", "FastAPI", "REST APIs", "Socket.IO", "JWT"],
  },
  { name: "Databases", items: ["PostgreSQL", "MongoDB", "Redis", "Vector Search"] },
  {
    name: "Generative AI",
    items: ["RAG", "LangChain.js", "Gemini API", "Groq Whisper", "Embeddings", "Structured output", "Prompt engineering"],
  },
  {
    name: "Machine learning",
    items: ["PyTorch", "scikit-learn", "LightGBM", "Pandas", "NumPy", "ONNX", "Graph neural networks", "Model evaluation"],
  },
  {
    name: "DevOps and tools",
    items: ["Docker", "Azure", "Nginx", "Linux", "CI/CD", "Git", "GitHub Actions", "Postman", "Vercel", "Render", "BullMQ", "Celery", "OR-Tools"],
  },
];

// Map display names in skillGroups to the names projects use, where they differ.
export const skillAliases: Record<string, string> = {
  "Django REST Framework": "Django",
};

export const problemSolving = {
  solved: "750+",
  profiles: [
    { site: "LeetCode", title: "Knight", rating: "1870", note: "Top 6% of contestants", href: profile.social.leetcode },
    { site: "Codeforces", title: "Pupil", rating: "1344", note: "Rated contests", href: profile.social.codeforces },
    { site: "CodeChef", title: "", rating: "", note: "Contest history", href: profile.social.codechef },
  ],
  codolio: profile.social.codolio,
};

export const recognition = [
  {
    title: "Research paper, MAI 2026",
    result: "Accepted",
    detail: "Co-authored “NAVIGAT: A Lightweight Heterogeneous GNN Framework for Multi-Sensor Indoor Localization”, peer-reviewed and accepted at MAI 2026, SVNIT Surat.",
  },
  { title: "ICPC AlgoQueen 2026", result: "Top 100", detail: "National competitive programming contest." },
  { title: "Innerve 9, AIT Pune", result: "Top 30 of 5,000+ teams", detail: "Built a logistics platform in a 24-hour hackathon (top 0.6%)." },
  { title: "Flipkart GRID 8.0", result: "Semi-finalist", detail: "Flipkart’s national-level engineering competition." },
];

export const leadership = {
  role: "Logistics Executive & Sports Secretary",
  org: "IIIT Kota",
  detail: "Ran event operations, team coordination and budgets for college fests and tournaments.",
};

export const education = [
  { place: "IIIT Kota", what: "B.Tech, Computer Science and Engineering", when: "2023 – 2027", score: "CGPA 7.78" },
  { place: "Sigma School of Excellence", what: "Class XII, CBSE", when: "2023", score: "87.6%" },
  { place: "Roop Nagar Public School", what: "Class X, CBSE", when: "2021", score: "95.6%" },
];

export const coursework = ["Data structures and algorithms", "OOP", "Operating systems", "DBMS", "Computer networks"];
