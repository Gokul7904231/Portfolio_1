import { Experience, Project, SkillCategory } from './types';

export const RESUME_URL = '/resume.pdf';

export const SKILLS: SkillCategory[] = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS', 'Flutter']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'CRUD Operations', 'API Integration']
  },
  {
    category: 'AI / ML',
    skills: ['TensorFlow', 'CNN', 'NLP', 'OpenCV', 'Recommendation Systems']
  },
  {
    category: 'Databases & Tools',
    skills: ['MongoDB', 'Firebase', 'Git', 'GitHub', 'Docker', 'Postman', 'Streamlit']
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'SENTIX – Mood Driven Personalised Recommendation System',
    description: 'AI-powered system that detects facial emotions and text sentiment to deliver personalized music recommendations in real time.',
    highlights: [
      'Built a CNN-based facial emotion recognition system using TensorFlow and OpenCV on the FER-2013 dataset.',
      'Applied NLP-based sentiment analysis with a hybrid recommendation engine for personalized, real-time playback.',
      'Integrated trained models with REST APIs and deployed using Flask and Streamlit for real-time inference.'
    ],
    techStack: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'Streamlit']
  },
  {
    title: 'PLANETOPIA – Gamified Environmental Education Platform',
    description: 'Smart India Hackathon 2025 – Internal Round Winner. A gamified platform to drive environmental awareness.',
    highlights: [
      'Engineered a gamified platform with dashboards, leaderboards, and user progress tracking.',
      'Executed reward systems and proof-submission workflows to enhance user engagement.',
      'Delivered a functional MVP within 36 hours and deployed using Agile practices.'
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Gamification']
  },
  {
    title: 'JobHunt – Full Stack Job Portal',
    description: 'A comprehensive platform for connecting job seekers with employers.',
    githubUrl: 'https://github.com/Gokul7904231/JobHunt_Website',
    highlights: [
      'Built a full-stack job portal using React, Node.js, and Express.',
      'Designed REST APIs for job and user management.',
      'Improved page load time by 35% through frontend and backend optimization.'
    ],
    techStack: ['React', 'Node.js', 'Express', 'MongoDB']
  },
  {
    title: 'AI Chatbot Using LangChain (Python)',
    description: 'Conversational AI interface leveraging advanced LLM frameworks.',
    githubUrl: 'https://github.com/Gokul7904231/Chatbot-using-Langchain-in-python',
    highlights: [
      'Built a conversational AI chatbot using LangChain.',
      'Designed prompt pipelines for context-aware responses.',
      'Integrated LLM-based responses with modular architecture.'
    ],
    techStack: ['Python', 'LangChain', 'LLM']
  },
  {
    title: '3D MockUp App Using React and Clerk',
    description: 'Interactive 3D visualization tool with secure authentication.',
    githubUrl: 'https://github.com/Gokul7904231/3D_MockUp_App_Using_React_and_Clerk',
    highlights: [
      'Built a 3D mockup web application using React.',
      'Integrated Clerk for secure authentication.',
      'Designed modular, scalable UI components.'
    ],
    techStack: ['React', 'Three.js', 'Clerk', 'Tailwind']
  },
  {
    title: 'Search Engine Using EXA',
    description: 'Advanced search interface utilizing EXA neural search capabilities.',
    highlights: [
      'Integrated EXA search APIs to fetch and rank relevant results.',
      'Designed backend logic for efficient query handling.',
      'Focused on fast response times and clean result presentation.'
    ],
    techStack: ['Node.js', 'EXA API', 'React']
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: 'Infosys',
    role: 'AI/ML Intern',
    highlights: [
      'Real-time emotion detection system',
      'ML model deployment',
      'REST API integration'
    ]
  },
  {
    company: 'Zidio Development',
    role: 'Full Stack Developer Intern',
    highlights: [
      'Job Hunt platform',
      '35% performance improvement',
      'API response times under 500 ms',
      'Agile team collaboration'
    ]
  }
];

export const ABOUT_TEXT = `I am a Software Engineer with internship experience at Infosys and Zidio Development, focused on building scalable web applications and real-time AI-powered systems.

My background spans full-stack development and AI/ML, where I have designed RESTful backend services, optimized application performance, and deployed machine learning models for real-time inference. I have hands-on experience working with React, Node.js, Python, TensorFlow, and MongoDB to deliver production-ready solutions.

I enjoy solving engineering problems that involve system design, performance optimization, and end-to-end application development.`;

export const SYSTEM_DESIGN_TEXT = "I design applications with clear separation between frontend, backend services, databases, and AI/ML components. Frontend interfaces communicate through REST APIs, backend services handle business logic and data processing, and AI models are integrated for real-time inference. I focus on scalability, maintainability, and performance optimization.";
