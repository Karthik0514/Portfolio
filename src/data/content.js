// All site copy lives here. Edit this file to update the portfolio.

export const profile = {
  firstName: 'Surya Sailendra',
  lastName: 'Karthik',
  shortName: 'Karthik',
  role: 'Full-Stack Developer & AI/ML Engineer',
  location: 'Chennai, India',
  email: 'sskarthik0423@gmail.com',
  phone: '+91 9346970264',
  phoneHref: 'tel:+919346970264',
  resume: 'Resume.pdf',
  portrait: 'profile.jpg',
  intro:
    'I build AI-driven products end to end, from training models and computer vision pipelines to the full-stack applications people actually use.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Karthik0514' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/karthik-surya-sailendra-7096a4344' },
    { label: 'Email', href: 'mailto:sskarthik0423@gmail.com' },
  ],
  facts: [
    { label: 'Currently', value: 'AI / Full-Stack Engineer Intern, Milarch Tech' },
    { label: 'Studying', value: 'B.Tech CSE, IIIT Sri City' },
    { label: 'Based in', value: 'Chennai, India' },
  ],
}

export const about = {
  statement:
    'Software engineer and final-year Computer Science student, working at the intersection of product, machine learning and the web.',
  paragraphs: [
    "I'm a fourth-year student at IIIT Sri City who likes working across the whole stack, from shaping a product and planning sprints to training models and shipping the interface.",
    'My hands-on experience spans full-stack development, AI/ML and computer vision. I build end-to-end applications that bring together modern web technologies, backend systems and AI-powered solutions, with a focus on scalable architecture and practical problem-solving.',
    'Away from the keyboard, I play cricket competitively, organise events and read widely.',
  ],
  stats: [
    { value: '07', label: 'Products built' },
    { value: '02', label: 'Internships' },
    { value: '40+', label: 'Technologies' },
    { value: '#2', label: 'Hackathon finish' },
  ],
}

export const experience = [
  {
    role: 'AI / Full-Stack Engineer Intern',
    org: 'Milarch Tech',
    period: 'Jul 2026 — Present',
    summary:
      'Developing and maintaining software solutions alongside the engineering team: building scalable features and following modern practices including testing, debugging, version control and agile delivery.',
    highlights: [
      'Built an AI-powered lead sales CRM end to end (React, Node.js, SQLite) with a FastAPI-served Llama 3.2 sales assistant.',
      'Integrated lead platforms and JWT-secured APIs within an Agile team using Git, testing and debugging workflows.',
    ],
    tags: ['React', 'Node.js', 'SQLite', 'FastAPI', 'Llama 3.2', 'JWT'],
  },
  {
    role: 'AI Generalist Intern',
    org: 'Stealth Startup',
    period: 'May 2025 — Jul 2025',
    summary:
      'Worked across product, project management and engineering to build an AI-driven product from the ground up: defining user flows, breaking features into sprints and aligning engineering with milestones.',
    highlights: [
      'Developed an AI web scraper to discover and collect legal files, and curated the dataset used to train an LLM for legal applications.',
      'Contributed to a RAG pipeline for grounded retrieval and evaluated tools and model costs to inform technology choices.',
    ],
    tags: ['Product', 'RAG', 'Web Scraping', 'LLM Datasets', 'Backend', 'Frontend'],
  },
  {
    role: 'Management Team',
    org: 'Web3SSH',
    period: 'Community',
    summary:
      'Secured sponsorships, partnered with students across colleges to run the online event, and managed the Discord community. Coordinated speakers and participants and promoted the event to maximise engagement.',
    highlights: [],
    tags: ['Sponsorships', 'Community', 'Logistics'],
  },
]

