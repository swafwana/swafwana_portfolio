export const profile = {
  name: "Swafwana Sheri K P",
  github: "swafwana",
  email: "swafwanasheri17@gmail.com",
  linkedin: "https://www.linkedin.com/in/swafwana-sheri/",
  location: "Tirur, Malappuram",
  roles: ["full-stack apps", "REST APIs with FastAPI", "Django back ends", "React interfaces"],
  summary: "I build full-stack web apps and REST APIs with Python, using FastAPI, Django and React. I work with JWT and session authentication, role-based access, PostgreSQL, Docker and AI APIs. I’m primarily looking for an internship where I can work on real-world projects, and I’m open to learning new technologies.",};

export const projects = [
  {
    name: "Clinic Appointment Booking",
    repo: "Clinic_booking",
    stack: "Django · REST · PostgreSQL",
    demo: "https://clinic-booking-4y1s.onrender.com",
    about: "A booking system with separate workflows for patients, doctors and admins, deployed on Render.",
    points: [
      "Session authentication with CSRF protection and role-based permissions; each doctor only sees their own data.",
      "Free slots are generated on demand from availability, time off and bookings, and a conditional unique constraint prevents double booking.",
      "Doctors mark visits completed or no-show and manage leave; admins get statistics, filters and doctor creation.",
      "Try the demo: log in as sara (patient) or dr_nair (doctor), password demo1234.",
    ],
    tags: ["Python", "Django", "Django REST Framework", "PostgreSQL", "WhiteNoise"],
  },
  {
    name: "EMO",
    repo: "chatbot",
    stack: "FastAPI · Groq · SQLAlchemy",
    about: "An emotional wellness app with AI chat, journaling, mood tracking, goals and insights.",
    points: [
      "REST APIs secured with JWT and bcrypt password hashing.",
      "Groq API with Llama 3.3 70B for multi-turn chat that draws on recent history plus selected mood, goal and journal context.",
      "A crisis detection layer checks for self-harm keywords before any AI call and returns a predefined safe response.",
    ],
    tags: ["Python", "FastAPI", "Groq API", "SQLAlchemy", "JWT"],
  },
  {
    name: "Expense Tracker",
    repo: "expense-tracker",
    stack: "FastAPI · React · Docker",
    about: "An expense and budget manager where users set monthly budgets and see what is left to spend.",
    points: [
      "React and Tailwind CSS frontend calling a FastAPI backend with authenticated, user-specific requests.",
      "A budget-versus-spending API uses cross-table queries, SQL aggregation and monthly date filtering.",
      "Frontend, backend and PostgreSQL run in Docker Compose with volumes, environment config and health checks.",
    ],
    tags: ["Python", "FastAPI", "React", "Tailwind CSS", "PostgreSQL", "Docker"],
  },
  {
    name: "Renowise",
    repo: "renowise",
    stack: "Django · SQLite",
    about: "A Django platform that connects homeowners with contractors and professionals for renovation projects.",
    points: [
      "Homeowners create projects and track their status.",
      "Contractors keep profiles, respond to invitations, and invite and assign professionals to a project.",
    ],
    tags: ["Python", "Django", "SQLite"],
  },
  {
    name: "Solar and Wind Energy Prediction",
    repo: "solar-and-wind-energy-prediction",
    stack: "Django · pandas",
    about: "A Django app where users run solar and wind predictions from input forms and review their history.",
    points: [
      "Users sign up, enter inputs and see their past predictions; weather datasets are processed with pandas.",
      "Admins view logs and users, block users and reply to complaints.",
    ],
    tags: ["Python", "Django", "pandas"],
  },
];

export const skills = [
  ["Languages", "Python (primary), Java (basic), C (basic)"],
  ["Web", "HTML5, CSS3, JavaScript, React, Django, Django REST Framework, FastAPI"],
  ["Databases", "PostgreSQL, MySQL"],
  ["Tools", "Git, GitHub, Docker, Render"],
];

export const education = [
  ["Master of Computer Applications, MES College of Engineering, Kuttippuram", "2024 – 2026 · GPA 8.1"],
  ["BSc Physics, PSMO College Tirurangadi", "2021 – 2024 · GPA 7.992"],
];

export const certs = [
  ["Introduction to AI, Google (Coursera)", "2026"],
  ["Cloud Computing, NPTEL (IIT Kharagpur)", "2025"],
];
