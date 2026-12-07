import golfgives from '../img/golfgives.png';
import nyris from '../img/nyris.png';
import synid from '../img/synid.png';
import doctorX from '../img/doctorX.png';
import sentimentAnalysis from '../img/sentiment-analysis.png';
import wizzart from '../img/wizzart.png';
import fro from '../img/fro.png';
import codesoft from '../img/codesoft.png';
import mic from '../img/mic.png';
import js from '../img/js.png';
import java from '../img/java.png';
import postman from '../img/postman.png';

export const resumeUrl = 'https://drive.google.com/file/d/15qllyJlSy_0Vy9OQXqKlVvJPRuary2i8/view?usp=drive_link';

export const linkedinUrl = 'https://www.linkedin.com/in/arun-pratap-singh-944491292/';

export const skillGroups = [
  {
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "SQL"]
  },
  {
    title: "Frontend Development",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "Zustand"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT", "API Integration"]
  },
  {
    title: "Generative AI & LLMs",
    skills: [
      "LLM Integration",
      "RAG",
      "Prompt Engineering",
      "AI Agents",
      "NLP",
      "Vector Embeddings",
      "LLM/VLM Evaluation"
    ]
  },
  {
    title: "AI Frameworks & APIs",
    skills: ["LangChain", "LangGraph", "Hugging Face", "Gemini API", "Groq API"]
  },
  {
    title: "AI/ML Libraries",
    skills: ["Scikit-Learn", "PyTorch", "TensorFlow", "Keras", "Pandas", "NumPy", "OpenCV", "Librosa"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Firebase", "Firestore", "Vector Databases"]
  },
  {
    title: "Software Engineering",
    skills: ["OOP", "DSA", "SDLC", "Agile", "Debugging", "Unit Testing", "SOLID Principles"]
  },
  {
    title: "Tools & Deployment",
    skills: ["Git", "GitHub", "Docker", "Postman", "CI/CD", "Vercel", "Netlify", "Render"]
  }
];

export const timeline = [
  {
    icon: "fas fa-briefcase",
    duration: "May 2026 – Nov 2026",
    title: "Software Engineer / AI-ML Data Specialist",
    organization: "Ethara AI, Gurugram",
    description: "Built an MCP tool-calling harness and a lightweight server. Transformed training data, verified metadata, and refined model responses."
  },
  {
    icon: "fas fa-briefcase",
    duration: "2022 - 2026",
    title: "Bachelor of Technology",
    organization: "Galgotias College of Engineering and Technology, Greater Noida",
    description: "Completed a Bachelor of Technology in Information Technology."
  },
  {
    icon: "fas fa-laptop-code",
    duration: "Nov 2023",
    title: "Web Development Intern",
    organization: "CodSoft (Remote)",
    description: "Built responsive React.js and JavaScript applications with reusable components. Integrated REST APIs, debugged frontend behavior, and applied state management and cross-browser testing."
  },
  {
    icon: "fas fa-graduation-cap",
    duration: "2021 - 2022",
    title: "Intermediate",
    organization: "Sumitra Public Inter College Sitapur",
    description: "Mathematics, Physics, and Computer Science. These subjects sparked my interest in technology and laid the groundwork for my career in Information Technology."
  },
  {
    icon: "fas fa-school",
    duration: "2019 - 2020",
    title: "High School",
    organization: "Sumitra Public Inter College Sitapur",
    description: "Completed high school with a strong academic foundation, developing analytical and problem-solving skills. Built a keen interest in Mathematics and Science that fueled my passion for technology."
  }
];

