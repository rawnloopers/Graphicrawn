// Everything the site, the CV and the assistant say about you lives in this file.
// Change it here once and all three update.

export const profile = {
  name: "Ron Rhasdy A. Ilupa",
  firstName: "Ron",
  title: "IT professional",
  lead: "I build web systems, test them until they hold up, and design how they look and work.",
  about: "I’m an IT professional with experience in software testing, web administration and software development. I also design as Graphicrawn.",
  email: "rawnrusdee11@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/rawnloopers" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/ron-rhasdy-a-ilupa-4a3938270" },
    { label: "Instagram", url: "https://www.instagram.com/graphicrawn" },
  ],
};

// Studio LandTao has its own page. facebook is optional: paste the page's link to show it.
export const studio = {
  name: "Studio LandTao",
  tagline: "Quiet visuals. Real places.",
  text: "Studio LandTao shares quiet stories, simple trips, and the beauty found in everyday places. It is where I publish my drone and travel videos.",
  tiktok: "studiolandtao",
  facebook: "",
  // Videos to feature: the long number at the end of a TikTok video link.
  videos: ["7711015196763983111"],
};

// icon is a name from icons.js. To show a screenshot in its place, add image: "images/your-file.jpg".
// roles can be "Built", "Tested" and "Designed". They also decide which CV versions show the project.
export const projects = [
  {
    title: "AMIGO AI",
    icon: "landmark",
    text: "An AI-powered municipal ordinance and public service information assistant for Naawan, Misamis Oriental.",
    roles: ["Built"],
  },
  {
    title: "TIMO",
    icon: "users",
    text: "A web-based information management system for the MSU-Marawi Faculty Union. I contributed to the system architecture, the testing and the interface.",
    roles: ["Built", "Tested", "Designed"],
  },
  {
    title: "Ranao HRS",
    icon: "building-2",
    text: "A human resource system by ITS Marawi. I developed core modules, debugged them and automated their tests.",
    roles: ["Built", "Tested"],
  },
  {
    title: "MSU Naawan website",
    icon: "globe",
    text: "The university’s website, on WordPress and Elementor. I updated it, tested it before deployments and helped improve its user experience.",
    roles: ["Built", "Tested", "Designed"],
  },
  {
    title: "Local RAG and NLP system",
    icon: "search-check",
    text: "Question answering that is grounded in documents and cites the ordinances it draws on.",
    roles: ["Built"],
  },
  {
    title: "AI agents",
    icon: "bot",
    text: "Multi-agent workflows, explored and implemented with CrewAI.",
    roles: ["Built"],
  },
  {
    title: "Eseqr",
    icon: "graduation-cap",
    text: "An academic platform focused on secure student data and engagement tools. I worked on it as a developer.",
    roles: ["Built"],
  },
  {
    title: "Playwright practice",
    icon: "flask-conical",
    text: "End-to-end browser tests in TypeScript, set up to run on GitHub Actions.",
    roles: ["Tested"],
    link: { label: "Read the tests on GitHub", url: "https://github.com/rawnloopers/PlawrightTest" },
  },
  {
    title: "Graphicrawn",
    icon: "palette",
    text: "Branding, logos and promotional graphics for local businesses and clients.",
    roles: ["Designed"],
    link: { label: "See the designs on Instagram", url: "https://www.instagram.com/graphicrawn" },
  },
  {
    title: "Studio LandTao",
    icon: "clapperboard",
    text: "Drone and travel videos about quiet, everyday places, published on TikTok and Facebook.",
    roles: [],
    link: { label: "Visit the studio page", url: "#studio" },
  },
];

export const skills = [
  { title: "Testing", icon: "flask-conical", role: "Tested", text: "Test planning, test case design, defect reporting, and functional, regression and usability testing. Automation with Cypress, Selenium and Playwright." },
  { title: "Building", icon: "code", role: "Built", text: "HTML, CSS, JavaScript, TypeScript, React and Vue. Python, PHP and Node.js. SQL and database management. Git." },
  { title: "Artificial intelligence", icon: "brain-circuit", role: "Built", text: "Retrieval-augmented generation (RAG), natural language processing (NLP), CrewAI, Ollama and running language models locally." },
  { title: "Designing", icon: "pen-tool", role: "Designed", text: "Wireframes and interfaces in Figma and Adobe XD. Branding, logos and promotional material in Canva and Photoshop." },
  { title: "Web and IT support", icon: "monitor-cog", role: "Supported", text: "WordPress, Elementor, website maintenance, troubleshooting, user support, networking fundamentals, Microsoft Office and Google Workspace." },
  { title: "Managing projects", icon: "list-checks", text: "Project planning, requirements analysis, the software development lifecycle, Agile and Scrum." },
];

