// ---------------------------------------------------------------------------
// Data for the AU Course Development Part 3 case study page
// Extracted from page.tsx to keep the page component manageable
// ---------------------------------------------------------------------------

export const CYCLE_DATES = [
  { cycle: 6,  start: 'Jan 2025', m1: 'Feb 2025', m2: 'Mar 2025', final: 'Apr 2025' },
  { cycle: 7,  start: 'Feb 2025', m1: 'Mar 2025', m2: 'Apr 2025', final: 'May 2025' },
  { cycle: 8,  start: 'Mar 2025', m1: 'Apr 2025', m2: 'May 2025', final: 'Jun 2025' },
  { cycle: 9,  start: 'Apr 2025', m1: 'May 2025', m2: 'Jun 2025', final: 'Jul 2025' },
  { cycle: 10, start: 'May 2025', m1: 'Jun 2025', m2: 'Jul 2025', final: 'Aug 2025' },
  { cycle: 11, start: 'Jun 2025', m1: 'Jul 2025', m2: 'Aug 2025', final: 'Sep 2025' },
  { cycle: 12, start: 'Jul 2025', m1: 'Aug 2025', m2: 'Sep 2025', final: 'Oct 2025' },
  { cycle: 13, start: 'Aug 2025', m1: 'Sep 2025', m2: 'Oct 2025', final: 'Nov 2025' },
  { cycle: 14, start: 'Sep 2025', m1: 'Oct 2025', m2: 'Nov 2025', final: 'Dec 2025' },
]

export interface AttainmentPrinciple {
  title: string
  description: string
  example: string
}

export const ATTAINMENT_PRINCIPLES: AttainmentPrinciple[] = [
  {
    title: 'Sustainability & Global Citizenship',
    description:
      'Embedding sustainability perspectives and global awareness into course content, assessments, and learning activities that connect students to real-world challenges.',
    example:
      'For Fundamentals of Climate Change and Culture, Society & Climate Change I helped design Canvas assessments grounded in real-world climate scenarios. For Animal Handling & Husbandry I contributed to an Aboriginal Knowledges initiative, supporting the team in scoping how Indigenous perspectives could be meaningfully woven into course content.',
  },
  {
    title: 'Flexibility & Stackability',
    description:
      'Designing modular content structures in Canvas that support stackable credentials, micro-credentials, and varied student entry points.',
    example:
      'For Bioinformatics: Sequencing Technologies I worked with the LMS Support team to build a differentiated content pathway using Canvas Learning Mastery, a first for the team. Students at different starting points accessed different resources based on quiz performance, with module prerequisites preventing out-of-sequence progression.',
  },
  {
    title: 'Digital Richness',
    description:
      'Creating interactive, media-rich learning experiences through H5P activities, video, audio, and custom Canvas page design.',
    example:
      'H5P was the main tool across most courses, quizzes, branching scenarios, drag-and-drop, and flashcards. For Applied AI & Machine Learning I embedded NotebookLM audio summaries into the course structure. Custom summary boxes and styled lesson pages were co-developed with the Media team across the AI & Computing cluster.',
  },
  {
    title: 'Work-Integrated Learning (WIL)',
    description:
      'Supporting authentic assessment design that connects coursework to professional practice, industry contexts, and real-world application.',
    example:
      'Assessment design across Thinking By Design, Geochemistry 2, and the security courses focused on authentic professional tasks, from enterprise security scenario analysis to field report preparation. I helped ACDs move from generic task descriptions to discipline-specific, professionally-grounded assessment instructions.',
  },
  {
    title: 'AI Literacy',
    description:
      'Advising on AI-aware assessment design and creating H5P activities and Canvas content that help students engage critically with AI tools.',
    example:
      'The AI & Computing cluster was particularly rich: Generative AI (Alfred), Applied AI/ML (Feras), and Advanced Topics in AI/ML (Orvila) all needed nuanced assessment design. I helped ACDs write instructions that specified when and how AI tools could be used, and built H5P activities that prompted students to engage critically with AI outputs rather than just accept them.',
  },
  {
    title: 'Adelaide Academy',
    description:
      'Contributing to the Adelaide Graduate Attribute framework by helping course developers align learning outcomes to graduate capabilities through constructive alignment.',
    example:
      'Across most courses, the Course Details Form review was where graduate attribute alignment happened. I helped ACDs map CLOs to Adelaide Graduate Attributes, turning broad aspirational outcomes into measurable, assessable statements. The most productive conversations were often when an ACD realised their assessment didn\'t actually measure what their CLO claimed.',
  },
]

export interface EnvironmentPrinciple {
  label: string
  example: string
}

export const ENVIRONMENT_PRINCIPLES: EnvironmentPrinciple[] = [
  {
    label: 'Students as active agents in their own learning',
    example:
      'H5P branching scenarios, like the Cyber Threat Intelligence activity for Security Principles, gave students meaningful decisions with consequences, not just passive quiz questions. The Bioinformatics differentiated pathway let students determine their own route through content based on what they already knew.',
  },
  {
    label: 'Learning is social and collaborative',
    example:
      'Discussion forums and peer-review tasks were built with clear scaffolding, rubrics that rewarded thoughtful engagement rather than participation counts. For IHR I helped build a Google Forms topic allocation system so students could coordinate their own group work with less friction.',
  },
  {
    label: 'Learning environments are inclusive and accessible',
    example:
      'I aimed to apply AU\'s accessibility guidelines as consistently as possible: heading hierarchy, contrast, alt text, and keyboard-accessible H5P configurations: while recognising that accessibility is an ongoing practice rather than a one-time checklist. APA 7 referencing was applied across courses where I had the opportunity, and custom Canvas components were checked against the AU style guide.',
  },
  {
    label: 'Content is contextualised and authentic',
    example:
      'The most engaging pages connected content directly to students\' future practice, Geochemistry fieldwork contexts, enterprise security real-world scenarios, and AI applications in the student\'s own discipline. Generic content was the hardest to make stick; contextualised content wrote itself.',
  },
  {
    label: 'Assessment is meaningful and aligned',
    example:
      'CDF reviews were fundamentally about alignment: every assessment was traceable to a CLO, and every CLO was assessable. When the chain broke, "analyse" in a CLO but only "describe" in the assessment. We fixed it before building, not after.',
  },
  {
    label: 'Feedback is timely, specific, and forward-looking',
    example:
      'Rubric criteria were drafted to be genuinely formative, not just "good analysis" but "clearly identifies the mechanism and cites supporting evidence; next step is to connect this to the broader literature." Vague criteria were replaced with actionable descriptors at each grade band.',
  },
  {
    label: 'Technology enhances rather than replaces human connection',
    example:
      'The principle I returned to most often. H5P and NotebookLM audio were chosen to free up synchronous time for deeper discussion, not as substitutes for academic presence. When a simpler tool served the learning need better, that\'s what we used, as the VibeCheck / Miro exploration showed.',
  },
]

