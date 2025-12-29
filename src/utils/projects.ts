export type Project = {
    id: number;
    title: string;
    thumbnail: string;
    description: string;
    url: string;
    frontend: string[];
    backend: string[];
    database: string;
    orm?: string;
    challenges: string[];
  };
  
   const projectsData: Project[] = [
    {
      id: 1,
      title: "Portfolio Website",
      thumbnail: "https://images.unsplash.com/photo-1525431836161-e40d6846e656?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "A modern responsive portfolio website built with React & Tailwind.",
      url: "https://myportfolio.com",
      frontend: ["React", "TailwindCSS"],
      backend: ["Node.js", "Express"],
      database: "MongoDB",
      orm: "Mongoose",
      challenges: ["SEO optimization", "Mobile responsiveness", "Deployment issues"]
    },
    {
      id: 2,
      title: "Admin Dashboard",
      thumbnail: "https://plus.unsplash.com/premium_photo-1661603403807-aa68bfcc983a?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "Interactive dashboard with charts, authentication and CRUD features.",
      url: "https://admindashboard.com",
      frontend: ["Next.js", "Chart.js"],
      backend: ["NestJS"],
      database: "PostgreSQL",
      orm: "Prisma",
      challenges: ["Complex role-based auth", "Large dataset handling"]
    },
    {
      id: 3,
      title: "Web3 Token App",
      thumbnail: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description: "DApp for managing Solana tokens, wallets and transactions.",
      url: "https://web3app.com",
      frontend: ["React", "TailwindCSS"],
      backend: ["Rust (Solana)"],
      database: "Blockchain",
      challenges: ["Wallet integration", "Blockchain transaction speed"]
    }
  ];
  
  export default projectsData;