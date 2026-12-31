// Everything the site, the CV and the assistant say about you lives in this file.
// Change it here once and all three update.

export const profile = {
  name: "Ron Rhasdy A. Ilupa",
  firstName: "Ron",
  title: "IT professional",
  tagline: "Jack of all trades, tester at heart.",
  lead: "I build web systems, break them on purpose, design how they look, and fly drones on weekends.",
  about: "I’m an IT professional with experience in software testing, web administration and software development. I also design as Graphicrawn and publish drone and travel videos as Studio LandTao.",
  email: "rawnrusdee11@gmail.com",
  otherEmail: "rawnrusdee711@gmail.com",
  site: "https://rawnloopers.github.io/Graphicrawn/",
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

// The trading dashboard has its own page. The images hold sample data only. Keep it that way.
// live is the address behind the "View live dashboard" button. Leave it empty to hide the button.
export const dashboard = {
  name: "Gold & EURUSD Trading Dashboard",
  type: "Personal research and UI project",
  live: "",
  problem: "Traders have to check news, bias, charts and risk in many places. I wanted one simple page that shows what matters before a trade.",
  role: "I set the strategy, rules and design direction. Built with Claude.",
  features: [
    "Summary page with the bias, plan and next big news event for each pair.",
    "Separate tabs for Gold, EURUSD, Signals, News, Grades and Hours.",
    "Gold / EURUSD toggle showing entry, stop loss (SL), take profit (TP), risk and reward.",
    "Charts with timeframe buttons: D1, H4, H1 and M5 for gold, and W1, D1, H4 and H1 for EURUSD.",
    "Market condition labels: trending, consolidating, breaking out or reversing.",
    "Session clock in Manila time.",
    "Scheduled news and bias checks, and price alerts from MetaTrader 5 that never place trades.",
    "Works on phone and desktop.",
  ],
  tools: "Claude, MetaTrader 5, Python, HTML/CSS/JavaScript and Figma.",
  learned: [
    "The first version was too crowded, so I split it into tabs with a simple summary first.",
    "I tested the entry rules on past gold prices and they lost money: 6 wins in 60 trades over 90 days. It was a rough test, but it showed me to test a strategy before trusting it.",
  ],
  note: "For learning only. Not financial advice.",
  screens: [
    { image: "images/trading-dashboard-summary.webp", width: 1400, height: 1050, text: "Summary page with a chart and plan for each pair", alt: "Summary page with session times above a gold panel and a blue EURUSD panel, each with a bias, timeframe buttons and a candle chart." },
    { image: "images/trading-dashboard-signals.webp", width: 1400, height: 1050, text: "Signals page with entry, SL, TP, risk and reward", alt: "Signals page with a Gold and EURUSD toggle, sample entry, SL and TP prices, a risk and reward drawing and a list of checks." },
    { image: "images/trading-dashboard-phone-summary.webp", width: 640, height: 1385, phone: true, text: "Summary on a phone", alt: "The summary page on a phone, with the menu at the bottom of the screen." },
    { image: "images/trading-dashboard-phone-signals.webp", width: 640, height: 1385, phone: true, text: "Signals on a phone", alt: "The Signals page on a phone, showing the sample gold plan." },
  ],
};

// AMIGO AI has its own page. The images are designs with sample records, not real ordinances. Keep it that way.
// figma is the address behind the "View the design in Figma" button. Leave it empty to hide the button.
export const amigo = {
  name: "AMIGO AI",
  type: "Ordinance and public service information assistant for Naawan, Misamis Oriental",
  status: "In development",
  figma: "",
  problem: "Local rules can be hard to find and hard to read. AMIGO is meant to let residents ask a question in plain words, read a short answer and see which ordinance it comes from.",
  role: "I lead the project. I decide what it covers, set the rules for its answers and approve each stage. I’m building it with Claude.",
  features: [
    "Answers questions about municipal ordinances in simple terms.",
    "Shows the source of each answer: the ordinance, the section and its exact words.",
    "Marks every ordinance as active, amended, repealed or draft.",
    "Says so when it cannot verify an answer, and points to the right office instead of guessing.",
    "Lets residents browse and search the ordinances themselves.",
    "Keeps emergency hotlines and municipal offices one tap away.",
    "Designed for senior citizens and people who rarely use apps, with plain words and big buttons.",
  ],
  tools: "Figma and Claude.",
  stage: "AMIGO is still being built and is not open to the public yet. The screens here are designs filled with sample records.",
  note: "A prototype, not an official service of the Municipality of Naawan. For guidance only, not legal advice.",
  screens: [
    { image: "images/amigo-home.webp", width: 640, height: 1385, phone: true, text: "Ask a question", alt: "AMIGO home screen with a question box, popular questions, and buttons to browse ordinances or get emergency help." },
    { image: "images/amigo-answer.webp", width: 640, height: 1385, phone: true, text: "An answer with its source", alt: "An answer about sorting waste in simple terms, above the ordinance section it comes from and its active status." },
    { image: "images/amigo-ordinances.webp", width: 640, height: 1385, phone: true, text: "Browse ordinances by topic and status", alt: "A list of four example ordinances marked active, amended, repealed and draft." },
    { image: "images/amigo-no-answer.webp", width: 640, height: 1385, phone: true, text: "No verified answer, so it won’t guess", alt: "A screen that says AMIGO could not verify an answer and suggests the Business Permits and Licensing office." },
  ],
};

// Job Finder has its own page. The app is private because it holds real CVs and applications, so its address is left out on purpose.
// The screens use made-up people, jobs and companies. Never use screens with real applications.
export const jobfinder = {
  name: "Job Finder",
  type: "A private web app for my own job search",
  problem: "Looking for work means checking many job sites, working out which employers are real, writing a new letter each time and remembering what was sent where. I wanted all of that in one simple place.",
  role: "I decided what it does, set its rules and shaped the design through testing and feedback. Built with Claude.",
  features: [
    "Gathers jobs from several job sites and puts work-from-home and part-time ones first.",
    "Scores how well each job fits my profile, and says why.",
    "Flags warning signs in a job post and shows what was found about the company.",
    "Keeps a draft letter for each job. I read it, edit it and approve it before anything is sent.",
    "Tracks each application from approval to interview to result.",
    "Suggests what to improve, and gives a preparation plan when there is an interview.",
    "Leaves sites that do not allow bots alone, and links to them so I can search them myself.",
    "Works on phone and desktop, behind a login.",
  ],
  tools: "Claude, JavaScript, Node.js, HTML/CSS, PostgreSQL on Neon, and Render for hosting.",
  stage: "It is online and private, because it holds my CVs and contact details. That is why there is no link to it here.",
  screens: [
    { image: "images/job-finder-applications.webp", width: 1400, height: 1050, text: "Applications, with a letter waiting for approval", alt: "The Applications page, with a list of jobs and their match scores beside a draft letter that needs approval." },
    { image: "images/job-finder-jobs.webp", width: 1400, height: 1050, text: "Jobs, with a match score and a company check", alt: "The Jobs page, with a list of jobs beside the reasons one of them fits and whether it is safe to apply." },
    { image: "images/job-finder-phone-applications.webp", width: 640, height: 1385, phone: true, text: "Applications on a phone", alt: "The Applications page on a phone, with three letters to approve and the menu at the bottom." },
    { image: "images/job-finder-phone-plan.webp", width: 640, height: 1385, phone: true, text: "Preparation plan for an interview", alt: "A preparation plan on a phone, with details to confirm, what to learn about the company and questions to practice." },
  ],
};

// Car Home has its own page. The screens are design previews, not photos from the car. If you add a photo, keep the plate number out of it.
// Leave CarPlay out until it works on the stereo. When a new version is in use, add it to versions and change status.
export const carhome = {
  name: "Car Home",
  type: "A lightweight home screen for an old Android car stereo",
  status: "Version 1.5, December 2026",
  problem: "My car’s 2019 Android stereo has only 1 GB of memory, and its original home screen felt heavy. I wanted a simple, fast one that looks like it belongs in a modern car, and Android Auto from my phone, without buying a new stereo.",
  role: "I set the requirements, chose the layouts and tested it in my own car, then used what I found to decide each new version. AI (Claude) helped write the code.",
  features: [
    "One large button to connect the phone or go back to Android Auto, which runs in the open-source app Open Headunit.",
    "Shortcuts to music, radio, Bluetooth, video and the dashcam app, with every other app one tap away.",
    "Live speed in km/h from the stereo’s GPS.",
    "Maps, Home and Work buttons that open directions in one tap.",
    "Music controls and a voice assistant button on the home screen.",
    "An equalizer button that opens the stereo’s own equalizer, or a simple built-in one.",
    "Shows the right date even when the stereo’s clock falls back to 2007.",
    "Big buttons that are easy to tap in the car, in colors matched to its paint.",
    "Very small: the whole app is about 140 KB.",
  ],
  // Each version shows its own home screen. alt describes the picture.
  versions: [
    { title: "1.0", text: "The first home screen, with app shortcuts, music controls, directions and voice.", image: "images/car-home-1-0.webp", alt: "Version 1.0, with two phone buttons on one card, a “Where to?” card, the time and a large music card." },
    { title: "1.1", text: "Live speed from GPS.", image: "images/car-home-1-1.webp", alt: "Version 1.1, with a speed card added between the time and the music controls." },
    { title: "1.2", text: "The right date, even when the stereo’s clock is wrong. The home screen looks the same as 1.1.", image: "images/car-home-1-1.webp", alt: "Version 1.2, with the same home screen as version 1.1." },
    { title: "1.3", text: "Separate Maps, Home and Work buttons, a sign that shows when the phone is connected, and less memory use.", image: "images/car-home-1-3.webp", alt: "Version 1.3, with Maps, Home and Work buttons in place of the “Where to?” card." },
    { title: "1.4", text: "The equalizer button.", image: "images/car-home-1-4.webp", alt: "Version 1.4, with an Equalizer button beside Settings." },
    { title: "1.5", text: "One phone button instead of two, faster settings, and an option to correct the stereo’s own date.", image: "images/car-home-screen.webp", alt: "Version 1.5, with one card that shows a phone linked to a car." },
  ],
  versionsNote: "These are design previews too. Versions 1.0 to 1.4 show a CarPlay button, but CarPlay is not working on this stereo.",
  learned: [
    "Two phone buttons and a “Where to?” card were confusing in use, so I replaced them with one phone button and clear Maps, Home and Work buttons.",
    "The first Android Auto app I tried would not install on this stereo, so I switched to Open Headunit.",
    "The stereo went back to 2007 after every restart. The cause was most likely an old GPS date limit, so Car Home now corrects the date it shows.",
  ],
  tools: "Claude, Java, Android and Open Headunit.",
  stage: "Wireless and wired Android Auto both work on the stereo. I’m still checking the newest features in the car.",
  screens: [
    { image: "images/car-home-screen.webp", width: 1024, height: 550, sample: false, text: "Home screen with a phone connected", alt: "The Car Home screen, with a large phone connection card, the time, speed, maps, voice and music buttons." },
    { image: "images/car-home-equalizer.webp", width: 1024, height: 550, sample: false, text: "Built-in equalizer", alt: "The equalizer screen, with Flat, Bass, Vocal and Treble buttons above five sliders." },
  ],
};

// TIMO has its own page. The screens show test accounts only. Never use screens with real members' details.
export const timo = {
  name: "TIMO",
  type: "Membership system for the MSU-Marawi Faculty Union",
  status: "BSIT capstone project, 2022",
  problem: "The union kept its members’ records on handwritten forms and in Microsoft Excel. Forms were hard to read, joining took a long time, and records could be lost or mixed up. Timo comes from a Meranaw word that means to keep or to organize.",
  role: "This was my own capstone project at Mindanao State University. I interviewed union officers and members, designed the database and the screens, built the system and ran the usability test.",
  features: [
    "Members apply online, or a college representative enters a paper form for them.",
    "The Committee on Membership reviews each application and approves or declines it.",
    "Members see their profile, monthly contribution, and the status of their loan and service requests.",
    "Members can apply for loans and union services online.",
    "Officers update member records, including when someone retires or resigns.",
    "Each person sees only what their role allows.",
  ],
  tools: "React, Material UI, Node.js, Sequelize and MySQL.",
  results: [
    "Six union members and officers tried the system with made-up data, then rated it 4.6 out of 5 on average.",
    "“This system is useful and reliable” scored highest, at 5.0.",
    "Handling of invalid inputs scored lowest, at 3.8, so clearer error messages were the main thing to improve.",
  ],
  screens: [
    { image: "images/timo-home.webp", width: 1023, height: 482, sample: false, text: "Welcome page", alt: "The TIMO welcome page, with a log in button over a photo of a campus building." },
    { image: "images/timo-register.webp", width: 1404, height: 653, sample: false, text: "Registration in three steps", alt: "The registration form, with steps for filling in the form, verification and a thank you page." },
    { image: "images/timo-dashboard.webp", width: 1425, height: 660, text: "Member dashboard with contributions and requests", alt: "The dashboard, with a menu on the left, the monthly contribution, months in the union and a table of loan requests." },
  ],
};

// Eseqr has its own page. The product and its screens belong to Marawi IT Solutions, so keep the credit.
// Ron was one junior developer on the team: list the product's features as the product's, never as Ron's own work.
export const eseqr = {
  name: "Eseqr",
  type: "Record authentication system by Marawi IT Solutions (ITS Marawi)",
  website: "https://e-seqr.com/",
  problem: "Fake IDs, diplomas, transcripts and certificates are hard to spot, and the databases that could prove a record is real are often out of reach offline. e-SeQR, short for Electronic Secured QR-Code, puts an encrypted QR code on the record itself, as a seal that can be checked.",
  role: "I was one of the junior developers on the team at ITS Marawi. I worked on the coding and the testing.",
  features: [
    "Creates encrypted QR codes for records such as IDs, vehicle passes, diplomas, certificates and transcripts.",
    "Scans a code to check a record’s details, even offline.",
    "Lets institutions manage their records and the QR codes they issue.",
    "Lets members keep track of their own records.",
    "Shows activity and analytics to members and institutions.",
  ],
  result: "The product is finished and online at e-seqr.com.",
  screens: [
    { image: "images/eseqr-home.webp", width: 640, height: 993, phone: true, sample: false, text: "Home page, with a button to scan a code", alt: "The e-SeQR home page on a phone, with sign-in steps and a Scan Now button." },
    { image: "images/eseqr-about.webp", width: 640, height: 993, phone: true, sample: false, text: "What the product is for", alt: "A page introducing the Electronic Secure QR-Code as a way to counter fake records." },
    { image: "images/eseqr-member.webp", width: 640, height: 993, phone: true, sample: false, text: "Plan for members", alt: "The Member plan, listing scanning, record tracking, activity analytics and record collections." },
    { image: "images/eseqr-enterprise.webp", width: 640, height: 993, phone: true, sample: false, text: "Plan for institutions", alt: "The Enterprise plan, listing scanning, institution record management, analytics and self-service QR applications." },
  ],
};

// The student systems tested at MSU Naawan have their own page. Students built them: list Ron's part as testing only,
// and never add the students' names, photos of their documents or any login details.
export const capstones = {
  name: "Student capstone systems",
  type: "Systems built by BSIT students, tested for Mindanao State University – Naawan",
  role: "I test these systems as a part-time quality assurance tester. The students design and build them, and most of these systems have already been defended.",
  steps: [
    "Test each system by hand, from test cases to documented defects.",
    "Check that it works, that it is easy to use and that it meets the project’s requirements.",
    "Give the student developers structured feedback.",
  ],
  groups: [
    { title: "Health and public service", systems: [
      { title: "Hospital Meal Planner", text: "Meal planning and inventory management for MOPH-Manticao." },
      { title: "Tating’s Birthing Home", text: "Information management for a birthing home and family planning clinic." },
      { title: "iMSWDO-AMS", text: "Assistance management for the Municipal Social Welfare and Development Office of Initao, Misamis Oriental." },
      { title: "Sangguniang Kabataan of Naawan", text: "Information management for activities, budget transparency and reporting." },
    ] },
    { title: "Schools and students", systems: [
      { title: "Digital Election System", text: "Elections for the Supreme Student Council of MSU Naawan." },
      { title: "Chronicase", text: "A digital yearbook for Naawan Central School." },
      { title: "EduFinance", text: "Financial management for Naawan Central School." },
      { title: "Student Records Management System" },
      { title: "Learners’ Information System" },
    ] },
    { title: "Tourism and operations", systems: [
      { title: "Manticao Public Market", text: "Rental management for the public market." },
      { title: "LakbayNaawan", text: "An itinerary and cost mapping web application for Naawan tourism." },
      { title: "LAMMS", text: "Attendance monitoring and management." },
      { title: "WoodLand", text: "A suite information management system." },
    ] },
  ],
};

// Strongest first. Projects with an image are the featured ones: they come first on the Work page with their
// screenshot, and the first three also show on Home. The rest are listed under "More projects" with their icon.
// icon is a name from icons.js. alt describes the image, caption is an optional note under it, and result is an optional line on how it turned out.
// status is optional, and is for work still in progress: "Built" then shows as "Building". roles can be "Built", "Tested" and "Designed". They also decide which CV versions show the project.
// Add cv: false to keep a project out of the CV, so that every version stays at two pages. Add work: false to show it only in the CV.
export const projects = [
  {
    title: "TIMO",
    icon: "users",
    text: "A web-based information management system for the MSU-Marawi Faculty Union. My capstone project: I designed, built and tested it.",
    roles: ["Built", "Tested", "Designed"],
    link: { label: "See the TIMO project", url: "#timo" },
    result: "Six union members and officers tried it and rated it 4.6 out of 5.",
    image: "images/timo-home.webp",
    alt: "The TIMO welcome page, with a log in button over a photo of a campus building.",
  },
  {
    title: "Eseqr",
    icon: "graduation-cap",
    text: "A record authentication system by ITS Marawi that uses encrypted QR codes to check IDs, diplomas and other records. I was one of the junior developers and worked on the coding and the testing.",
    roles: ["Built", "Tested"],
    link: { label: "See the Eseqr project", url: "#eseqr" },
    result: "Finished, and online at e-seqr.com.",
    image: "images/eseqr-about.webp",
    alt: "The e-SeQR website, with its shield logo on a phone, a tablet and two computer screens.",
  },
  {
    title: "AMIGO AI",
    status: "In development",
    icon: "landmark",
    text: "An AI-powered municipal ordinance and public service information assistant for Naawan, Misamis Oriental.",
    roles: ["Built"],
    link: { label: "See the AMIGO AI project", url: "#amigo" },
    image: "images/amigo-home.webp",
    alt: "The design of the AMIGO home screen, with a box to type a question.",
  },
  {
    title: "Job Finder",
    icon: "briefcase",
    text: "A private web app for my own job search. It gathers jobs that fit me, checks the companies, and keeps letters, applications and interview plans in one place. I set what it does and its rules. Built with Claude.",
    roles: ["Designed"],
    link: { label: "See the Job Finder project", url: "#jobfinder" },
    cv: false,
    image: "images/job-finder-applications.webp",
    alt: "The Applications page, with a list of jobs and a draft letter waiting for approval.",
    caption: "Sample data",
  },
  {
    title: "Car Home: a new life for an old car stereo",
    icon: "car",
    text: "A lightweight home screen for a 2019 Android car stereo with 1 GB of memory. I set the requirements, directed the design and tested it in my own car, using AI to help write the code.",
    roles: ["Tested", "Designed"],
    link: { label: "See the Car Home project", url: "#carhome" },
    result: "Paired with the open-source app Open Headunit, the stereo now runs wireless and wired Android Auto, with no new hardware.",
    cv: false,
    image: "images/car-home.webp",
    alt: "The Car Home screen, with a large phone connection card, the time, speed, maps, voice and music buttons.",
    caption: "Design preview",
  },
  {
    title: "Gold & EURUSD Trading Dashboard",
    icon: "chart-candlestick",
    text: "A personal research and UI project: one simple page that shows the news, bias, charts and risk that matter before a trade. I set the strategy, rules and design direction. Built with Claude.",
    roles: ["Designed"],
    link: { label: "See the dashboard project", url: "#dashboard" },
    cv: false,
    image: "images/trading-dashboard-summary.webp",
    alt: "The dashboard’s summary page, with a chart for gold and one for EURUSD.",
    caption: "Sample data",
  },
  {
    title: "Student capstone systems",
    icon: "list-checks",
    text: "Thirteen systems built by BSIT students at MSU Naawan, for health care, schools, local government and tourism. I test them and report what needs fixing.",
    roles: ["Tested"],
    link: { label: "See the systems I tested", url: "#capstones" },
    cv: false,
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
  {
    title: "Local RAG and NLP system",
    icon: "search-check",
    text: "Question answering that is grounded in documents and cites the ordinances it draws on.",
    roles: ["Built"],
    work: false,
  },
  {
    title: "AI agents",
    icon: "bot",
    text: "Multi-agent workflows, explored and implemented with CrewAI.",
    roles: ["Built"],
    work: false,
  },
];

// What visitors can ask you to do. The home page button opens this list. link shows an example of the work.
export const services = [
  {
    title: "Web systems", icon: "code",
    text: "Web applications and information systems, from the database to the screens people use.",
    link: { label: "See my projects", url: "#work" },
  },
  {
    title: "Websites", icon: "globe",
    text: "WordPress and Elementor sites: updates, maintenance, fixes and improvements to how they work.",
    link: { label: "See my experience", url: "#experience" },
  },
  {
    title: "Software testing", icon: "search-check",
    text: "Test plans, test cases and clear bug reports, checked by hand or automated with Cypress, Selenium and Playwright.",
    link: { label: "See what testing showed on TIMO", url: "#timo" },
  },
  {
    title: "Interface design", icon: "pen-tool",
    text: "Wireframes and screens in Figma and Adobe XD, for websites and phone apps.",
    link: { label: "See the AMIGO AI design", url: "#amigo" },
  },
  {
    title: "Branding and graphics", icon: "palette",
    text: "Logos, branding and promotional material for local businesses, made as Graphicrawn.",
    link: { label: "See the designs on Instagram", url: "https://www.instagram.com/graphicrawn" },
  },
];

export const skills = [
  { title: "Testing", icon: "flask-conical", role: "Tested", text: "Test planning, test case design, defect reporting, and functional, regression and usability testing. Automation with Cypress, Selenium and Playwright." },
  { title: "Building", icon: "code", role: "Built", text: "HTML, CSS, JavaScript, TypeScript, React and Vue. Python, PHP and Node.js. Git." },
  { title: "Databases", icon: "database", role: "Built", text: "PostgreSQL, MySQL and SQL. Database design, loading and checking large data files, and writing queries to analyze them." },
  { title: "Artificial intelligence", icon: "brain-circuit", role: "Built", text: "Retrieval-augmented generation (RAG), natural language processing (NLP), CrewAI, Ollama and running language models locally." },
  { title: "Designing", icon: "pen-tool", role: "Designed", text: "Wireframes and interfaces in Figma and Adobe XD. Branding, logos and promotional material in Canva and Photoshop." },
  { title: "Web and IT support", icon: "monitor-cog", role: "Supported", text: "WordPress, Elementor, website maintenance, troubleshooting, user support, Microsoft Office and Google Workspace." },
  { title: "Networking", icon: "network", role: "Supported", text: "Network design, IP addressing and subnetting (VLSM), VLANs, OSPF routing, access control lists, port security, DHCP and DNS, practiced in Cisco Packet Tracer." },
  { title: "Managing projects", icon: "list-checks", text: "Project planning, requirements analysis, the software development lifecycle, Agile and Scrum." },
];

export const experience = [
  {
    title: "Quality Assurance Tester (part-time)",
    place: "Mindanao State University – Naawan",
    dates: "Dec 2024 to present",
    link: { label: "See the systems I tested", url: "#capstones" },
    points: [
      "Test student capstone projects by hand (thirteen so far) and document their defects.",
      "Review functionality, usability and compliance with project requirements.",
      "Give student developers structured feedback as QA reviewer and technical adviser.",
    ],
  },
  {
    title: "Web Administrator / Computer Operator II",
    place: "Mindanao State University – Naawan",
    dates: "Jun 2024 to Dec 2024",
    document: { title: "Certificate of Employment, MSU Naawan", file: "certificates/msu-naawan-employment.pdf", preview: "certificates/msu-naawan-employment.webp" },
    points: [
      "Maintained and updated the university website with WordPress and Elementor.",
      "Ran functional and regression tests before deployments.",
      "Resolved website issues with developers and staff.",
      "Contributed to UX and UI improvements through wireframes and user feedback.",
    ],
  },
  {
    title: "Junior Software Developer / Quality Assurance Engineer",
    place: "Marawi IT Solutions (ITS Marawi)",
    dates: "Jul 2022 to May 2024",
    document: { title: "Certificate of Internship, ITS Marawi", file: "certificates/its-marawi-internship.pdf", preview: "certificates/its-marawi-internship.webp" },
    points: [
      "Started with on-the-job training in July 2022, then became a junior developer and quality assurance engineer in March 2023.",
      "Developed and tested web applications with React, Vue.js and JavaScript.",
      "Tested by hand and with Cypress, then logged, tracked and verified bug fixes.",
      "Worked in Agile teams with daily stand-ups and sprint planning.",
      "Assisted with UX and UI design, prototyping and usability testing.",
    ],
  },
];

export const education = [
  { title: "Master of Science in Information Technology", place: "Liceo de Cagayan University", dates: "Sep 2026 to present" },
  { title: "Bachelor of Science in Information Technology, Database Systems", place: "Mindanao State University – Main Campus", dates: "Jan 2023",
    document: { title: "Diploma, Mindanao State University", file: "certificates/msu-diploma.pdf", preview: "certificates/msu-diploma.webp" } },
];

// To add a certificate: upload it to the certificates folder, then copy a line below.
// Only title is needed. file is what visitors download, preview is the picture they see first,
// verify is a link where they can check it, and courses lists the certificates inside a program.
export const certificates = [
  { title: "AI and Cyber Leadership Summit 2026", issuer: "University of Maryland Global Campus in Europe, online", status: "Oct 2026", file: "certificates/ai-cyber-leadership-summit-2026.pdf", preview: "certificates/ai-cyber-leadership-summit-2026.webp" },
  { title: "Google Project Management Certificate", issuer: "Google on Coursera, 7 courses", status: "Jun 2026", file: "certificates/google-project-management.pdf", preview: "certificates/google-project-management.webp", verify: "https://coursera.org/verify/professional-cert/RBWYJ4IMPV0M", courses: [
    { title: "Foundations of Project Management", status: "Jun 2025", file: "certificates/foundations-of-project-management.pdf", preview: "certificates/foundations-of-project-management.webp", verify: "https://coursera.org/verify/J0RE5Z4NCY7I" },
    { title: "Project Initiation: Starting a Successful Project", status: "Jul 2025", file: "certificates/project-initiation.pdf", preview: "certificates/project-initiation.webp", verify: "https://coursera.org/verify/36BHUFO7MFGB" },
    { title: "Project Planning: Putting It All Together", status: "Jul 2025", file: "certificates/project-planning.pdf", preview: "certificates/project-planning.webp", verify: "https://coursera.org/verify/10RZK02YNWV8" },
    { title: "Project Execution: Running the Project", status: "Oct 2025", file: "certificates/project-execution.pdf", preview: "certificates/project-execution.webp", verify: "https://coursera.org/verify/W0DAIJ9X5OSV" },
    { title: "Agile Project Management", status: "Oct 2025", file: "certificates/agile-project-management.pdf", preview: "certificates/agile-project-management.webp", verify: "https://coursera.org/verify/WRGK9UHEJJ74" },
    { title: "Capstone: Applying Project Management in the Real World", status: "Jun 2026", file: "certificates/capstone-project-management.pdf", preview: "certificates/capstone-project-management.webp", verify: "https://coursera.org/verify/E43YA7MZNY50" },
    { title: "Accelerate Your Job Search with AI", status: "Jun 2026", file: "certificates/accelerate-your-job-search-with-ai.pdf", preview: "certificates/accelerate-your-job-search-with-ai.webp", verify: "https://coursera.org/verify/3QSFMX8O5E50" },
  ] },
  { title: "Google AI Essentials", issuer: "Google on Coursera, 5 courses, with Credly badge", status: "Jun 2026", file: "certificates/google-ai-essentials.pdf", preview: "certificates/google-ai-essentials.webp", verify: "https://coursera.org/verify/specialization/ZHMBSB0JFOV1", courses: [
    { title: "Introduction to AI", status: "Jun 2026", file: "certificates/introduction-to-ai.pdf", preview: "certificates/introduction-to-ai.webp", verify: "https://coursera.org/verify/S8SEYLC3UYOD" },
    { title: "Maximize Productivity with AI Tools", status: "Jun 2026", file: "certificates/maximize-productivity-with-ai-tools.pdf", preview: "certificates/maximize-productivity-with-ai-tools.webp", verify: "https://coursera.org/verify/OJQZHID3ARXX" },
    { title: "Discover the Art of Prompting", status: "Jun 2026", file: "certificates/discover-the-art-of-prompting.pdf", preview: "certificates/discover-the-art-of-prompting.webp", verify: "https://coursera.org/verify/C005N1BFRS3N" },
    { title: "Use AI Responsibly", status: "Jun 2026", file: "certificates/use-ai-responsibly.pdf", preview: "certificates/use-ai-responsibly.webp", verify: "https://coursera.org/verify/NFTHO8GYS6DD" },
    { title: "Stay Ahead of the AI Curve", status: "Jun 2026", file: "certificates/stay-ahead-of-the-ai-curve.pdf", preview: "certificates/stay-ahead-of-the-ai-curve.webp", verify: "https://coursera.org/verify/TWV5MX4SGW9W" },
  ] },
  { title: "Playwright Power Techniques: Fast and Reliable Web Testing", issuer: "Coursera", status: "Jan 2026", file: "certificates/playwright-power-techniques.pdf", preview: "certificates/playwright-power-techniques.webp", verify: "https://coursera.org/verify/AW8YK2P6XMRF" },
  { title: "Digital Engagement Platform Training: Microsoft 365", issuer: "Infobytes Solutions", status: "Nov 2024", file: "certificates/microsoft-365.pdf", preview: "certificates/microsoft-365.webp" },
  { title: "Training-Workshop on IEC/CEPA Production", issuer: "Mindanao State University – Naawan", status: "Jun 2024", file: "certificates/iec-cepa-production.pdf", preview: "certificates/iec-cepa-production.webp" },
  { title: "Graphic Design with Canva", issuer: "DigitaljobsPH and DICT, 72 hours", status: "Dec 2023", file: "certificates/graphic-design-canva.pdf", preview: "certificates/graphic-design-canva.webp" },
  { title: "1st Ranao ICT Summit", issuer: "DICT", status: "May 2023", file: "certificates/ranao-ict-summit.pdf", preview: "certificates/ranao-ict-summit.webp" },
  { title: "College Service Awardee", issuer: "MSU College of Information and Computing Sciences", status: "Jan 2023", file: "certificates/college-service-awardee.pdf", preview: "certificates/college-service-awardee.webp" },
  { title: "Rural Impact Sourcing Workshop Orientation", issuer: "DICT", status: "Apr 2018", file: "certificates/rural-impact-sourcing.pdf", preview: "certificates/rural-impact-sourcing.webp" },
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
