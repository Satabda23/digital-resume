export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  subtitle: string;
  category: 'civic' | 'mobile' | 'iot' | 'web';
  categoryLabel: string;
  clientOrOrg: string;
  badge?: string;
  featured: boolean;
  timeline: string;
  techStack: string[];
  description: string;
  keyContributions: string[];
  metrics: { label: string; value: string }[];
  architectureOverview: string;
  challengesSolved: string[];
  simulatorType?: 'pms-rbac' | 'gmc-survey' | 'goodair-iaq' | 'gmc-payment';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  badge?: string;
  summary: string;
  bullets: string[];
  techUsed: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: 'Advanced' | 'Proficient' | 'Core';
    projectsApplied: string[];
  }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Saptapda Hazarika',
    title: 'Full Stack Developer',
    roleTagline: 'Engineering scalable web portals & mobile systems for civic scale and mission-critical workflows',
    location: 'Guwahati, Assam, India',
    postalCode: '781022',
    phone: '+91 6001819845',
    email: 'saptapdahazarika111@gmail.com',
    status: 'Available for Full-time Roles',
    experienceYears: '1.5+ Years',
    summary:
      'Full Stack Developer with 1.5+ years of experience developing and maintaining production web and mobile applications using React, React Native, Next.js, TypeScript, Node.js, RESTful APIs, and SQL databases. Experienced in end-to-end application development, API integration, role-based access control (RBAC), database-driven workflows, dashboards, performance optimization, and production deployment. Currently contributing to a flagship React Native application developed for Guwahati Municipal Corporation (GMC).',
  },

  highlights: [
    {
      metric: '10,000+',
      label: 'Institutions Managed',
      detail: 'Schools & Colleges in Assam Provincialization Portal',
    },
    {
      metric: '35,000+',
      label: 'Teachers & Educators',
      detail: 'Processed through state-level multi-tier verification',
    },
    {
      metric: 'State-Level',
      label: 'Civic Recognition',
      detail: 'Officially launched by Hon\'ble Chief Minister of Assam',
    },
    {
      metric: 'City-Scale',
      label: 'GMC Field Mobility',
      detail: 'Swachhata Sakhi mobile app for municipal survey & payments',
    },
  ],

  projects: [
    {
      id: 'pms',
      shortTitle: 'Assam education portal',
      summary: 'A verification workflow for 10,000+ schools and colleges and 35,000+ educators.',
      title: 'Provincialization Management System (PMS)',
      subtitle: 'State-Level Education Governance & Institutional Verification Portal',
      category: 'civic',
      categoryLabel: 'Civic & Gov Tech',
      clientOrOrg: 'Venture Schools & Colleges, Govt of Assam',
      badge: 'State CM Launch Milestone',
      featured: true,
      timeline: '2025',
      techStack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'RBAC', 'REST APIs'],
      description:
        'A comprehensive web portal supporting the official provincialization workflow for Venture Schools and Colleges across Assam. The platform handles end-to-end institutional applications, multi-tier document verification, validation, and administrative approvals.',
      keyContributions: [
        'Developed a web portal supporting the provincialization workflow for Venture Schools and Colleges in Assam.',
        'Implemented application submission, document verification, approval, validation, and reporting workflows.',
        'Supported management of data for 10,000+ schools and colleges and 35,000+ teachers.',
        'Developed role-based modules for applicants, district authorities, and state administrators.',
        'Implemented secure document-management and data-validation mechanisms.',
        'The portal was officially launched by the Hon\'ble Chief Minister of Assam.',
      ],
      metrics: [
        { label: 'Institutions Covered', value: '10,000+' },
        { label: 'Educators Processed', value: '35,000+' },
        { label: 'User Roles', value: '3-Tier RBAC' },
        { label: 'Launch Status', value: 'Official Govt Launch' },
      ],
      architectureOverview:
        'Built with Next.js App Router and TypeScript frontend communicating with Node.js REST services. PostgreSQL serves as the relational backbone enforcing strict relational constraints across applicant institutions, teacher designations, document audit trails, and multi-signature approvals.',
      challengesSolved: [
        'Handling high-concurrency document uploads across 33 districts while preventing file corruption and unauthorized inspection.',
        'Enforcing strict state machine transitions: applicants cannot modify records once submitted to District Scrutiny Committees.',
        'Generating unified state-level summary reports and district-wise statistical dashboards for administrative review.',
      ],
      simulatorType: 'pms-rbac',
    },
    {
      id: 'gmc-survey',
      shortTitle: 'GMC household survey',
      summary: 'An offline survey app for municipal teams collecting household data across Guwahati.',
      title: 'GMC Swachhata Sakhi Household Survey App',
      subtitle: 'Civic Field Operations & Household Profiling Mobile Platform',
      category: 'mobile',
      categoryLabel: 'Mobile (React Native)',
      clientOrOrg: 'Guwahati Municipal Corporation (GMC)',
      badge: 'Civic Operations',
      featured: true,
      timeline: '2025 – Present',
      techStack: ['React Native', 'Expo', 'TypeScript', 'REST APIs', 'Offline Drafts'],
      description:
        'Production mobile application built for Guwahati Municipal Corporation field workers (Swachhata Sakhis) to conduct doorstep household surveys, waste segregation profiling, and operational data collection across municipal wards.',
      keyContributions: [
        'Contributing to a mobile application required by Guwahati Municipal Corporation (GMC) for household survey and field-level operational workflows.',
        'Developing reusable React Native screens and components for surveyors, with a focus on efficient field data entry and mobile usability.',
        'Integrating application screens with backend REST APIs for survey data submission, retrieval, validation, and workflow management.',
        'Working on survey flows including household details, drafts, completed submissions, synchronization, and profile-related functionality.',
        'Implementing responsive mobile interfaces and application behavior to support reliable field operations in areas with intermittent connectivity.',
      ],
      metrics: [
        { label: 'Target Users', value: 'Municipal Surveyors' },
        { label: 'Offline Resilience', value: 'Local Draft Queue' },
        { label: 'Architecture', value: 'Modular React Native' },
        { label: 'Operational Scope', value: 'Guwahati Wards' },
      ],
      architectureOverview:
        'Engineered with React Native and Expo using TypeScript for strict typing of survey schemas. Features an offline-first draft cache that stores in-progress survey forms locally on device storage, and queues submissions for automated retry when network connectivity is restored.',
      challengesSolved: [
        'Minimizing surveyor fatigue in field conditions with large tap targets, intuitive step wizards, and dynamic form validation.',
        'Preventing data loss when surveying in basements or high-density lanes with zero mobile cellular reception.',
        'Ensuring fast data synchronization and payload optimization over 3G/4G field networks.',
      ],
      simulatorType: 'gmc-survey',
    },
    {
      id: 'goodair',
      shortTitle: 'GoodAir',
      summary: 'A live dashboard that tracks indoor air quality from connected sensors.',
      title: 'GoodAir Monitoring System & Corporate Website',
      subtitle: 'Real-Time Indoor Air Quality (IAQ) Sensor Telemetry & Ingestion Platform',
      category: 'iot',
      categoryLabel: 'Real-Time & IoT',
      clientOrOrg: 'GoodAir Systems',
      badge: 'High-Performance IoT',
      featured: true,
      timeline: '2025',
      techStack: ['Next.js', 'TypeScript', 'REST APIs', 'Redis', 'PostgreSQL', 'Sensor Telemetry'],
      description:
        'A hybrid platform combining a high-performance corporate web presence with live Indoor Air Quality (IAQ) telemetry dashboards that stream sensor readings from hardware monitoring devices deployed in commercial and residential facilities.',
      keyContributions: [
        'Developed the corporate website and integrated real-time Indoor Air Quality (IAQ) monitoring capabilities.',
        'Integrated live sensor APIs to display environmental data from deployed monitoring devices.',
        'Built quotation-based enquiry and lead-generation workflows for B2B procurement.',
        'Developed dashboards for air-quality metrics, sensor information, and monitoring reports.',
        'Implemented responsive interfaces and performance improvements for a smooth user experience utilizing Redis caching for sensor latency reduction.',
      ],
      metrics: [
        { label: 'Telemetry Metrics', value: 'PM2.5, CO2, AQI, Temp' },
        { label: 'Caching Tier', value: 'Redis In-Memory' },
        { label: 'Latency', value: 'Sub-second updates' },
        { label: 'Interface', value: 'Next.js App' },
      ],
      architectureOverview:
        'Frontend developed in Next.js/TypeScript delivering live dashboards with environmental charts. Backend utilizes Redis for caching volatile telemetry data ingested from physical IoT monitoring units, drastically reducing PostgreSQL load while serving instant queries.',
      challengesSolved: [
        'Preventing database contention from high-frequency sensor heartbeats by implementing a write-through Redis caching pattern.',
        'Designing dynamic visual indicators for hazardous gas and particulate spikes (AQI 0-500 index breakdown).',
        'Streamlining the quotation lead pipeline with automated calculation of facility room volumes and purifier requirements.',
      ],
      simulatorType: 'goodair-iaq',
    },
    {
      id: 'gmc-payment',
      shortTitle: 'GMC payments',
      summary: 'A mobile app for collecting and verifying municipal service fees on site.',
      title: 'GMC Swachhata Sakhi Payment App',
      subtitle: 'Digital Civic Revenue Collection & Mobile Payment Integration',
      category: 'mobile',
      categoryLabel: 'Mobile (React Native)',
      clientOrOrg: 'Guwahati Municipal Corporation (GMC)',
      badge: 'Fintech Integration',
      featured: false,
      timeline: '2025',
      techStack: ['React Native', 'Cashfree Payment Gateway', 'REST APIs', 'TypeScript'],
      description:
        'A dedicated mobile payment application built for field collection agents to initiate and process digital municipal service fees, waste management charges, and digital payments on spot using Cashfree Payment Gateway.',
      keyContributions: [
        'Developed a mobile payment application using React Native with Cashfree Payment Gateway integration.',
        'Implemented secure payment workflows for initiating and processing digital transactions.',
        'Integrated payment status handling for successful, failed, and pending transactions.',
        'Designed user-friendly mobile interfaces for a smooth payment experience in fast-paced field transactions.',
      ],
      metrics: [
        { label: 'Payment Gateway', value: 'Cashfree SDK' },
        { label: 'Transaction Safety', value: 'Webhook Verification' },
        { label: 'Status Tracking', value: 'Real-time Polling & Hooks' },
        { label: 'Platform', value: 'React Native Android' },
      ],
      architectureOverview:
        'React Native client communicating with backend settlement services. Integrated the Cashfree Payment Gateway SDK for native UPI and card checkout with secure cryptographic token generation and callback handlers for receipt reconciliation.',
      challengesSolved: [
        'Safely handling intermittent network disruptions during payment authorization without double-charging or dropping verification tokens.',
        'Immediate on-screen receipt generation and transaction history query for field accountability.',
      ],
      simulatorType: 'gmc-payment',
    },
    {
      id: 'scholarship-portal',
      shortTitle: 'Scholarship portal',
      summary: 'An application and verification portal for the Mising Autonomous Council.',
      title: 'Scholarship Portal – Mising Autonomous Council',
      subtitle: 'Centralized Welfare Scholarship Application & Beneficiary Processing',
      category: 'web',
      categoryLabel: 'Enterprise Web',
      clientOrOrg: 'Mising Autonomous Council (MAC)',
      badge: 'Welfare Processing',
      featured: false,
      timeline: '2024 – 2025',
      techStack: ['Next.js', 'TypeScript', 'Node.js', 'MySQL', 'RESTful APIs'],
      description:
        'An accessible scholarship administration platform designed to manage higher education financial aid applications for students under the Mising Autonomous Council jurisdiction.',
      keyContributions: [
        'Developed a scholarship portal using Next.js/TypeScript frontend with Node.js backend services and MySQL.',
        'Supported application-oriented workflows and data management for scholarship processing.',
        'Built student document submission modules, eligibility verification criteria, and institutional approval workflows.',
      ],
      metrics: [
        { label: 'Beneficiary Scope', value: 'Autonomous Council Students' },
        { label: 'Verification', value: 'Multi-criteria Verification' },
        { label: 'Backend Database', value: 'MySQL Relational' },
        { label: 'Frontend Stack', value: 'Next.js + TypeScript' },
      ],
      architectureOverview:
        'Next.js frontend with structured application wizard for students to submit academic marks, caste verification, and bank details. Node.js backend processes validation and stores records in MySQL for administrative scrutiny and sanction generation.',
      challengesSolved: [
        'Building an intuitive step-by-step form system with automatic document compression for students applying from rural locations with weak internet connections.',
        'Providing administrative officers with filterable tables for scholarship quotas, category distribution, and merit ranking.',
      ],
    },
  ] as Project[],

  experiences: [
    {
      id: 'gratia',
      role: 'Software Developer',
      company: 'Gratia Technology',
      location: 'Guwahati, India',
      period: 'March 2025 – Present',
      badge: 'Current Role',
      summary:
        'Leading full-stack web and mobile development across high-impact government digital initiatives, municipal mobility applications, and scalable commercial platforms.',
      bullets: [
        'Develop and maintain full-stack web applications using Next.js, TypeScript, Node.js, and SQL databases such as PostgreSQL.',
        'Develop and integrate RESTful APIs to connect frontend applications with backend services and support critical business workflows.',
        'Implement role-based access control (RBAC) and workflow-based features to manage user permissions and application processes across administrative tiers.',
        'Develop and maintain React Native mobile applications, including reusable mobile components, responsive screens, API integration, and application workflows.',
        'Currently contributing to the development of the GMC Swachhata Sakhi mobile application for Guwahati Municipal Corporation, supporting field survey workflows and digital data collection.',
        'Work with database-driven application features, validation, API communication, debugging, performance optimization, and production support.',
      ],
      techUsed: ['Next.js', 'React Native', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Expo', 'Ant Design'],
    },
    {
      id: 'iit-guwahati',
      role: 'Computer Administrator',
      company: 'Indian Institute of Technology (IIT Guwahati)',
      location: 'Guwahati, India',
      period: 'Sep 2022 – Sep 2023',
      badge: 'Premier Academic Institution',
      summary:
        'Managed institutional computing infrastructure, systems hardware, campus network diagnostics, and technical operations supporting faculty and research computing.',
      bullets: [
        'Managed computer hardware, software installations, system configurations, and day-to-day IT operations for department workstations and labs.',
        'Monitored network performance and resolved connectivity, hardware, and system-related issues with high operational uptime.',
        'Performed system updates, maintenance routines, and provided technical support and troubleshooting assistance to faculty and students.',
        'Gained deep foundational knowledge of operating systems, Linux environments, networking protocols, and systems reliability that informs full-stack engineering today.',
      ],
      techUsed: ['Linux / Bash', 'System Administration', 'Network Troubleshooting', 'Hardware Configuration', 'IT Operations'],
    },
  ] as Experience[],

  skills: [
    {
      category: 'Frontend Engineering',
      description: 'Crafting responsive, accessible, high-performance web applications with clean design systems',
      skills: [
        { name: 'React.js', level: 'Advanced', projectsApplied: ['PMS', 'GoodAir', 'GMC Sakhi'] },
        { name: 'Next.js (App Router)', level: 'Advanced', projectsApplied: ['PMS', 'GoodAir', 'MAC Portal'] },
        { name: 'TypeScript', level: 'Advanced', projectsApplied: ['All Projects'] },
        { name: 'JavaScript (ES6+)', level: 'Advanced', projectsApplied: ['All Projects'] },
        { name: 'Ant Design', level: 'Proficient', projectsApplied: ['PMS', 'Administrative Dashboards'] },
        { name: 'HTML5 & Modern CSS / SCSS', level: 'Advanced', projectsApplied: ['All Projects'] },
        { name: 'Responsive Web Design', level: 'Advanced', projectsApplied: ['All Projects'] },
      ],
    },
    {
      category: 'Mobile Application Development',
      description: 'Building native-grade iOS & Android applications with offline-first resiliency',
      skills: [
        { name: 'React Native', level: 'Advanced', projectsApplied: ['GMC Survey App', 'GMC Payment App'] },
        { name: 'Expo', level: 'Advanced', projectsApplied: ['GMC Survey App'] },
        { name: 'Mobile UI Development', level: 'Advanced', projectsApplied: ['GMC Field Sakhis'] },
        { name: 'Mobile API Integration', level: 'Advanced', projectsApplied: ['GMC Survey & Payment Apps'] },
        { name: 'Offline Data & Drafts', level: 'Proficient', projectsApplied: ['GMC Survey App'] },
      ],
    },
    {
      category: 'Backend & System Architecture',
      description: 'Designing resilient REST APIs, authentication security, and payment integrations',
      skills: [
        { name: 'Node.js', level: 'Advanced', projectsApplied: ['PMS', 'MAC Portal', 'GoodAir'] },
        { name: 'RESTful APIs', level: 'Advanced', projectsApplied: ['All Projects'] },
        { name: 'API Development & Integration', level: 'Advanced', projectsApplied: ['All Projects'] },
        { name: 'Role-Based Access Control (RBAC)', level: 'Advanced', projectsApplied: ['Provincialization Management System'] },
        { name: 'Cashfree Payment Gateway', level: 'Proficient', projectsApplied: ['GMC Payment App'] },
        { name: 'Swagger / OpenAPI', level: 'Proficient', projectsApplied: ['API Documentation'] },
      ],
    },
    {
      category: 'Databases & In-Memory Caching',
      description: 'Relational data modeling, ACID transactions, and sub-millisecond cache layers',
      skills: [
        { name: 'PostgreSQL', level: 'Advanced', projectsApplied: ['Provincialization Management System', 'GoodAir'] },
        { name: 'MySQL', level: 'Advanced', projectsApplied: ['Scholarship Portal MAC'] },
        { name: 'Redis', level: 'Proficient', projectsApplied: ['GoodAir Sensor Telemetry & Session Caching'] },
        { name: 'SQL Schema Design & Optimization', level: 'Advanced', projectsApplied: ['PMS (10k+ institutions)'] },
      ],
    },
    {
      category: 'State Management & Developer Tools',
      description: 'Predictable application state, debugging, version control, and infrastructure fundamentals',
      skills: [
        { name: 'Redux / Redux Toolkit', level: 'Proficient', projectsApplied: ['Large Web Portals'] },
        { name: 'Git & GitHub', level: 'Advanced', projectsApplied: ['Team Collaboration & Versioning'] },
        { name: 'Postman / REST Clients', level: 'Advanced', projectsApplied: ['API Testing & Debugging'] },
        { name: 'Linux / Systems Administration', level: 'Proficient', projectsApplied: ['IIT Guwahati IT Management'] },
      ],
    },
  ] as SkillCategory[],

  education: {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Chandigarh University',
    location: 'Punjab, India',
    graduationDate: 'Jan 2022',
    details:
      'Rigorous core computer science curriculum covering Data Structures, Algorithms, Database Management Systems (DBMS), Operating Systems, Software Engineering, and Computer Networks.',
  },

  architectures: [
    {
      id: 'pms-architecture',
      title: 'State Education Provincialization Pipeline',
      context: 'Multi-Tier RBAC & Document Verification at State Scale (10,000+ Institutions, 35,000+ Teachers)',
      steps: [
        {
          stage: '1. School Institutional Application',
          role: 'Applicant (School / College Principal)',
          action: 'Submission of institutional infrastructure, teacher roster, employment histories, and land deed certifications with client-side payload validation.',
          dataPoint: 'Encrypted document uploads + draft persistence',
        },
        {
          stage: '2. District Scrutiny Committee',
          role: 'District Authority / Inspector',
          action: 'District-level audit of physical school records against uploaded digital assets. Rejection with mandatory remark or recommendation to State Level.',
          dataPoint: 'Immutability lock: applicant records become read-only during scrutiny',
        },
        {
          stage: '3. State Scrutiny & Legal Validation',
          role: 'State Verification Directorate',
          action: 'Cross-district anomaly detection, pension eligibility verification, duplicate teacher Aadhaar/PAN checks across institutions.',
          dataPoint: 'SQL constraint checks across 35,000+ records',
        },
        {
          stage: '4. Executive Sanction & Provincialization',
          role: 'State Administrator / Govt Cabinet',
          action: 'Final provincialization order issuance and gazette notification generation.',
          dataPoint: 'CM-level public dashboard & district reporting',
        },
      ],
    },
    {
      id: 'goodair-architecture',
      title: 'Real-Time Hardware Sensor Telemetry & Ingestion',
      context: 'Sub-second IAQ Monitoring with Redis Caching Layer',
      steps: [
        {
          stage: '1. Physical Sensor Deployment',
          role: 'IoT Optical & Laser Particle Sensors',
          action: 'Hardware monitoring devices sampling PM2.5, PM10, CO2, TVOC, Temperature, and Humidity at regular intervals.',
          dataPoint: 'Raw JSON payload via HTTP/MQTT REST API',
        },
        {
          stage: '2. Ingestion & Validation Gateway',
          role: 'Node.js Ingestion Service',
          action: 'Sensor authentication token validation, range checking (e.g. discard electrical spike anomalies), and calculation of aggregate AQI index.',
          dataPoint: 'Timestamped normalized reading packet',
        },
        {
          stage: '3. In-Memory Redis Caching Tier',
          role: 'Redis Telemetry Store',
          action: 'Writing newest device state to Redis with TTL. Serves 95%+ of incoming live dashboard polling requests with zero database overhead.',
          dataPoint: 'Latency < 5ms for live telemetry reads',
        },
        {
          stage: '4. PostgreSQL Historical Archive',
          role: 'PostgreSQL Relational DB',
          action: 'Batch archiving of hourly averages for compliance audits, trend visualization, and facility report generation.',
          dataPoint: 'Long-term analytical indexing',
        },
      ],
    },
    {
      id: 'gmc-survey-architecture',
      title: 'Offline-First Civic Mobility Sync Pipeline',
      context: 'Doorstep Municipal Waste Management Surveying (Guwahati Municipal Corporation)',
      steps: [
        {
          stage: '1. Field Surveyor Doorstep Entry',
          role: 'Swachhata Sakhi Mobile App',
          action: 'Surveyor inputs household address, geo-coordinates, waste segregation habits, commercial vs residential classification.',
          dataPoint: 'Local form validation with zero lag',
        },
        {
          stage: '2. Local Draft Cache (SQLite / Storage)',
          role: 'Mobile Device Storage Engine',
          action: 'Form states saved instantaneously as draft records. Prevents work loss if device battery dies or surveyor transitions to dead zones.',
          dataPoint: 'Zero dependence on active cellular data',
        },
        {
          stage: '3. Background Dispatcher & Sync Queue',
          role: 'React Native Sync Manager',
          action: 'Monitors device NetInfo state. When connectivity is verified, batches queued survey records with idempotency keys to avoid duplication.',
          dataPoint: 'Exponential backoff retry policy',
        },
        {
          stage: '4. GMC Municipal Server Ingestion',
          role: 'GMC Production Backend API',
          action: 'Payload parsed, ward-level aggregates updated, and acknowledgement token returned to mobile client to mark survey as synchronized.',
          dataPoint: 'Verified ward-level civic sanitation metrics',
        },
      ],
    },
  ],
};
