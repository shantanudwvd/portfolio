export const profile = {
  name: "Shantanu Dwivedi",
  title: "Full-Stack Engineer",
  tagline:
    "Building AI-powered, distributed, and developer-friendly systems with 6+ years of experience.",
  email: "shantanu.dwvd@gmail.com",
  github: "https://github.com/shantanudwvd",
  linkedin: "https://www.linkedin.com/in/shantanu-d-216994b3/",
  twitter: "https://twitter.com/shantanudwvd",
  stackoverflow: "https://stackoverflow.com/users/8399525/shantanu",
  resume: "/resume.pdf",
  avatar: "https://avatars.githubusercontent.com/u/30718770?v=4",
};

export const about = {
  education: {
    degree: "B.Tech. (Computer Science & Engineering)",
    university: "Punjabi University, Patiala",
    year: "2019",
    cgpa: "6.7/10",
  },
  bio: "Senior Software Engineer specializing in scalable backend systems, AI automation, cloud platforms, and privacy-first distributed architectures. Passionate about building systems that are resilient, observable, and easy for teams to work with.",
  highlights: [
    "6+ years of experience across backend, full-stack, and automation roles",
    "Specialized in Node.js, TypeScript, Next.js, and microservices",
    "Strong exposure to AI (OpenAI, LangChain, vLLM) and cloud platforms (AWS, Scaleway)",
    "Active on 100+ competitive coding problems",
    "Co-founded Mozilla Campus Club during undergrad",
  ],
};

export const experience = [
  {
    company: "Induced",
    role: "Software Developer",
    location: "California, USA (Remote)",
    period: "June 2025 - September 2025",
    description:
      "California-based AI and technology company specializing in enterprise solutions, research tools, and AI-powered applications.",
    highlights: [
      "Developed Company Research Tool v2 - Next.js 15 enterprise platform with React 19, TypeScript, Tailwind CSS v4, AI-powered company analysis, and multi-tenant architecture",
      "Built Driver Detection System - Full-stack AI app using FastAPI, OpenCV, dlib for real-time drowsiness detection with WebSocket streaming and MongoDB",
      "Delivered 6+ Enterprise UI Applications (Chargeflow UI, Galaxy UI, Validex UI) using Next.js 15, React 19, Shadcn UI",
      "Developed Authentication Microservice - Node.js/Express with multi-provider OAuth (Google, GitHub, Facebook, Twitter) and JWT RBAC",
      "Created AI-Powered Private Equity Agent - LangChain with OpenAI APIs, Pinecone, automated web scraping for financial analysis",
    ],
  },
  {
    company: "Unolo",
    role: "Full Stack Engineer",
    location: "Gurgaon",
    period: "September 2021 - May 2025",
    description:
      "Gurgaon-based startup developing workforce management software: location tracking, automated attendance, and task management.",
    highlights: [
      "Designed standalone attendance Android app using AWS Rekognition for face-based field executive identification",
      "Built API Integration Manager framework for third-party platforms (greytHR, Zoho) using Command pattern",
      "Designed GraphQL schema and queries for workforce attendance, clients, and tasks",
      "Developed Login with WhatsApp for Android and iOS field executive apps",
      "Tied for 1st in company hackathon - speech-to-text-to-action using OpenAI APIs for voice commands",
    ],
  },
  {
    company: "Tracxn",
    role: "Automation Engineer",
    location: "Bengaluru",
    period: "October 2020 - August 2021",
    description:
      "Bangalore-based product company providing research and deal sourcing for VC, PE, and startup ecosystem.",
    highlights: [
      "Designed Tier 1 REST APIs for upstream services performing mathematical functions on organizational datasets",
      "Implemented client dataset index mappings into backend datastore using AWS ElasticSearch",
    ],
  },
  {
    company: "Thoughts2Binary",
    role: "Associate Software Developer I",
    location: "Gurugram",
    period: "May 2019 - March 2020",
    description:
      "Platform helping brands collaborate with retailers to reduce out-of-stock, shipping time/cost, and optimize order fulfilment.",
    highlights: [
      "Built automated AWS serverless workflow for client onboarding and middleware integration",
      "Designed REST APIs to sync orders from various clients to Quivers middleware",
      "Enhanced and optimized existing client pipelines on the platform",
    ],
  },
];

export const projects = [
  {
    name: "Rate Limiting Proxy API",
    description:
      "Comprehensive proxy API service that acts as an intermediary between clients and third-party APIs, managing rate limits transparently with multiple strategies.",
    url: "https://github.com/shantanudwvd/rate-limiting-proxy-api",
    liveUrl: null,
    tech: [
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Sequelize ORM",
      "JWT",
      "REST APIs",
      "Rate Limiting Algorithms",
    ],
    highlights: [
      "Token Bucket, Fixed Window, Sliding Window, Leaky Bucket algorithms",
      "JWT and API key authentication with application registration",
      "Intelligent request queuing when rate limits are reached",
      "Layered architecture: auth, rate limiting, queue, proxy services",
    ],
  },
  {
    name: "Instagram Caption Generator",
    description:
      "Full-stack AI-powered Instagram caption generator with GPT-4o integration for intelligent image analysis and caption generation.",
    url: "https://github.com/shantanudwvd/Instagram-Caption-Generator",
    liveUrl: "https://www.captionmuse.shop",
    tech: [
      "React 19",
      "Node.js",
      "Express.js",
      "OpenAI GPT-4o",
      "MongoDB",
      "Spotify API",
      "Tailwind CSS",
      "TypeScript",
    ],
    highlights: [
      "Multi-modal AI: image analysis (Vision API), Spotify integration, voice-to-text",
      "11 tone options, multiple languages (English, Hindi, Hinglish)",
      "Instagram Business API for direct posting with OAuth",
      "Admin dashboard with analytics and fine-tuning capabilities",
    ],
  },
  {
    name: "Facial Recognition",
    description:
      "Face recognition and metadata capture project for identification systems.",
    url: "https://github.com/shantanudwvd/Facial-Recognition",
    liveUrl: null,
    tech: ["JavaScript", "Computer Vision", "AWS Rekognition"],
    highlights: [
      "Face metadata capture and identification",
      "Integration with AWS Rekognition services",
    ],
  },
];

export const skills = {
  languages: [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C",
    "C++",
    "SQL",
    "React",
  ],
  frontend: [
    "Next.js 14/15",
    "React 18/19",
    "TypeScript",
    "Tailwind CSS",
    "Shadcn UI",
    "Material-UI",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "FastAPI",
    "GraphQL",
    "REST APIs",
    "JWT",
    "OAuth",
    "Microservices",
  ],
  databases: [
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "DynamoDB",
    "Pinecone",
    "ElasticSearch",
  ],
  ai: [
    "OpenAI APIs",
    "LangChain",
    "vLLM",
    "AWS Rekognition",
    "OpenCV",
    "Computer Vision",
  ],
  cloud: [
    "AWS",
    "Docker",
    "GitHub Actions",
    "Serverless",
    "Lambda",
    "S3",
    "DynamoDB",
  ],
};
