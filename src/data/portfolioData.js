export const portfolioData = {
  personalInfo: {
    name: "Mahesh Dadwal",
    role: "Software Developer | Full Stack Developer",
    specialization: "Full Stack Developer (MERN)",
    shortIntro: "I build scalable web applications and modern user experiences using MERN stack technologies.",
    email: "maheshdadwal07@gmail.com",
    phone: "+91-7889002971",
    location: "Hoshiarpur, Punjab, India",
    github: "https://github.com/maheshdadwal07",
    linkedin: "https://linkedin.com/in/maheshdadwal07",
    instagram: "https://www.instagram.com/maheshdadwal07/",
    youtube: "https://www.youtube.com/@MaheshDadwal07",
    personalHub: "https://maheshdadwal07.me/",
    fitnessSite: "https://mahesh-dadwal.vercel.app/",
    resumeLink: "/resume.pdf",
  },
  about: {
    summary: "I'm a Computer Science Engineering student at Chitkara University, passionate about building scalable and user-friendly web applications. I work on full-stack development using the MERN stack, where I build REST APIs, authentication systems, and responsive user interfaces. Alongside development, I regularly practice DSA to strengthen my problem-solving skills.",
    highlights: [
      "Built an e-commerce platform with authentication and cart functionality",
      "Developed management and frontend-focused applications",
      "Experience with REST APIs, backend logic, and UI integration"
    ]
  },
  skills: {
    frontend: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5", "CSS3", "REST API Integration", "Responsive UI Development"],
    backend: ["Node.js", "Express.js", "Java"],
    database: ["MongoDB", "MySQL", "PostgreSQL"],
    tools: ["Git", "GitHub", "Postman", "Vercel", "Linux", "AWS EC2", "AWS S3"],
    concepts: ["REST APIs", "Authentication", "JWT", "MVC Architecture", "State Management", "Data Structures", "Algorithms", "Operating Systems", "DBMS", "Computer Networks"]
  },
  experience: [
    {
      id: 1,
      role: "Full Stack Developer Intern",
      company: "CodeAlpha",
      location: "Lucknow, Uttar Pradesh, India",
      duration: "Oct 2025 - Nov 2025",
      type: "Internship",
      points: [
        "Worked on building a full-stack E-commerce web application using HTML, CSS, JavaScript, Node.js, Express, and MongoDB.",
        "Implemented user authentication, product management, cart functionality, and order processing.",
        "Gained hands-on experience in frontend-backend integration and REST API development.",
        "Enhanced understanding of web architecture and database design through real-world project tasks."
      ]
    },
    {
      id: 2,
      role: "Web Development Intern",
      company: "SkillCraft Technology",
      location: "Mumbai, Maharashtra, India",
      duration: "Sep 15, 2025 - Oct 2025",
      type: "Internship",
      points: [
        "Built responsive frontend applications including To-Do App, Stopwatch, and interactive web tools using HTML, CSS, and JavaScript.",
        "Implemented dynamic UI behavior using JavaScript for state handling and user interactions.",
        "Designed reusable UI components and optimized layouts for cross-device compatibility."
      ]
    }
  ],
  education: [
    {
      id: 1,
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Chitkara University",
      location: "Punjab, India",
      duration: "July 2023 - July 2027",
      score: "CGPA: 8.58/10.0"
    }
  ],
  achievements: [
    {
      id: 1,
      title: "HackVega Hackathon",
      description: "Awarded a Certificate of Merit for performance in the first round of a competitive hackathon."
    }
  ],
  projects: [
    {
      id: "hirehub",
      title: "HireHub – Production-Ready Job Portal",
      tagline: "Recruitment Management Platform",
      category: "Recruitment Platform",
      image: "/projects/hirehub.png",
      imageAlt: "HireHub recruitment platform landing page",
      description: "Built a recruitment platform with JWT-based authentication, RBAC authorization, and company-level recruiter management.",
      features: [
        "Role-based authentication/workflows",
        "Recruiter/company management",
        "Job posting and job board",
        "Job applications",
        "Profile management",
        "Resume/media upload handling"
      ],
      techStack: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Sequelize", "JWT", "Neon", "Cloudinary"],
      backendLogic: "Express.js REST APIs using Sequelize ORM to interact with PostgreSQL database, using JWT for authentication.",
      deployment: "Vercel",
      liveLink: "https://www.hire-hub.dev/",
      githubLink: "https://github.com/maheshdadwal07/HireHub",
      challenges: "Designing scalable database schema for application lifecycles and validating complex user states."
    },
    {
      id: "midnight-cravings",
      title: "Midnight Cravings",
      tagline: "MERN E-Commerce Platform",
      category: "E-Commerce Platform",
      image: "/projects/midnight-cravings.png",
      imageAlt: "Midnight Cravings e-commerce platform landing page",
      description: "Built a full-stack MERN-based e-commerce platform addressing hostel-based food ordering use cases.",
      features: [
        "REST APIs for product listing, cart management, order processing, and authentication",
        "JWT-based role-based access control for Admin, Seller, and Student users",
        "Deployed on AWS using EC2 with static assets hosted on S3 and configured networking using VPC",
        "Tested application workflows across multiple user roles to ensure reliable system functionality"
      ],
      techStack: ["Node.js", "Express.js", "MongoDB", "JWT", "Socket.io", "Razorpay", "Cloudinary"],
      backendLogic: "Node.js API servers connected to MongoDB, serving JSON to the React frontend. Authentication implemented with JWT.",
      deployment: "AWS",
      githubLink: "https://github.com/maheshdadwal07/midnight-cravings",
      challenges: "Handling complex user role hierarchies and ensuring secure payment routing."
    },
    {
      id: "studysmart-ai",
      title: "StudySmart AI",
      tagline: "AI-Powered Study Material Generator",
      category: "AI Study Platform",
      image: "/projects/studysmart-ai.png",
      imageAlt: "StudySmart AI study platform landing page",
      description: "An intelligent SaaS application that generates AI-powered study materials like summaries, smart notes, flashcards, and quizzes from uploaded PDF, DOCX, PPTX, and TXT files.",
      features: [
        "Upload and process multiple document formats (PDF, DOCX, PPTX, TXT)",
        "AI-powered generation of summaries and smart notes",
        "Automated creation of flashcards and interactive quizzes",
        "Secure document handling and processing"
      ],
      techStack: ["React.js", "Vite", "Tailwind CSS", "FastAPI", "MongoDB", "OpenAI", "Gemini"],
      backendLogic: "FastAPI server connecting to MongoDB, orchestrating OpenAI/Gemini for document analysis and generation.",
      deployment: "Live",
      liveLink: "https://studysmart.hire-hub.dev/",
      githubLink: "https://github.com/maheshdadwal07/StudySmart-Ai",
      challenges: "Integrating AI models for consistent structured output from diverse unstructured document formats."
    }
  ]
};
