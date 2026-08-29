// Small, self-contained knowledge base. No external AI call is required for
// the app to work end-to-end — Gemini (utils/gemini.js) only adds nicer
// wording on top of this data when GEMINI_API_KEY is configured.

const CAREERS = {
  "Frontend Developer": {
    // Order matters: this is also the default roadmap order.
    requiredSkills: ["HTML/CSS", "JavaScript", "React", "State Management", "Testing & Deployment"],
    resources: [
      { skill: "HTML/CSS", title: "Responsive Web Design (freeCodeCamp)", type: "course", url: "https://www.freecodecamp.org/learn/responsive-web-design/" },
      { skill: "JavaScript", title: "JavaScript.info — The Modern JS Tutorial", type: "course", url: "https://javascript.info/" },
      { skill: "React", title: "Official React Documentation (react.dev)", type: "course", url: "https://react.dev/learn" },
      { skill: "State Management", title: "Redux Toolkit Essentials", type: "course", url: "https://redux-toolkit.js.org/tutorials/quick-start" },
      { skill: "Testing & Deployment", title: "Testing React Apps with Jest & RTL", type: "course", url: "https://testing-library.com/docs/react-testing-library/intro/" }
    ],
    practiceTasks: [
      { skill: "HTML/CSS", title: "Build a responsive pricing page with CSS Grid" },
      { skill: "JavaScript", title: "Solve 15 array/object problems on a practice site" },
      { skill: "React", title: "Build a To-Do app using React hooks" },
      { skill: "State Management", title: "Add global state to the To-Do app with Context or Redux" },
      { skill: "Testing & Deployment", title: "Write unit tests and deploy the app to Vercel/Netlify" }
    ],
    projects: [
      { skill: "React", title: "Personal portfolio site with React + Tailwind" },
      { skill: "State Management", title: "E-commerce cart UI with global state" },
      { skill: "Testing & Deployment", title: "A tested, CI-deployed weather dashboard" }
    ]
  },
  "Backend Developer": {
    requiredSkills: ["Programming Fundamentals", "Databases", "REST APIs", "Authentication & Security", "Deployment & DevOps"],
    resources: [
      { skill: "Programming Fundamentals", title: "Node.js Basics (Node.js Docs)", type: "course", url: "https://nodejs.org/en/learn" },
      { skill: "Databases", title: "MongoDB University — M001", type: "course", url: "https://learn.mongodb.com/" },
      { skill: "REST APIs", title: "Building REST APIs with Express", type: "course", url: "https://expressjs.com/en/guide/routing.html" },
      { skill: "Authentication & Security", title: "JWT & bcrypt Auth Guide", type: "course", url: "https://jwt.io/introduction" },
      { skill: "Deployment & DevOps", title: "Docker for Beginners", type: "course", url: "https://docs.docker.com/get-started/" }
    ],
    practiceTasks: [
      { skill: "Programming Fundamentals", title: "Build a CLI tool that reads/writes JSON files" },
      { skill: "Databases", title: "Design and query a normalized schema with 3+ collections" },
      { skill: "REST APIs", title: "Build a CRUD API for a blog" },
      { skill: "Authentication & Security", title: "Add signup/login with hashed passwords + JWT to the blog API" },
      { skill: "Deployment & DevOps", title: "Containerize the API with Docker and deploy it" }
    ],
    projects: [
      { skill: "REST APIs", title: "Task manager API with role-based routes" },
      { skill: "Authentication & Security", title: "Secure API with refresh tokens and rate limiting" },
      { skill: "Deployment & DevOps", title: "CI/CD pipeline that auto-deploys the API on push" }
    ]
  },
  "Full Stack Developer": {
    requiredSkills: ["JavaScript", "React", "Node.js", "MongoDB", "Full Stack Project"],
    resources: [
      { skill: "JavaScript", title: "JavaScript.info — The Modern JS Tutorial", type: "course", url: "https://javascript.info/" },
      { skill: "React", title: "Official React Documentation (react.dev)", type: "course", url: "https://react.dev/learn" },
      { skill: "Node.js", title: "Node.js & Express Crash Course", type: "course", url: "https://expressjs.com/en/starter/installing.html" },
      { skill: "MongoDB", title: "MongoDB University — M001", type: "course", url: "https://learn.mongodb.com/" },
      { skill: "Full Stack Project", title: "The Odin Project — Full Stack Path", type: "course", url: "https://www.theodinproject.com/" }
    ],
    practiceTasks: [
      { skill: "JavaScript", title: "Solve 15 array/object problems on a practice site" },
      { skill: "React", title: "Build a multi-page React app with routing" },
      { skill: "Node.js", title: "Build a REST API with Express" },
      { skill: "MongoDB", title: "Connect the API to MongoDB with Mongoose schemas" },
      { skill: "Full Stack Project", title: "Wire the React frontend to your Express + MongoDB API" }
    ],
    projects: [
      { skill: "Full Stack Project", title: "MERN blog platform with auth" },
      { skill: "MongoDB", title: "Inventory manager with aggregation reports" },
      { skill: "React", title: "Real-time chat UI (frontend only, mock data)" }
    ]
  },
  "Data Analyst": {
    requiredSkills: ["Excel/Spreadsheets", "SQL", "Python for Data", "Data Visualization", "Statistics"],
    resources: [
      { skill: "Excel/Spreadsheets", title: "Excel Skills for Business (basics)", type: "course", url: "https://exceljet.net/" },
      { skill: "SQL", title: "SQLBolt — Interactive SQL Lessons", type: "course", url: "https://sqlbolt.com/" },
      { skill: "Python for Data", title: "Pandas Getting Started Guide", type: "course", url: "https://pandas.pydata.org/docs/getting_started/index.html" },
      { skill: "Data Visualization", title: "Data Visualization with Matplotlib/Seaborn", type: "course", url: "https://seaborn.pydata.org/tutorial.html" },
      { skill: "Statistics", title: "Statistics & Probability (Khan Academy)", type: "course", url: "https://www.khanacademy.org/math/statistics-probability" }
    ],
    practiceTasks: [
      { skill: "Excel/Spreadsheets", title: "Build a pivot-table sales summary" },
      { skill: "SQL", title: "Write 10 SQL queries (joins, group by) on a sample DB" },
      { skill: "Python for Data", title: "Clean a messy CSV dataset with pandas" },
      { skill: "Data Visualization", title: "Create 3 charts summarizing a dataset's trends" },
      { skill: "Statistics", title: "Compute mean/median/variance and interpret a distribution" }
    ],
    projects: [
      { skill: "Data Visualization", title: "Interactive sales dashboard" },
      { skill: "SQL", title: "Customer churn analysis using SQL" },
      { skill: "Python for Data", title: "End-to-end EDA report on a public dataset" }
    ]
  },
  "Data Scientist": {
    requiredSkills: ["Python for Data", "Statistics", "Machine Learning", "Data Visualization", "Model Deployment"],
    resources: [
      { skill: "Python for Data", title: "Pandas Getting Started Guide", type: "course", url: "https://pandas.pydata.org/docs/getting_started/index.html" },
      { skill: "Statistics", title: "Statistics & Probability (Khan Academy)", type: "course", url: "https://www.khanacademy.org/math/statistics-probability" },
      { skill: "Machine Learning", title: "Scikit-learn Tutorials", type: "course", url: "https://scikit-learn.org/stable/tutorial/index.html" },
      { skill: "Data Visualization", title: "Data Visualization with Matplotlib/Seaborn", type: "course", url: "https://seaborn.pydata.org/tutorial.html" },
      { skill: "Model Deployment", title: "Deploying ML Models with Flask/FastAPI", type: "course", url: "https://fastapi.tiangolo.com/tutorial/" }
    ],
    practiceTasks: [
      { skill: "Python for Data", title: "Clean and merge two related datasets" },
      { skill: "Statistics", title: "Run a hypothesis test on sample data" },
      { skill: "Machine Learning", title: "Train a classifier on a small labeled dataset" },
      { skill: "Data Visualization", title: "Visualize model performance (confusion matrix, ROC)" },
      { skill: "Model Deployment", title: "Wrap a trained model in a small API endpoint" }
    ],
    projects: [
      { skill: "Machine Learning", title: "House price prediction model" },
      { skill: "Model Deployment", title: "Deployed sentiment-analysis API" },
      { skill: "Data Visualization", title: "Model insights dashboard" }
    ]
  },
  "UI/UX Designer": {
    requiredSkills: ["Design Fundamentals", "Wireframing", "Figma", "User Research", "Prototyping"],
    resources: [
      { skill: "Design Fundamentals", title: "Laws of UX", type: "course", url: "https://lawsofux.com/" },
      { skill: "Wireframing", title: "Wireframing Basics", type: "course", url: "https://www.figma.com/resource-library/what-is-wireframing/" },
      { skill: "Figma", title: "Figma for Beginners (Official Guide)", type: "course", url: "https://help.figma.com/hq/en-us" },
      { skill: "User Research", title: "Intro to User Research Methods", type: "course", url: "https://www.nngroup.com/articles/which-ux-research-methods/" },
      { skill: "Prototyping", title: "Interactive Prototyping in Figma", type: "course", url: "https://help.figma.com/hq/en-us/articles/360040314193" }
    ],
    practiceTasks: [
      { skill: "Design Fundamentals", title: "Redesign a poorly-designed screen applying 3 UX laws" },
      { skill: "Wireframing", title: "Wireframe a 5-screen mobile app flow" },
      { skill: "Figma", title: "Recreate a well-known app screen pixel-for-pixel in Figma" },
      { skill: "User Research", title: "Run 3 quick user interviews and summarize findings" },
      { skill: "Prototyping", title: "Build a clickable prototype for a signup flow" }
    ],
    projects: [
      { skill: "Prototyping", title: "End-to-end app redesign case study" },
      { skill: "User Research", title: "Research-backed UX case study" },
      { skill: "Figma", title: "Design system / component library" }
    ]
  }
};

