/* ==========================================================================
   CareerVerse — Core Data & Interactive Application Logic (Fixed & Complete)
   ========================================================================== */

const STORAGE_KEY = 'careerverse_student_state_v1';

// 1. Curated Career Database (9 Distinct Domains)
const CAREERS = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Technology',
    icon: '📈',
    trialId: 'data-analyst',
    summary: 'Turn raw spreadsheets and user metrics into clear visual stories that guide product and business decisions.',
    involves: 'Data Analysts collect, clean, and inspect datasets to uncover trends, answer operational questions, and build dashboards for teams.',
    tasks: [
      'Clean messy CSV or SQL datasets and handle missing values',
      'Spot patterns in customer behavior, sales, or product usage',
      'Build clear charts and dashboards for non-technical teammates',
      'Present actionable recommendations backed by evidence'
    ],
    skills: ['Spreadsheet Modeling', 'SQL Basics', 'Data Visualization', 'Critical Thinking', 'Pattern Recognition', 'Clear Communication'],
    tools: ['Excel / Google Sheets', 'SQL', 'Tableau / Power BI', 'Python (Pandas)'],
    challenges: [
      'Real-world data is often incomplete, inconsistent, or poorly labeled',
      'Translating technical findings into simple business takeaways takes practice'
    ],
    opportunities: ['Product Data Analyst', 'Business Intelligence Analyst', 'Operations Analyst', 'Marketing Analyst'],
    related: ['Data Scientist', 'Product Manager', 'Financial Analyst'],
    simulator: {
      start: 'High school / Undergraduate curiosity in numbers, spreadsheets, or everyday patterns.',
      foundation: 'Learn descriptive statistics (averages, distributions, percentages) and structured problem framing.',
      skillsToLearn: ['Advanced Spreadsheets (Pivot Tables)', 'SQL Queries (SELECT, JOIN, GROUP BY)', 'Data Visualization Principles'],
      practical: 'Analyze public datasets (e.g., sports stats, transit delays, or e-commerce trends) and write 1-page summaries.',
      projects: ['Student Budget & Expense Dashboard', 'Movie Ratings & Box Office Trend Report'],
      portfolio: 'Host 3 clean case studies on GitHub or Notion showing the question asked, data cleaned, chart built, and insight found.',
      entryPrep: 'Practice SQL problem-solving and explaining a chart clearly in under 2 minutes.',
      specializations: [
        { name: 'Product Analytics', desc: 'Focus on how users click, retain, and convert inside mobile apps and websites.' },
        { name: 'Business Intelligence (BI)', desc: 'Design automated company-wide reporting dashboards for leadership teams.' }
      ],
      pivots: [
        { name: 'Data Scientist', desc: 'Add machine learning and deeper Python programming to build predictive models.' },
        { name: 'Product Manager', desc: 'Use your user-data intuition to lead feature roadmaps and cross-functional teams.' }
      ]
    },
    roadmap: [
      { id: 'da-1', title: 'Master Spreadsheet Analysis', desc: 'Practice sorting, filtering, VLOOKUP/XLOOKUP, and Pivot Tables on a sample sales sheet.', resource: 'Google Sheets Training Center (Free)' },
      { id: 'da-2', title: 'Learn Core SQL Queries', desc: 'Understand how to pull and group data from relational tables.', resource: 'SQLBolt Interactive Lessons (Free)' },
      { id: 'da-3', title: 'Build a Visual Mini-Project', desc: 'Download a public dataset on Kaggle and create 3 clear charts answering a real question.', resource: 'Kaggle Datasets & Looker Studio' },
      { id: 'da-4', title: 'Write a 1-Page Insight Brief', desc: 'Summarize what the data shows and what action you recommend in plain English.', resource: 'Notion / GitHub README Template' }
    ]
  },
  {
    id: 'ux-designer',
    title: 'UI/UX Designer',
    category: 'Design',
    icon: '🎨',
    trialId: 'ux-designer',
    summary: 'Design intuitive, accessible digital interfaces by understanding how real people think, tap, and navigate.',
    involves: 'UI/UX Designers research user frustrations, map screen flows, build wireframes, and craft clean visual interfaces for apps and websites.',
    tasks: [
      'Interview users and observe where they get confused on a screen',
      'Sketch wireframes and user flows before jumping into colors',
      'Design reusable interface components and accessible layouts',
      'Run usability tests on prototypes and refine based on feedback'
    ],
    skills: ['User Empathy', 'Wireframing', 'Visual Hierarchy', 'Usability Testing', 'Information Architecture', 'Design Critique'],
    tools: ['Figma', 'FigJam / Miro', 'Maze', 'Web Accessibility Checkers'],
    challenges: [
      'Balancing user simplicity with stakeholder feature requests',
      'Accepting honest critique when users struggle with a layout you liked'
    ],
    opportunities: ['Product Designer', 'UX Researcher', 'Interaction Designer', 'Design Systems Specialist'],
    related: ['Frontend Developer', 'Product Manager', 'Brand Designer'],
    simulator: {
      start: 'Noticing why certain apps feel effortless while others feel frustrating or cluttered.',
      foundation: 'Study visual hierarchy, spacing, typography, color contrast, and basic human psychology.',
      skillsToLearn: ['Figma Auto-Layout & Prototyping', 'User Flow Mapping', 'Heuristic Usability Evaluation'],
      practical: 'Redesign 2 confusing everyday interfaces (like a college portal or transit ticket screen) with clear reasoning.',
      projects: ['Campus Event Discovery App Wireframes', 'Accessible Checkout Flow Redesign'],
      portfolio: 'Create a visual portfolio explaining your design decisions—show "Before vs. After" and why changes help users.',
      entryPrep: 'Prepare a 5-minute walkthrough of one case study focusing on user problems solved.',
      specializations: [
        { name: 'UX Researcher', desc: 'Specialize in user interviews, diary studies, and usability testing rather than visual UI.' },
        { name: 'Design Systems Designer', desc: 'Build scalable component libraries and accessibility standards for large product teams.' }
      ],
      pivots: [
        { name: 'Frontend Developer', desc: 'Learn HTML, CSS, and JavaScript to bring your own designs to life in code.' },
        { name: 'Product Manager', desc: 'Transition from designing user flows to prioritizing product strategy.' }
      ]
    },
    roadmap: [
      { id: 'ux-1', title: 'Learn Design Fundamentals', desc: 'Study contrast, alignment, spacing, and typography rules.', resource: 'Laws of UX (Free Reference)' },
      { id: 'ux-2', title: 'Build Your First Wireframes in Figma', desc: 'Recreate 3 screens of an app you use daily to learn frames and constraints.', resource: 'Figma Learn Design Basics (Free)' },
      { id: 'ux-3', title: 'Run a 3-Person Usability Test', desc: 'Ask 3 friends to complete a task on your prototype without helping them, and note where they pause.', resource: 'Nielsen Norman Usability Guide' },
      { id: 'ux-4', title: 'Publish a Case Study', desc: 'Document the problem, your sketches, user feedback, and final screen.', resource: 'Behance / Notion Portfolio' }
    ]
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Technology',
    icon: '🛡️',
    trialId: 'cybersecurity-analyst',
    summary: 'Protect organizations, networks, and user data by investigating suspicious activity and closing security gaps.',
    involves: 'Cybersecurity Analysts monitor system alerts, analyze phishing or login anomalies, enforce safe access rules, and respond to incidents.',
    tasks: [
      'Review security logs to separate false alarms from genuine threats',
      'Investigate suspicious login attempts or phishing emails',
      'Recommend patches, multi-factor authentication, and access controls',
      'Document incident timelines clearly for engineering teams'
    ],
    skills: ['Networking Fundamentals', 'Log Analysis', 'Threat Triage', 'Attention to Detail', 'Risk Assessment', 'Incident Documentation'],
    tools: ['Wireshark', 'SIEM Dashboards', 'Linux Command Line', 'Nmap'],
    challenges: [
      'High alert volume requires calm prioritization under pressure',
      'Attackers constantly evolve techniques, requiring continuous learning'
    ],
    opportunities: ['SOC Analyst (Tier 1)', 'Information Security Analyst', 'Vulnerability Analyst', 'Cloud Security Associate'],
    related: ['Network Engineer', 'Cloud Architect', 'Backend Developer'],
    simulator: {
      start: 'Curiosity about how networks, passwords, encryption, and digital systems stay safe.',
      foundation: 'Understand how the internet works: IP addresses, DNS, HTTP/HTTPS, operating systems, and authentication.',
      skillsToLearn: ['Linux Basics & Permissions', 'Network Traffic Inspection', 'Phishing & Log Triage'],
      practical: 'Practice safe, legal capture-the-flag (CTF) challenges and blue-team log investigation labs.',
      projects: ['Home Network Security Audit Checklist', 'Phishing Email Analysis Write-Up'],
      portfolio: 'Document walkthroughs of beginner defensive labs (without sharing sensitive exploit data).',
      entryPrep: 'Practice explaining common vulnerabilities (like weak credentials or phishing) in plain language.',
      specializations: [
        { name: 'SOC / Incident Response', desc: 'Monitor live alerts and contain active security incidents rapidly.' },
        { name: 'Governance, Risk & Compliance (GRC)', desc: 'Focus on security policies, audits, and privacy standards rather than deep coding.' }
      ],
      pivots: [
        { name: 'Cloud Security Engineer', desc: 'Secure AWS/Azure cloud infrastructure and identity permissions.' },
        { name: 'Systems / Network Administrator', desc: 'Manage core servers, firewalls, and enterprise infrastructure.' }
      ]
    },
    roadmap: [
      { id: 'sec-1', title: 'Understand Networking Basics', desc: 'Learn how IP addresses, ports, DNS, and HTTPS communicate.', resource: 'Cisco Networking Basics (Free)' },
      { id: 'sec-2', title: 'Practice Linux Command Line', desc: 'Learn file permissions, logs (/var/log), and basic terminal navigation.', resource: 'OverTheWire: Bandit Wargame (Free)' },
      { id: 'sec-3', title: 'Complete a Defensive Blue-Team Lab', desc: 'Analyze sample login logs and phishing headers in a guided sandbox.', resource: 'TryHackMe Pre-Security Path' },
      { id: 'sec-4', title: 'Write an Incident Response Report', desc: 'Practice summarizing what happened, impact, and containment steps.', resource: 'NIST Incident Handling Overview' }
    ]
  },
  {
    id: 'marketing-strategist',
    title: 'Marketing Strategist',
    category: 'Business',
    icon: '📣',
    trialId: 'marketing-strategist',
    summary: 'Connect useful products with the right audience through clear positioning, storytelling, and campaign experiments.',
    involves: 'Marketing Strategists research customer needs, craft clear messaging, choose communication channels, and measure what resonates.',
    tasks: [
      'Identify specific audience segments and what problems they care about',
      'Draft clear value propositions and campaign messages',
      'Allocate modest budgets across content, social, or community channels',
      'Measure sign-ups and engagement to refine future campaigns'
    ],
    skills: ['Audience Empathy', 'Copywriting', 'Campaign Planning', 'Basic Analytics', 'Creative Positioning', 'Experimentation'],
    tools: ['Google Analytics', 'Canva / Figma', 'Social Scheduling Tools', 'Spreadsheets'],
    challenges: [
      'Cutting through noisy feeds without relying on clickbait',
      'Proving which campaign actually drove meaningful user action'
    ],
    opportunities: ['Growth Marketing Associate', 'Content Strategist', 'Brand Marketing Coordinator', 'Product Marketing Associate'],
    related: ['Product Manager', 'UX Researcher', 'Public Relations Specialist'],
    simulator: {
      start: 'Observing why certain stories, brands, or campus campaigns catch attention while others get ignored.',
      foundation: 'Learn customer psychology, clear persuasive writing, and basic funnel metrics (awareness to action).',
      skillsToLearn: ['Audience Persona Research', 'Value Proposition Copywriting', 'A/B Testing & Conversion Tracking'],
      practical: 'Run a real promotion for a student club, newsletter, or side project and track what converts.',
      projects: ['Launch Campaign Plan for a Student App', '30-Day Content & Community Experiment'],
      portfolio: 'Showcase campaign briefs, sample ad/post copy, audience insights, and real engagement metrics.',
      entryPrep: 'Be ready to critique a brand you admire and suggest one concrete improvement.',
      specializations: [
        { name: 'Product Marketing', desc: 'Position new features, write launch messaging, and bridge product and users.' },
        { name: 'Content & Community Strategy', desc: 'Build long-term trust through educational guides, videos, and user communities.' }
      ],
      pivots: [
        { name: 'Product Manager', desc: 'Bring deep customer insight into product discovery and feature prioritization.' },
        { name: 'Business Development', desc: 'Focus on strategic partnerships and direct growth opportunities.' }
      ]
    },
    roadmap: [
      { id: 'mkt-1', title: 'Study Customer Positioning', desc: 'Practice writing clear 1-sentence value propositions for 3 everyday products.', resource: 'HubSpot Inbound Marketing Course (Free)' },
      { id: 'mkt-2', title: 'Create a Campaign Brief', desc: 'Define target audience, core message, 2 channels, and success metrics for a mock launch.', resource: 'Marketing Brief Template' },
      { id: 'mkt-3', title: 'Run a Mini Audience Experiment', desc: 'Publish 3 posts or a newsletter issue and measure click-through or replies.', resource: 'Substack / LinkedIn / Instagram Insights' },
      { id: 'mkt-4', title: 'Document Your Results', desc: 'Write a short post-mortem on what worked, what flopped, and what you would test next.', resource: 'Portfolio Case Study Guide' }
    ]
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    category: 'Finance',
    icon: '💹',
    trialId: 'data-analyst',
    summary: 'Evaluate budgets, company performance, and investment decisions using structured financial models.',
    involves: 'Financial Analysts track revenues and costs, forecast future scenarios, and help organizations allocate resources wisely.',
    tasks: [
      'Analyze income statements, cash flows, and departmental budgets',
      'Build spreadsheet models comparing best-case and conservative scenarios',
      'Prepare concise financial summaries for leadership decisions'
    ],
    skills: ['Financial Literacy', 'Spreadsheet Modeling', 'Quantitative Reasoning', 'Attention to Detail', 'Business Acumen'],
    tools: ['Microsoft Excel', 'Financial Databases', 'PowerPoint', 'SQL / Python Basics'],
    challenges: [
      'Forecasting requires sensible assumptions under uncertainty',
      'High standards for accuracy in every formula and report'
    ],
    opportunities: ['FP&A Analyst', 'Corporate Finance Associate', 'Investment Research Analyst'],
    related: ['Data Analyst', 'Business Operations Analyst', 'Accountant'],
    simulator: {
      start: 'Interest in how businesses make money, manage costs, and plan ahead.',
      foundation: 'Learn basic accounting concepts: revenue, expenses, profit margins, and cash flow.',
      skillsToLearn: ['Excel Financial Functions', 'Budget vs. Actual Variance Analysis', 'Scenario Modeling'],
      practical: 'Analyze the public annual report of a company you recognize and summarize its strengths and risks.',
      projects: ['Small Cafe 12-Month Cash Flow Model', 'Public Company Financial Health Breakdown'],
      portfolio: 'Share clean, well-documented Excel models with clear assumption tabs.',
      entryPrep: 'Practice walking through how a change in costs affects profit and cash.',
      specializations: [
        { name: 'FP&A (Financial Planning & Analysis)', desc: 'Guide internal company budgeting and quarterly forecasting.' },
        { name: 'Equity / Investment Research', desc: 'Analyze public companies and industry trends for investors.' }
      ],
      pivots: [
        { name: 'Business Strategy Associate', desc: 'Focus on market expansion and competitive strategy.' },
        { name: 'Data Analyst', desc: 'Apply analytical modeling to broader product and operational datasets.' }
      ]
    },
    roadmap: [
      { id: 'fin-1', title: 'Learn Financial Statement Basics', desc: 'Understand the difference between revenue, profit, and cash flow.', resource: 'Khan Academy Finance & Capital Markets (Free)' },
      { id: 'fin-2', title: 'Build a Personal or Club Budget Model', desc: 'Create a 6-month forecast in Excel/Sheets with dynamic formulas.', resource: 'Corporate Finance Institute Free Articles' },
      { id: 'fin-3', title: 'Analyze a Real Company Report', desc: 'Read a public company quarterly summary and note 3 key takeaways.', resource: 'Company Investor Relations Pages' }
    ]
  },
  {
    id: 'clinical-psych-research',
    title: 'Behavioral & UX Psychology Specialist',
    category: 'Psychology',
    icon: '🧠',
    trialId: 'ux-designer',
    summary: 'Apply human psychology and behavioral science to improve mental wellbeing, habits, and human-centered products.',
    involves: 'Specialists study decision-making, motivation, and emotional patterns through structured observation, interviews, and ethical research.',
    tasks: [
      'Design unbiased surveys and structured behavioral interviews',
      'Analyze how cognitive biases shape everyday choices',
      'Translate psychological insights into supportive programs or product features'
    ],
    skills: ['Active Listening', 'Research Ethics', 'Empathy', 'Qualitative Analysis', 'Scientific Writing'],
    tools: ['Survey Platforms', 'Statistical Software (JASP/R)', 'Qualitative Coding Tools'],
    challenges: [
      'Human behavior is complex and rarely fits neat one-size-fits-all rules',
      'Strict ethical boundaries and privacy must always come first'
    ],
    opportunities: ['Behavioral Research Assistant', 'UX Researcher', 'Organizational Psychology Associate'],
    related: ['UX Designer', 'Human Resources Specialist', 'Counseling Trainee'],
    simulator: {
      start: 'Curiosity about why people form habits, experience stress, or make certain decisions.',
      foundation: 'Study cognitive psychology, research methods, and ethical human-subject guidelines.',
      skillsToLearn: ['Unbiased Question Design', 'Thematic Interview Coding', 'Basic Behavioral Statistics'],
      practical: 'Conduct an ethical mini-study on student study habits or screen-time triggers.',
      projects: ['Habit Formation Survey & Findings Brief', 'Cognitive Bias Audit of an Everyday App'],
      portfolio: 'Present structured research summaries showing methodology, ethical care, and key patterns.',
      entryPrep: 'Practice explaining psychological concepts without heavy jargon.',
      specializations: [
        { name: 'Consumer & UX Behavioral Science', desc: 'Help teams design ethical, habit-supportive digital tools.' },
        { name: 'Organizational & Workplace Wellbeing', desc: 'Improve team communication, learning, and healthy work cultures.' }
      ],
      pivots: [
        { name: 'UX Researcher', desc: 'Apply interview and observation skills directly in technology product teams.' },
        { name: 'People Operations / L&D', desc: 'Design employee training and growth programs.' }
      ]
    },
    roadmap: [
      { id: 'psy-1', title: 'Explore Cognitive Biases & Habits', desc: 'Read foundational summaries on decision-making and habit loops.', resource: 'APA Psychology Topics (Free)' },
      { id: 'psy-2', title: 'Learn Ethical Survey Design', desc: 'Practice writing neutral, non-leading questions.', resource: 'Pew Research Questionnaire Design Guide' },
      { id: 'psy-3', title: 'Run a 5-Interview Mini Study', desc: 'Interview 5 peers on how they organize study time and summarize common themes.', resource: 'Notion Research Notes Template' }
    ]
  },
  {
    id: 'bioinformatics-associate',
    title: 'Bioinformatics & Health Data Associate',
    category: 'Science',
    icon: '🧬',
    trialId: 'data-analyst',
    summary: 'Combine biology and computing to analyze genetic, clinical, or environmental research datasets.',
    involves: 'Bioinformatics Associates organize biological data, run reproducible analysis scripts, and assist research labs in spotting patterns.',
    tasks: [
      'Clean and structure biological or clinical research spreadsheets',
      'Run standard sequence or statistical comparison workflows',
      'Document reproducible methods so other scientists can verify results'
    ],
    skills: ['Biology Fundamentals', 'Data Organization', 'Basic Scripting (Python/R)', 'Scientific Rigor', 'Documentation'],
    tools: ['Python / R', 'NCBI Databases', 'Jupyter Notebooks', 'Spreadsheets'],
    challenges: [
      'Bridging two distinct vocabularies: life sciences and computing',
      'Ensuring strict reproducibility and data privacy'
    ],
    opportunities: ['Research Data Assistant', 'Clinical Data Coordinator', 'Junior Bioinformatics Analyst'],
    related: ['Data Analyst', 'Lab Research Associate', 'Health Informatics Specialist'],
    simulator: {
      start: 'Enjoying both life sciences and working with computers or puzzles.',
      foundation: 'Build solid fundamentals in molecular biology alongside basic tabular data handling.',
      skillsToLearn: ['Python or R for Scientific Tables', 'Public Biological Database Navigation', 'Reproducible Notebooks'],
      practical: 'Explore open public datasets (like biodiversity or public health trends) using beginner notebooks.',
      projects: ['Public Health Trend Visualization', 'Gene Database Exploration Notebook'],
      portfolio: 'Share clean, well-commented Jupyter notebooks explaining the biological question.',
      entryPrep: 'Practice explaining how computing helps answer a real biological question.',
      specializations: [
        { name: 'Genomics Data Analysis', desc: 'Focus on DNA/RNA sequence datasets in research institutes.' },
        { name: 'Clinical & Public Health Data', desc: 'Analyze population health trends and clinical trial records.' }
      ],
      pivots: [
        { name: 'Data Analyst', desc: 'Apply your Python/R and statistical skills to any industry.' },
        { name: 'Healthcare Operations Analyst', desc: 'Help hospitals improve patient flow and resource planning.' }
      ]
    },
    roadmap: [
      { id: 'bio-1', title: 'Explore Public Biological Databases', desc: 'Learn how researchers search gene and protein records online.', resource: 'NCBI Education & Tutorials (Free)' },
      { id: 'bio-2', title: 'Learn Beginner Python for Data', desc: 'Practice reading a CSV file and plotting simple summary charts.', resource: 'Kaggle Intro to Programming (Free)' },
      { id: 'bio-3', title: 'Analyze a Public Health Dataset', desc: 'Summarize trends from an open WHO or public health CSV dataset.', resource: 'Our World in Data CSV Downloads' }
    ]
  },
  {
    id: 'digital-media-producer',
    title: 'Digital Media & Content Producer',
    category: 'Media',
    icon: '🎬',
    trialId: 'marketing-strategist',
    summary: 'Craft engaging educational videos, podcasts, and visual stories tailored for modern digital audiences.',
    involves: 'Media Producers plan story arcs, script clear explanations, edit audio/video, and study audience retention to improve storytelling.',
    tasks: [
      'Research topics and write clear, engaging scripts or storyboards',
      'Record and edit crisp video or audio episodes',
      'Design thumbnails and adapt formats for different platforms'
    ],
    skills: ['Storytelling', 'Scriptwriting', 'Video/Audio Editing', 'Visual Pacing', 'Audience Retention Analysis'],
    tools: ['DaVinci Resolve / CapCut', 'Audacity', 'Canva / Figma', 'YouTube Studio'],
    challenges: [
      'Maintaining quality and originality on consistent publishing schedules',
      'Hooking viewer attention ethically in the first few seconds'
    ],
    opportunities: ['Video Content Producer', 'Educational Media Creator', 'Podcast Producer', 'Brand Storyteller'],
    related: ['Marketing Strategist', 'UI/UX Designer', 'Journalist'],
    simulator: {
      start: 'Loving video editing, photography, explaining concepts, or visual storytelling.',
      foundation: 'Learn story structure (hook, context, payoff), clean audio recording, and basic visual framing.',
      skillsToLearn: ['Non-Linear Video Editing', 'Audio Cleanup & Pacing', 'Script Structuring'],
      practical: 'Create 3 short explainer videos on topics you are learning in school or college.',
      projects: ['60-Second Concept Explainer Series', 'Mini Documentary or Campus Podcast Pilot'],
      portfolio: 'Curate a reel of your 3 strongest edited pieces with notes on your creative role.',
      entryPrep: 'Be ready to discuss how you structured a story and improved viewer retention.',
      specializations: [
        { name: 'Educational / EdTech Video Producer', desc: 'Turn complex academic or technical topics into clear visual lessons.' },
        { name: 'Brand & Documentary Storytelling', desc: 'Produce human-centered stories for organizations and media outlets.' }
      ],
      pivots: [
        { name: 'Content Marketing Strategist', desc: 'Lead multi-channel content strategy for growing companies.' },
        { name: 'Motion Graphics Designer', desc: 'Specialize in animated explainers and visual effects.' }
      ]
    },
    roadmap: [
      { id: 'med-1', title: 'Script a 90-Second Explainer', desc: 'Write a clear script explaining any topic you know well with a strong opening hook.', resource: 'NPR Training Storytelling Guides (Free)' },
      { id: 'med-2', title: 'Edit with Clean Audio & Pacing', desc: 'Cut pauses, balance audio levels, and add clear text callouts.', resource: 'DaVinci Resolve Free Training' },
      { id: 'med-3', title: 'Publish & Review Retention', desc: 'Share your piece with peers and note where viewers stayed engaged or dropped off.', resource: 'Peer Feedback Checklist' }
    ]
  },
  {
    id: 'ai-product-specialist',
    title: 'AI Workflow & Prompt Specialist',
    category: 'Emerging',
    icon: '✨',
    trialId: 'ux-designer',
    summary: 'Design reliable, human-centered AI workflows, evaluate outputs for accuracy, and help teams use AI tools safely.',
    involves: 'AI Workflow Specialists test how language and vision models behave on real tasks, catch hallucinations, and build structured templates.',
    tasks: [
      'Design structured prompts and test edge cases systematically',
      'Evaluate AI outputs for factual accuracy, bias, and clarity',
      'Document safe, repeatable workflows for non-technical teams'
    ],
    skills: ['Structured Thinking', 'Critical Evaluation', 'Clear Technical Writing', 'Edge-Case Testing', 'Ethical Awareness'],
    tools: ['LLM Playgrounds', 'Evaluation Spreadsheets', 'No-Code Automation Tools', 'Documentation Wikis'],
    challenges: [
      'AI outputs can sound confident even when completely wrong—verification is essential',
      'Tools evolve rapidly, so core reasoning matters more than memorizing tricks'
    ],
    opportunities: ['AI Operations Associate', 'AI Quality Evaluator', 'Product Operations Specialist'],
    related: ['Product Manager', 'Data Analyst', 'UX Designer'],
    simulator: {
      start: 'Curiosity about how AI tools work, where they fail, and how to make them genuinely helpful.',
      foundation: 'Learn clear instruction writing, systematic testing, and critical fact-checking.',
      skillsToLearn: ['Structured Prompt & Rubric Design', 'Output Error & Bias Auditing', 'Workflow Documentation'],
      practical: 'Build a tested prompt rubric for a specific task (e.g., summarizing study notes) and score 10 test runs.',
      projects: ['AI Accuracy Audit Report', 'Student Study Assistant Workflow Guide'],
      portfolio: 'Show before-and-after examples of how structured evaluation improved reliability.',
      entryPrep: 'Demonstrate healthy skepticism—explain how you verify AI outputs rather than trusting them blindly.',
      specializations: [
        { name: 'AI Evaluation & Safety', desc: 'Design test suites to measure accuracy, fairness, and safety guardrails.' },
        { name: 'AI Product Operations', desc: 'Integrate practical AI workflows into customer support and internal operations.' }
      ],
      pivots: [
        { name: 'Product Manager', desc: 'Lead AI-enabled product features with strong user empathy.' },
        { name: 'Data Analyst', desc: 'Focus on quantitative evaluation metrics and datasets.' }
      ]
    },
    roadmap: [
      { id: 'ai-1', title: 'Practice Structured Task Decomposition', desc: 'Break a complex goal into clear step-by-step instructions with examples.', resource: 'OpenAI / Anthropic Prompt Engineering Guides (Free)' },
      { id: 'ai-2', title: 'Create an Evaluation Rubric', desc: 'Score 10 outputs on accuracy, completeness, and tone in a spreadsheet.', resource: 'Google Sheets Evaluation Matrix' },
      { id: 'ai-3', title: 'Document Failure Modes', desc: 'Write a 1-page guide showing 3 mistakes AI makes on a topic and how humans should verify them.', resource: 'GitHub / Notion Portfolio' }
    ]
  }
];

