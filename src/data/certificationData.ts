export interface Certification {
    id: number;
    title: string;
    issuer: string;
    verifyURL: string;
    date: string;
    description: string;
    image: string;
}

export const certificationsData: Certification[] = [
    {
        id: 1,
        title: "IT Specialist - JavaScript",
        issuer: "Certiport",
        verifyURL: "https://www.credly.com/badges/5a2704d8-2c60-4549-b7e4-e95f88e3291c/public_url",
        date: "November 2026",
        description: "Earners of this badge demonstrate that they can recognize, write, and debug JavaScript code that will logically solve a problem.",
        image: "/assets/it-specialist-javascript.1.png",
    },
    {
        id: 2,
        title: "CyberOps Associate",
        issuer: "Cisco",
        verifyURL: "https://www.credly.com/badges/20892191-0cbb-4058-8915-1ab185fb342f/public_url",
        date: "July 2026",
        description: "Cisco verifies the earner of this badge successfully completed the CyberOps Associate course. The holder of this student-level credential has a broad understanding of Security Operations. They developed problem-solving skills to detect and analyze intrusions and monitor the network by completing up to 30 hours of 52 hands-on labs using virtual machines (Security Onion - ELK) and/or Cisco Packet Tracer.",
        image: "/assets/cyberops-associate.png",
    },
    {
        id: 3,
        title: "Microsoft Office Specialist: Excel Associate (Office 2019)",
        issuer: "Microsoft",
        verifyURL: "https://www.credly.com/badges/ec80492e-f808-4bd4-be80-df685a657b8a/public_url",
        date: "March 2023",
        description: "Microsoft Excel certification earners have a fundamental understanding of Excel and the ability to complete tasks independently. Earners have proven they can create and edit a workbook with multiple sheets, and use graphic elements to represent data visually including professional-looking budgets, financial statements, performance charts, and data-entry logs. Excel earners include students, business professionals, clerical workers, bookkeepers, and others.",
        image: "/assets/microsoft-office-specialist-excel-associate-office-2019.png",
    },
    {
        id: 4,
        title: "IT Specialist - Networking",
        issuer: "Certiport",
        verifyURL: "https://www.credly.com/badges/2df103a5-7806-4441-a9e4-4c454ceb4c43/public_url",
        date: "March 2025",
        description: "Earners of this badge demonstrate foundational networking knowledge and skills, including TCP/IP, networking services, networking topologies, and troubleshooting in wired and wireless environments.",
        image: "/assets/it-specialist-networking.png",
    },
];