export type Discipline =
  | 'AI & Computing'
  | 'Sciences & Engineering'
  | 'Health & Life Sciences'
  | 'Humanities, Law & Business'

// ---------------------------------------------------------------------------
// Contribution types, discrete pieces of work documented within a course modal
// ---------------------------------------------------------------------------

export type ContributionType =
  | 'Tool'
  | 'H5P Activity'
  | 'Canvas Design'
  | 'Resource'
  | 'Assessment Design'
  | 'Other'

export interface ProjectFeature {
  title: string
  desc: string
}

export interface ProjectScreenshot {
  src: string        // Unsplash URL or local /public path
  alt: string
  caption?: string
  objectFit?: 'cover' | 'contain'
  bgColour?: string  // Tailwind bg class for contain-mode images
}

export interface CourseContribution {
  title: string
  type: ContributionType
  summary: string    // one-liner shown in collapsed accordion header
  overview?: string
  problem?: string
  solution?: {
    intro: string
    interfaces: { name: string; desc: string }[]
  }
  features?: ProjectFeature[]
  techStack?: string[]
  screenshots?: ProjectScreenshot[]
  designDecisions?: string[]
  liveUrl?: string
  githubUrl?: string
  videoUrl?: string  // YouTube embed URL (https://www.youtube.com/embed/ID)
}

export interface CLOEntry {
  code: string        // 'CLO1', 'CLO2', etc.
  description: string
}

export interface AssessmentItem {
  name: string
  weighting: string   // '0%', '100%', etc.
  format: string      // 'Pass/Fail', 'Written report', etc.
  dueWeek: string     // 'Week 3', 'Week 12', etc.
}

export interface AssessmentInfo {
  items: AssessmentItem[]
  gradingNote?: string  // e.g. 'Non-Graded Pass (NGP): all items return pass or fail only'
  notes?: string[]      // key characteristics as bullet points
}

export interface CourseEntry {
  name: string
  instructors: string
  discipline: Discipline
  activities: string[]
  notes?: string
  /** Optional cover image URL for the tile. Omit to use the discipline gradient. */
  coverImage?: string
  /** Marks the course as an AU-wide Common Core unit (shown as badge in modal). */
  isCommonCore?: boolean
  /** Course code, for example 'ARTI_6000'. Shown in the modal header. */
  code?: string
  /** Course Learning Outcomes. When set, replaces the CLO placeholder in the modal. */
  clos?: CLOEntry[]
  /** Assessment breakdown. When set, replaces the Assessment placeholder in the modal. */
  assessmentInfo?: AssessmentInfo
  /** Discrete contributions documented within the modal (accordion). */
  contributions?: CourseContribution[]
}

