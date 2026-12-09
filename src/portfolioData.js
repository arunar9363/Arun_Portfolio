import studyDesk from '../img/studydesk.png';
import pptGenTool from '../img/ppt-gen-tool.png';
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
    id: "studydesk",
    category: "Web apps",
    image: studyDesk,
    alt: "StudyDesk dashboard showing three interview handbooks, today's plan, and weekly study progress",
    title: "StudyDesk – Engineering Study Planner",
    summary: "An engineering interview prep workspace with role-specific handbooks, study roadmaps, a daily planner, and optional AI practice.",
    stack: "React.js, Vite, Node.js, MongoDB, SQLite, Groq API",
    description: [
      {
        title: "Interview handbooks and roadmaps",
        text: "Integrated handbooks for AI Engineer, AI Full Stack Engineer, and Java Software Engineer interviews, with checklists and coding exercises. Each handbook provides 7-day and 21-day roadmaps. Learners choose a start date, add study days to their planner, and see the roadmap update as they complete linked tasks."
      },
      {
        title: "Daily planning and focus tracking",
        text: "Built a dashboard for daily tasks and weekly progress, along with a focus timer, study log, and journal. The browser stores tasks, focus sessions, journal entries, and handbook checklists so learners can pick up where they left off."
      },
      {
        title: "Built-in and AI-assisted practice",
        text: "Added built-in quizzes and flashcards for software engineering and AI topics. An optional server-side Groq integration generates practice questions, flashcards, explanations, and notes summaries tailored to the selected track. Learners can also request feedback on journal entries."
      },
      {
        title: "Progress comparisons with friends",
        text: "Built a share-key flow for comparing total focus time, completed tasks, and study sessions with friends. The service stores profile names and aggregate totals in MongoDB Atlas in production and SQLite in local development. Tasks and journal entries stay in the learner's browser."
      }
    ],
    sourceUrl: "https://github.com/arunar9363/studyplanner",
    demoUrl: "https://studyplanner-zv7u.onrender.com/#overview"
  },
  {
    id: "ppt-gen-tool",
    category: "Web apps",
    image: pptGenTool,
    alt: "PPT-Gen Tool presentation studio with a slide canvas, thumbnails, and export options",
    title: "PPT-Gen Tool",
    summary: "A presentation studio that turns Markdown into editable PowerPoint slides with a live preview and custom themes.",
    stack: "JavaScript, Node.js, Express.js, Marked, PptxGenJS, Groq API",
    description: [
      {
        title: "Markdown to slide plan",
        text: "Built a workflow for file uploads, drag and drop, and pasted Markdown. The Express backend parses the document with Marked, uses headings to organize the deck, and turns paragraphs, lists, and tables into slide content. Audience and target length help guide the plan."
      },
      {
        title: "Presentation editor",
        text: "Built a slide canvas with thumbnail navigation for reviewing the deck. Users can edit slide titles, content, and speaker notes, add or duplicate slides, change their order, and switch between three themes. Drafts are saved in the browser."
      },
      {
        title: "Editable PowerPoint export",
        text: "Used PptxGenJS to export the slide plan as a 16:9 PowerPoint. Text and tables remain editable in PowerPoint, and the export wraps and sizes long titles to fit the slide layout."
      },
      {
        title: "Server-side planning options",
        text: "The studio uses a Markdown parser for its standard build. The server also offers Groq-assisted planning when a key is configured, so clients can request model-generated slide content through the API."
      }
    ],
    sourceUrl: "https://github.com/arunar9363/pptgen_tool",
    demoUrl: "https://ppt-gen-tool.onrender.com/"
  },
  {
    id: "golfgives",
    category: "Web apps",
    image: golfgives,
    alt: "GolfGives – Golf Charity Platform",
    title: "GolfGives – Golf Charity Platform",
    summary: "A subscription platform where golfers log their scores, enter monthly prize draws, and support verified charities.",
    stack: "React.js, Node.js, MongoDB, Express.js, Stripe, Mongoose, node-cron, Recharts",
    description: [
      {
        title: "Membership and charitable giving",
        text: "Integrated Stripe Checkout for monthly and yearly plans and used webhooks to update membership status in MongoDB. Subscribers select a charity, set their contribution percentage, and manage billing through Stripe's customer portal."
      },
      {
        title: "Stableford score history",
        text: "Built score entry for Stableford values from 1 to 45, with optional course information and notes. The backend keeps a rolling list of five scores per golfer and uses the scores from active subscribers to determine draw matches."
      },
      {
        title: "Draw engine and prize allocation",
        text: "Implemented uniform random draws and a weighted mode that favors less frequently recorded scores. The engine assigns prizes by three, four, or five matches, splits each tier across its winners, and carries forward an unclaimed jackpot. A monthly job schedules draws, and admins can simulate the result before publishing."
      },
      {
        title: "Claims and administration",
        text: "Built a workflow for winners to submit proof and track the status of their claims. The admin dashboard supports claim review and payout tracking, user and charity management, and revenue and subscription charts."
      }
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
    summary: "A resume builder and review platform with job-specific tailoring, ATS readiness checks, and downloadable drafts.",
    stack: "React.js, Node.js, MongoDB, Express.js, Vite, Groq API, PDFKit",
    description: [
      {
        title: "Resume import and editing",
        text: "Built the resume editor around structured fields for contact information, experience, education, skills, and projects. It can prefill those sections from a text-based PDF, Word document, plain text file, or supported LaTeX commands. Users can correct the imported data beside a live preview."
      },
      {
        title: "Job matching and ATS readiness",
        text: "Implemented a rule-based checker that separates required and preferred job terms and looks for evidence in experience and project descriptions. It also checks basic document readability and contact details and shows which findings contributed to its readiness estimate."
      },
      {
        title: "Tailoring and resume feedback",
        text: "Built an optimizer that compares a resume with a job posting and opens a customized draft for review. Groq can suggest wording and read a screenshot of the posting when configured. A separate feedback tool reviews whether bullets describe specific actions, scope, and outcomes."
      },
      {
        title: "Preview, exports, and history",
        text: "Added layout and paper-size options, with a plain-text preview for checking reading order. Drafts export to PDF, Word, or text, and signed-in users can reopen saved resumes and reports from their history."
      }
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
    stack: "React.js, Node.js, MongoDB, Express.js, Vite, Groq API",
    description: [
      {
        title: "Streaming and model selection",
        text: "Integrated Groq with an Express chat endpoint that streams replies to the React interface as they arrive. Users can choose a model and stop an in-progress reply. The app preserves saved conversation history when a stream fails or is stopped."
      },
      {
        title: "Browser sessions and chat ownership",
        text: "Used server-issued HttpOnly cookies to identify browser sessions and MongoDB to store conversations and personas. The server checks session ownership before reading, searching, exporting, or changing saved records."
      },
      {
        title: "Editing and retrying conversations",
        text: "Implemented two ways to revisit a turn. Editing an earlier message starts a separate chat from that point, while retrying the latest reply replaces that reply within the current chat."
      },
      {
        title: "History and personalization",
        text: "Added search, pinning, renaming, and exports in Markdown or JSON. Saved personas and custom instructions help users reuse the same chat style or task instructions across conversations."
      }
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
    stack: "React.js, Node.js, Python, FastAPI, Firebase, Firestore, Groq API, Gemini, Recharts, Google Places API",
    description: [
      {
        title: "Guided symptom interviews",
        text: "Built a symptom checker that asks follow-up questions and produces a care-guidance report. The interview can finish early when it flags urgent symptoms. A separate Groq-powered consultation supports typed and spoken answers with browser read-aloud controls."
      },
      {
        title: "Lab reports and vital-sign trends",
        text: "Built a FastAPI service that validates PDF and image uploads and sends them to Gemini for a structured summary. Users can save report-derived measurements or enter readings by hand, then explore their history and trends in Recharts."
      },
      {
        title: "Health information and facility search",
        text: "Added a searchable disease library and a Node endpoint that combines WHO news and outbreak updates. Users can bookmark diseases and search for nearby facilities with Google Places, with a direct Google Maps link as a fallback."
      },
      {
        title: "Account data and API boundaries",
        text: "Used Firebase Authentication for sign-in and Firestore for saved records. The React client sends Firebase ID tokens to protected Node and FastAPI routes, where the server verifies the user before handling the request."
      }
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
    summary: "A wellbeing check-in app that combines written notes with audio and video observations and produces reports users can revisit.",
    stack: "Python, FastAPI, React.js, Node.js, Express.js, MongoDB, OpenCV, Librosa, Transformers, Groq API, PDFKit",
    description: [
      {
        title: "Check-in and report workflow",
        text: "Built a React interface for submitting a written note, an audio recording, a video, or a combination of the three. Express receives the check-in and coordinates separate Python services. MongoDB stores check-in records, and PDFKit exports saved reports."
      },
      {
        title: "Written language analysis",
        text: "The text service uses LangID to identify English input and combines DistilRoBERTa and VADER to analyze wording. The report treats what the user writes as their own account and handles limited evidence from short or unclear notes."
      },
      {
        title: "Audio and video observations",
        text: "OpenCV YuNet checks for visible faces in sampled video frames. Silero detects speech, while Librosa measures features of the recording and FFmpeg extracts audio from video when needed. The report describes the signals the services can observe in the recording."
      },
      {
        title: "Report synthesis and reflection",
        text: "A separate reasoning service sends selected text signals and recording measurements to Groq for a structured summary. The report presents these observations in plain language, with practical next steps and questions for personal reflection."
      }
    ],
    sourceUrl: "https://github.com/arunar9363/Multimodal-AI-Sentiment-Analysis-System-_MAC",
    demoUrl: "https://mac-jlzf.onrender.com/"
  },
  {
    id: "wizzart",
    category: "Web apps",
    image: wizzart,
    alt: "WizzArt wizard-themed image discovery website",
    title: "WizzArt – Prompt-Based Image Discovery",
    summary: "A wizard-themed image search app that turns prompts into downloadable photo galleries.",
    stack: "HTML, CSS, JavaScript, Node.js, Express.js, Unsplash API",
    description: [
      {
        title: "Prompt-driven image search",
        text: "Built the Magic Forge form to accept a text prompt and a result count from one to four. The browser sends those choices to an Express endpoint, which searches the Unsplash photo catalog and returns matching image URLs."
      },
      {
        title: "Gallery and downloads",
        text: "Built the Spellbook gallery to show loading cards while a request runs and update them with the returned images. Each result has a download control that fetches the image and saves it as a file. The interface gives users feedback when a request or download fails."
      },
      {
        title: "Themed browser experience",
        text: "Used HTML, CSS, and vanilla JavaScript for the wizard-themed interface. The page highlights the active navigation section as users scroll and moves them to the results gallery when they submit the form."
      }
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
