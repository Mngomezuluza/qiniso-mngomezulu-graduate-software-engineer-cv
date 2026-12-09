const base = import.meta.env.BASE_URL;

// Published to GitHub Pages as static files, where there is no API to store contact messages.
export const staticSite = import.meta.env.VITE_STATIC_SITE === 'true';

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/credentials', label: 'Credentials' },
  { to: '/motivation', label: 'Motivation' },
  { to: '/contact', label: 'Contact' }
];

export const profile = {
  name: 'Qiniso Manqoba Mngomezulu',
  title: 'Software Engineering Graduate',
  headline: 'Software Engineering Graduate | Full Stack Developer | Business Intelligence',
  location: 'Johannesburg, South Africa',
  phone: '+27 67 552 3363',
  email: 'manqobamngo20@outlook.com',
  github: 'https://github.com/Mngomezuluza',
  githubSecondary: 'https://github.com/QinisoMngo',
  linkedin: 'https://www.linkedin.com/in/qiniso-manqoba-mngomezulu-132b98377',
  portfolio: 'https://mngomezuluza.github.io/qiniso-mngomezulu-graduate-software-engineer-cv/',
  summary:
    'Software engineering graduate and IT Intern with hands-on experience across full-stack development, business intelligence and enterprise platform support. I build and secure production features on a multi-tenant business platform (Next.js, TypeScript, PostgreSQL/Supabase, Vercel) and support a client KPI dashboard programme built on TIBCO Spotfire, TIBCO Data Virtualization and an Enterprise Service Bus.',
  portrait: `${base}assets/images/qiniso-mngomezulu-profile.jpeg`,
  video: `${base}assets/video/qiniso-intro.mp4`,
  videoPoster: `${base}assets/video/qiniso-intro-poster.jpg`,
  availability:
    'Open to graduate software engineering, full-stack development, backend development, and junior platform roles.'
};

export const socialLinks = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'GitHub (QinisoMngo)', href: profile.githubSecondary },
  { label: 'Email', href: `mailto:${profile.email}` }
];

export const spokenLanguages = ['English', 'Afrikaans', 'isiZulu', 'Setswana', 'isiXhosa'];

export const highlights = [
  'IT Intern at PWD Xperts since July 2026, working across full-stack development, business intelligence, and enterprise platform support.',
  'Built role-based access control, API security, and automated reporting on production Next.js, TypeScript, and Supabase platforms.',
  'Supporting a client KPI dashboard programme on TIBCO Spotfire, TIBCO Data Virtualization, and an Enterprise Service Bus.',
  'Bachelor of Computing (Software Engineering, NQF 8) at Belgium Campus iTversity: all academic modules completed, now in the final in-service training and dissertation year.',
  'Earlier office administration and IT support experience with strong organisational discipline.',
  `Multilingual communicator: ${spokenLanguages.slice(0, -1).join(', ')}, and ${spokenLanguages.at(-1)}.`
];

