import dheerajPhoto from "../dheeraj_bhor.png";

const profile = {
  name: "Dheeraj Bhor",
  title: "Full Stack Developer (React, Laravel, MySQL)",
  location: "Pune, Maharashtra",
  email: "dheerajbhor77@gmail.com",
  phone: "+91 7219463623",
  photoUrl: dheerajPhoto,
  linkedinUrl: "",
  summary:
    "Full Stack Developer with 2+ years of experience building scalable web and mobile applications. Strong in system design, API development, modern frontend architecture, and performance optimization with clean, reusable code.",
  longSummary:
    "I build end-to-end products across web and mobile using React.js, Laravel, and MySQL. I care about scalable architecture, clean APIs, and responsive UIs, and I optimize for performance with modular components, lazy loading and query tuning. My Data Science foundation helps me approach problems with structure and measurable outcomes.",
  highlights: [
    { label: "Experience", value: "2+ yrs" },
    { label: "Reliability", value: "99.9%" },
    { label: "Performance gains", value: "25%+" },
  ],
  focusAreas: [
    {
      kicker: "Frontend",
      title: "Modern React UI",
      text: "Reusable components, responsive layouts, and accessible design with performance-first patterns like code splitting and lazy loading.",
    },
    {
      kicker: "Backend",
      title: "APIs & Architecture",
      text: "Secure authentication (RBAC), clean REST APIs, and scalable systems with practical system design decisions.",
    },
    {
      kicker: "Database",
      title: "MySQL Optimization",
      text: "Query tuning, latency reduction, and data integrity improvements for production-ready apps.",
    },
    {
      kicker: "Delivery",
      title: "Ship to Production",
      text: "End-to-end ownership: build, test, deploy, and iterate with stable releases and clean code practices.",
    },
  ],
  skills: {
    Languages: ["Python", "JavaScript", "PHP", "HTML", "CSS"],
    "Frameworks & Libraries": ["React.js", "Laravel", "Django", "Flask", "React Native"],
    Databases: ["MySQL", "MongoDB"],
    Tools: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "REST APIs", "PWA"],
  },
  experience: [
    {
      role: "Full Stack Developer",
      company: "Tipic Consultec Pvt. Ltd.",
      period: "Feb 2024 - Present",
      bullets: [
        "Engineered and maintained scalable web and mobile applications using React.js, Laravel, MySQL, and React Native, ensuring 99.9% reliability.",
        "Established secure authentication systems (RBAC) and designed responsive admin dashboards for efficient data management.",
        "Boosted performance by 25% through code splitting, lazy loading, and API architecture optimization.",
        "Improved API response efficiency and reduced latency through backend optimization and MySQL query tuning.",
        "Managed end-to-end development and deployment, delivering stable, production-ready applications.",
        "Collaborated across cross-functional teams to translate requirements into scalable technical solutions and ensure timely delivery.",
      ],
    },
  ],
  projects: [
    {
      name: "SKS Application",
      stack: ["React Native", "Laravel", "MySQL"],
      bullets: [
        "Improved data accessibility by 45% by directing development of a mobile-first reporting system.",
        "Decreased task allocation time by 35% by building a manager dashboard using React Native and REST APIs.",
        "Lowered processing time by 30% through backend optimization using Laravel and MySQL query tuning.",
      ],
    },
    {
      name: "NurserySeva",
      stack: ["React.js (PWA)", "Laravel", "MySQL"],
      bullets: [
        "Lessened manual effort by 50% by engineering a PWA with bulk stock upload and inventory management.",
        "Improved billing accuracy by 40% through automated invoice and payment workflows.",
        "Achieved 25% faster load times by optimizing frontend performance and delivery challan flows.",
      ],
    },
    {
      name: "EmpPluse",
      stack: ["Laravel", "REST APIs"],
      bullets: [
        "Architected a geolocation and selfie-based attendance system to ensure secure workforce tracking.",
        "Increased user compliance by 40% via configurable attendance logic and push notifications.",
        "Diminished data discrepancies by 28% through API optimization and real-time validation.",
      ],
    },
  ],
  education: {
    degree: "Bachelor of Engineering in Computer Engineering | Honours in Data Science",
    college: "Sinhgad College of Engineering, Pune",
    year: "Aug 2022",
  },
};

export default profile;