// 2. Interactive Career Trials (4 Hands-On Simulations)
const TRIALS = [
  {
    id: 'data-analyst',
    careerId: 'data-analyst',
    title: 'Data Analyst: Spot the Drop-Off Pattern',
    role: 'Junior Product Data Analyst',
    duration: '5 mins',
    scenario: 'You work at "StudyPulse," a free student flashcard app. Over the past 4 weeks, weekly sign-ups grew steadily, yet the number of students who return in Week 2 suddenly dropped. Your product team needs to know why before Friday.',
    instructions: 'Inspect the cohort metrics table below, identify the most likely bottleneck, and choose the clearest recommendation.',
    artifactType: 'data-table',
    questions: [
      {
        id: 'q1',
        prompt: '1. Looking closely at the table above, what stands out right after Week 2?',
        options: [
          { id: 'a', text: 'New sign-ups collapsed in Week 3 and Week 4.', score: 0 },
          { id: 'b', text: 'Email verification stayed high, while "Created First Deck" and "Week-2 Retention" both fell sharply in Weeks 3–4.', score: 2 },
          { id: 'c', text: 'Students stopped verifying their email addresses in Week 4.', score: 0 }
        ]
      },
      {
        id: 'q2',
        prompt: '2. Based on this pattern, which recommendation should you present to the product team?',
        options: [
          { id: 'a', text: 'Spend more money on ads to get even more sign-ups immediately.', score: 0 },
          { id: 'b', text: 'Check what changed in the deck-creation flow around Week 3—helping new users create their first deck appears strongly linked to Week-2 return.', score: 2 },
          { id: 'c', text: 'Remove email verification completely since it has no effect.', score: 1 }
        ]
      }
    ],
    skillsDemonstrated: ['Pattern Recognition', 'Funnel Analysis', 'Evidence-Based Recommendation'],
    feedbackNotes: {
      high: 'Strong analytical reasoning! You separated healthy top-of-funnel sign-ups from the real drop-off in first-deck activation, and tied your recommendation directly to the evidence.',
      mid: 'Good start—you noticed retention changed, though tying the drop specifically to the "Created First Deck" step makes your recommendation much more actionable for teammates.'
    },
    improveTips: [
      'Always compare step-to-step conversion rates rather than looking at raw sign-up totals alone.',
      'Frame recommendations as testable hypotheses ("Investigate deck creation in Week 3") rather than guesses.'
    ]
  },
  {
    id: 'ux-designer',
    careerId: 'ux-designer',
    title: 'UI/UX Designer: Fix a Frustrating App Screen',
    role: 'Junior Product Designer',
    duration: '5 mins',
    scenario: 'Students are abandoning a campus event ticket checkout screen right before paying. Users report feeling confused and anxious about accidental charges.',
    instructions: 'Click on the 3 problematic UI elements inside the mock phone screen below to flag usability issues, then pick the best UX improvement.',
    artifactType: 'ux-mockup',
    questions: [
      {
        id: 'q1',
        prompt: 'After inspecting the screen, which design change would reduce user anxiety and drop-off the most?',
        options: [
          { id: 'a', text: 'Make the bright red "PAY NOW" button flash so users click it faster.', score: 0 },
          { id: 'b', text: 'Show an itemized price summary upfront, uncheck the hidden add-on by default, and give the primary button a clear, descriptive label.', score: 2 },
          { id: 'c', text: 'Add a 10-paragraph terms-and-conditions popup before checkout.', score: 0 }
        ]
      }
    ],
    skillsDemonstrated: ['Heuristic Usability Audit', 'User Empathy', 'Ethical Interface Design'],
    feedbackNotes: {
      high: 'Great eye for user trust! Catching hidden pre-checked add-ons, unclear pricing, and ambiguous button labels is core to ethical UX design.',
      mid: 'You spotted part of the friction—remember that users hesitate whenever total costs are hidden or buttons lack clear action labels.'
    },
    improveTips: [
      'Audit screens through a first-time user’s eyes: "Do I know what this costs, and what happens when I tap this button?"',
      'Avoid "dark patterns" like pre-selected paid add-ons—they erode long-term user trust.'
    ]
  },
  {
    id: 'cybersecurity-analyst',
    careerId: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst: Triage a Suspicious Login Alert',
    role: 'SOC Security Analyst (Tier 1)',
    duration: '5 mins',
    scenario: 'At 02:14 AM UTC, your university IT monitoring console triggers an alert on a staff account (prof.sharma@univ.edu). You need to inspect the raw logs and decide the safest immediate response.',
    instructions: 'Read the authentication log snippet below carefully, identify the indicators of compromise, and select the best response sequence.',
    artifactType: 'security-logs',
    questions: [
      {
        id: 'q1',
        prompt: '1. Which combination of clues in the log confirms this is likely an unauthorized login?',
        options: [
          { id: 'a', text: 'The user logged in during the afternoon from their usual campus laptop.', score: 0 },
          { id: 'b', text: '14 failed password attempts followed by a login from an unfamiliar country 4 minutes after a campus login, plus immediate inbox forwarding rule creation.', score: 2 },
          { id: 'c', text: 'The professor used a web browser instead of a mobile app.', score: 0 }
        ]
      },
      {
        id: 'q2',
        prompt: '2. What is the safest immediate action to contain this incident?',
        options: [
          { id: 'a', text: 'Ignore it for 24 hours to see if more emails get forwarded.', score: 0 },
          { id: 'b', text: 'Revoke active sessions, force a password/MFA reset, remove the suspicious mail-forwarding rule, and document the timeline.', score: 2 },
          { id: 'c', text: 'Delete the professor’s entire university account permanently.', score: 0 }
        ]
      }
    ],
    skillsDemonstrated: ['Log Correlation', 'Threat Triage', 'Incident Containment'],
    feedbackNotes: {
      high: 'Sharp incident triage! Correlating impossible travel, brute-force attempts, and post-login inbox forwarding is a classic real-world SOC workflow.',
      mid: 'You caught the suspicious activity—always check what an attacker did *after* logging in (such as creating mail-forwarding rules).'
    },
    improveTips: [
      'Look for sequences of events ("failed attempts → success → settings change") rather than isolated log lines.',
      'Containment should stop the threat quickly without destroying legitimate user data.'
    ]
  },
  {
    id: 'marketing-strategist',
    careerId: 'marketing-strategist',
    title: 'Marketing Strategist: Launch a Student Sustainability App',
    role: 'Associate Growth & Brand Strategist',
    duration: '5 mins',
    scenario: 'You are launching "EcoSwap," a campus peer-to-peer marketplace where students pass along textbooks, desk lamps, and lab coats for free or low cost. You have a tiny ₹8,000 (~$100) launch budget.',
    instructions: 'Review the target audience notes and choose the strongest positioning message and launch channel plan.',
    artifactType: 'marketing-brief',
    questions: [
      {
        id: 'q1',
        prompt: '1. Which headline speaks clearest to a busy first-year student?',
        options: [
          { id: 'a', text: '"Leveraging Circular Economy Synergies for Campus Logistics."', score: 0 },
          { id: 'b', text: '"Save ₹3,000+ this semester: Grab textbooks & dorm gear from seniors on your campus."', score: 2 },
          { id: 'c', text: '"Download our new mobile application today!"', score: 0 }
        ]
      },
      {
        id: 'q2',
        prompt: '2. How should you use your small launch budget for real traction?',
        options: [
          { id: 'a', text: 'Buy generic untargeted banner ads across the entire country.', score: 0 },
          { id: 'b', text: 'Partner with 5 student hostel/department clubs, place QR posters near the campus bookstore, and seed 30 real listings before launch.', score: 2 },
          { id: 'c', text: 'Spend the whole budget on a single billboard 20 km away from campus.', score: 0 }
        ]
      }
    ],
    skillsDemonstrated: ['Audience-First Copywriting', 'Hyper-Local Channel Strategy', 'Resource Prioritization'],
    feedbackNotes: {
      high: 'Spot-on strategic thinking! Leading with a concrete student benefit (saving money on books/gear) and focusing on hyper-local campus touchpoints maximizes a small budget.',
      mid: 'Good instinct—remember that marketplaces fail if empty, so seeding real campus items and partnering with local student groups beats broad ads.'
    },
    improveTips: [
      'Replace buzzwords ("circular economy synergies") with clear, tangible benefits ("Save ₹3,000+ on textbooks").',
      'Match your channel directly to where your specific audience already gathers.'
    ]
  }
];