export const skills = [
  {
    title: 'Languages',
    items: ['C#', 'Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'PHP', 'PowerShell']
  },
  {
    title: 'Frameworks & Tools',
    items: ['.NET', 'ASP.NET', 'Blazor', 'React', 'Next.js', 'Node.js', 'Express', 'Prisma', 'NextAuth.js', 'Tailwind CSS', 'Git', 'GitHub', 'Postman', 'Vercel', 'Visual Studio', 'VS Code', 'Unity']
  },
  {
    title: 'Databases & APIs',
    items: ['SQL Server', 'PostgreSQL', 'Supabase (Storage, Row Level Security)', 'MySQL', 'Oracle', 'MongoDB', 'Firebase', 'REST APIs', 'JSON', 'XML', 'OAuth', 'JWT', 'GraphQL']
  },
  {
    title: 'Business Intelligence & Data',
    items: ['TIBCO Spotfire', 'TIBCO Data Virtualization (TDV)', 'KPI Dashboard Development', 'Business Requirements Documents (BRDs)', 'Database Administration', 'Data Warehousing', 'Reporting']
  },
  {
    title: 'Integration',
    items: ['Enterprise Service Bus (TIBCO BusinessWorks)', 'Boomi', 'Model Context Protocol (MCP) connectors']
  },
  {
    title: 'Servers & Incident Management',
    items: ['Windows Server (Spotfire, TDV and ESB servers)', 'Windows Services', 'Tomcat configuration', 'JDK runtimes', 'TLS certificates & keystores', 'Server log analysis', 'Root Cause Analysis (RCA)']
  },
  {
    title: 'Identity & Cloud Administration',
    items: ['Active Directory', 'Microsoft Entra ID', 'Microsoft 365 Admin Center', 'SharePoint Administration', 'Document360 (KMS)', 'OneDrive-to-SharePoint Migration']
  },
  {
    title: 'Security & DevOps',
    items: ['Role-based access control', 'Multi-tenant data scoping', 'Audit logging', 'MFA', 'Secret management', 'Regression and integration testing', 'Vercel deployments and cron jobs', 'Database backup and restore']
  },
  {
    title: 'AI-Assisted Development',
    items: ['Claude Code', 'GitHub Copilot', 'OpenAI Codex']
  }
];

export const experience = [
  {
    role: 'IT Intern',
    company: 'PWD Xperts',
    period: 'July 2026 - Present',
    leadCount: 4,
    points: [
      'Full-stack development on the company\'s in-house dashboard (full admin rights): designed and built the role-based access control layer across HR, finance, hotel operations and tender modules, and added authentication, company scoping and audit logging to previously unauthenticated API routes, backed by regression tests written to verify coverage.',
      'Designed and built an automated bi-weekly reporting system for the CEO\'s PhD research platform, from a cron-triggered data pipeline through to an admin review-and-approval workflow and email delivery; deployed the platform and report to the CEO on a bi-weekly basis.',
      'Contributed to a consolidated Root Cause Analysis (RCA) of production outages across Spotfire Server, TDV, the ESB and a web portal: gathered evidence from server logs, configuration files and timestamps, helped identify causes such as a disabled Tomcat class-path setting, a missing JDK runtime and a TLS certificate/keystore mismatch, and drafted remediation and monitoring recommendations.',
      'Support Business Intelligence dashboard development for a client KPI dashboard programme, shadowing the Head of Dashboard Development; started TIBCO Spotfire and Spotfire Administration training in July 2026 and am learning TIBCO Data Virtualization (TDV) hands-on, alongside database administration and data warehousing tasks.',
      'Write and revise Business Requirements Documents (BRDs) for KPI dashboards, covering current and target state, functional requirements, data sources and dashboard ownership, and update them through review rounds with senior analysts.',
      'Take part in live troubleshooting sessions with infrastructure teams and vendors on the Windows servers hosting Spotfire, TDV and the ESB, and manage Active Directory and Microsoft Entra ID accounts and groups for BI platform access.',
      'Diagnosed and resolved production issues on the in-house dashboard, including silent document-upload failures, a blocked database migration path, slow pages fixed through database indexing and fewer queries, and conflicting finance totals across modules.',
      'Took over ownership (full admin rights) of internal client projects following the departure of the Project Manager: SOC/Cybersecurity, Enterprise Service Bus (ESB), a client Customer Portal website, and the Knowledge Management System (Document360); update project plans, coordinate with the managed detection and response (MDR) provider, and log and follow up Boomi platform support tickets.',
      'Administer the Microsoft 365 Admin Center (full admin rights) and led the migration of company data from OneDrive to SharePoint, acting as SharePoint administrator.',
      'Shadow project leads/managers on documentation, distributing reports, and presenting monthly and weekly project reports; turn meeting outcomes into work-plan updates and risk registers, and collaborate with Tender Managers to integrate Sage Accounting data into the internal PWD Xperts dashboard.'
    ]
  },
  {
    role: 'Office Administrator & IT Support',
    company: 'SOWISO Consultants PTY LTD & SOWISO Foundation NPC',
    period: '2017 - 2020',
    points: [
      'Provided technical support including software installation, troubleshooting, hardware setup, and day-to-day systems assistance.',
      'Maintained organisational records, supported administration processes, and used digital tools such as Outlook, Zoom, and Microsoft Teams.',
      'Automated repetitive work using Excel macros and basic scripting, while assisting with backups, IT inventory, and bookkeeping support.'
    ]
  }
];

export const softSkills = [
  'Leadership and team coordination',
  'Clear communication',
  'Discipline and consistency',
  'Integrity and accountability',
  'Calm decision-making under pressure',
  'Adaptability and willingness to learn',
  'Resilience and perseverance',
  'Service mindset and humility',
  'Mentorship and encouragement',
  'Time management'
];

export const projectIntro =
  'These projects are written as portfolio case studies so a recruiter can quickly understand what each system does, how it was built, what I contributed, and the engineering skills it demonstrates.';

export const projects = [
  {
    title: 'PWD Group Portal – Multi-Tenant Business Management Platform',
    slug: 'pwd-group-portal',
    category: 'Professional',
    organisation: 'PWD Xperts',
    summary:
      'A production, multi-tenant platform spanning CRM, HR, finance, procurement, legal and tender management across the group\'s companies.',
    contribution: [
      'Designed and built the role-based access control layer across HR, finance, hotel operations and tender modules.',
      'Secured previously unprotected API routes with authentication, company scoping and audit logging, backed by regression tests.',
      'Improved dashboard performance through database indexing and query reduction.',
      'Moved document uploads to Supabase Storage and reconciled conflicting finance calculations.',
      'Built spreadsheet and Sage data imports and an AI (MCP) connector for searching the tender library.'
    ],
    tech: ['TypeScript', 'Next.js', 'React', 'PostgreSQL', 'Prisma', 'Supabase', 'NextAuth.js', 'Tailwind CSS', 'Vercel', 'MCP'],
    skills: ['Role-based access control', 'API security', 'Multi-tenant data scoping', 'Audit logging', 'Regression testing', 'Performance tuning', 'Data imports']
  },
  {
    title: 'Research Portal – Automated Survey & Reporting Platform',
    slug: 'research-portal',
    category: 'Professional',
    organisation: 'PWD Xperts',
    summary:
      'An end-to-end automated bi-weekly reporting system for a PhD research survey platform.',
    contribution: [
      'Built a cron-triggered pipeline that assembles a multi-document report pack from live survey data.',
      'Added an admin review-and-approval workflow and email delivery.',
      'Diagnosed and fixed a production-only chart-rendering bug by implementing custom vector-glyph label rendering with a bundled font.'
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Recharts', 'docx', 'Vercel Cron'],
    skills: ['Automated reporting', 'Scheduled jobs', 'Approval workflows', 'Document generation', 'Production debugging']
  },
  {
    title: 'KPI Dashboard Programme – Business Intelligence',
    slug: 'kpi-dashboard-programme',
    category: 'Professional',
    organisation: 'Client project, PWD Xperts',
    summary:
      'Supporting the build and deployment of executive KPI dashboards for a public-sector client on TIBCO Spotfire, fed by TIBCO Data Virtualization and an Enterprise Service Bus.',
    contribution: [
      'Write and revise Business Requirements Documents (current and target state, functional requirements, data sources, dashboard ownership) through review cycles with senior analysts.',
      'Support UAT and progress reporting.'
    ],
    tech: ['TIBCO Spotfire', 'TIBCO Data Virtualization (TDV)', 'TIBCO BusinessWorks (ESB)', 'Boomi', 'Windows Server'],
    skills: ['Business intelligence', 'Requirements documentation', 'User acceptance testing', 'Stakeholder reporting']
  },
  {
    title: 'VR-Integrated 2D CAD for Direct Fabrication',
    slug: 'vr-interactive-modelling-application',
    category: 'Academic',
    organisation: 'Belgium Campus Project Expo 2025',
    summary:
      'A Unity application for Meta Quest 3 that lets users draw 2D designs at real scale in VR and send them straight to a laser cutter, with snapping, undo/redo, automatic SVG/DXF conversion and cloud storage for designs.',
    purpose:
      'Traditional 2D fabrication means switching back and forth between CAD software and the workshop, which slows iteration and causes file errors and wasted material. The project joins the design and fabrication steps into one immersive workflow.',
    features: [
      'Gesture-based 2D CAD at real scale, with line, freehand, rectangle, circle and polygon tools',
      'Real-time editing with snapping and constraints, plus undo and redo',
      'AR overlay on the laser cutter for precise placement',
      'Automatic conversion of drawings to SVG and DXF',
      'Wireless file transfer and live cutter status, with one-click or voice-activated job start',
      'Cloud storage with version control and a reusable asset library'
    ],
    buildSteps: [
      'Built the environment in Unity with XR support enabled through OpenXR and the XR Interaction Toolkit.',
      'Configured controller input and raycasting so users could project actions onto the modelling plane.',
      'Implemented tool-based geometry creation with shared systems for stroke storage, snapping, and history management.',
      'Added selection and editing workflows for moving, rotating, and scaling geometry.',
      'Integrated SVG/DXF export so designs could go to the laser cutter without manual conversion.'
    ],
    contribution: [
      'Worked on the cloud storage functionality as one of eight team members: the part of the system that stores designs in the cloud with version control and a reusable asset library.',
      'Contributed to the VR interaction workflow and runtime tool flow.',
      'Worked on tool-based geometry creation and snapping support.',
      'Presented the project with the team at the Belgium Campus Project Expo 2025.'
    ],
    tech: ['Unity', 'C#', 'Meta Quest 3', 'OpenXR', 'XR Interaction Toolkit', 'Unity Input System'],
    skills: ['VR application development', 'Cloud storage integration', '3D interaction design', 'Unity scripting', 'Input handling', 'Team delivery'],
    github: 'https://github.com/ReinardPieters/VR_Interactive_Modelling_Application',
    image: `${base}assets/gallery/capstone-expo-poster.jpeg`,
    imageAlt: 'Project Expo 2025 poster for the VR-Integrated 2D CAD for Direct Fabrication project, listing the problem, solution, key features and the eight team members.',
    gallery: [
      { src: `${base}assets/gallery/vr-headset-integration.jpeg`, alt: 'Qiniso wearing a Meta Quest 3 headset while testing the project.' },
      { src: `${base}assets/gallery/capstone-expo-demo.jpeg`, alt: 'Two teammates demonstrating the drawing software on a large screen at the expo stand.' }
    ]
  },
  {
    title: 'LPR381 Linear and Integer Programming Solver',
    slug: 'lpr381-linear-and-integer-programming-solver',
    category: 'Academic',
    summary:
      'A desktop optimisation solver that combines a C# Avalonia interface with an F# algorithm engine to solve linear and integer programming problems using methods such as Simplex, Branch and Bound, and Cutting Plane.',
    purpose:
      'The goal was to provide a structured desktop interface for solving optimisation problems while separating the mathematical engine from the user experience.',
    features: [
      'Enter optimisation problems manually',
      'Load structured problem definitions from files',
      'Choose a solving method dynamically',
      'Display objective values, variable assignments, and iteration outputs',
      'Support linear and integer programming workflows',
      'Export results for later use'
    ],
    buildSteps: [
      'Designed a split architecture with a C# Avalonia front end and an F# solving engine.',
      'Built UI flows for objective functions, constraints, variable types, and solver configuration.',
      'Parsed manual and file-based inputs into structured formulations.',
      'Connected the UI to the algorithm layer through a registry-driven solver selection approach.',
      'Returned results and iteration data back to the interface for display and export.'
    ],
    contribution: [
      'Contributed to the user interface layer and interaction flow.',
      'Helped connect the C# UI to the F# algorithm engine.',
      'Supported result display and interoperability design.'
    ],
    tech: ['C#', 'F#', 'Avalonia UI', '.NET', 'Math and optimisation libraries'],
    skills: ['Desktop application development', 'Cross-language integration', 'UI design for technical systems', 'Structured input processing', 'Optimisation workflows'],
    github: 'https://github.com/RoundRobinHood/LPR381'
  },
  {
    title: 'Maintenance Management App',
    slug: 'maintenance-management-app',
    category: 'Academic',
    summary:
      'A full-stack maintenance management application for logging service jobs, tracking progress, updating statuses, and archiving completed records through a REST API backend and browser-based interface.',
    purpose:
      'The system was designed to make maintenance work easier to manage by introducing structured status tracking and historical job storage.',
    features: [
      'Create and manage maintenance jobs',
      'View all submitted work items in the browser',
      'Update job details and status values',
      'Filter jobs by state and conditions',
      'Archive completed records',
      'Perform batch updates across multiple records'
    ],
    buildSteps: [
      'Built the backend with Node.js and Express.',
      'Modelled job data in MongoDB using Mongoose schemas and validation.',
      'Created REST endpoints for create, read, update, archive, and batch status workflows.',
      'Built the frontend interface with HTML, CSS, and JavaScript.',
      'Connected the browser UI to the API through fetch-based client-server communication.'
    ],
    contribution: [
      'Built the backend application structure and REST API.',
      'Designed the MongoDB job model.',
      'Created the frontend interface and connected it to the API.',
      'Implemented filtering, updates, and archiving workflows.'
    ],
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JavaScript', 'HTML', 'CSS'],
    skills: ['Full-stack development', 'REST API design', 'CRUD implementation', 'NoSQL integration', 'Schema validation', 'Frontend data rendering']
  },
  {
    title: 'Poised Project Management System',
    slug: 'poised-project-management-system',
    category: 'Academic',
    summary:
      'A Java-based project management system for capturing, updating, searching, deleting, and finalising engineering project records using JDBC and MariaDB.',
    purpose:
      'The application replaced less structured project record management with a database-driven workflow for storing engineering project information and linked people.',
    features: [
      'Create new project records',
      'Search and update project information',
      'Delete project data when required',
      'Finalise projects and track completion',
      'Manage people linked to project records',
      'Auto-generate project names when one is not supplied'
    ],
    buildSteps: [
      'Built the application as a Java console system with a menu-driven workflow.',
      'Connected the app to MariaDB through JDBC.',
      'Modelled projects and linked people through Java classes and a service layer.',
      'Implemented SQL-driven CRUD operations with prepared statements.',
      'Added business rules for project finalisation and automatic naming.'
    ],
    contribution: [
      'Built the Java application structure and database connection layer.',
      'Implemented SQL-based CRUD functionality.',
      'Developed the menu-driven workflow and business rules.'
    ],
    tech: ['Java', 'JDBC', 'MariaDB', 'SQL'],
    skills: ['Java development', 'Relational database integration', 'SQL query design', 'Console application development', 'Business rule implementation']
  },
  {
    title: 'Customer Churn Prediction System',
    slug: 'customer-churn-prediction-system',
    category: 'Academic',
    summary:
      'A machine learning application that predicts telecom customer churn using data preprocessing, model training, interactive analytics, and browser-based prediction interfaces built with Dash and Flask.',
    purpose:
      'The aim was to identify customers at risk of leaving through data-driven modelling while also exposing results through accessible analytical interfaces.',
    features: [
      'Analyse telecom customer data',
      'Generate churn predictions and probabilities',
      'View interactive dashboards and visuals',
      'Expose prediction workflows through Flask endpoints',
      'Submit live profile data through a browser interface'
    ],
    buildSteps: [
      'Explored and cleaned CSV-based telecom churn datasets in Jupyter notebooks.',
      'Prepared features and trained a scikit-learn model for churn prediction.',
      'Saved the trained model for reuse in deployed applications.',
      'Built a Dash dashboard for interactive analytics and model outputs.',
      'Created a Flask-based prediction layer for API-backed live predictions.'
    ],
    contribution: [
      'Worked on preprocessing and feature preparation.',
      'Trained and exported the machine learning model.',
      'Built deployment layers using Dash and Flask.',
      'Implemented live prediction input handling.'
    ],
    tech: ['Python', 'scikit-learn', 'pandas', 'Dash', 'Flask', 'Plotly', 'Jupyter Notebook'],
    skills: ['Machine learning workflow development', 'Model deployment', 'Feature engineering', 'Dashboard creation', 'Prediction pipeline design'],
    github: 'https://github.com/Enderphantom01/MLG-381-Assignment-2'
  },
  {
    title: 'Student Performance Prediction System',
    slug: 'student-performance-prediction-system',
    category: 'Academic',
    summary:
      'A machine learning system that uses academic and behavioural data to estimate student performance and surface predictions through interactive Dash and Flask applications.',
    purpose:
      'The project focused on using educational data to create predictive insights that could be explored through a browser-based user interface.',
    features: [
      'Accept student-related input data',
      'Generate predicted academic outcomes',
      'Present interactive prediction results',
      'Expose prediction endpoints for browser integrations',
      'Support feature scaling and consistent live inference'
    ],
    buildSteps: [
      'Prepared and explored student datasets in Jupyter notebooks.',
      'Engineered features and trained predictive models.',
      'Saved the final model for deployment use.',
      'Built a Dash application for data-driven prediction workflows.',
      'Added a Flask endpoint and browser-based interaction layer for live predictions.'
    ],
    contribution: [
      'Prepared and explored student performance data.',
      'Engineered features for modelling.',
      'Trained and exported machine learning models.',
      'Built deployment components using Dash and Flask.'
    ],
    tech: ['Python', 'scikit-learn', 'pandas', 'Dash', 'Flask', 'Plotly', 'HTML', 'CSS', 'JavaScript'],
    skills: ['Predictive model development', 'Feature engineering', 'Model deployment', 'Interactive dashboard development', 'ML application integration'],
    github: 'https://github.com/Enderphantom01/MLG-381-Assignment-1'
  }
];

export const education = [
  {
    institution: 'Belgium Campus iTversity',
    period: 'Jan 2023 - Dec 2026',
    award: 'Bachelor of Computing (Software Engineering), NQF level 8',
    detail: 'All academic modules completed at NQF levels 5, 6 and 7 (2023 to 2025). The 2026 final year is 12 months of in-service training at an IT company, with a dissertation. SAQA ID 62689.'
  },
  {
    institution: 'HyperionDev / Stellenbosch University',
    period: 'Feb 2026 - In progress',
    award: 'Immersive Full Stack Web & Software Engineering Bootcamp',
    detail: 'Deepening modern frontend and software engineering practice through intensive project work.'
  },
  {
    institution: 'Eduvisa Graduate School of Management',
    period: 'Jan 2022 - Nov 2022',
    award: 'Foundation Diploma in Business Skills (FDip.Skill, IQF level 3)',
    detail: 'Eight modules: time management, customer skills, administrative skills, facilitation, project management, business etiquette, basic bookkeeping and performance management. Awarded 26 November 2022.'
  },
  {
    institution: "St Benedict's College for Boys",
    period: 'Jan 2014 - Dec 2018',
    award: 'National Senior Certificate',
    detail: 'Core subjects included Mathematics, Information Technology, Business Studies, Accounting, English, and Afrikaans.',
    link: 'https://www.stbenedicts.co.za/'
  }
];

export const certifications = [
  {
    title: 'Beyond Adventure graduation, Half Colours',
    issuer: 'Beyond Adventure Xtreme Gap Year',
    date: 'November 2022',
    detail: 'Met five of the six graduation areas: business and financial awareness, leadership and initiative, spiritual growth, physical fitness, self-awareness and extreme activities.'
  },
  {
    title: 'Adventure Related Learning, Level 2 Assistant Facilitator',
    issuer: 'Adventure Recreation Association (ARA)',
    date: 'November 2022',
    detail: 'Leader theory and technical training across kayaking, abseiling, climbing, navigation, hiking and camping, SCUBA diving, rope courses, leadership training and first aid.'
  },
  {
    title: 'e-Learner Platinum Certificate',
    issuer: 'ICDL South Africa, MICT SETA accredited',
    date: 'October 2015',
    detail: 'IT basics, files and folders, drawing, word processing, spreadsheets, presentations, and web browsing and email.'
  }
];

export const achievements = [
  'Graduated from the Beyond Adventure gap-year programme with Half Colours in November 2022.',
  'Academic transcript includes strong results in Mathematics, Programming, Linear Programming, Web Programming, and Innovation and Leadership.',
  'Weighted average of 69.8% with 24 distinctions across the degree\'s academic modules.'
];

export const documents = [
  {
    title: 'ATS CV',
    description: 'Applicant tracking system friendly CV in Word format, updated with current experience.',
    href: `${base}assets/docs/Qiniso_Mngomezulu_CV_ATS.docx`,
    type: 'DOCX'
  },
  {
    title: 'CV PDF',
    description: 'The same current CV as a PDF, ready to view or print on any device.',
    href: `${base}assets/docs/CV-Qiniso-Manqoba-Mngomezulu.pdf`,
    type: 'PDF'
  },
  {
    title: 'Certified Academic Transcript',
    description: 'Belgium Campus academic record, certified September 2026.',
    href: `${base}assets/docs/Certified-Academic-Transcript-2026.pdf`,
    type: 'PDF'
  },
  {
    title: 'In-Service Training Confirmation',
    description: 'Belgium Campus letter confirming the 2026 experiential learning year.',
    href: `${base}assets/docs/In-Service-Training-Confirmation-2026.pdf`,
    type: 'PDF'
  },
  {
    title: 'Proof of Registration',
    description: 'Belgium Campus proof of registration for the 2025 academic year.',
    href: `${base}assets/docs/Proof-of-Registration-2025.pdf`,
    type: 'PDF'
  },
  {
    title: 'Business Skills Diploma',
    description: 'Foundation Diploma in Business Skills certificate.',
    href: `${base}assets/docs/L3-FDip.Skill-Mngomezulu-Qiniso.pdf`,
    type: 'PDF'
  },
  {
    title: 'ICDL e-Learner Platinum Certificate',
    description: 'ICDL South Africa e-Learner Platinum certificate in core ICT skills (2015).',
    href: `${base}assets/docs/ICDL-eLearner-Platinum-Certificate.pdf`,
    type: 'PDF'
  },
  {
    title: 'Beyond Adventure Certificates',
    description: 'Gap-year graduation certificate and Level 2 Adventure Related Learning certificate (2022).',
    href: `${base}assets/docs/Beyond-Adventure-Certificates.pdf`,
    type: 'PDF'
  }
];

// A general letter, not written for one position, so it can go with any application.
export const motivationLetter = {
  greeting: 'Dear Hiring Manager,',
  paragraphs: [
    'I am writing to introduce myself and to express my interest in joining your organisation as a graduate software engineer. I have completed all of the academic modules of my Bachelor of Computing (Software Engineering) at Belgium Campus iTversity, with a weighted average of 69.8% and 24 distinctions, and I am now in the degree\'s final NQF level 8 year, which combines 12 months of in-service training with a dissertation. I am looking for a team where I can build real software, take responsibility early and keep growing as an engineer.',
    'Since July 2026 I have worked as an IT Intern at PWD Xperts, where my work goes into production systems rather than classroom exercises. On the company\'s multi-tenant business platform, built with Next.js, TypeScript and PostgreSQL on Supabase, I designed and built the role-based access control layer across the HR, finance, hotel operations and tender modules. I secured API routes that had no authentication by adding login checks, company scoping and audit logging, and wrote regression tests to confirm the fixes. For the CEO\'s PhD research platform, I built an automated bi-weekly reporting system that runs from a scheduled data pipeline, through an admin review-and-approval step, to email delivery.',
    'The internship has also taught me how systems fail and how to support the people who rely on them. I contributed to a root cause analysis of production outages across TIBCO Spotfire, TIBCO Data Virtualization and an Enterprise Service Bus, working from server logs and configuration files to identify causes such as a missing JDK runtime and a TLS certificate mismatch. I write Business Requirements Documents for a client\'s KPI dashboard programme, administer Microsoft 365, and led the company\'s migration from OneDrive to SharePoint. When our Project Manager left, I took over several internal client projects, keeping their plans current and following up with vendors.',
    'My studies gave me a broad foundation in C#, Java, JavaScript, Python and SQL, as well as databases, web development, machine learning and software testing. In team projects I contributed to a Unity VR modelling application, a linear and integer programming solver with a C# interface and an F# engine, and machine learning applications that predict customer churn and student performance. I am also completing the HyperionDev Full Stack Web and Software Engineering Bootcamp with Stellenbosch University to deepen my full-stack practice.',
    'Outside technology, serving as vice-captain in first-team sport at St Benedict\'s College and completing a gap year with Beyond Adventure taught me discipline, resilience and how to perform in a team under pressure. Earlier work in office administration and IT support showed me that good technology is about serving people well. I speak English, Afrikaans, isiZulu, Setswana and isiXhosa, which helps me work comfortably with a wide range of colleagues and clients.',
    'I am interested in graduate software engineering, full-stack and backend development, and junior platform roles. I learn quickly when I am trusted with real responsibility, and I take ownership of the work I am given. I would welcome the opportunity to discuss how I can contribute to your team.'
  ],
  closing: 'Yours sincerely,'
};

export const transcriptSnapshot = [
  'Mathematics 181: 82%',
  'Programming 181: 78%',
  'Linear Programming 181: 71%',
  'Web Programming 281: 77%',
  'Innovation and Leadership 101/102: 85%'
];

export const gallerySections = [
  {
    title: 'At work',
    description: 'Day to day as an IT Intern at PWD Xperts.',
    images: [
      { src: `${base}assets/gallery/pwd-xperts-working-session.jpeg`, alt: 'A working session in the PWD Xperts boardroom, with a laptop open on the table and two colleagues talking in the background.', caption: 'Working session at PWD Xperts' },
      { src: `${base}assets/gallery/heading-to-work.jpeg`, alt: 'Qiniso in a lift on the way to the office, carrying a laptop bag.', caption: 'Heading in to the office' },
      { src: `${base}assets/gallery/on-the-road.jpeg`, alt: 'Qiniso in a car, wearing sunglasses and a puffer jacket over a white shirt.', caption: 'On the road' }
    ]
  },
  {
    title: 'Innovation and events',
    description: 'The capstone project expo and industry conferences.',
    images: [
      { src: `${base}assets/gallery/capstone-expo-poster.jpeg`, alt: 'Project Expo 2025 poster for the VR-Integrated 2D CAD for Direct Fabrication project.', caption: 'Capstone poster, Project Expo 2025' },
      { src: `${base}assets/gallery/vr-headset-integration.jpeg`, alt: 'Qiniso wearing a Meta Quest 3 headset while testing the project.', caption: 'Testing on the Meta Quest 3' },
      { src: `${base}assets/gallery/capstone-expo-demo.jpeg`, alt: 'Two teammates demonstrating the drawing software on a large screen at the expo stand.', caption: 'Teammates demoing at the expo' },
      { src: `${base}assets/gallery/aws-summit-johannesburg.jpeg`, alt: 'The sponsor wall at AWS Summit Johannesburg.', caption: 'AWS Summit Johannesburg' }
    ]
  },
  {
    title: 'Beyond Adventure',
    description: 'A gap year of leadership, endurance and community service.',
    images: [
      { src: `${base}assets/gallery/beyond-adventure-activities.jpeg`, alt: 'Qiniso carrying a teammate over his shoulders during a fitness drill.', caption: 'Fitness drill' },
      { src: `${base}assets/gallery/beyond-adventure-graduation.jpeg`, alt: 'Qiniso and two friends in suits at a formal event.', caption: 'Formal evening' },
      { src: `${base}assets/gallery/ironman-completion.jpeg`, alt: 'Two participants lying exhausted on the floor after an endurance challenge.', caption: 'After an endurance challenge' },
      { src: `${base}assets/gallery/csr-lupas-walk.jpeg`, alt: 'A hand-painted Lupus Walk banner hanging at a thatched lapa.', caption: 'Lupus awareness walk' }
    ]
  },
  {
    title: 'School journey',
    description: 'St Benedict’s College: recognition and first-team football.',
    images: [
      { src: `${base}assets/gallery/st-benedicts-awards.jpeg`, alt: 'Qiniso shaking hands with a teacher while receiving a certificate on stage.', caption: 'Awards evening' },
      { src: `${base}assets/gallery/st-benedicts-soccer.jpeg`, alt: 'Qiniso shielding the ball from an opponent during a football match.', caption: 'First-team football' },
      { src: `${base}assets/gallery/st-benedicts-soccer-2.jpeg`, alt: 'Qiniso striking the ball during a match while spectators watch from a stand.', caption: 'Match day' }
    ]
  }
];

// Counted up on the home page; derived from the data above so the numbers stay accurate.
export const impactStats = [
  { value: projects.length, label: 'Engineering projects' },
  { value: projects.filter((project) => project.category === 'Professional').length, label: 'Professional projects' },
  { value: skills.find((group) => group.title === 'Languages').items.length, label: 'Programming languages' },
  { value: spokenLanguages.length, label: 'Spoken languages' }
];
