import portrait from "@/assets/leela-suit-portrait.webp.asset.json";
import p01 from "@/assets/ooc-01.jpg.asset.json";
import p02 from "@/assets/ooc-02.jpg.asset.json";
import p03 from "@/assets/ooc-03.jpg.asset.json";
import p05 from "@/assets/ooc-05.jpg.asset.json";
import p06 from "@/assets/ooc-06.jpg.asset.json";
import p07 from "@/assets/ooc-07.jpg.asset.json";
import p08 from "@/assets/ooc-08.jpg.asset.json";
import p09 from "@/assets/ooc-09.jpg.asset.json";
import p10 from "@/assets/ooc-10.jpg.asset.json";
import certSap from "@/assets/cert-sap.jpg.asset.json";
import certMl from "@/assets/cert-ml.jpg.asset.json";
import certHackathon from "@/assets/cert-hackathon.jpg.asset.json";
import certGpu from "@/assets/cert-gpu.jpg.asset.json";
import certFullstack from "@/assets/cert-fullstack.jpg.asset.json";
import certPhotoshop from "@/assets/cert-photoshop.jpg.asset.json";
import resume from "@/assets/resume.pdf.asset.json";

/** The professional suit photo: used at the top of the page and in About Me. */
export const portraitUrl = portrait.url;

/** The resume PDF behind every "Resume" button. */
export const resumeUrl = resume.url;

export const photoIntro = {
  tagline: "No plot. No particular theme. Just moments worth keeping.",
  text: [
    "Out Of Context is where I keep the things I notice when I'm not looking for anything — a sky turning orange, a road shining after rain, someone rowing home at dusk.",
    "There's no story to follow and no caption to explain it. I frame the moment, keep it, and let you decide what it means.",
  ],
};

export const links = {
  email: "leeladevikm@gmail.com",
  linkedin: "https://www.linkedin.com/in/leela-devi-4b9ba7441",
  github: "https://github.com/leela-29",
  instagram: "https://www.instagram.com/outofcontext.click",
};

export const roles = ["Web Developer", "IT Support", "AI", "SAP / ERP"];

export const heroLinks = [
  { label: "LinkedIn", href: links.linkedin },
  { label: "GitHub", href: links.github },
  { label: "Shark Arena demo", href: "https://shark-arena-ai.vercel.app" },
  { label: "Instagram", href: links.instagram },
];

export type ProfileId = "leela" | "recruiter" | "developer" | "creative";
export type SectionId = "originals" | "experience" | "moments" | "skills" | "about" | "journey" | "photos";

export const profiles: {
  id: ProfileId;
  name: string;
  note: string;
  playing: string;
  tile: string;
  order: SectionId[];
}[] = [
  {
    id: "leela",
    name: "Leela",
    note: "The full series, in order",
    playing: "the full series, start to finish",
    tile: "var(--tile-red)",
    order: ["originals", "experience", "moments", "skills", "about", "journey", "photos"],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    note: "Story, credentials & skills first",
    playing: "the story, credentials and skills first",
    tile: "var(--tile-teal)",
    order: ["about", "experience", "journey", "moments", "skills", "originals", "photos"],
  },
  {
    id: "developer",
    name: "Developer",
    note: "Projects, stack & tools first",
    playing: "projects and the tech stack first",
    tile: "var(--tile-green)",
    order: ["originals", "skills", "experience", "moments", "journey", "about", "photos"],
  },
  {
    id: "creative",
    name: "Creative",
    note: "Photographs & the story arc first",
    playing: "photographs and the story arc first",
    tile: "var(--tile-amber)",
    order: ["photos", "about", "originals", "journey", "experience", "skills", "moments"],
  },
];