// 3. Onboarding Tag Presets
const ONBOARDING_OPTIONS = {
  interests: [
    'Technology & Coding', 'Visual Design & Apps', 'Data & Numbers', 'Cybersecurity & Privacy',
    'Business & Startups', 'Finance & Investing', 'Human Psychology', 'Biology & Health',
    'Media & Storytelling', 'Artificial Intelligence'
  ],
  activities: [
    'Solving puzzles & logic problems', 'Sketching or designing layouts', 'Organizing info & spreadsheets',
    'Writing or explaining ideas', 'Leading group projects', 'Investigating how things break',
    'Helping friends make decisions', 'Editing videos or visual stories'
  ],
  skills: [
    'Basic Spreadsheets', 'HTML / CSS', 'Python Basics', 'Canva / Figma',
    'Public Speaking', 'Research & Note-Taking', 'Writing & Storytelling', 'Social Media Content',
    'Basic Statistics', 'Problem Solving'
  ]
};

// 4. Persistent Application State
const defaultState = {
  profile: {
    name: '',
    education: '',
    interests: [],
    activities: [],
    skills: []
  },
  savedCareers: ['data-analyst'],
  selectedCareerId: 'data-analyst',
  trialResults: {},
  roadmapProgress: {}
};

function cloneDefaultState() {
  return JSON.parse(JSON.stringify(defaultState));
}