// Base URL helper, keeps line lengths manageable
const UNS = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`

export const COURSES: CourseEntry[] = [
  // ── AI & Computing ──────────────────────────────────────────────────────
  {
    name: 'Responsible AI: Bridging Ethics, Education and Industry',
    instructors: 'Walter, Bernard, Chris, Simon, Richard & Rich Bartlett',
    discipline: 'AI & Computing',
    isCommonCore: true,
    coverImage: UNS('1677442136019-21780ecad995'), // abstract AI / purple-blue
    activities: [],
    contributions: [
      {
        title: 'Curriculum Lab',
        type: 'Tool',
        summary: 'Real-time classroom facilitation tool for the Week 3 Discussion Task, assigns questions to tables, syncs live, generates QR codes.',
        overview:
          'Responsible AI: Bridging Ethics, Education and Industry is Adelaide University\'s AI Common Core, a shared unit taken by students across all disciplines. One of the ACDs, Walter, flagged a UX friction point in the Week 3 Discussion Task: tutors running large interactive workshops had no reliable way to coordinate structured group discussions across numbered tables without shouting across the room or printing handouts. I built a lightweight real-time facilitation tool to solve it.',
        problem:
          'Tutors running large AI Common Core workshops needed to assign discussion questions to individual tables, push updates in real-time, and guide students through a structured framework, without relying on printing or verbal instruction across a large room. The solution needed to be lightweight enough for a single session yet flexible enough to reuse across different courses.',
        solution: {
          intro: 'Curriculum Lab is a lightweight web app with two interfaces:',
          interfaces: [
            {
              name: 'Tutor Dashboard',
              desc: 'Assign 9 curated curriculum questions to numbered tables, push assignments live, and generate QR codes for easy student access.',
            },
            {
              name: 'Student View',
              desc: 'Students enter their table number and instantly see their assigned question, discussion steps, and thematic background imagery.',
            },
          ],
        },
        features: [
          { title: 'Real-time sync',                 desc: 'Assignments update instantly across all connected student devices via websocket subscriptions.' },
          { title: 'QR code generation',              desc: 'Tutors can display or print QR codes linking directly to each table\'s view.' },
          { title: 'Structured discussion framework',  desc: 'Four-step guided scaffold: Individual Reflection → Group Share → Find the Tension → Agree on Justification.' },
          { title: 'Thematic imagery',                desc: 'Each question has a contextual background image at 10% opacity: engaging without competing with question text.' },
          { title: 'AU branding',                     desc: 'Full Adelaide University colour palette: Dark Blue #140F50, NT Purple #836BFF, Bright Blue #1448FF, South East Limestone #F8EFE0.' },
          { title: 'Course-agnostic',                 desc: 'Questions, discussion steps, and table counts are all configurable: straightforward to adapt for any course or institution.' },
        ],
        techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'QRCode.react', 'Lovable'],
        screenshots: [
          {
            src: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
            alt: 'Students engaged in a large workshop discussion',
            caption: 'AI Common Core Workshop, Week 3 Discussion Task',
            objectFit: 'cover',
          },
          {
            src: '/canvas-comments.png',
            alt: 'Canvas page showing the Discussion Task with Walter\'s annotation',
            objectFit: 'cover',
          },
          {
            src: '/curriculum-lab.png',
            alt: 'Curriculum Lab join screen with AU branding and QR code',
            objectFit: 'contain',
            bgColour: 'bg-[#F8EFE0]',
          },
        ],
        designDecisions: [
          'Minimal student interface, just table number entry, to reduce friction in a live workshop setting.',
          'Background images kept at 10% opacity after testing showed higher values competed with question text.',
          'Discussion steps use a numbered timeline layout to create a sense of progression through the activity.',
          'Question content and discussion structure are centralised in a single store file, making it trivial to swap in a different course\'s content without touching UI code.',
        ],
        liveUrl: 'https://ai-cc-curriculum-lab.lovable.app',
        githubUrl: 'https://github.com/rbdigitaldesign/ai-cc-curriculum-lab',
        videoUrl: 'https://www.youtube.com/embed/ccdZQYDjUZA',
      },
    ],
    clos: [
      { code: 'CLO1', description: 'Describe key AI technologies, methodologies, and their responsible applications.' },
      { code: 'CLO2', description: 'Reflect upon implications of AI on individuals, cultures, industries and the environment.' },
      { code: 'CLO3', description: 'Explain the need for ethical, legal and regulatory frameworks to govern AI.' },
      { code: 'CLO4', description: 'Critically analyse the use of AI relevant to their life, education and career.' },
      { code: 'CLO5', description: 'Demonstrate ethical, reflective, and effective use of AI in practice.' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Portfolio Checkpoint 1', weighting: '0%',   format: 'Pass/Fail', dueWeek: 'Week 3'  },
        { name: 'Portfolio Checkpoint 2', weighting: '0%',   format: 'Pass/Fail', dueWeek: 'Week 5'  },
        { name: 'Portfolio Checkpoint 3', weighting: '0%',   format: 'Pass/Fail', dueWeek: 'Week 7'  },
        { name: 'Portfolio (Final)',       weighting: '100%', format: 'Pass/Fail', dueWeek: 'Week 12' },
      ],
      gradingNote: 'Non-Graded Pass (NGP): all assessments return pass or fail only.',
      notes: [
        'Final Portfolio is a competency hurdle, a pass is required to pass the course.',
        'All assessments are AI-assisted completion with human evaluation, designed to develop Generative AI Literacy.',
        'Checkpoints 1–3 are individual; the final Portfolio involves group work with individual grading.',
      ],
    },
  },
  {
    name: 'Advanced Topics in Artificial Intelligence and Machine Learning',
    instructors: 'Orvila',
    discipline: 'AI & Computing',
    coverImage: UNS('1518770660439-4636190af475'), // circuit board
    activities: [
      'Facilitated quiz uplift',
      'H5P creation',
      'Custom summary boxes (in collaboration with Media team)',
      'Course module creation',
      'Uplifting key concept pages',
      'Uplifting references to APA 7 style',
    ],
    code: 'ARTI_6000',
    clos: [
      { code: 'CLO1', description: 'Analyse advanced machine learning and artificial intelligence systems, including models, emerging topics and practical applications.' },
      { code: 'CLO2', description: 'Identify ethical, societal and technological risks and security threats in large-scale AI models and propose relevant mitigations.' },
      { code: 'CLO3', description: 'Explore literature and conduct research relating to artificial intelligence and machine learning.' },
      { code: 'CLO4', description: 'Develop prototype solutions to real-world problems using machine learning and artificial intelligence algorithms and approaches.' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Assignment 1: Reinforcement Learning Human Feedback (RLHF) Implementation', weighting: '30%', format: 'Individual assignment, file upload', dueWeek: 'Week 4' },
        { name: 'Assignment 2: Large Language Model (LLM) Evaluation', weighting: '30%', format: 'Individual assignment, file upload', dueWeek: 'Week 8' },
        { name: 'Assignment 3: Retrieval-Augmented Generation (RAG) Design', weighting: '40%', format: 'Individual assignment, file upload', dueWeek: 'Week 12' },
      ],
      notes: ['No hurdles; re-submission and re-marking not allowed'],
    },
  },
  {
    name: 'Bioinformatics: Sequencing Technologies',
    instructors: 'Jessica, Anna, James, Chris',
    discipline: 'AI & Computing',
    coverImage: UNS('1532187863486-abf9dbad1b69'), // laboratory / science bench
    activities: [
      'Worked with LMS Support team to set up a Differentiated Content Solution via Learning Mastery in Canvas',
      'Quiz created and assigned to Learning Mastery; individual pathway pages added sequentially per score pathway',
      'Set up module prerequisites so students cannot progress without completing the previous module',
      'Fleshed out concept pages',
      'Duplicated course and imported content',
    ],
    notes:
      'The Learning Mastery differentiated content setup was a first for the team, a technical and pedagogical challenge requiring close collaboration with LMS Support.',
    code: 'BIOL_5042',
    clos: [
      { code: 'CLO1', description: 'Analyse a biological question to develop a research analysis pipeline.' },
      { code: 'CLO2', description: 'Perform bioinformatic analyses using publicly available software tools and data resources.' },
      { code: 'CLO3', description: 'Interpret the results of bioinformatic analyses in a biological context.' },
      { code: 'CLO4', description: 'Use and communicate statistical concepts to establish reliable bioinformatic analyses.' },
      { code: 'CLO5', description: 'Employ effective techniques to communicate research results to a non-bioinformatics-specialist audience.' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Quiz 1a: Fundamentals of Bioinformatics', weighting: '5%', format: 'Online quiz (Respondus LockDown Browser)', dueWeek: '19 August' },
        { name: 'Practical Assignment 1a: Fundamentals of Bioinformatics', weighting: '25%', format: 'Practical assignment', dueWeek: '28 August' },
        { name: 'Quiz 1b: Public Health Microbial Genomics', weighting: '5%', format: 'Online quiz (Respondus LockDown Browser)', dueWeek: '19 August' },
        { name: 'Practical Assignment 1b: Public Health Microbial Genomics', weighting: '25%', format: 'Practical assignment', dueWeek: '28 August' },
        { name: 'Quiz 2: Genomics', weighting: '5%', format: 'Online quiz (Respondus LockDown Browser)', dueWeek: '18 September' },
        { name: 'Practical Assignment 2: Genomics', weighting: '30%', format: 'Practical assignment, file upload', dueWeek: '25 September' },
        { name: 'Quiz 3: Transcriptomics', weighting: '5%', format: 'Online quiz (Respondus LockDown Browser)', dueWeek: '30 October' },
        { name: 'Practical Assignment 3: Transcriptomics', weighting: '30%', format: 'Practical assignment, file upload', dueWeek: '6 November' },
      ],
      gradingNote: 'Students choose module 1a or 1b through an elective quiz, so only one Quiz 1 and one Practical Assignment 1 count.',
      notes: ['Elective selection quiz in Getting started unlocks the matching module content', 'No hurdles; re-submission and re-marking not allowed'],
    },
  },
  {
    name: 'Security Principles',
    instructors: 'Hung',
    discipline: 'AI & Computing',
    coverImage: UNS('1550751827-4bd374c3f58b'), // blue network / cybersecurity
    activities: [
      'Uplifted lesson pages',
      'H5P uplifts',
      'Created a Branching Scenario H5P for Cyber Threat Intelligence topics',
    ],
    code: 'INFO_5001',
    clos: [
      { code: 'CLO1', description: 'Outline key security principles including confidentiality, reliability, and authentication' },
      { code: 'CLO2', description: 'Identify technical vulnerabilities in networked systems' },
      { code: 'CLO3', description: 'Explain the human, physical, technical, organisational, legal and ethical factors impacting security' },
      { code: 'CLO4', description: 'Describe the applications of cryptography in security' },
      { code: 'CLO5', description: 'Explain contemporary cyber attacks and defences' },
      { code: 'CLO6', description: 'Explain relevant concepts in network protocols and applications' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Continuous Assessments', weighting: '30%', format: 'Two case studies, file upload (Case Study 1 20%, Case Study 2 10%)', dueWeek: '' },
        { name: 'Practical Demonstration', weighting: '40%', format: 'Three-part practical demonstration, file upload (Part 1 10%, Part 2 20%, Part 3 10%)', dueWeek: '' },
        { name: 'Research Project', weighting: '20%', format: 'File upload', dueWeek: '' },
        { name: 'Viva Voce: Oral Exam', weighting: '10%', format: 'Structured oral exam, 5 minutes per student', dueWeek: '' },
      ],
      gradingNote: 'The oral exam is a hurdle: threshold 40% required.',
      notes: ['Re-marking allowed for the Research Project only'],
    },
  },
  {
    name: 'Security Foundations',
    instructors: 'Hung',
    discipline: 'AI & Computing',
    coverImage: UNS('1550751827-4bd374c3f58b'), // blue network / cybersecurity
    activities: [
      'Uplifted lesson pages',
      'H5P uplifts',
    ],
    code: 'INFO_1016',
    clos: [
      { code: 'CLO1', description: 'Explain the human, physical, technical and organisational factors impacting security' },
      { code: 'CLO2', description: 'Describe the contemporary security threat landscape (threat actors, nation state)' },
      { code: 'CLO3', description: 'Identify key security principles including confidentiality, reliability, and authentication' },
      { code: 'CLO4', description: 'Identify technical vulnerabilities' },
      { code: 'CLO5', description: 'Explain the architecture and application of digital signatures including secure e-mail, public key and assymetric key' },
      { code: 'CLO6', description: 'Identify countermeasures including mitigation approaches and accepting for a given scenario' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Continuous Assessment', weighting: '30%', format: 'Two case studies, file upload (Case Study 1: Network Security and CIA Triad 20%, Case Study 2: Contemporary attacks and defences 10%)', dueWeek: '' },
        { name: 'Practical Demonstration', weighting: '40%', format: 'Three-part practical demonstration, screenshots uploaded as a document (Part 1 10%, Part 2 20%, Part 3 10%)', dueWeek: '' },
        { name: 'Final Exam', weighting: '30%', format: 'Paper based exam, 120 minutes, centrally scheduled', dueWeek: 'Main examination period' },
      ],
      gradingNote: 'The final exam is a hurdle: threshold 40% required.',
      notes: ['Shares its topic structure and many pages with Security Principles'],
    },
  },
  {
    name: 'Enterprise Security',
    instructors: 'Stephen',
    discipline: 'AI & Computing',
    coverImage: UNS('1558494949-ef010cbdcc31'), // server room
    activities: [
      'Reworked H5P animation in Chapter 1 based on Media team feedback',
      'Requested Media team H5P uplift for Chapter 3, Endpoint Security Strategies and Architectures',
    ],
    code: 'INFO_6002',
    clos: [
      { code: 'CLO1', description: 'Evaluate and synthesis enterprise security frameworks and comprehensive security management solutions that address identified vulnerabilities and compliance requirements' },
      { code: 'CLO2', description: 'Evaluate the impact of security architectures on enterprise security and develop adaptive security models to mitigate potential risks' },
      { code: 'CLO3', description: 'Critically review incident response strategies and business continuity plans to optimise enterprise resilience against cyber-attacks' },
      { code: 'CLO4', description: 'Analyse the importance of effective security control on an enterprise scale and defend cryptographic solutions that ensure the integrity and confidentiality of corporate data across different platforms' },
      { code: 'CLO5', description: 'Develop appropriate enterprise security strategies and controls' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Case Study 1', weighting: '20%', format: 'Case study, file upload', dueWeek: '' },
        { name: 'Practical Demonstration', weighting: '30%', format: 'Practical demonstration, file upload', dueWeek: '' },
        { name: 'Major Project', weighting: '50%', format: 'Project, file upload', dueWeek: '' },
      ],
      notes: ['No hurdles; re-submission and re-marking not allowed'],
    },
  },
  {
    name: 'Applied Artificial Intelligence and Machine Learning',
    instructors: 'Feras',
    discipline: 'AI & Computing',
    coverImage: UNS('1551288049-bebda4e38f71'), // data dashboard / analytics
    activities: [
      'Updated styling of pages across the course',
      'Implemented Notebook LM audio files into course content',
    ],
    code: 'ARTI_5002',
    clos: [
      { code: 'CLO1', description: 'Comprehensive understanding of AI and ML principles, including basic Python applications' },
      { code: 'CLO2', description: 'Proficiency in data preprocessing techniques (handling missing data, normalization, feature engineering)' },
      { code: 'CLO3', description: 'Ability to critically assess ML models using evaluation metrics and techniques to address overfitting/underfitting' },
      { code: 'CLO4', description: 'Capability to develop, apply, and tune supervised learning algorithms to real-world data' },
      { code: 'CLO5', description: 'Mastery of unsupervised learning methods and their applications to discover patterns in data' },
      { code: 'CLO6', description: 'Basic understanding of neural network architectures and their applications' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Take-Home Assignments', weighting: '45%', format: 'Three assignments, file upload: data preprocessing, EDA and regression modelling; feature selection, model training, hyperparameter tuning and advanced classification; from clustering to classification', dueWeek: '' },
        { name: 'In-Class Exams', weighting: '30%', format: 'Three in-class closed-book quizzes, run per class group', dueWeek: '' },
        { name: 'Take-Home Quizzes', weighting: '25%', format: 'Five online quizzes (Quiz 1 to Quiz 5)', dueWeek: '' },
      ],
      notes: ['No hurdles; re-submission and re-marking not allowed', 'Assignments use Jupyter notebook templates'],
    },
  },
  {
    name: 'Generative Artificial Intelligence',
    instructors: 'Alfred',
    discipline: 'AI & Computing',
    coverImage: UNS('1461749280684-dccba630e2f6'), // code on screen
    activities: [
      'Generated multiple H5P and Canvas quizzes',
      'Uplifted lesson pages',
      'Embedded videos',
      'Improved overall page styling',
    ],
    code: 'ARTI_5001',
    clos: [
      { code: 'CLO1', description: 'Design, train, and fine-tune, and fine-tuning a variety of state-of-the-art generative models, including GANs, VAEs, and diffusion models' },
      { code: 'CLO2', description: 'Deploy existing generative AI solutions in a variety of settings' },
      { code: 'CLO3', description: 'Analyse and address ethical, security, and societal implications of using Generative AI' },
      { code: 'CLO4', description: 'Develop prototype solutions to real-world problems' },
      { code: 'CLO5', description: 'Analyse theoretical and complex practical problems by applying theoretical foundations of generative AI' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Quizzes', weighting: '15%', format: 'Three module quizzes, 20 minutes each, 5% each, Respondus LockDown Browser', dueWeek: 'Week 3, Week 8 and Week 10 seminars' },
        { name: 'Assignment 1: Individual', weighting: '25%', format: 'Individual written assignment', dueWeek: 'Week 3' },
        { name: 'Assignment 2: Individual', weighting: '30%', format: 'Individual written assignment', dueWeek: 'Week 8' },
        { name: 'Assignment 3: Group', weighting: '30%', format: 'Group assignment', dueWeek: '' },
      ],
      notes: ['Includes a technical readiness check quiz before the graded module quizzes'],
    },
  },

  // ── Sciences & Engineering ───────────────────────────────────────────────
  {
    name: 'Animal Handling and Husbandry',
    instructors: 'William',
    discipline: 'Sciences & Engineering',
    coverImage: UNS('1500595046743-cd271d694d30'), // animals / farm
    activities: [
      'Uplifted pages throughout the course',
      'H5P collaboration with Media team',
      'Wrote video scripts',
      'Scoped out and contributed to the AHAH Aboriginal Knowledges project',
    ],
    notes:
      'A broad scope of work, one of the more intensive courses I supported, spanning design, media, and an Indigenous knowledges initiative.',
    code: 'ANIM_1000',
    clos: [
      { code: 'CLO1', description: 'Describe the roles of animals in society' },
      { code: 'CLO2', description: 'Describe and explain the management cycle of livestock and intensively managed production animals' },
      { code: 'CLO3', description: 'Describe the impact of livestock on the environment, and the environment on livestock' },
      { code: 'CLO4', description: 'Demonstrate knowledge of common husbandry procedures, including the economic drivers, timing and reason for these procedures across a range of domestic and non-domestic species' },
      { code: 'CLO5', description: 'Demonstrate animal handling skills in a variety of domestic and non-domestic species' },
      { code: 'CLO6', description: 'Demonstrate skills in written and oral communication, information retrieval and the critical evaluation of information' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Module One Assessment: Presentation', weighting: '10%', format: 'Presentation (Plants, Animals and Country)', dueWeek: '' },
        { name: 'Theory Examination for Module 1', weighting: '10%', format: 'Online exam in two quizzes: MCQs (40 minutes) and short answer (55 minutes), Respondus LockDown Browser', dueWeek: '' },
        { name: 'Theory Examination for Module 2', weighting: '10%', format: 'Online exam in two quizzes: MCQs (20 minutes) and short answer (35 minutes), Respondus LockDown Browser', dueWeek: '' },
        { name: 'Theory Examination for Module 3', weighting: '10%', format: 'Online exam in two quizzes: MCQs (15 minutes) and short answer (35 minutes), Respondus LockDown Browser', dueWeek: '' },
        { name: 'Management Calendar', weighting: '30%', format: 'Written report (20%) and video (10%), with peer review', dueWeek: 'Start of Week 10 (report) and Week 12 (video)' },
        { name: 'Assessment of Animal Handling Competencies', weighting: '30%', format: 'Practical competencies', dueWeek: '' },
      ],
      gradingNote: 'Animal handling competencies are a competency hurdle.',
      notes: ['Separate Practical information module supports the on-farm practicals'],
    },
  },
  {
    name: 'Geochemistry 2',
    instructors: 'Alex, Juraj, Monica',
    discipline: 'Sciences & Engineering',
    coverImage: UNS('1574226516831-e1dff420e562'), // rocks / geology field
    activities: [
      'At-elbow support throughout development',
      'Assisted with video scripts',
      'Quiz drafts',
      'Content additions to Canvas and page uplift',
      'Assignment creation',
    ],
    code: 'EART_2011',
    clos: [
      { code: 'CLO1', description: 'Identify and describe practical procedures for geochemical sampling and data acquisition' },
      { code: 'CLO2', description: 'Demonstrate proficiency in common practical data handling skills in geochemistry' },
      { code: 'CLO3', description: 'Plan and implement appropriate mathematical strategies for solving geochemical problems' },
      { code: 'CLO4', description: 'Synthesise problem-solving work with existing research in the form of short, well-organised articles' },
      { code: 'CLO5', description: 'Demonstrate understanding of the origins of Earth’s atmosphere, oceans and rocks' },
      { code: 'CLO6', description: 'Critique possible oversimplifications in geochemical models' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Quizzes', weighting: '45%', format: 'Paper-based multiple choice theory quizzes held in person during the Wednesday Forum', dueWeek: 'Weeks 4, 6, 8 and 10' },
        { name: 'Workshop Record Book', weighting: '20%', format: 'Workshop record submissions; two of five workshops are marked', dueWeek: '' },
        { name: 'Practical Knowledge Test', weighting: '35%', format: 'Centrally organised exam', dueWeek: 'University exam period' },
      ],
      gradingNote: 'Unmarked workshop submissions are pass non-graded hurdles: students need at least a pass on each to complete the course.',
      notes: ['In-person attendance is required for theory quizzes'],
    },
  },
  {
    name: 'Number Theory',
    instructors: 'Sue',
    discipline: 'Sciences & Engineering',
    coverImage: UNS('1509228627152-72ae9ae6848d'), // mathematics equations
    activities: ['Mapped topics and concepts from course notebook to Canvas'],
    code: 'MATH_X312',
    clos: [
      { code: 'CLO1', description: 'Solve a variety of problems in elementary number theory using appropriate techniques.' },
      { code: 'CLO2', description: 'Investigate the existence of integer solutions to algebraic equations using congruence methods.' },
      { code: 'CLO3', description: 'Use logical arguments to prove number theoretic results.' },
      { code: 'CLO4', description: 'Perform computations using continued fractions.' },
      { code: 'CLO5', description: 'Demonstrate skills in communicating mathematics.' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Quizzes', weighting: '5%', format: 'Nine online section quizzes', dueWeek: '' },
        { name: 'Assignment 1: Modular arithmetic', weighting: '20%', format: 'Written assignment on Sections 1 to 4, file upload', dueWeek: '' },
        { name: 'Assignment 2: Applications', weighting: '25%', format: 'Written assignment on Sections 5 to 9, file upload', dueWeek: '' },
        { name: 'Examination', weighting: '50%', format: '2-hour written final examination, invigilated', dueWeek: 'Exam week' },
      ],
      notes: ['Quiz marks are reported through a separate quiz total item'],
    },
  },
  {
    name: 'Construction Science and Materials',
    instructors: 'Thilini',
    discipline: 'Sciences & Engineering',
    coverImage: UNS('1503387762-592deb58ef4e'), // construction site
    activities: [
      'Imported Module 1 / Topic 1 / Concept 1',
      'Provided video presentation feedback',
      'Downloaded and converted images from Adobe Stock and Shutterstock from Word file',
      'Converted PPTX slides to AU style',
    ],
    code: 'ARCH_1009',
    clos: [
      { code: 'CLO1', description: 'Understand the terminology, characteristics, and scientific and engineering properties of principal construction materials, along with other factors influencing their selection and performance' },
      { code: 'CLO2', description: 'Identify and report on the appropriate and best practice application and installation requirements of construction materials and components' },
      { code: 'CLO3', description: 'Demonstrate understanding of climate parameters and passive building designs for indoor environmental quality and energy efficiency' },
      { code: 'CLO4', description: 'Explain the integration of renewable energy, water-efficient features, and noise control measures in buildings' },
      { code: 'CLO5', description: 'Explore sustainable building innovations and communicate sustainability concepts to stakeholders' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Quiz', weighting: '50%', format: 'In-class online quiz, Respondus LockDown Browser', dueWeek: '' },
        { name: 'Assignments', weighting: '50%', format: 'Continuous assessment in two parts, file upload: analysis of the house and building systems (25%) and renovation decisions (25%)', dueWeek: '' },
      ],
      notes: ['Ungraded workshop task sheet submission point is provided for reference'],
    },
  },

  // ── Health & Life Sciences ───────────────────────────────────────────────
  {
    name: 'Introduction to Health Research',
    instructors: 'Anna, Elysia, Joanne',
    discipline: 'Health & Life Sciences',
    coverImage: UNS('1576091160550-2173dba999ef'), // healthcare professional
    activities: [
      'Built custom interactive prototypes (linked to the VibeCheck tool)',
      'Created IHR Google Forms Topic Allocation system and handover documentation',
      'Facilitated course banner uplift',
      'Iterated on lesson page layouts',
      'Worked on video scripts',
      'Coordinated with DED Zofia on H5P uplifts',
    ],
    notes:
      'A highly collaborative project, spanning custom tooling, documentation systems, visual design, and media coordination.',
    code: 'HLTH_1002',
    clos: [
      { code: 'CLO1', description: 'Define key concepts of evidence-based research in biomedical and health sciences' },
      { code: 'CLO2', description: 'Demonstrate skills in locating, interpreting and evaluating appropriate information relevant to biomedical and health sciences' },
      { code: 'CLO3', description: 'Define career pathways in biomedical and health science and the required attributes' },
      { code: 'CLO4', description: 'Demonstrate communication and teamwork skills relevant for health research' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Research Literacy Assessment', weighting: '40%', format: 'Journal Clubs (15%: four in-class quizzes, top three marks count) and Journal Critique Exam (25%: paper exam, 60 minutes)', dueWeek: 'Topic 1 to 4 practicals; exam in Practical 5' },
        { name: 'Research Communication Assessment', weighting: '35%', format: 'Health Think Tank: team contract (5%) and group presentation (30%)', dueWeek: 'Presentation in Module 2, Topic 10 practical' },
        { name: 'Career Awareness Portfolio: Career Awareness Task', weighting: '25%', format: 'Career awareness task, file upload', dueWeek: '' },
      ],
      notes: ['Formative peer evaluation (0%) and a redemption assignment for students who did not pass the Health Think Tank'],
    },
  },

  // ── Humanities, Law & Business ───────────────────────────────────────────
  {
    name: 'Thinking By Design',
    instructors: 'Ari, Ron',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1454165804606-c3d57bc86b40'), // design workspace / whiteboard
    activities: ['Assessment design and creation in Canvas', 'Lesson page uplift'],
    code: 'GRAP_1000',
    clos: [
      { code: 'CLO1', description: 'Develop an awareness of reframing design problems for creative practice' },
      { code: 'CLO2', description: 'Apply creative thinking, methods, and processes in resolving a range of design problems' },
      { code: 'CLO3', description: 'Evaluate theories and ideas about thinking for design practice' },
      { code: 'CLO4', description: 'Incorporate individual approaches to documenting and expressing thought' },
      { code: 'CLO5', description: 'Demonstrate idea generation methods in relation to design practices' },
      { code: 'CLO6', description: 'Demonstrate the ability to articulate thinking processes and approaches' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Creative Thinking Blog', weighting: '20%', format: 'Blog, file upload', dueWeek: 'Week 4' },
        { name: 'Design Process Journal', weighting: '40%', format: 'Visual and text journal, file upload', dueWeek: 'Week 7' },
        { name: 'Design Prototype', weighting: '40%', format: 'Prototype developed in pairs, file upload', dueWeek: 'Week 11' },
      ],
      notes: ['Home page is a custom front page rather than the Modules view'],
    },
  },
  {
    name: 'International Business Environment',
    instructors: '',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1507679799987-c73779587ccf'), // business handshake / global
    activities: ['Uplifted lesson content'],
    code: 'IBUS_2000',
    clos: [
      { code: 'CLO1', description: 'Understand and apply appropriate theories and frameworks to analyse the international business environment' },
      { code: 'CLO2', description: 'Recognise and use relevant analytical tools to address issues of importance to international business practice' },
      { code: 'CLO3', description: 'Analyse the dynamics of the international business environment, synthesise information to develop innovative and sustainable solutions to global challenges' },
      { code: 'CLO4', description: 'Collaborate effectively within diverse teams to apply strategic thinking and innovative approaches to address complexities within the international business environment' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Case Analysis Report', weighting: '30%', format: 'Written report, file upload', dueWeek: 'Week 4' },
        { name: 'Group Report and Presentation', weighting: '30%', format: 'Group report and group presentation', dueWeek: '' },
        { name: 'Written Exam', weighting: '40%', format: 'Final exam', dueWeek: '' },
      ],
      notes: ['Groups of 3 to 5 students'],
    },
  },
  {
    name: 'Administrative Law',
    instructors: '',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1589829545856-d10d557cf95f'), // law books
    activities: ['Created a video script for map image', 'Prototyped topic pages'],
    code: 'LAWS_2005',
    clos: [
      { code: 'CLO1', description: 'Apply the principles of administrative law governing the review of administrative decision making (including automated decision making) to analyse and resolve complex legal problems in Australian law.' },
      { code: 'CLO2', description: 'Evaluate the legal frameworks surrounding the judicial and administrative review of government decisions to ensure legality, fairness, and accountability' },
      { code: 'CLO3', description: 'Prepare written arguments for a legal audience in the field of administrative law addressing relevant issues to solve complex legal problems' },
      { code: 'CLO4', description: 'Present oral arguments for a legal audience in the field of administrative law addressing relevant issues to solve complex legal problems' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Moot', weighting: '40%', format: 'Moot portfolio: 3 to 5 page written outline of submissions, 12 minute moot, four 1 to 2 page reflective submissions exercises', dueWeek: 'Weeks 6 to 10' },
        { name: 'Exam', weighting: '60%', format: 'Examination, 3 hours', dueWeek: '' },
      ],
      notes: ['Written outline of submissions is due 24 hours before the student\'s scheduled moot', 'Formative weekly quizzes (0%) sit alongside the graded items'],
    },
  },
  {
    name: 'Passions and Interests: The History of Greed',
    instructors: 'Eden',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1543286386-713bdd548da4'), // antique coins / history
    activities: [
      'Lesson page uplifts',
      'Designed a custom navigation bar',
      'Converting PowerPoint presentations',
      'Creating H5P activities',
    ],
    code: 'SOCI_2001',
    clos: [
      { code: 'CLO1', description: 'An ability to understand the ideological background of Western liberal capitalism as well as the arguments of its critics' },
      { code: 'CLO2', description: 'Enhanced skills in research, synthesis, organisation and presentation of information' },
      { code: 'CLO3', description: 'Familiarisation with the research skills necessary for working with primary sources' },
      { code: 'CLO4', description: 'Demonstrated ability to work independently' },
      { code: 'CLO5', description: 'Critically evaluate arguments' },
      { code: 'CLO6', description: 'An ability to conduct critical textual analysis' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Textual Analysis', weighting: '30%', format: 'Essay, 1500 words, Word document', dueWeek: '' },
        { name: 'Major Essay', weighting: '60%', format: 'Research essay, 3000 words, Word document', dueWeek: '' },
        { name: 'Tutorial Participation', weighting: '10%', format: 'Tutorial attendance and participation', dueWeek: '' },
      ],
      gradingNote: 'Attendance is a hurdle requirement. Missing more than two tutorials without consulting the tutor is an automatic fail.',
    },
  },
  {
    name: 'Fundamentals of Climate Change',
    instructors: 'Sunny',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1504711434969-e33886168f5c'), // environment / earth / nature
    activities: [
      'Assessment creation in Canvas',
      'Converted Activity 3.3A from a basic Canvas Quiz to an interactive H5P activity',
    ],
    code: 'ENVI_1001',
    clos: [
      { code: 'CLO1', description: 'Demonstrate Comprehensive Understanding of Climate Processes: Students will exhibit a comprehension of climate processes and the dynamics of Earth\'s climate system' },
      { code: 'CLO2', description: 'Interpret Climate Data: Students will apply their understanding of climate processes to interpret climate change data: from the past, through the present, to the future' },
      { code: 'CLO3', description: 'Critically Evaluate Ecological and Societal Impacts of Climate Change: Students will analyse and critically evaluate the ecological and societal impacts of climate change, including its effects on biodiversity, ecosystem disruption, human health, and socio-economic systems' },
      { code: 'CLO4', description: 'Students will apply systems thinking approaches to analyse complex interactions between climate change, ecosystems, socio-economic systems, and human behaviour, identifying leverage points for sustainable interventions' },
      { code: 'CLO5', description: 'Engage in Informed Discussions on Climate Change: Students will actively participate in informed discussions and debates on climate change issues, drawing upon their comprehensive understanding of climate processes and impacts, and demonstrating critical thinking skills in evaluating different perspectives and proposed solutions' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Pitching Your Region', weighting: '10%', format: 'Presentation, maximum of 5 minutes', dueWeek: 'Weeks 3 to 9 (assigned)' },
        { name: 'Mid-semester Quiz', weighting: '10%', format: 'Online quiz, 25 minutes, not open book', dueWeek: 'Week 6' },
        { name: 'Climate Change Report', weighting: '40%', format: 'Written report, 2000 words', dueWeek: '21 May' },
        { name: 'Weekly Journal', weighting: '40%', format: 'Journal, 1800 to 2000 words', dueWeek: '4 June' },
      ],
      notes: ['Home page is a custom front page rather than the Modules view', 'Workshop exercises feed into the Climate Change Report'],
    },
  },
  {
    name: 'Culture, Society and Climate Change',
    instructors: 'Georgina',
    discipline: 'Humanities, Law & Business',
    coverImage: UNS('1529156069898-49953e39b3ac'), // diverse community / people
    activities: ['Updated styling for Interactive Seminars Weeks 3–10', 'Quiz creation'],
    code: 'ENVI_1002',
    clos: [
      { code: 'CLO1', description: 'Appreciate the impact that climate transformations have on social and cultural worlds' },
      { code: 'CLO2', description: 'Reflect upon the role of human agency in fostering climate resilience' },
      { code: 'CLO3', description: 'Identify and analyse the role of local knowledge practices in climate adaptations' },
      { code: 'CLO4', description: 'Demonstrate a capacity for creative thought and social analysis' },
      { code: 'CLO5', description: 'Undertake policy analysis to identify how institutions can support resilience to climate change' },
      { code: 'CLO6', description: 'Hone problem solving tools and research skills that are attentive to socio-cultural diversity' },
    ],
    assessmentInfo: {
      items: [
        { name: 'Case Study: The Impact of Culture on the Environment', weighting: '20%', format: 'Case study, file upload', dueWeek: '' },
        { name: 'Online Quiz', weighting: '10%', format: 'Online quiz', dueWeek: 'Week 6' },
        { name: 'Self-Assessed Course Engagement', weighting: '20%', format: 'Weekly course reflections and self-assessed engagement, file upload', dueWeek: '' },
        { name: 'Research Essay: The Impact of Climate Change on Culture, Society and Policy', weighting: '50%', format: '2000-word research essay, file upload', dueWeek: '' },
      ],
      notes: ['Engagement mark is self-assessed by students through weekly reflections'],
    },
  },
]

export const DISCIPLINE_STYLES: Record<Discipline, string> = {
  'AI & Computing':         'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'Sciences & Engineering': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'Health & Life Sciences': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
  'Humanities, Law & Business': 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
}

export const DISCIPLINES: Discipline[] = [
  'AI & Computing',
  'Sciences & Engineering',
  'Health & Life Sciences',
  'Humanities, Law & Business',
]

export const TOC_ITEMS = [
  { href: '#overview',     label: 'Overview' },
  { href: '#numbers',      label: 'By the Numbers' },
  { href: '#role',         label: 'My Role' },
  { href: '#cycle',        label: 'Dev Cycle' },
  { href: '#attainment',   label: 'Attainment Model' },
  { href: '#deliverables', label: 'Key Deliverables' },
  { href: '#courses',      label: 'Courses' },
  { href: '#interactives', label: 'Interactives' },
  { href: '#principles',   label: 'Learning Principles' },
  { href: '#reflections',  label: 'Reflections' },
]