export const projects = [
  {
    title: "Buildfolio",
    genre: "AI · Career platform",
    tagline: "AI-powered resume builder & career support platform",
    tile: "var(--tile-red)",
    points: [
      "Resume builder with ATS analysis that flags what to improve",
      "AI GitHub profile analysis and a “LinkedIn Roaster” for profile feedback",
      "Resume photo editor with background removal",
      "Recommends companies by skill and suggests what to learn next",
    ],
    tech: ["Gemini API", "ATS analysis", "OCR", "PDF.js"],
    links: [
      {
        label: "Download",
        href: "https://drive.google.com/uc?export=download&id=1Mgkch7Z7gpDF06t1PqZFmGkbfJHhDbrz",
      },
    ],
  },
  {
    title: "Shark Arena",
    genre: "AI · Pitch simulator",
    tagline: "Founders practise pitching to AI investor personas",
    tile: "var(--tile-amber)",
    points: [
      "Investor personas ask AI-generated questions in real time",
      "Instant feedback on every pitch so founders can sharpen the story",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Gemini API"],
    links: [
      { label: "Watch demo", href: "https://shark-arena-ai.vercel.app" },
      { label: "Source", href: "https://github.com/leela-29/pitch-ai-shark-tank" },
    ],
  },
  {
    title: "Agaram Yoga",
    genre: "Wellness · Multi-page site",
    tagline: "Yoga and meditation platform with a wellness shop",
    tile: "var(--tile-green)",
    points: [
      "Yoga practices, guided meditation and progress tracking",
      "Microsoft 365 access request and approval workflow concept with SharePoint and Power Automate",
    ],
    tech: ["HTML", "CSS", "JavaScript", "PHP", "SharePoint", "Power Automate"],
    links: [] as { label: string; href: string }[],
  },
  {
    title: "CraftLink Hub",
    genre: "Microsoft 365 · Collaboration & automation",
    tagline: "A private SharePoint hub with automated promotion approvals for a fictional retail cooperative",
    tile: "var(--tile-teal)",
    points: [
      "Replaced nested folders with a metadata-driven library: 7 custom columns and 4 views",
      "Microsoft Lists intake feeding a two-branch Power Automate approval with Outlook confirmations",
      "Traced a failed approval run to a wrong reviewer address and brought Flow checker from 5 errors to 0",
    ],
    tech: ["SharePoint Online", "Microsoft Lists", "Power Automate", "Microsoft Forms"],
    links: [],
  },
  {
    title: "CloudCraft",
    genre: "Microsoft 365 · Digital workplace capstone",
    tagline: "A working Microsoft 365 workplace built from a new tenant for a fictional software company",
    tile: "var(--tile-violet)",
    points: [
      "Users, licences and groups for six departments, with MFA and least-privilege admin roles",
      "Teams, SharePoint sites, shared mailboxes and OneDrive set up around product delivery",
      "Access Request list with a Power Automate approval and a Power Apps form, ending in a Developer Onboarding process",
    ],
    tech: ["Entra ID", "Exchange Online", "Teams", "SharePoint", "Power Automate", "Power Apps", "Intune"],
    links: [],
  },
  {
    title: "AquaPure",
    genre: "Microsoft 365 · Workflow automation",
    tagline: "Lab result exceptions tracked from intake to closure for a fictional water treatment company",
    tile: "var(--tile-ink)",
    points: [
      "Microsoft Forms intake that creates Quality Exception Cases with a generated reference number",
      "Four Power Automate flows: intake, approval, Planner task creation and overdue reminders",
      "Teams workspace, SharePoint document library and a ten-case test script for the full process",
    ],
    tech: ["SharePoint", "Microsoft Lists", "Forms", "Power Automate", "Planner", "Teams"],
    links: [],
  },
];

export const experience = [
  {
    role: "IT Intern",
    company: "CIE Automotive",
    where: "Jigani · IT department",
    when: "Current",
    text: "Interning in the IT department, working in an SAP environment.",
  },
  {
    role: "Microsoft 365 Support Analyst",
    company: "Aara Workplace",
    where: "Part-time · Online",
    when: "June 2026 – Present",
    text: "Part-time online role in a Microsoft 365 support environment.",
  },
];

export const moments: { title: string; by: string; when: string; image?: string }[] = [
  {
    title: "Business Processes in SAP S/4HANA Sourcing and Procurement",
    by: "SAP Learning · Beginner level",
    when: "October 2026",
    image: certSap.url,
  },
  {
    title: "Machine Learning Bootcamp: Python, Projects & Deployment",
    by: "Udemy · 66.5 hours",
    when: "October 2026",
    image: certMl.url,
  },
  {
    title: "PromptWars × The Prompt Arena Hackathon",
    by: "Pondicherry University IIC · Google for Developers · Hack2Skill",
    when: "October 2026",
    image: certHackathon.url,
  },
  {
    title: "GPU Architectures and Programming",
    by: "NPTEL / IIT Kharagpur · 12 weeks",
    when: "January – April 2026",
    image: certGpu.url,
  },
  {
    title: "The Complete Full-Stack Web Development Bootcamp",
    by: "Udemy · 62 hours · 16 projects",
    when: "January 2026",
    image: certFullstack.url,
  },
  {
    title: "Multimedia – Adobe Photoshop",
    by: "TYCL Youth Resource Centre",
    when: "July – August 2022",
    image: certPhotoshop.url,
  },
  {
    title: "Cybersecurity Analyst Job Simulation",
    by: "Tata, via Forage",
    when: "June 2026",
  },
];

export const sectionMeta: Record<SectionId, { label: string; blurb: string; tile: string }> = {
  originals: { label: "My Projects", blurb: `${projects.length} originals`, tile: "var(--tile-red)" },
  experience: { label: "Experience", blurb: `${experience.length} roles`, tile: "var(--tile-teal)" },
  moments: { label: "Top Moments", blurb: `${moments.length} credentials`, tile: "var(--tile-amber)" },
  skills: { label: "My Skills", blurb: "8 categories", tile: "var(--tile-teal)" },
  about: { label: "About Me", blurb: "The lead", tile: "var(--tile-violet)" },
  journey: { label: "My Journey", blurb: "2022 – 2027", tile: "var(--tile-green)" },
  photos: { label: "Out Of Context", blurb: "Photography", tile: "var(--tile-ink)" },
};

export const skills = [
  {
    name: "Languages",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "PHP", "Python", "C", "C++"],
  },
  {
    name: "Frontend",
    items: [
      "React",
      "React Hooks",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap 5",
      "Flexbox",
      "Grid",
      "jQuery",
      "DOM Manipulation",
    ],
  },
  {
    name: "Backend & APIs",
    items: ["Node.js", "Express.js", "EJS", "REST APIs", "API integration", "Authentication", "JWT"],
  },
  { name: "Databases", items: ["SQL", "PostgreSQL", "SQLite", "MongoDB Atlas"] },
  {
    name: "SAP & ERP",
    items: [
      "SAP S/4HANA sourcing & procurement",
      "SAP MM procurement processes",
      "ERP fundamentals",
      "Enterprise workflows",
    ],
  },
  {
    name: "Enterprise Tools",
    items: ["Microsoft 365", "SharePoint", "Power Automate", "Teams", "Outlook", "Microsoft Office"],
  },
  {
    name: "AI & Tools",
    items: [
      "Gemini API",
      "AI-assisted feedback",
      "Resume / ATS analysis",
      "OCR",
      "PDF.js",
      "PWA",
      "Git",
      "GitHub",
      "Bash",
      "GitHub Pages",
    ],
  },
  {
    name: "Interests",
    items: ["Photography", "Photo editing", "Badminton", "Volleyball"],
  },
];