let state = loadState();
let activeTrialId = null;
let uxFlaggedItems = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaultState();
    const parsed = JSON.parse(raw);
    return {
      ...cloneDefaultState(),
      ...parsed,
      profile: {
        ...cloneDefaultState().profile,
        ...(parsed.profile || {})
      }
    };
  } catch (e) {
    return cloneDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save to localStorage:', e);
  }
  updateSidebarUser();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ==========================================================================
// Navigation & Router
// ==========================================================================

function navigateTo(viewName) {
  const target = document.getElementById(`view-${viewName}`);
  if (!target) {
    console.warn(`View not found: view-${viewName}`);
    return;
  }

  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === viewName);
  });

  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.classList.remove('open');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (viewName === 'dashboard') renderDashboard();
  if (viewName === 'explore') renderExplore();
  if (viewName === 'trial-room') renderTrialLobby();
  if (viewName === 'simulator') renderSimulator();
  if (viewName === 'skill-gap') renderSkillGap();
  if (viewName === 'roadmap') renderRoadmap();
  if (viewName === 'saved') renderSavedPage();
}

function initNavigation() {
  document.body.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
      return;
    }

    const trialTrigger = e.target.closest('[data-launch-trial]');
    if (trialTrigger) {
      e.preventDefault();
      navigateTo('trial-room');
      startTrial(trialTrigger.dataset.launchTrial);
      return;
    }

    const detailTrigger = e.target.closest('[data-view-career]');
    if (detailTrigger) {
      e.preventDefault();
      openCareerDetail(detailTrigger.dataset.viewCareer);
      return;
    }

    const bookmarkTrigger = e.target.closest('[data-toggle-save]');
    if (bookmarkTrigger) {
      e.preventDefault();
      e.stopPropagation();
      toggleSaveCareer(bookmarkTrigger.dataset.toggleSave);
    }
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
    });
  }
}