// 5 assessment questions per career. Each question maps to one required
// skill so the score can be broken down per-skill, not just overall.
const ASSESSMENTS = {
  "Frontend Developer": [
    { q: "Which CSS property is used to create flexible, responsive layouts?", options: ["display: flex", "position: static", "float: none", "z-index"], answer: 0, skill: "HTML/CSS" },
    { q: "What does 'const' do in JavaScript?", options: ["Declares a mutable variable", "Declares a block-scoped constant", "Defines a function", "Imports a module"], answer: 1, skill: "JavaScript" },
    { q: "In React, what is used to manage a component's local data?", options: ["useState", "useEffect only", "props only", "CSS variables"], answer: 0, skill: "React" },
    { q: "What problem does global state management (e.g. Redux/Context) solve?", options: ["Styling components", "Sharing state across many components without prop drilling", "Compiling JSX", "Routing pages"], answer: 1, skill: "State Management" },
    { q: "Which tool is commonly used to write automated tests for React components?", options: ["React Testing Library", "Photoshop", "Nginx", "Webpack only"], answer: 0, skill: "Testing & Deployment" }
  ],
  "Backend Developer": [
    { q: "What is a variable's 'scope' in programming?", options: ["Its file size", "Where it can be accessed in code", "Its data type", "Its default value"], answer: 1, skill: "Programming Fundamentals" },
    { q: "In MongoDB, a single record is called a:", options: ["Row", "Document", "Cell", "Table"], answer: 1, skill: "Databases" },
    { q: "Which HTTP method is typically used to update an existing resource?", options: ["GET", "PUT/PATCH", "OPTIONS", "HEAD"], answer: 1, skill: "REST APIs" },
    { q: "What is the purpose of hashing a password before storing it?", options: ["To make it shorter", "To protect it if the database is leaked", "To speed up login", "To translate it to another language"], answer: 1, skill: "Authentication & Security" },
    { q: "What does 'containerizing' an app (e.g. with Docker) help with?", options: ["Making the UI prettier", "Consistent deployment across environments", "Writing SQL queries", "Encrypting emails"], answer: 1, skill: "Deployment & DevOps" }
  ],
  "Full Stack Developer": [
    { q: "What does 'JSON.stringify()' do in JavaScript?", options: ["Parses a string into an object", "Converts an object into a JSON string", "Deletes a variable", "Formats CSS"], answer: 1, skill: "JavaScript" },
    { q: "In React, what triggers a component to re-render?", options: ["Changing state or props", "Refreshing the CSS file", "Restarting the browser", "Renaming a variable"], answer: 0, skill: "React" },
    { q: "In Express.js, what does 'middleware' do?", options: ["Stores data permanently", "Runs code between the request and the response", "Styles the frontend", "Compiles TypeScript"], answer: 1, skill: "Node.js" },
    { q: "What is Mongoose primarily used for?", options: ["Styling React apps", "Modeling MongoDB data in Node.js", "Sending emails", "Bundling JavaScript"], answer: 1, skill: "MongoDB" },
    { q: "In a full stack app, what connects the frontend to the backend?", options: ["CSS", "API calls (e.g. via fetch/axios)", "Git commits", "Markdown files"], answer: 1, skill: "Full Stack Project" }
  ],
  "Data Analyst": [
    { q: "Which Excel feature quickly summarizes large datasets?", options: ["Pivot tables", "Conditional formatting only", "Cell borders", "Freeze panes only"], answer: 0, skill: "Excel/Spreadsheets" },
    { q: "Which SQL clause groups rows sharing a value, for aggregation?", options: ["ORDER BY", "GROUP BY", "WHERE", "LIMIT"], answer: 1, skill: "SQL" },
    { q: "Which Python library is most used for tabular data analysis?", options: ["pandas", "turtle", "tkinter", "socket"], answer: 0, skill: "Python for Data" },
    { q: "What is the main purpose of a chart/graph in analysis?", options: ["To decorate a report", "To reveal patterns and trends visually", "To replace raw data storage", "To encrypt data"], answer: 1, skill: "Data Visualization" },
    { q: "What does 'standard deviation' measure?", options: ["The average value", "The spread/variability of data", "The total count of rows", "The median"], answer: 1, skill: "Statistics" }
  ],
  "Data Scientist": [
    { q: "Which Python library is most used for tabular data analysis?", options: ["pandas", "turtle", "tkinter", "socket"], answer: 0, skill: "Python for Data" },
    { q: "A p-value helps you assess:", options: ["Statistical significance of a result", "The color of a chart", "Database indexing speed", "File size"], answer: 0, skill: "Statistics" },
    { q: "Which of these is a supervised machine learning task?", options: ["Predicting house prices from labeled data", "Compressing an image", "Formatting a spreadsheet", "Sending an email"], answer: 0, skill: "Machine Learning" },
    { q: "A confusion matrix is used to evaluate:", options: ["Website loading speed", "Classification model performance", "Database schema design", "CSS layout"], answer: 1, skill: "Data Visualization" },
    { q: "What does 'deploying' a machine learning model mean?", options: ["Deleting the model", "Making it available for real use, e.g. via an API", "Retraining it forever", "Visualizing its weights only"], answer: 1, skill: "Model Deployment" }
  ],
  "UI/UX Designer": [
    { q: "What is the goal of 'usability' in design?", options: ["Making things look colorful", "Making a product easy and efficient to use", "Reducing file size", "Adding more features"], answer: 1, skill: "Design Fundamentals" },
    { q: "What is a wireframe primarily used for?", options: ["Final pixel-perfect visuals", "Low-fidelity layout and structure planning", "Writing backend code", "Database design"], answer: 1, skill: "Wireframing" },
    { q: "In Figma, 'components' are mainly used to:", options: ["Reuse consistent design elements", "Compile code", "Host a server", "Encrypt files"], answer: 0, skill: "Figma" },
    { q: "Why do designers conduct user interviews?", options: ["To decide server architecture", "To understand real user needs and pain points", "To pick brand colors randomly", "To write unit tests"], answer: 1, skill: "User Research" },
    { q: "What is the main purpose of an interactive prototype?", options: ["To simulate the real user flow before building it", "To store user data", "To replace the database", "To compress images"], answer: 0, skill: "Prototyping" }
  ]
};

const CAREER_LIST = Object.keys(CAREERS);

function getRequiredSkills(career) {
  return (CAREERS[career] && CAREERS[career].requiredSkills) || CAREERS["Full Stack Developer"].requiredSkills;
}

function getAssessmentQuestions(career) {
  return ASSESSMENTS[career] || ASSESSMENTS["Full Stack Developer"];
}

function getCareerData(career) {
  return CAREERS[career] || CAREERS["Full Stack Developer"];
}

module.exports = { CAREERS, ASSESSMENTS, CAREER_LIST, getRequiredSkills, getAssessmentQuestions, getCareerData };