export const projects = [
  {
    title: 'PlotWise',
    period: '2026',
    category: 'Geospatial · 3D',
    description:
      'A Bangkok building feasibility tool that transforms zoning regulations, plot geometry, road access and building constraints into interactive 3D development envelopes and concept designs.',
    highlights: [
      'Builds the permitted 3D envelope floor by floor, with every rule traced to its Thai clause and source.',
      'Generates up to six condo massing concepts, compared side by side with pass / fail checklists.',
      'Runs entirely in the browser, backed by 318 unit and property tests.',
    ],
    stack: ['TypeScript', 'MapLibre GL', 'terra-draw', 'Clipper2', 'Vitest'],
    href: 'https://github.com/Karthik0514/PlotWise',
  },
  {
    title: 'F1 Insights Dashboard',
    period: '2026',
    category: 'Data · Machine Learning',
    description:
      'A Formula 1 analytics dashboard for telemetry analysis, race predictions, performance comparisons and strategy simulations.',
    highlights: [
      'Predicts each podium and tests the recommended pit strategy over 300 simulated races, with rain-aware odds.',
      'Spoiler-free race replays, what-if strategy changes and driver telemetry for every race since 2023.',
      'Daily strategy races and prediction games with leaderboards, kept current from OpenF1.',
    ],
    stack: ['Python', 'FastAPI', 'NumPy', 'SciPy', 'JavaScript'],
    href: 'https://github.com/Karthik0514/F1-Insights-Dashboard',
  },
  {
    title: 'AI-Powered Lead Sales CRM',
    period: '2026',
    category: 'Full-Stack · AI',
    description:
      'A full-stack CRM for leads, sales conversions, payments and campaigns, with an AI sales assistant built on Llama 3.2.',
    highlights: [
      'Integrated IndiaMART and TradeIndia with 15-minute sync and 1-minute email monitoring.',
      'AI assistant with 9 natural-language intents, 0–100 lead scoring and Hot / Warm / Cold classification.',
      'Generates emails, WhatsApp messages and call scripts; secured with JWT, protected routes and bcrypt.',
    ],
    stack: ['React 19', 'Express 5', 'SQLite', 'FastAPI', 'Ollama'],
    href: 'https://github.com/Karthik0514/crm-prototype',
  },
  {
    title: 'PaleoCV',
    period: '2025 — Present',
    category: 'Explainable AI · Vision',
    description:
      'A modular explainable-AI framework for palaeontological image analysis, combining transfer learning, Grad-CAM, segmentation, morphological analysis and pseudo-3D reconstruction.',
    highlights: [
      'ResNet-18 trained on 1,200 images across 6 fossil categories, reaching 99.58% validation accuracy.',
      'GrabCut / Otsu segmentation with shape descriptors: area, circularity, aspect ratio and solidity.',
    ],
    stack: ['PyTorch', 'OpenCV', 'Open3D', 'Grad-CAM', 'Streamlit'],
    href: 'https://github.com/Karthik0514/PaleoCV',
  },
  {
    title: 'FocusMate+',
    period: '2025',
    category: 'Computer Vision · Real-time',
    description:
      'A real-time productivity assistant that uses webcam gaze detection and machine learning to track attention, detect distractions and give actionable feedback.',
    highlights: [
      'Tracks screen-facing behaviour, phone use and presence with OpenCV, MediaPipe and YOLOv8.',
      'Cognitive-load estimator from 8 weighted signals plus 4 activity detectors.',
      'Session analytics logging 16 metrics at 5 Hz, with 8 analytics views.',
    ],
    stack: ['OpenCV', 'MediaPipe', 'YOLOv8', 'Tkinter'],
    href: 'https://github.com/Karthik0514/FocusMate',
    wide: true,
  },
  {
    title: 'Bubble Trouble',
    period: 'Game',
    category: 'Game Development',
    description:
      'A 2D obstacle platformer built in Unity with its own storyline: five levels of traps, puzzles and enemies leading to a showdown with the villain El Bub.',
    highlights: [],
    stack: ['Unity', 'C#'],
    href: 'https://github.com/Karthik0514/Bubble-trouble---Made-using-Unity-.git',
  },
  {
    title: 'Smart Weather App',
    period: 'Desktop',
    category: 'Python · AI',
    description:
      'An AI-powered weather app with real-time forecasts, song and clothing recommendations, fun facts and daily history in a refined PyQt5 interface.',
    highlights: [],
    stack: ['Python', 'PyQt5'],
    href: 'https://github.com/Karthik0514/Smart-Weather-App.git',
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'SQL', 'C', 'HTML / CSS'] },
  { group: 'AI & Machine Learning', items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'LLMs & RAG', 'Ollama', 'Speech Recognition', 'Pandas / NumPy'] },
  { group: 'Computer Vision', items: ['OpenCV', 'MediaPipe', 'YOLOv8', 'Open3D', 'Segmentation', 'Grad-CAM'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'FastAPI', 'Django', 'REST APIs', 'JWT Auth'] },
  { group: 'Frontend', items: ['React', 'Axios', 'Streamlit', 'Tkinter', 'PyQt5'] },
  { group: 'Data', items: ['MongoDB', 'MySQL', 'SQLite', 'Big Data Processing', 'Analytics'] },
  { group: 'Practice', items: ['Git & GitHub', 'Linux', 'Agile', 'Testing & Debugging'] },
  { group: 'Leadership', items: ['Team Collaboration', 'Event Management', 'Mentoring'] },
]

export const education = {
  degree: 'B.Tech, Computer Science & Engineering',
  school: 'Indian Institute of Information Technology, Sri City',
  period: '2023 — 2027',
  location: 'Sri City, Andhra Pradesh',
}

export const recognition = {
  feature: {
    title: 'Hackathon First Runner-up',
    event: 'Hack The Threat · Abhisarga 2025',
    date: 'March 2025',
    description:
      'Placed 2nd among 30+ teams at IIIT Sri City by building an AI-powered malware detection solution for a cybersecurity challenge.',
    image: 'achievement1.jpg',
  },
  certifications: [
    { title: 'Programming in Core & Advanced Python', year: '2024' },
    { title: 'Core Java', year: '2024' },
  ],
}

export const beyond = {
  roles: [
    {
      title: 'Sports Coordinator',
      text: 'Organised inter- and intra-college sports events, handling scheduling, logistics and team coordination, and mentored junior cricketers.',
    },
    {
      title: 'Student Volunteer',
      text: 'Supported cultural and technical fests by coordinating volunteers, stage logistics and participant communication.',
    },
  ],
  pursuits: [
    { title: 'Cricket', caption: 'A competitive player who loves the game.', image: 'cricket.png' },
    { title: 'Reading', caption: 'Books are the finest escape.', image: 'read.jpg' },
    { title: 'Photography', caption: 'Capturing perspective, one frame at a time.', image: 'photo.jpeg' },
  ],
}

export const marquee = [
  'Full-Stack Engineering',
  'Machine Learning',
  'Computer Vision',
  'LLMs & RAG',
  'Product Thinking',
  'Explainable AI',
]