function updateSidebarUser() {
  const name = state.profile.name || 'Guest Explorer';
  const edu = state.profile.education || 'Set up your profile →';
  const nameEl = document.getElementById('sidebar-username');
  const eduEl = document.getElementById('sidebar-edu');
  const avatarEl = document.getElementById('sidebar-avatar');

  if (nameEl) nameEl.textContent = name;
  if (eduEl) eduEl.textContent = edu;
  if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
}

// ==========================================================================
// 1. Landing Page Initialization
// ==========================================================================

function renderLandingCategories() {
  const container = document.getElementById('landing-categories');
  if (!container) return;

  const categories = [...new Set(CAREERS.map(c => c.category))];
  const catIcons = {
    Technology: '💻', Design: '🎨', Business: '📊', Finance: '💹',
    Psychology: '🧠', Science: '🧬', Media: '🎬', Emerging: '✨'
  };

  container.innerHTML = categories.map(cat => `
    <button type="button" class="cat-chip-btn" data-cat-jump="${cat}">
      <span>${catIcons[cat] || '🧭'}</span> ${cat}
    </button>
  `).join('');

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cat-jump]');
    if (!btn) return;
    navigateTo('explore');
    setExploreFilter(btn.dataset.catJump);
  });
}

// ==========================================================================
// 2. Onboarding / Student Profile Setup
// ==========================================================================

function initOnboarding() {
  const form = document.getElementById('onboarding-form');
  if (!form) return;

  const renderTagGroup = (containerId, items, selectedArray) => {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map(item => `
      <button type="button" class="tag-pill ${selectedArray.includes(item) ? 'selected' : ''}" data-tag="${item}">
        ${item}
      </button>
    `).join('');

    el.addEventListener('click', (e) => {
      const pill = e.target.closest('.tag-pill');
      if (!pill) return;
      pill.classList.toggle('selected');
    });
  };

  renderTagGroup('interest-tags', ONBOARDING_OPTIONS.interests, state.profile.interests);
  renderTagGroup('activity-tags', ONBOARDING_OPTIONS.activities, state.profile.activities);

  const allSkills = [...new Set([...ONBOARDING_OPTIONS.skills, ...state.profile.skills])];
  renderTagGroup('skill-tags', allSkills, state.profile.skills);

  const nameInput = document.getElementById('profile-name');
  if (nameInput) {
    nameInput.value = state.profile.name || '';
  }

  // Pre-select saved education or default to Undergraduate Student so Step 1 never silently blocks
  const eduCards = document.querySelectorAll('#edu-options .select-card');
  const initialEdu = state.profile.education || 'Undergraduate Student';
  eduCards.forEach(card => {
    if (card.dataset.value === initialEdu) {
      card.classList.add('selected');
    }
    card.addEventListener('click', () => {
      eduCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  // Add custom skill button
  const addSkillBtn = document.getElementById('add-custom-skill-btn');
  if (addSkillBtn) {
    addSkillBtn.addEventListener('click', () => {
      const input = document.getElementById('custom-skill-input');
      const val = input.value.trim();
      if (!val) return;
      const container = document.getElementById('skill-tags');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tag-pill selected';
      btn.dataset.tag = val;
      btn.textContent = val;
      container.appendChild(btn);
      input.value = '';
    });
  }

  // Multi-step switcher
  const setStep = (stepNum) => {
    document.querySelectorAll('.form-step').forEach(s => {
      s.classList.toggle('active', Number(s.dataset.step) === stepNum);
    });
    document.querySelectorAll('.step-indicator').forEach(ind => {
      ind.classList.toggle('active', Number(ind.dataset.stepInd) <= stepNum);
    });
  };

  const toStep2Btn = document.getElementById('to-step-2');
  if (toStep2Btn) {
    toStep2Btn.addEventListener('click', () => {
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal) {
        if (nameInput) {
          nameInput.style.borderColor = '#ef4444';
          nameInput.focus();
        }
        showToast('Please enter your name or nickname first!');
        return;
      }
      if (nameInput) nameInput.style.borderColor = '';
      setStep(2);
    });
  }

  const backTo1Btn = document.getElementById('back-to-1');
  if (backTo1Btn) backTo1Btn.addEventListener('click', () => setStep(1));

  const toStep3Btn = document.getElementById('to-step-3');
  if (toStep3Btn) toStep3Btn.addEventListener('click', () => setStep(3));

  const backTo2Btn = document.getElementById('back-to-2');
  if (backTo2Btn) backTo2Btn.addEventListener('click', () => setStep(2));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput ? nameInput.value.trim() : 'Explorer';
    const eduCard = document.querySelector('#edu-options .select-card.selected');
    const getSelectedTags = (id) =>
      [...document.querySelectorAll(`#${id} .tag-pill.selected`)].map(el => el.dataset.tag);

    state.profile = {
      name: name || 'Explorer',
      education: eduCard ? eduCard.dataset.value : 'Undergraduate Student',
      interests: getSelectedTags('interest-tags'),
      activities: getSelectedTags('activity-tags'),
      skills: getSelectedTags('skill-tags')
    };

    saveState();
    showToast('Profile saved! Your dashboard is updated.');
    setStep(1);
    navigateTo('dashboard');
  });
}

// ==========================================================================
// 3. Dashboard
// ==========================================================================

function renderDashboard() {
  const name = state.profile.name || 'Explorer';
  document.getElementById('dash-greeting').textContent = `Welcome back, ${name}!`;
  document.getElementById('dash-subtext').textContent = state.profile.education
    ? `${state.profile.education} • Exploring ${state.profile.interests.length || 'multiple'} interest areas`
    : 'Complete your student profile to tailor career suggestions.';

  document.getElementById('stat-saved-count').textContent = state.savedCareers.length;
  const completedTrials = Object.keys(state.trialResults).length;
  document.getElementById('stat-trials-count').textContent = `${completedTrials} / ${TRIALS.length}`;
  document.getElementById('stat-skills-count').textContent = state.profile.skills.length;

  const activeCareer = CAREERS.find(c => c.id === state.selectedCareerId) || CAREERS[0];
  const doneSteps = activeCareer.roadmap.filter(step => state.roadmapProgress[step.id]).length;
  const pct = Math.round((doneSteps / activeCareer.roadmap.length) * 100);
  document.getElementById('stat-roadmap-pct').textContent = `${pct}%`;

  const scoredCareers = CAREERS.map(career => {
    let score = 0;
    const blob = `${career.category} ${career.title} ${career.skills.join(' ')}`.toLowerCase();
    state.profile.interests.forEach(int => {
      int.toLowerCase().split(/\W+/).forEach(word => {
        if (word.length > 3 && blob.includes(word)) score += 2;
      });
    });
    return { career, score };
  }).sort((a, b) => b.score - a.score).slice(0, 3);

  document.getElementById('dash-recommendations').innerHTML = scoredCareers.map(({ career }) => `
    <div class="mini-item-row">
      <div>
        <h4>${career.icon} ${career.title}</h4>
        <span>${career.category} • ${career.skills.slice(0, 2).join(', ')}</span>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-view-career="${career.id}">Explore</button>
    </div>
  `).join('');

  document.getElementById('dash-trials-list').innerHTML = TRIALS.slice(0, 3).map(trial => {
    const done = Boolean(state.trialResults[trial.id]);
    return `
      <div class="mini-item-row">
        <div>
          <h4>${trial.title}</h4>
          <span>${trial.duration} • ${done ? '✓ Completed' : 'Ready to try'}</span>
        </div>
        <button type="button" class="btn ${done ? 'btn-secondary' : 'btn-primary'} btn-sm" data-launch-trial="${trial.id}">
          ${done ? 'Retry' : 'Start'}
        </button>
      </div>
    `;
  }).join('');
}

// ==========================================================================
// 4 & 5. Career Exploration & Career Details
// ==========================================================================

let currentCategoryFilter = 'All';

function initExploreFilters() {
  const filterWrap = document.getElementById('category-filters');
  if (!filterWrap) return;

  const categories = ['All', ...new Set(CAREERS.map(c => c.category))];
  filterWrap.innerHTML = categories.map(cat => `
    <button type="button" class="filter-pill ${cat === 'All' ? 'active' : ''}" data-filter-cat="${cat}">${cat}</button>
  `).join('');

  filterWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter-cat]');
    if (!btn) return;
    setExploreFilter(btn.dataset.filterCat);
  });

  const searchInput = document.getElementById('career-search');
  if (searchInput) {
    searchInput.addEventListener('input', renderExplore);
  }
}