export const journey = [
  {
    ep: "E1",
    when: "July – August 2022",
    title: "The First Frame",
    text: "Trains in Adobe Photoshop at TYCL Youth Resource Centre and starts editing photographs.",
  },
  {
    ep: "E2",
    when: "January 2026",
    title: "Full Stack",
    text: "Completes a 62-hour full-stack bootcamp: React, Node.js, Express, PostgreSQL and 16 projects.",
  },
  {
    ep: "E3",
    when: "January – April 2026",
    title: "Under The Hood",
    text: "Twelve weeks of GPU Architectures and Programming with NPTEL / IIT Kharagpur.",
  },
  {
    ep: "E4",
    when: "June 2026",
    title: "On The Job",
    text: "Joins Aara Workplace part-time as a Microsoft 365 Support Analyst, and completes Tata's Cybersecurity Analyst simulation.",
  },
  {
    ep: "E5",
    when: "October 2026",
    title: "Enterprise Mode",
    text: "Pitches at the PromptWars × The Prompt Arena hackathon, then completes SAP S/4HANA Sourcing and Procurement and a 66.5-hour Machine Learning bootcamp.",
  },
  {
    ep: "E6",
    when: "Now",
    title: "Inside The Enterprise",
    text: "Interning in the IT department at CIE Automotive, Jigani, working in an SAP environment.",
  },
  {
    ep: "Finale",
    when: "2027",
    title: "Graduation Day",
    text: "Integrated M.Sc. Computer Science at Pondicherry University, expected to wrap in 2027.",
  },
];

export const facts = [
  { label: "Degree", value: "Integrated M.Sc. Computer Science", sub: "Pondicherry University · 2027" },
  { label: "Current role", value: "IT Intern · SAP environment", sub: "CIE Automotive, Jigani · IT department" },
  { label: "Languages I speak", value: "English · Tamil · Hindi · Telugu", sub: "Based in Puducherry, India" },
  { label: "Looking for", value: "Web, IT support & SAP / ERP roles", sub: "AI, functional and application support" },
];

export const photos = [
  { src: p10.url, alt: "A lone fisherman rowing under an orange sunset", href: "Dfr-2GwiBQN" },
  { src: p06.url, alt: "A lamp-lit street at dusk with a scooter riding away", href: "DgA3MRxDgjl" },
  { src: p09.url, alt: "A mountain reflected in a still lake under heavy clouds", href: "DftUxkQCGgx" },
  { src: p02.url, alt: "Sunlight falling through trees onto a wet forest road", href: "DgLQ0YxCJCT" },
  { src: p07.url, alt: "A maroon motorbike parked on a rain-soaked road", href: "DgAzMYrDlYO" },
  { src: p01.url, alt: "Storm clouds glowing orange at sunset", href: "DgAvIg0DuQ3" },
  { src: p03.url, alt: "A rainy tree-lined highway", href: "DgLS4dlDoi7" },
  { src: p08.url, alt: "Green leaves against a bright blue sky", href: "DfubXRxjuu7" },
  { src: p05.url, alt: "Nephophile: a collage of skies in five colours", href: "DgdKKPzgQ7k" },
].map((p) => ({ ...p, href: `${links.instagram}/p/${p.href}/` }));
