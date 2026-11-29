/**
 * Central portfolio data — built from Sunkara Havinash's Python Full-Stack & AI/ML resumes and certificates.
 * Every fact on the site comes from this file.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Sunkara Havinash',
  displayName: 'Sunkara Havinash',
  firstName: 'HAVINASH',
  seriesTag: 'SUNKARA',
  /** Fictional studio card label. */
  originalLabel: 'A HAVINASH ORIGINAL',
  role: 'Python Full Stack & AI/ML Developer',
  tagline: ['Python Full Stack', 'AI / ML', 'Fresher'],
  intro:
    'A Computer Science and Engineering graduate (2026) trained in Python full-stack development and AI/ML — building Django, Flask & FastAPI web applications, CNN-based computer vision models, and SQL/NoSQL systems.',
  location: 'Andhra Pradesh, India',
  phone: '+91 8074611844',
  email: 'sunkarahavinash@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sunkara-havinash/',
    github: 'https://github.com/havinash45',
    gmail: 'https://mail.google.com/mail/?view=cm&fs=1&to=sunkarahavinash@gmail.com',
  },
  resumes: [
    {
      id: 'fullstack',
      label: 'Python Full Stack',
      file: '/assets/Sunkara_Havinash_Python_FullStack_Resume.pdf',
      filename: 'Sunkara_Havinash_Python_FullStack_Resume.pdf',
    },
    {
      id: 'aiml',
      label: 'AI / ML Developer',
      file: '/assets/Sunkara_Havinash_AIML_Resume.pdf',
      filename: 'Sunkara_Havinash_AIML_Resume.pdf',
    },
  ],
  resumePdf: '/assets/Sunkara_Havinash_Python_FullStack_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Sunkara Havinash',
  },
  interests: ['Python Full-Stack Development', 'Computer Vision & CNNs', 'REST APIs & Backend Systems'],
};

export const education = [
  {
    school: 'Sri Vasavi Institute of Engineering and Technology',
    place: 'Nandamuru',
    degree: 'B.Tech — Computer Science and Engineering',
    period: '2022 – 2026',
    score: 'CGPA 7.46/10',
  },
  {
    school: 'Narayana Junior College',
    place: 'Machilipatnam',
    degree: 'Intermediate (MPC)',
    period: '2020 – 2022',
    score: '85.7%',
  },
];