function setExploreFilter(category) {
  currentCategoryFilter = category;
  document.querySelectorAll('#category-filters .filter-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.filterCat === category);
  });
  renderExplore();
}

function toggleSaveCareer(careerId) {
  const idx = state.savedCareers.indexOf(careerId);
  if (idx >= 0) {
    state.savedCareers.splice(idx, 1);
    showToast('Removed from Saved Careers.');
  } else {
    state.savedCareers.push(careerId);
    state.selectedCareerId = careerId;
    showToast('Career saved to your workspace!');
  }
  saveState();
  renderExplore();
}

function renderExplore() {
  const searchInput = document.getElementById('career-search');
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  const filtered = CAREERS.filter(c => {
    const matchesCat = currentCategoryFilter === 'All' || c.category === currentCategoryFilter;
    const textBlob = `${c.title} ${c.category} ${c.summary} ${c.skills.join(' ')} ${c.tools.join(' ')}`.toLowerCase();
    const matchesQuery = !query || textBlob.includes(query);
    return matchesCat && matchesQuery;
  });

  const grid = document.getElementById('careers-grid');
  if (!grid) return;

  if (!filtered.length) {
    grid.innerHTML = `<div class="card"><p class="muted-text">No careers matched "${query}". Try clearing filters or searching another skill.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const isSaved = state.savedCareers.includes(c.id);
    return `
      <article class="career-card">
        <div>
          <div class="career-card-top">
            <span class="cat-badge">${c.icon} ${c.category}</span>
            <button type="button" class="bookmark-btn ${isSaved ? 'saved' : ''}" data-toggle-save="${c.id}" title="Save Career">
              ${isSaved ? '★' : '☆'}
            </button>
          </div>
          <h3>${c.title}</h3>
          <p>${c.summary}</p>
          <div class="mini-tags">
            ${c.skills.slice(0, 3).map(s => `<span class="mini-tag">${s}</span>`).join('')}
          </div>
        </div>
        <div class="career-card-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-view-career="${c.id}">View Details</button>
          <button type="button" class="btn btn-primary btn-sm" data-launch-trial="${c.trialId}">Try Simulation</button>
        </div>
      </article>
    `;
  }).join('');
}

function openCareerDetail(careerId) {
  const career = CAREERS.find(c => c.id === careerId);
  if (!career) return;
  state.selectedCareerId = career.id;
  saveState();

  const isSaved = state.savedCareers.includes(career.id);
  const container = document.getElementById('career-detail-container');

  container.innerHTML = `
    <div class="card detail-hero">
      <div>
        <span class="cat-badge">${career.icon} ${career.category}</span>
        <h1>${career.title}</h1>
        <p class="muted-text">${career.involves}</p>
      </div>
      <div class="detail-actions">
        <button type="button" class="btn btn-primary" data-launch-trial="${career.trialId}">🧪 Try in Trial Room</button>
        <button type="button" class="btn btn-secondary" id="detail-sim-btn">🗺️ Simulate Pathway</button>
        <button type="button" class="btn btn-secondary" id="detail-gap-btn">⚖️ Check Skill Gap</button>
        <button type="button" class="btn btn-ghost" data-toggle-save="${career.id}">${isSaved ? '★ Saved' : '☆ Save'}</button>
      </div>
    </div>

    <div class="detail-grid">
      <div class="card detail-section">
        <h3>📋 Typical Day-to-Day Tasks</h3>
        <ul class="clean-list">${career.tasks.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>

      <div class="card detail-section">
        <h3>🛠️ Core Skills & Tools Used</h3>
        <p class="muted-text small">Key Skills:</p>
        <div class="mini-tags">${career.skills.map(s => `<span class="mini-tag">${s}</span>`).join('')}</div>
        <p class="muted-text small" style="margin-top:12px;">Common Tools:</p>
        <div class="mini-tags">${career.tools.map(t => `<span class="mini-tag">${t}</span>`).join('')}</div>
      </div>

      <div class="card detail-section">
        <h3>⚠️ Realistic Challenges of the Role</h3>
        <ul class="clean-list">${career.challenges.map(ch => `<li>${ch}</li>`).join('')}</ul>
      </div>

      <div class="card detail-section">
        <h3>🌱 Entry Opportunities & Related Paths</h3>
        <p class="muted-text small">Starter Roles:</p>
        <div class="mini-tags">${career.opportunities.map(o => `<span class="mini-tag">${o}</span>`).join('')}</div>
        <p class="muted-text small" style="margin-top:12px;">Related Careers to Explore:</p>
        <div class="mini-tags">${career.related.map(r => `<span class="mini-tag">${r}</span>`).join('')}</div>
      </div>
    </div>
  `;

  document.getElementById('detail-sim-btn').addEventListener('click', () => {
    state.selectedCareerId = career.id;
    navigateTo('simulator');
  });

  document.getElementById('detail-gap-btn').addEventListener('click', () => {
    state.selectedCareerId = career.id;
    navigateTo('skill-gap');
  });

  navigateTo('career-detail');
}

// ==========================================================================
// 6 & 7. Career Trial Room & Results
// ==========================================================================

function renderTrialLobby() {
  document.getElementById('trial-workspace').classList.add('hidden');
  const lobby = document.getElementById('trial-lobby');
  lobby.classList.remove('hidden');

  lobby.innerHTML = TRIALS.map(trial => {
    const result = state.trialResults[trial.id];
    return `
      <div class="trial-card">
        <div>
          <div class="trial-card-header">
            <span class="cat-badge">${trial.role}</span>
            <span class="trial-status ${result ? 'done' : ''}">
              ${result ? `✓ Completed (${result.enjoyment})` : `⏱ ${trial.duration}`}
            </span>
          </div>
          <h3>${trial.title}</h3>
          <p class="muted-text" style="margin: 10px 0 16px; font-size:0.9rem;">${trial.scenario}</p>
        </div>
        <button type="button" class="btn btn-primary" data-start-sim="${trial.id}">
          ${result ? 'Re-Experience Simulation' : 'Start Interactive Task →'}
        </button>
      </div>
    `;
  }).join('');

  lobby.querySelectorAll('[data-start-sim]').forEach(btn => {
    btn.addEventListener('click', () => startTrial(btn.dataset.startSim));
  });
}

function buildTrialArtifactHTML(type) {
  if (type === 'data-table') {
    return `
      <h4>📊 StudyPulse Weekly Cohort Metrics</h4>
      <div style="overflow-x:auto; margin-top:10px;">
        <table class="data-table">
          <thead>
            <tr>
              <th>Cohort Week</th>
              <th>New Sign-Ups</th>
              <th>Verified Email (%)</th>
              <th>Created First Deck (%)</th>
              <th>Returned in Week 2 (%)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Week 1</td><td>1,200</td><td>88%</td><td>64%</td><td>48%</td></tr>
            <tr><td>Week 2</td><td>1,350</td><td>87%</td><td>62%</td><td>46%</td></tr>
            <tr><td>Week 3 (App Update)</td><td>1,480</td><td>86%</td><td style="color:#fca5a5;font-weight:700;">29%</td><td style="color:#fca5a5;font-weight:700;">19%</td></tr>
            <tr><td>Week 4</td><td>1,610</td><td>85%</td><td style="color:#fca5a5;font-weight:700;">27%</td><td style="color:#fca5a5;font-weight:700;">18%</td></tr>
          </tbody>
        </table>
      </div>
    `;
  }

  if (type === 'ux-mockup') {
    return `
      <h4>📱 Interactive Screen Audit (Click the 3 Flawed Elements Below)</h4>
      <p class="muted-text small">Tap each element inside the phone screen that creates confusion or distrust for a student.</p>
      <div class="mock-phone-ui">
        <div style="font-weight:700; margin-bottom:10px;">Campus Fest Pass Checkout</div>
        <button type="button" class="mock-flaw-btn" data-flaw="1">
          <strong>Flaw A:</strong> Ticket Price: ₹299 <span style="font-size:0.75rem; color:#94a3b8;">(+ hidden ₹140 convenience & handling fee revealed only after payment)</span>
        </button>
        <button type="button" class="mock-flaw-btn" data-flaw="2">
          <strong>Flaw B:</strong> ☑ Pre-checked box: "Add VIP Lounge Merchandise Bundle (+₹499)" in tiny 9px grey text
        </button>
        <button type="button" class="mock-flaw-btn" data-flaw="3">
          <strong>Flaw C:</strong> Button labeled simply "SUBMIT" with no final total or back button
        </button>
        <div id="ux-flaw-counter" style="font-size:0.82rem; color:#67e8f9; margin-top:8px;">Flagged: 0 / 3 issues</div>
      </div>
    `;
  }

  if (type === 'security-logs') {
    return `
      <h4>🖥️ Authentication & Audit Log Snippet</h4>
      <div class="log-console">
        <div>02:08:11 UTC | user=prof.sharma | src_ip=14.139.82.10 (Bengaluru Campus Wi-Fi) | status=SUCCESS</div>
        <div class="log-alert">02:11:03 UTC | user=prof.sharma | src_ip=185.220.101.44 (Frankfurt, DE) | status=FAILED_PASSWORD (x14 attempts)</div>
        <div class="log-alert">02:12:19 UTC | user=prof.sharma | src_ip=185.220.101.44 (Frankfurt, DE) | status=SUCCESS (Legacy IMAP)</div>
        <div class="log-alert">02:13:02 UTC | user=prof.sharma | action=CREATE_INBOX_RULE | forward_all_to="backup-ext99@maildrop.cc"</div>
      </div>
    `;
  }

  return `
    <h4>📋 EcoSwap Launch Context</h4>
    <ul class="clean-list">
      <li><strong>Target Audience:</strong> First- and second-year college students looking to save money on textbooks and room essentials.</li>
      <li><strong>Core Problem:</strong> Empty marketplaces fail—students won't browse if nothing is listed yet.</li>
      <li><strong>Budget Constraint:</strong> ₹8,000 total (requires grassroots, high-trust campus channels).</li>
    </ul>
  `;
}

function startTrial(trialId) {
  const trial = TRIALS.find(t => t.id === trialId);
  if (!trial) return;
  activeTrialId = trial.id;
  uxFlaggedItems = new Set();

  document.getElementById('trial-lobby').classList.add('hidden');
  const ws = document.getElementById('trial-workspace');
  ws.classList.remove('hidden');

  ws.innerHTML = `
    <div class="card-header-flex">
      <span class="cat-badge">${trial.role}</span>
      <button type="button" class="btn btn-ghost btn-sm" id="exit-trial-btn">✕ Exit Simulation</button>
    </div>
    <h2 style="margin-top:8px;">${trial.title}</h2>
    <div class="sim-scenario-box">
      <strong>Scenario:</strong> ${trial.scenario}<br/>
      <span class="muted-text" style="font-size:0.88rem;"><strong>Task:</strong> ${trial.instructions}</span>
    </div>

    <div class="sim-artifact">
      ${buildTrialArtifactHTML(trial.artifactType)}
    </div>

    <form id="trial-submit-form">
      ${trial.questions.map(q => `
        <div class="trial-question-block">
          <strong>${q.prompt}</strong>
          ${q.options.map(opt => `
            <label class="trial-option-label">
              <input type="radio" name="${q.id}" value="${opt.id}" required />
              <span>${opt.text}</span>
            </label>
          `).join('')}
        </div>
      `).join('')}

      <div class="reflection-box">
        <strong>Self-Reflection: How did this task feel to you?</strong>
        <p class="muted-text small">Enjoying the day-to-day puzzle matters just as much as getting the right answer.</p>
        <div class="enjoyment-pills" id="enjoyment-group">
          <button type="button" class="tag-pill selected" data-enjoy="Really Enjoyed It">😄 Really Enjoyed It</button>
          <button type="button" class="tag-pill" data-enjoy="Somewhat Interesting">🤔 Somewhat Interesting</button>
          <button type="button" class="tag-pill" data-enjoy="Not My Style">😐 Not My Style</button>
        </div>
        <div class="form-group" style="margin-top:14px;">
          <label for="reflection-note">Quick Reflection Note (Optional)</label>
          <input type="text" id="reflection-note" placeholder="What part did you like or find frustrating?" />
        </div>
      </div>

      <div class="step-actions">
        <button type="button" class="btn btn-secondary" id="cancel-trial-btn">Back to Lobby</button>
        <button type="submit" class="btn btn-primary">Submit & Review Feedback →</button>
      </div>
    </form>
  `;

  ws.querySelectorAll('.mock-flaw-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.flaw;
      if (uxFlaggedItems.has(id)) {
        uxFlaggedItems.delete(id);
        btn.classList.remove('flagged');
      } else {
        uxFlaggedItems.add(id);
        btn.classList.add('flagged');
      }
      document.getElementById('ux-flaw-counter').textContent = `Flagged: ${uxFlaggedItems.size} / 3 issues`;
    });
  });

  ws.querySelectorAll('#enjoyment-group .tag-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      ws.querySelectorAll('#enjoyment-group .tag-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
    });
  });

  document.getElementById('exit-trial-btn').addEventListener('click', renderTrialLobby);
  document.getElementById('cancel-trial-btn').addEventListener('click', renderTrialLobby);

  document.getElementById('trial-submit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    let score = 0;
    let maxScore = 0;

    if (trial.artifactType === 'ux-mockup') {
      maxScore += 3;
      score += uxFlaggedItems.size;
    }

    trial.questions.forEach(q => {
      maxScore += 2;
      const chosen = ws.querySelector(`input[name="${q.id}"]:checked`);
      if (chosen) {
        const optObj = q.options.find(o => o.id === chosen.value);
        if (optObj) score += optObj.score;
      }
    });

    const enjoyment = ws.querySelector('#enjoyment-group .tag-pill.selected')?.dataset.enjoy || 'Somewhat Interesting';
    const reflectionNote = document.getElementById('reflection-note').value.trim();

    state.trialResults[trial.id] = {
      score,
      maxScore,
      enjoyment,
      reflectionNote,
      skillsDemonstrated: trial.skillsDemonstrated,
      completedAt: new Date().toLocaleDateString()
    };
    state.selectedCareerId = trial.careerId;
    saveState();

    showTrialResults(trial.id);
  });
}

function showTrialResults(trialId) {
  const trial = TRIALS.find(t => t.id === trialId);
  const res = state.trialResults[trialId];
  if (!trial || !res) return;

  const isStrong = res.score >= res.maxScore - 1;
  const container = document.getElementById('trial-results-container');

  container.innerHTML = `
    <div class="card">
      <div class="card-header-flex">
        <div>
          <span class="cat-badge">Simulation Feedback • ${trial.role}</span>
          <h1 style="margin-top:8px;">${trial.title}</h1>
        </div>
        <div style="text-align:right;">
          <div style="font-size:1.5rem; font-weight:800; color:#6ee7b7;">${res.score} / ${res.maxScore} pts</div>
          <span class="muted-text small">Task Decision Score</span>
        </div>
      </div>

      <div class="sim-scenario-box">
        <strong>Feedback on Your Decisions:</strong><br/>
        ${isStrong ? trial.feedbackNotes.high : trial.feedbackNotes.mid}
      </div>

      <div class="detail-grid" style="margin-top:20px;">
        <div class="card" style="background:var(--bg-elevated);">
          <h3>✅ Skills Practiced in This Task</h3>
          <div class="skill-badge-list">
            ${trial.skillsDemonstrated.map(s => `<span class="s-badge trial">${s}</span>`).join('')}
          </div>
          <p class="muted-text small" style="margin-top:14px;">
            Your Reflection: <strong>${res.enjoyment}</strong>
            ${res.reflectionNote ? `— "${res.reflectionNote}"` : ''}
          </p>
        </div>

        <div class="card" style="background:var(--bg-elevated);">
          <h3>💡 Ways to Improve Next Time</h3>
          <ul class="clean-list">
            ${trial.improveTips.map(tip => `<li>${tip}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="disclaimer-banner" style="margin-top:20px; margin-bottom:0;">
        <strong>Remember:</strong> Completing a 5-minute simulation shows how you approached one simplified task—it never proves you are "right" or "wrong" for an entire career. Use your curiosity and enjoyment as your next guide!
      </div>

      <div class="step-actions">
        <button type="button" class="btn btn-secondary" data-nav="trial-room">Try Another Simulation</button>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary" data-nav="skill-gap">View Skill Gap Analysis</button>
          <button type="button" class="btn btn-primary" data-nav="roadmap">Open Learning Roadmap →</button>
        </div>
      </div>
    </div>
  `;

  navigateTo('trial-results');
}

// ==========================================================================
// 8. Future Career Simulator
// ==========================================================================

function populateCareerSelect(selectId) {
  const select = document.getElementById(selectId);
  if (!select) return;

  select.innerHTML = CAREERS.map(c => `
    <option value="${c.id}" ${c.id === state.selectedCareerId ? 'selected' : ''}>${c.icon} ${c.title} (${c.category})</option>
  `).join('');

  select.onchange = (e) => {
    state.selectedCareerId = e.target.value;
    saveState();
    if (selectId === 'sim-career-select') renderSimulator();
    if (selectId === 'gap-career-select') renderSkillGap();
    if (selectId === 'roadmap-career-select') renderRoadmap();
  };
}

function renderSimulator() {
  populateCareerSelect('sim-career-select');
  const career = CAREERS.find(c => c.id === state.selectedCareerId) || CAREERS[0];
  const sim = career.simulator;

  const stages = [
    { label: 'Stage 1 • Starting Point', title: 'Where Most Beginners Start', body: sim.start },
    { label: 'Stage 2 • Foundational Knowledge', title: 'Core Concepts to Grasp First', body: sim.foundation },
    { label: 'Stage 3 • Practical Skills', title: 'Hands-On Skills to Build', list: sim.skillsToLearn },
    { label: 'Stage 4 • Practical Experience & Projects', title: 'Starter Projects to Build', list: sim.projects, note: sim.practical },
    { label: 'Stage 5 • Portfolio & Entry-Level Prep', title: 'Showing Your Work', body: `${sim.portfolio} ${sim.entryPrep}` }
  ];

  const canvas = document.getElementById('simulator-canvas');
  canvas.innerHTML = `
    <div class="sim-timeline">
      ${stages.map(st => `
        <div class="sim-node">
          <span class="sim-stage-tag">${st.label}</span>
          <h3 style="margin:4px 0 8px;">${st.title}</h3>
          ${st.body ? `<p class="muted-text">${st.body}</p>` : ''}
          ${st.note ? `<p class="muted-text" style="margin-bottom:8px;">${st.note}</p>` : ''}
          ${st.list ? `<ul class="clean-list">${st.list.map(i => `<li>${i}</li>`).join('')}</ul>` : ''}
        </div>
      `).join('')}
    </div>

    <div class="sim-branches-grid">
      <div class="branch-card">
        <h3>🌿 Clickable Specializations (Deepen Your Path)</h3>
        <p class="muted-text small">Click a specialization below to inspect where it leads.</p>
        <div id="spec-pills">
          ${sim.specializations.map((sp, i) => `
            <button type="button" class="branch-pill ${i === 0 ? 'active' : ''}" data-spec-idx="${i}">${sp.name}</button>
          `).join('')}
        </div>
        <div id="spec-drawer" class="branch-detail-drawer">${sim.specializations[0].desc}</div>
      </div>

      <div class="branch-card">
        <h3>🔀 Alternative Routes & Lateral Pivots</h3>
        <p class="muted-text small">Skills transfer! Click a related path to see how you could pivot later.</p>
        <div id="pivot-pills">
          ${sim.pivots.map((pv, i) => `
            <button type="button" class="branch-pill ${i === 0 ? 'active' : ''}" data-pivot-idx="${i}">${pv.name}</button>
          `).join('')}
        </div>
        <div id="pivot-drawer" class="branch-detail-drawer">${sim.pivots[0].desc}</div>
      </div>
    </div>
  `;

  canvas.querySelectorAll('[data-spec-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      canvas.querySelectorAll('[data-spec-idx]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('spec-drawer').textContent = sim.specializations[Number(btn.dataset.specIdx)].desc;
    });
  });

  canvas.querySelectorAll('[data-pivot-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      canvas.querySelectorAll('[data-pivot-idx]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('pivot-drawer').textContent = sim.pivots[Number(btn.dataset.pivotIdx)].desc;
    });
  });
}

