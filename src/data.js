export const SITE = {
  name: "Justin Kelly",
  role: "Software Development Engineer",
  email: "justinkellydev@gmail.com",
  github: "https://github.com/justinkellydev",
  linkedin: "https://linkedin.com/in/justinkellydev",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export const EXPERIENCE = [
  {
    company: "CurveBeam AI",
    location: "Hatfield, PA",
    span: "2022 – Present",
    roles: [
      { title: "Software Development Engineer", dates: "May 2026 – Present" },
      { title: "Internal Application Developer", dates: "June 2022 – May 2026" },
    ],
    highlights: [
      "Write and maintain Python code for CT machine acquisition software, covering image capture and data handling, and take part in design and code reviews that uphold quality and regulatory standards.",
      "Built a scout localizer feature and integrated it into the existing acquisition codebase, giving operators a preview scan to position the patient and define the scan region.",
      "Replaced a paper-based engineering process with a software workflow and electronic signatures, designed with engineering and quality stakeholders to improve how nonconforming product is identified, documented, and evaluated.",
      "Automated ESXi production server deployment with PowerShell, cutting environment setup time by 50%.",
      "Own JavaScript customizations and integrations for Microsoft Dynamics 365 CRM and Oracle NetSuite ERP, from requirements gathering through design, testing, stakeholder demos, and deployment.",
    ],
  },
  {
    company: "HCL Technologies",
    location: "Remote",
    span: "2021",
    roles: [{ title: "Digital Engineering Intern", dates: "June 2021 – Aug. 2021" }],
    highlights: [
      "Developed a custom data visualization plugin for an open-source project using JavaScript, Elasticsearch, HTML, and CSS.",
      "Built a JavaScript dashboard that streamlines REST API data retrieval and presents it as interactive visualizations for internal stakeholders.",
    ],
  },
  {
    company: "Pennsylvania State University",
    location: "University Park, PA",
    span: "2019 – 2022",
    roles: [{ title: "Service Desk Consultant", dates: "Aug. 2019 – May 2022" }],
    highlights: [
      "Provided remote and in-person support for students and faculty across connectivity, VPN, software installation, and printer issues, logging every interaction in ServiceNow.",
    ],
  },
];

export const EDUCATION = {
  school: "The Pennsylvania State University",
  degree: "B.S. Information Sciences and Technology, Design and Development",
  year: "2022",
  notes: ["Minor in Security and Risk Analysis", "THON volunteer, fundraising for families affected by pediatric cancer"],
};

export const STACK = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "PowerShell", "SQL", "HTML / CSS"],
  },
  {
    category: "Platforms & Tools",
    items: ["Microsoft Dynamics 365 CRM", "Oracle NetSuite ERP", "MySQL", "VMware ESXi", "Elasticsearch", "Git"],
  },
  {
    category: "Domains",
    items: ["Medical Device Software", "Regulated Software", "Quality Systems", "Business Process Automation"],
  },
  {
    category: "Practices",
    items: ["Agile / Scrum", "Requirements Gathering", "Unit Testing", "Technical Design Docs", "REST API Integration"],
  },
];

// Professional work: code is proprietary, so cards describe problem and outcome rather than link to repos.
export const PROJECTS = [
  {
    name: "CT Scout Localizer",
    org: "CurveBeam AI",
    year: null,
    desc: "Added a scout localizer to CT acquisition software. Operators take a quick preview scan to position the patient and define the scan region before the full acquisition.",
    tags: ["Python", "Medical Device"],
  },
  {
    name: "Nonconforming Product Workflow",
    org: "CurveBeam AI",
    year: "2023",
    desc: "Turned a manual, paper-based engineering procedure into a software workflow with electronic signatures, improving how nonconforming product is identified, documented, and evaluated across the organization.",
    tags: ["Python", "MySQL", "Process Automation"],
  },
  {
    name: "ESXi Deployment Automation",
    org: "CurveBeam AI",
    year: "2023",
    desc: "Scripted production server provisioning in PowerShell, cutting environment setup time by 50% and making infrastructure builds faster and more consistent.",
    tags: ["PowerShell", "VMware ESXi", "Automation"],
  },
  {
    name: "Dynamics 365 CRM Customizations",
    org: "CurveBeam AI",
    year: "2022 – Now",
    desc: "End-to-end JavaScript customizations for sales, marketing, customer service, and regulatory affairs teams, from requirements and technical design through testing, demos, and deployment.",
    tags: ["JavaScript", "Dynamics 365", "CRM"],
  },
  {
    name: "NetSuite Integrations",
    org: "CurveBeam AI",
    year: "2022 – Now",
    desc: "JavaScript scripts and third-party integrations in Oracle NetSuite that automate routine accounting tasks and improve the day-to-day experience for finance teams.",
    tags: ["JavaScript", "Oracle NetSuite", "API Integration"],
  },
  {
    name: "Quality Management Software",
    org: "CurveBeam AI",
    year: null,
    desc: "Enhanced internal quality management software with a more dynamic frontend, optimized MySQL performance, and comprehensive unit tests and technical documentation.",
    tags: ["Python", "MySQL", "Unit Testing"],
  },
  {
    name: "Elasticsearch Visualization Plugin",
    org: "HCL Technologies",
    year: "2021",
    desc: "Built a custom data visualization plugin for an open-source project, plus a dashboard that turns REST API data into interactive visualizations for internal stakeholders.",
    tags: ["JavaScript", "Elasticsearch", "REST APIs"],
  },
];

export const TAG_COLORS = {
  "JavaScript": "#f7df1e",
  "Python": "#60a5fa",
  "PowerShell": "#818cf8",
  "MySQL": "#38bdf8",
  "Dynamics 365": "#0ea5e9",
  "CRM": "#67e8f9",
  "Oracle NetSuite": "#fb923c",
  "VMware ESXi": "#a3e635",
  "REST APIs": "#34d399",
  "API Integration": "#34d399",
  "Automation": "#c084fc",
  "Process Automation": "#c084fc",
  "Medical Device": "#fda4af",
  "Elasticsearch": "#f472b6",
  "Unit Testing": "#2dd4bf",
};