export const experience = [
  {
    title: "Quality Assurance Tester (part-time)",
    place: "Mindanao State University – Naawan",
    dates: "Dec 2024 to present",
    points: [
      "Test student capstone projects by hand, from test cases to documented defects.",
      "Review functionality, usability and compliance with project requirements.",
      "Give student developers structured feedback as QA reviewer and technical adviser.",
    ],
  },
  {
    title: "Web Administrator / Computer Operator II",
    place: "Mindanao State University – Naawan",
    dates: "Jun 2024 to Dec 2024",
    points: [
      "Maintained and updated the university website with WordPress and Elementor.",
      "Ran functional and regression tests before deployments.",
      "Resolved website issues with developers and staff.",
      "Contributed to UX and UI improvements through wireframes and user feedback.",
    ],
  },
  {
    title: "Junior Software Developer / QA Intern",
    place: "Marawi IT Solutions (ITS Marawi)",
    dates: "Jul 2022 to Mar 2024",
    points: [
      "Developed and tested web applications with React, Vue.js and JavaScript.",
      "Tested by hand and with Cypress, then logged, tracked and verified bug fixes.",
      "Worked in Agile teams with daily stand-ups and sprint planning.",
      "Assisted with UX and UI design, prototyping and usability testing.",
    ],
  },
];

export const education = [
  { title: "Master of Science in Information Technology", place: "Liceo de Cagayan University", dates: "Sep 2026 to present" },
  { title: "Bachelor of Science in Information Technology, Database Systems", place: "Mindanao State University – Main Campus", dates: "Jan 2023" },
];

// To add a certificate: upload its image or PDF to the certificates folder, then copy a line below.
// issuer, status (a date, for example) and file are optional, for example file: "certificates/canva.jpg"
export const certificates = [
  { title: "AI and Cyber Leadership Summit 2026", issuer: "University of Maryland Global Campus in Europe, online", status: "Oct 2026", file: "certificates/ai-cyber-leadership-summit-2026.jpg" },
  { title: "Google Project Management Certificate", issuer: "Google, 7 courses", status: "Jun 2026" },
  { title: "Google AI Essentials", issuer: "Google, 5 courses, with Credly badge", status: "Jun 2026" },
  { title: "Maximize Productivity with AI Tools", issuer: "Google", status: "Jun 2026" },
  { title: "Introduction to AI", issuer: "Google", status: "Jun 2026" },
  { title: "Playwright Power Techniques", status: "Jan 2026" },
  { title: "IEC/CEPA Production", status: "Jun 2025" },
  { title: "Microsoft 365", status: "Nov 2024" },
  { title: "Graphic Design", issuer: "DigitaljobsPH", status: "Dec 2023" },
  { title: "Ranao ICT Summit", status: "May 2023" },
  { title: "Rural Impact Sourcing", status: "2018" },
];

export const eligibility = [
  { title: "Civil Service Professional Eligibility", issuer: "Civil Service Commission, Philippines", status: "82.25%" },
  { title: "DOST Bangon Marawi Scholar", issuer: "scholarship recipient" },
];

// The versions offered on the CV page. role picks the projects to show and the skill to list first.
export const cvVersions = [
  {
    label: "General",
    title: "IT Professional",
    summary: "IT professional with a strong foundation in software quality assurance, web administration and software development. Experienced in manual and automated testing, Agile and Scrum environments, and academic project quality reviews. Adept at working with developers, students and stakeholders to improve software quality, usability and reliability.",
  },
  {
    label: "QA tester",
    title: "Quality Assurance Tester",
    role: "Tested",
    summary: "Detail-oriented quality assurance tester with hands-on experience in manual testing, defect reporting, Agile and Scrum collaboration, and academic software evaluation. Tests BSIT capstone projects at MSU Naawan for functionality, usability and compliance with requirements. A background in web development and IT support makes for strong communication with developers and stakeholders.",
  },
  {
    label: "Developer",
    title: "Frontend / Software Developer",
    role: "Built",
    summary: "Frontend-focused software developer with experience building responsive, user-centric web applications with Vue.js and React. Strong foundation in JavaScript, TypeScript and component-based architecture. A background in QA, UX and system administration supports maintainable, tested solutions.",
  },
  {
    label: "IT support",
    title: "IT Support Specialist / Web Administrator",
    role: "Supported",
    summary: "IT professional with experience in web administration, computer operations and software testing. Has maintained a university website, resolved website issues with staff and developers, and tested updates before deployment.",
  },
];

// The web address of the assistant in the assistant folder. While it is empty, the site answers
// questions by looking them up in this file, without AI.
export const assistantUrl = "";