// ==========================================================================
// 9. Skill Gap Analysis
// ==========================================================================

function renderSkillGap() {
  populateCareerSelect('gap-career-select');
  const career = CAREERS.find(c => c.id === state.selectedCareerId) || CAREERS[0];

  const userSkills = state.profile.skills || [];
  const trialSkills = Object.values(state.trialResults).flatMap(r => r.skillsDemonstrated || []);
  const uniqueTrialSkills = [...new Set(trialSkills)];

  const matched = [];
  const missing = [];

  career.skills.forEach(req => {
    const reqLower = req.toLowerCase();
    const hasIt = userSkills.some(u => reqLower.includes(u.toLowerCase()) || u.toLowerCase().includes(reqLower.split(' ')[0]));
    if (hasIt) matched.push(req);
    else missing.push(req);
  });

  document.getElementById('skill-gap-container').innerHTML = `
    <div class="gap-grid">
      <div class="card">
        <h3>✅ Your Existing Strengths</h3>
        <p class="muted-text small">Skills logged in your student profile.</p>
        <div class="skill-badge-list">
          ${userSkills.length
            ? userSkills.map(s => `<span class="s-badge have">${s}</span>`).join('')
            : '<span class="muted-text small">No skills logged yet—add them in My Profile.</span>'}
        </div>
      </div>

      <div class="card">
        <h3>🧪 Practiced in Trial Room</h3>
        <p class="muted-text small">Skills explored during completed simulations.</p>
        <div class="skill-badge-list">
          ${uniqueTrialSkills.length
            ? uniqueTrialSkills.map(s => `<span class="s-badge trial">${s}</span>`).join('')
            : '<span class="muted-text small">Complete any trial in the Trial Room to populate this.</span>'}
        </div>
      </div>

      <div class="card">
        <h3>🎯 Suggested Next Skills for ${career.title}</h3>
        <p class="muted-text small">Core role skills to practice step-by-step.</p>
        <div class="skill-badge-list">
          ${missing.length
            ? missing.map(s => `<span class="s-badge gap">${s}</span>`).join('')
            : '<span class="s-badge have">You already have foundational overlap across key areas!</span>'}
        </div>
      </div>
    </div>

    <div class="card">
      <h3>Recommended Next Steps</h3>
      <ul class="clean-list" style="margin-top:10px;">
        <li><strong>Overlap Found:</strong> You already bring ${matched.length} of ${career.skills.length} core skill themes (${matched.join(', ') || 'starter curiosity'}) to ${career.title}.</li>
        <li><strong>Hands-On Check:</strong> ${state.trialResults[career.trialId] ? 'You have already tried the related simulation!' : 'Try the related simulation in the Trial Room to test what the work feels like.'}</li>
        <li><strong>Action Plan:</strong> Head to your <a href="#" data-nav="roadmap" style="color:#a5b4fc;">Learning Roadmap</a> to tackle the missing skills one small milestone at a time.</li>
      </ul>
    </div>
  `;
}