export const projects = [
  {
    id: "golfgives",
    category: "Web apps",
    image: golfgives,
    alt: "GolfGives – Golf Charity Platform",
    title: "GolfGives – Golf Charity Platform",
    summary: "A subscription platform where golfers log their scores, enter monthly prize draws, and support verified charities.",
    stack: "React.js, Node.js, MongoDB, Stripe, REST API",
    description: [
      "Built monthly (₹999) and yearly (₹9,999) subscriptions with Stripe Checkout, along with Stableford score logging and charity donations.",
      "Implemented a draw engine with random and algorithmic modes, rolling five-score logic, tiered prizes, jackpot rollover, and monthly scheduling with node-cron.",
      "Built an admin panel to manage users and charities, simulate draws, verify winners and mark payouts, and monitor revenue with Recharts."
    ],
    sourceUrl: "https://github.com/arunar9363/GolfGives",
    demoUrl: "https://golfcharity-f3j8.onrender.com/"
  },
  {
    id: "nyris-ai",
    category: "AI apps",
    image: nyris,
    alt: "Nyris AI – AI Resume Platform",
    title: "Nyris AI – AI Resume Platform",
    summary: "A resume review tool that compares a candidate’s experience with a job description and suggests what to improve.",
    stack: "React.js, Node.js, Groq API, LLaMA 3, NLP, Vector Embeddings",
    description: [
      "Integrated LLaMA 3 through the Groq REST API to analyze resumes and job descriptions and generate tailored recommendations.",
      "Used prompt engineering, NLP keyword extraction, and vector embeddings to identify skill gaps and match resumes to job requirements."
    ],
    sourceUrl: "https://github.com/arunar9363/Nyris-AI",
    demoUrl: "https://nyris.in"
  },
  {
    id: "synid-ai",
    category: "AI apps",
    image: synid,
    alt: "SYNID AI – AI Chat Application",
    title: "SYNID AI – AI Chat Application",
    summary: "A multi-model chat app with streaming responses, searchable conversation history, and customizable AI personas.",
    stack: "React.js, Node.js, MongoDB, REST API, Groq Inference",
    description: [
      "Built the chat application with the MERN stack and integrated Groq inference for real-time token streaming and multiple model choices.",
      "Implemented persistent conversation history and full-text search with per-user data isolation.",
      "Added custom personas, system prompts, and message editing with conversation replay."
    ],
    sourceUrl: "https://github.com/arunar9363/SYNID-AI",
    demoUrl: "https://synidai.onrender.com/"
  },
  {
    id: "doctorxcare",
    category: "AI apps",
    image: doctorX,
    alt: "DoctorXcare Smart Health Assistant",
    title: "DoctorXcare Smart Health Assistant",
    summary: "A health dashboard for reviewing reports, tracking vital signs, and supporting symptom assessment.",
    stack: "React.js, Node.js, Python, Firebase, Recharts, AI Agents, NLP",
    description: [
      "Built a full-stack healthcare application with AI-assisted symptom assessment, health monitoring, and triage workflows.",
      "Integrated medical report analysis through backend APIs to extract clinical information and generate structured summaries.",
      "Built Recharts dashboards to visualize vital-sign trends and support chronic health monitoring."
    ],
    sourceUrl: "https://github.com/arunar9363/DoctorXCare",
    demoUrl: "https://doctorcare-x.vercel.app/"
  },
  {
    id: "multimodal-sentiment-analysis",
    category: "Machine learning",
    image: sentimentAnalysis,
    alt: "Screenshot of the Multimodal AI Sentiment Analysis homepage",
    title: "Multimodal AI Sentiment Analysis System",
    summary: "A Python system that analyzes sentiment and emotion across text, audio, and video.",
    stack: "Python, NLP, Scikit-learn, AI Agents, Speech Processing",
    description: [
      "Built a Python pipeline that classifies sentiment and analyzes emotion across audio, video, and text.",
      "Coordinated AI agents for each input type and combined their classification results into a summary."
    ],
    sourceUrl: "https://github.com/arunar9363/Multimodal-AI-Sentiment-Analysis-System-_MAC",
    demoUrl: "https://mac-jlzf.onrender.com/"
  },
  {
    id: "wizzart",
    category: "AI apps",
    image: wizzart,
    alt: "WizzArt Project",
    title: "WizzArt – AI Image Generator",
    summary: "A prompt-based image generator with a wizard-themed interface and an interactive gallery.",
    stack: "HTML, CSS, JavaScript, AI Image Generation API",
    description: [
      "Built a wizard-themed interface for entering text prompts and generating images through an AI image API.",
      "Created an interactive gallery and responsive, animated components that work across desktop and mobile."
    ],
    sourceUrl: "https://github.com/arunar9363/WizzArt",
    demoUrl: "https://wizz-art-chamber.vercel.app/"
  }
];

export const certifications = [
  {
    image: fro,
    alt: "Frontend Developer (React) - HackerRank",
    title: "Frontend Developer (React) - HackerRank",
    description: [
      "Achieved the Frontend Developer (React) certification from HackerRank, validating my ability to build modern, complex, and interactive user interfaces through a rigorous, role-based skill assessment."
    ],
    certificateUrl: "https://www.hackerrank.com/certificates/2a5db15f34c4"
  },
  {
    image: codesoft,
    alt: "Web Development Internship - CodSoft",
    title: "Web Development Internship - CodSoft",
    description: [
      "Successfully completed a 4-week virtual internship in Web Development with CodSoft (Nov 2023), gaining hands-on experience applying development skills in a practical, project-based environment."
    ],
    certificateUrl: "https://drive.google.com/file/d/1pOlUmBHWy6GFC3y2GsnABtMdCmuqYGJ8/view?usp=sharing"
  },
  {
    image: mic,
    alt: "Azure AI Fundamentals - Microsoft Learn",
    title: "Azure AI Fundamentals - Microsoft Learn",
    description: [
      "Earned the Azure AI Fundamentals certificate via Microsoft's Cloud Skills Challenge, covering foundational AI concepts, machine learning models, and Azure's cognitive services platform."
    ],
    certificateUrl: "https://drive.google.com/file/d/1sVkzsPbEvWEeThnS_EmnDoiKB7Goy0N5/view?usp=sharing"
  },
  {
    image: js,
    alt: "JavaScript (Basic) - HackerRank",
    title: "JavaScript (Basic) - HackerRank",
    description: [
      "Earned the JavaScript (Basic) skill certification from HackerRank by passing a timed technical assessment, validating strong foundational knowledge of JavaScript syntax, logic, and core problem-solving."
    ],
    certificateUrl: "https://www.hackerrank.com/certificates/551213d80acb"
  },
  {
    image: java,
    alt: "Java Certification",
    title: "Java Intermediate - Sololearn",
    description: [
      "Earned the Java Intermediate certificate from Sololearn, validating skills in object-oriented programming, data structures, and intermediate-level Java concepts essential for backend development."
    ],
    certificateUrl: "https://www.sololearn.com/en/certificates/CC-UWMFRRZP"
  },
  {
    image: postman,
    alt: "Postman Certification",
    title: "Postman API Fundamentals Student Expert",
    description: [
      "Awarded the Postman API Fundamentals Student Expert badge, recognizing proficiency in using Postman to build, debug, and manage APIs — a critical skill for integrating robust web services."
    ],
    certificateUrl: "https://drive.google.com/file/d/1_6gT1c6g2lajd3PCXg6dJc9Mnix7lhl9/view?usp=sharing"
  }
];
