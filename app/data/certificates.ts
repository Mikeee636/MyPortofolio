export interface CertificateItem {
  id: string;
  number: string;
  issuer: string;
  date: string;
  title: string;
  image: string;
  color: "lavender" | "peach" | "blue";
  description: string;
  skills: string[];
}

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "cert-001",
    number: "01",
    issuer: "IBM SKILLSBUILD · HACKTIV8",
    date: "OCT 2026",
    title: "AI Agent for Data Analysis",
    image: "/assets/certificates/cert-001.png",
    color: "lavender",
    description:
      "Certificate of completion for the IBM SkillsBuild University Education program hosted by Hacktiv8 Indonesia on Data & AI Agent for Data Analysis (9 hours of training and final capstone project completion).",
    skills: ["AI Agent", "Data Analysis", "IBM SkillsBuild", "Hacktiv8 Indonesia"],
  },
  {
    id: "cert-002",
    number: "02",
    issuer: "GOOGLE FOR EDUCATION",
    date: "OCT 2026",
    title: "Gemini Certified Student (University)",
    image: "/assets/certificates/cert-002.png",
    color: "peach",
    description:
      "Official Gemini Certified Student — University credential from Google for Education recognizing foundational knowledge, skills, and competencies in using Google AI (valid through October 2029).",
    skills: ["Google AI", "Gemini", "Generative AI", "Prompting"],
  },
  {
    id: "cert-003",
    number: "03",
    issuer: "SMARTBRIDGE · SKILLWALLET",
    date: "NOV 2026",
    title: "LastMile 2026 Internship MongoDB MERN Developer",
    image: "/assets/certificates/cert-003.jpg",
    color: "blue",
    description:
      "Certificate of completion for the LastMile 2026 Internship Program – Indonesia organized by SmartBridge with a specialization as a MongoDB MERN Developer.",
    skills: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    id: "cert-004",
    number: "04",
    issuer: "ORACLE ACADEMY",
    date: "NOV 2024",
    title: "Java Fundamentals",
    image: "/assets/certificates/cert-004.png",
    color: "peach",
    description:
      "Award of Course Completion from Oracle Academy for successfully completing all coursework and assignments in Java Fundamentals.",
    skills: ["Java", "Object-Oriented Programming", "Problem Solving", "Oracle Academy"],
  },
  {
    id: "cert-005",
    number: "05",
    issuer: "MONGODB",
    date: "SEP 2026",
    title: "MongoDB Node.js Developer Path for SmartBridge",
    image: "/assets/certificates/cert-005.png",
    color: "lavender",
    description:
      "Official Proof of Completion certificate from MongoDB for successfully completing the MongoDB Node.js Developer Path for SmartBridge learning track.",
    skills: ["MongoDB", "Node.js", "NoSQL Schema Design", "Aggregation Pipeline"],
  },
  {
    id: "cert-006",
    number: "06",
    issuer: "DPM FTI UNTAR",
    date: "2026",
    title: "FTI Open House 2026 Perlengkapan & Konsumsi",
    image: "/assets/certificates/cert-006.jpg",
    color: "blue",
    description:
      "Certificate of participation as a Committee Member of the Equipment and Consumption Division (Perlengkapan & Konsumsi) for FTI Open House 2026 organized by DPM FTI Universitas Tarumanagara.",
    skills: ["Event Operations", "Logistics & Equipment", "Teamwork", "DPM FTI UNTAR"],
  },
  {
    id: "cert-007",
    number: "07",
    issuer: "MONGODB",
    date: "SEP 2026",
    title: "MongoDB Basics for Students",
    image: "/assets/certificates/cert-007.png",
    color: "peach",
    description:
      "Official Proof of Completion certificate from MongoDB for completing MongoDB Basics for Students, covering document database fundamentals and CRUD operations.",
    skills: ["MongoDB", "Document Database", "CRUD Operations", "MongoDB Atlas"],
  },
  {
    id: "cert-008",
    number: "08",
    issuer: "BCA · #BCACAREER",
    date: "OCT 2026",
    title: "The Next Gen Career Gateway Interview Simulation",
    image: "/assets/certificates/cert-008.png",
    color: "lavender",
    description:
      "Certificate of appreciation from Bank Central Asia (BCA) for participating in The Next Gen Career Gateway: Career Glow-Up Starts Here! (Day 1: Interview Simulation).",
    skills: ["Interview Simulation", "Career Readiness", "Communication", "BCA Career"],
  },
];