// ==========================================================================
// 10. Personalized Learning Roadmap
// ==========================================================================

function renderRoadmap() {
  populateCareerSelect('roadmap-career-select');
  const career = CAREERS.find(c => c.id === state.selectedCareerId) || CAREERS[0];

  const total = career.roadmap.length;
  const completedCount = career.roadmap.filter(step => state.roadmapProgress[step.id]).length;
  const pct = Math.round((completedCount / total) * 100);

  const container = document.getElementById('roadmap-container');
  container.innerHTML = `
    <div class="card" style="margin-bottom:20px;">
      <div class="card-header-flex">
        <h3>${career.icon} ${career.title} — Beginner Starter Plan</h3>
        <strong>${completedCount} / ${total} Completed (${pct}%)</strong>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${pct}%"></div>
      </div>
      <p class="muted-text small">Check off milestones as you complete them. Designed to be achievable alongside school or college classes.</p>
    </div>

    <div>
      ${career.roadmap.map((step, idx) => {
        const checked = Boolean(state.roadmapProgress[step.id]);
        return `
          <div class="roadmap-item ${checked ? 'completed' : ''}">
            <input type="checkbox" class="roadmap-checkbox" data-step-id="${step.id}" ${checked ? 'checked' : ''} />
            <div style="flex:1;">
              <div class="card-header-flex">
                <h4>Milestone ${idx + 1}: ${step.title}</h4>
                <span class="mini-tag">${checked ? '✓ Done' : 'In Progress'}</span>
              </div>
              <p class="muted-text" style="font-size:0.9rem; margin:6px 0 8px;">${step.desc}</p>
              <span style="font-size:0.8rem; color:#67e8f9;">📚 Starter Resource: ${step.resource}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  container.querySelectorAll('.roadmap-checkbox').forEach(cb => {
    cb.addEventListener('change', () => {
      state.roadmapProgress[cb.dataset.stepId] = cb.checked;
      saveState();
      renderRoadmap();
      showToast(cb.checked ? 'Milestone completed!' : 'Milestone unchecked.');
    });
  });
}

// ==========================================================================
// 11. Saved Careers & Progress
// ==========================================================================

function renderSavedPage() {
  const savedList = CAREERS.filter(c => state.savedCareers.includes(c.id));
  const completedTrialIds = Object.keys(state.trialResults);

  document.getElementById('saved-container').innerHTML = `
    <div class="dashboard-split">
      <div class="card">
        <h3>🔖 Bookmarked Careers (${savedList.length})</h3>
        <p class="muted-text small">Careers you saved while exploring.</p>
        ${savedList.length ? `
          <div class="mini-career-list">
            ${savedList.map(c => `
              <div class="mini-item-row">
                <div>
                  <h4>${c.icon} ${c.title}</h4>
                  <span>${c.category}</span>
                </div>
                <div style="display:flex; gap:8px;">
                  <button type="button" class="btn btn-secondary btn-sm" data-view-career="${c.id}">Open</button>
                  <button type="button" class="btn btn-ghost btn-sm" data-toggle-save="${c.id}">Remove</button>
                </div>
              </div>
            `).join('')}
          </div>
        ` : '<p class="muted-text">No careers saved yet. Browse Explore Careers to bookmark ones that interest you.</p>'}
      </div>

      <div class="card">
        <h3>🧪 Completed Trial Reflections (${completedTrialIds.length})</h3>
        <p class="muted-text small">Your hands-on simulation notes and enjoyment ratings.</p>
        ${completedTrialIds.length ? `
          <div class="mini-trial-list">
            ${completedTrialIds.map(id => {
              const t = TRIALS.find(item => item.id === id);
              const r = state.trialResults[id];
              return `
                <div class="mini-item-row" style="flex-direction:column; align-items:flex-start;">
                  <div class="card-header-flex" style="width:100%;">
                    <h4>${t ? t.title : id}</h4>
                    <span class="cat-badge">${r.enjoyment}</span>
                  </div>
                  <span>Score: ${r.score}/${r.maxScore} • Completed on ${r.completedAt}</span>
                  ${r.reflectionNote ? `<span style="color:#cbd5e1; margin-top:4px;">Note: "${r.reflectionNote}"</span>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        ` : '<p class="muted-text">No trials completed yet. Visit the Career Trial Room to test-drive a role.</p>'}
      </div>
    </div>
  `;
}

// ==========================================================================
// App Bootstrapping
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  updateSidebarUser();
  renderLandingCategories();
  initOnboarding();
  initExploreFilters();
  renderExplore();

  const resetBtn = document.getElementById('reset-data-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!confirm('Reset your saved profile, trials, and roadmap progress?')) return;
      localStorage.removeItem(STORAGE_KEY);
      state = cloneDefaultState();
      updateSidebarUser();
      renderSavedPage();
      showToast('All local progress reset.');
    });
  }
});