export const experience = [
  {
    company: 'BR Concepts Pvt. Ltd. (APSCHE)',
    role: 'Web Development Industrial Intern',
    place: 'Offline Mode',
    period: 'Nov 2025 – Mar 2026',
    points: [
      'Completed a four-month offline industrial internship in Web Development under APSCHE.',
      'Built and maintained web application modules, integrated REST APIs, and handled SQL operations.',
      'Contributed to debugging, testing, and responsive UI delivery.',
    ],
  },
  {
    company: 'EduSkills Academy (AICTE)',
    role: 'Python Full Stack Developer Virtual Intern',
    place: 'Virtual',
    period: 'Jul 2025 – Sep 2025',
    points: [
      'Completed a 10-week AICTE–EduSkills virtual program in Python Full Stack Development.',
      'Developed responsive web application features and Python backend services using Python, HTML, CSS, JavaScript, and SQL.',
      'Practised modular backend development, Git version control, testing, and debugging.',
    ],
  },
  {
    company: 'SmartBridge (APSCHE)',
    role: 'AI & Machine Learning Intern',
    place: 'Virtual',
    period: 'May 2025 – Jul 2025',
    points: [
      'Completed a two-month virtual AI & ML internship in collaboration with APSCHE and Google for Developers.',
      'Developed Python ML workflows involving data preprocessing, exploratory analysis, feature selection, model training, validation, and performance evaluation.',
    ],
  },
  {
    company: 'BIST Technologies Pvt. Ltd.',
    role: 'Web Development Industrial Intern',
    place: 'Vijayawada',
    period: 'May 2025 – Jul 2025',
    points: [
      'Completed a two-month short-term industrial internship focused on web development fundamentals and application building.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'leaf' | 'route';
};

export const projects: Project[] = [
  {
    id: 'plant-leaf-ai',
    title: 'Plant Leaf Identification AI',
    year: '2026',
    genre: 'AI / ML • Computer Vision • Flask',
    logline:
      'An image-classification web application combining CNN, Wavelet Transform feature extraction, and PCA to identify plant species and detect leaf diseases.',
    stack: ['Python', 'CNN', 'Wavelet Transform', 'PCA', 'OpenCV', 'Flask'],
    build: [
      'Built an image-classification web application to identify plant species and detect leaf diseases from uploaded leaf images, reporting 92% classification accuracy on the project evaluation dataset.',
      'Combined CNN-based classification with OpenCV image preprocessing, Wavelet Transform feature extraction, PCA dimensionality reduction, and prediction confidence-score reporting.',
      'Created role-based User, Researcher, and Admin portals for leaf uploads, prediction verification, and system monitoring.',
    ],
    features: [
      'CNN + Wavelet Transform + PCA hybrid pipeline',
      'OpenCV image preprocessing & feature reduction',
      'Prediction confidence-score reporting',
      'Role-based User, Researcher & Admin portals',
    ],
    metrics: [
      { value: '92%', label: 'classification accuracy' },
      { value: '3', label: 'role-based portals' },
      { value: 'CNN', label: 'deep learning inference' },
      { value: 'Wavelet + PCA', label: 'feature extraction & reduction' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'leaf',
  },
  {
    id: 'bus-ticket-booking',
    title: 'Bus Ticket Booking System',
    year: '2025',
    genre: 'Python Full-Stack • REST APIs • SQL',
    logline:
      'A full-stack bus reservation platform supporting route search, schedule viewing, seat selection, ticket booking, cancellation, and admin management.',
    stack: ['Python', 'Django', 'Flask', 'REST APIs', 'MySQL', 'HTML / CSS'],
    build: [
      'Developed a bus reservation web application for route search, live schedule viewing, seat availability checking, ticket booking, and cancellation.',
      'Designed relational database tables for buses, routes, seats, passengers, and bookings with RESTful endpoints and booking validation.',
      'Implemented user authentication, booking confirmation workflows, and an admin interface for route and schedule management.',
    ],
    features: [
      'Route search & live schedule viewing',
      'Seat selection & availability validation',
      'User authentication & booking confirmation',
      'Admin portal for route & schedule management',
    ],
    metrics: [
      { value: '5', label: 'relational database tables' },
      { value: 'REST', label: 'API-driven workflows' },
      { value: 'Auth', label: 'user & admin portals' },
      { value: 'CRUD', label: 'booking & cancellation' },
    ],
    palette: { from: '#24060b', via: '#7a0f24', to: '#09070a', accent: '#ff3d5a' },
    motif: 'route',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'plant-leaf-accuracy',
    title: '92% Accuracy',
    org: 'Plant Leaf AI Project',
    detail: 'Reported 92% classification accuracy by combining CNN inference with Wavelet Transform feature extraction and PCA.',
    laurel: 'AI / ML Capstone',
  },
  {
    id: 'br-concepts',
    title: '4-Month Offline Intern',
    org: 'BR Concepts Pvt. Ltd.',
    detail: 'Built web modules, REST APIs, and SQL operations during a 4-month APSCHE offline industrial internship.',
    laurel: 'Web Development',
  },
  {
    id: 'eduskills-python',
    title: 'Python Full Stack',
    org: 'EduSkills • AICTE',
    detail: 'Completed a 10-week virtual internship building Python backend services, responsive UIs, and SQL features.',
    laurel: '10-Week Internship',
  },
  {
    id: 'smartbridge-aiml',
    title: 'AI & ML Intern',
    org: 'SmartBridge • APSCHE',
    detail: 'Developed Python ML workflows covering preprocessing, feature selection, model training, and evaluation.',
    laurel: 'Google for Developers',
  },
  {
    id: 'training-360',
    title: '360 Digrii Training',
    org: 'Python Full-Stack & AI/ML',
    detail: 'Completed intensive training across Django, Flask, FastAPI, React, SQL/NoSQL, and Machine Learning.',
    laurel: 'Core Training',
  },
];

export type Certification = { issuer: string; name: string; meta: string; link?: string };

export const certifications: Certification[] = [
  {
    issuer: '360 Digrii',
    name: 'Advanced Python Full-Stack & AI/ML Development Program',
    meta: 'Intensive Training Program',
  },
  {
    issuer: 'BR Concepts · APSCHE',
    name: 'Web Development Long-Term Industrial Internship (4 Months Offline)',
    meta: 'Nov 2025 – Mar 2026',
  },
  {
    issuer: 'EduSkills · AICTE',
    name: 'Python Fullstack Developer Virtual Internship (10 Weeks)',
    meta: 'Jul – Sep 2025 · ID: b9b16b16f97d751df1e69f6a7d0e8371',
  },
  {
    issuer: 'SmartBridge · APSCHE',
    name: 'Artificial Intelligence & Machine Learning Internship (2 Months)',
    meta: 'Jul 2025 · ID: EXT-APSCHE_AIML-46523',
  },
  {
    issuer: 'BIST Technologies',
    name: 'Web Development Short-Term Industrial Internship (2 Months)',
    meta: 'May – Jul 2025 · ID: BIST/2025/WEB/27165',
  },
  {
    issuer: 'Aajhub & Sapienz',
    name: 'Complete Python Course Certification',
    meta: 'May 2025 · ID: GJR1HV4Z',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Python web frameworks & services',
    skills: [
      { name: 'Django', mono: 'Dj' },
      { name: 'Django REST', mono: 'Dr' },
      { name: 'Flask', mono: 'Fl' },
      { name: 'FastAPI', mono: 'Fa' },
      { name: 'RESTful APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive web interfaces',
    skills: [
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'Bootstrap', mono: 'Bs' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Responsive Design', mono: 'Rw' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    subtitle: 'Deep learning & computer vision',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Deep Learning', mono: 'Dl' },
      { name: 'CNN', mono: 'Cn' },
      { name: 'Computer Vision', mono: 'Cv' },
      { name: 'Model Evaluation', mono: 'Ev' },
      { name: 'Wavelet Transform', mono: 'Wv' },
      { name: 'PCA', mono: 'Pc' },
    ],
  },
  {
    id: 'ml-libs',
    title: 'Data & ML Libraries',
    subtitle: 'Scientific & vision stack',
    skills: [
      { name: 'NumPy', mono: 'Np' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'Keras', mono: 'Ke' },
      { name: 'OpenCV', mono: 'Cv' },
      { name: 'Matplotlib', mono: 'Mp' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & NoSQL storage',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'CRUD Operations', mono: 'Cr' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Foundations',
    subtitle: 'Workflow & CS core',
    skills: [
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Postman', mono: 'Pm' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'Jupyter / Colab', mono: 'Jp' },
      { name: 'DSA & OOP', mono: 'Ds' },
      { name: 'SDLC', mono: 'Sd' },
      { name: 'Probability & LA', mono: 'Pr' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears across Havinash's projects, internships, and certifications.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Plant Leaf Identification AI', 'Bus Ticket Booking System', 'Aajhub Complete Python Course'],
  SQL: ['Bus Ticket Booking System', 'BR Concepts Internship', 'EduSkills Python Full Stack'],
  JavaScript: ['BR Concepts Web Dev Internship', 'EduSkills Python Full Stack'],
  Django: ['Bus Ticket Booking System', '360 Digrii Training'],
  'Django REST': ['360 Digrii Training', 'REST API Development'],
  Flask: ['Plant Leaf Identification AI', 'Bus Ticket Booking System'],
  FastAPI: ['360 Digrii Training', 'REST API Development'],
  'RESTful APIs': ['Bus Ticket Booking System', 'BR Concepts Internship'],
  HTML5: ['Bus Ticket Booking System', 'EduSkills Python Full Stack'],
  CSS3: ['Bus Ticket Booking System', 'EduSkills Python Full Stack'],
  'React.js': ['360 Digrii Python Full-Stack Training'],
  'Machine Learning': ['SmartBridge AI & ML Internship', '360 Digrii Training'],
  'Deep Learning': ['Plant Leaf Identification AI'],
  CNN: ['Plant Leaf Identification AI (92% accuracy)'],
  'Computer Vision': ['Plant Leaf Identification AI'],
  'Wavelet Transform': ['Plant Leaf Identification AI'],
  PCA: ['Plant Leaf Identification AI'],
  OpenCV: ['Plant Leaf Identification AI'],
  TensorFlow: ['AI / ML Stack & Model Training'],
  Keras: ['AI / ML Stack & CNN Modeling'],
  'Scikit-learn': ['SmartBridge AI & ML Internship', 'PCA & Model Evaluation'],
  NumPy: ['Plant Leaf Identification AI', 'SmartBridge AI & ML'],
  Pandas: ['SmartBridge AI & ML Internship'],
  MySQL: ['Bus Ticket Booking System', 'BR Concepts Internship'],
  MongoDB: ['360 Digrii Python Full-Stack Training'],
  'Git / GitHub': ['EduSkills Python Full Stack', 'github.com/havinash45'],
  Postman: ['REST API Testing & Debugging'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2020 – 2022',
    synopsis: 'Intermediate MPC studies at Narayana Junior College, Machilipatnam — building strong mathematics and analytical fundamentals.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'MPC Fundamentals',
        description: 'Intermediate (MPC) at Narayana Junior College, Machilipatnam — graduating with 85.7%.',
        tags: ['MPC', '85.7%'],
        runtime: '2020 – 2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Computer Science',
    period: '2022 – 2026',
    synopsis: 'B.Tech in Computer Science and Engineering at Sri Vasavi Institute of Engineering and Technology, Nandamuru.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The CSE Degree',
        description: 'Bachelor of Technology in Computer Science and Engineering — CGPA 7.46/10.',
        tags: ['B.Tech CSE', 'CGPA 7.46/10'],
        runtime: '2022 – 2026',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Python & CS Core',
        description: 'Mastered Python, SQL, Data Structures & Algorithms, OOP, SDLC, and Complete Python certification from Aajhub.',
        tags: ['Python', 'DSA', 'OOP', 'SQL'],
        runtime: 'Core Stack',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Internships & Training',
    period: '2025 – 2026',
    synopsis: 'Hands-on industry and virtual internships across Python Full-Stack Development, Web Engineering, and AI/ML.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'SmartBridge AI & ML',
        description: '2-month APSCHE virtual internship — Python ML workflows, preprocessing, exploratory analysis, training, and evaluation.',
        tags: ['AI / ML', 'Python', 'APSCHE'],
        runtime: 'May – Jul 2025',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'BIST Web Development',
        description: '2-month short-term industrial internship in Web Development at BIST Technologies Pvt. Ltd.',
        tags: ['Web Dev', 'BIST'],
        runtime: 'May – Jul 2025',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'EduSkills Python Full Stack',
        description: '10-week AICTE virtual internship building Python backend services, responsive frontend UIs, and SQL-backed features.',
        tags: ['Python', 'Full Stack', 'SQL'],
        runtime: 'Jul – Sep 2025',
        palette: ocean,
      },
      {
        code: 'S03 E04',
        title: 'BR Concepts Offline Intern',
        description: '4-month offline industrial internship — built web modules, REST APIs, SQL operations, and responsive interfaces.',
        tags: ['REST APIs', 'SQL', 'Offline'],
        runtime: 'Nov 2025 – Mar 2026',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'Originals & Next Chapter',
    period: '2025 – Now',
    synopsis: 'Real-world Python Full-Stack and AI/ML projects, intensive 360 Digrii training, and stepping into entry-level engineering roles.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Plant Leaf AI',
        description: 'Built CNN + Wavelet Transform + PCA plant identification & disease detection portal with 92% accuracy.',
        tags: ['CNN', 'Wavelet', 'PCA', 'Flask'],
        runtime: '92% Accuracy',
        palette: jade,
      },
      {
        code: 'S04 E02',
        title: 'Bus Booking System',
        description: 'Full-stack reservation app with relational SQL schemas, REST APIs, seat selection, and admin schedule controls.',
        tags: ['Django', 'Flask', 'MySQL', 'REST'],
        runtime: 'Full-Stack',
        palette: crimson,
      },
      {
        code: 'S04 E03',
        title: 'Ready to Build',
        description: 'Trained at 360 Digrii in Advanced Python Full-Stack & AI/ML — seeking entry-level developer roles.',
        tags: ['Python Full-Stack', 'AI / ML', 'Fresher'],
        runtime: 'Now streaming',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary Stack', title: 'Python', detail: 'Django • Flask • FastAPI • AI/ML', palette: ocean },
  { label: 'AI / ML Flagship', title: 'Plant Leaf AI', detail: 'CNN + Wavelet + PCA • 92% accuracy', palette: jade },
  { label: 'Full-Stack Build', title: 'Bus Booking', detail: 'Relational SQL • REST APIs • Auth', palette: crimson },
  { label: 'Offline Intern', title: 'BR Concepts', detail: '4-Month Web Dev • APSCHE', palette: amber },
  { label: 'AICTE Virtual', title: 'EduSkills', detail: '10-Week Python Full Stack', palette: ocean },
  { label: 'AI / ML Intern', title: 'SmartBridge', detail: 'APSCHE • Google for Developers', palette: jade },
  { label: 'Industrial Intern', title: 'BIST Tech', detail: '2-Month Web Development', palette: violet },
  { label: 'Intensive Training', title: '360 Digrii', detail: 'Advanced Python Full-Stack & AI/ML', palette: crimson },
  { label: 'Python Credential', title: 'Aajhub', detail: 'Complete Python Course Certified', palette: amber },
  { label: 'Graduating Class', title: 'B.Tech CSE', detail: '2026 Fresher • CGPA 7.46/10', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Sri Vasavi Institute of Engineering and Technology, Nandamuru', '2022 – 2026'],
    chips: ['CGPA 7.46/10', 'Fresher 2026'],
  },
  {
    kicker: 'Core Stack',
    title: 'Python Full Stack & AI/ML',
    lines: ['Django, Django REST Framework, Flask, FastAPI & React.js', 'MySQL & MongoDB · CNN, TensorFlow, OpenCV & Scikit-learn'],
    chips: ['Python', 'Django', 'Flask', 'FastAPI', 'CNN', 'MySQL'],
  },
  {
    kicker: 'Internships',
    title: 'Four Internships',
    lines: [
      'BR Concepts Pvt. Ltd. — 4-Month Offline Web Dev Intern',
      'EduSkills (AICTE) — 10-Week Python Full Stack Intern',
      'SmartBridge (APSCHE) — AI & Machine Learning Intern',
      'BIST Technologies — 2-Month Web Dev Intern',
    ],
  },
  {
    kicker: 'Projects',
    title: 'Two Originals',
    lines: [
      'Plant Leaf Identification AI — 92% accuracy via CNN, Wavelet & PCA',
      'Bus Ticket Booking System — Relational SQL, REST APIs & Auth',
    ],
  },
  {
    kicker: 'Training & Certified',
    title: '6 Credentials',
    lines: ['360 Digrii · BR Concepts · EduSkills AICTE', 'SmartBridge APSCHE · BIST Technologies · Aajhub'],
  },
  {
    kicker: 'Current Mission',
    title: 'Ready to Build',
    lines: ['Seeking entry-level Python Full-Stack & AI/ML Developer roles'],
  },
];

export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const sectionOrder: SectionId[] = ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • Python & AI/ML`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Credentials', meta: `${achievements.length} Highlights • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Two Resumes • View & download', palette: violet },
};
