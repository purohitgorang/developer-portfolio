// =============================================================================
// Gorang Purohit — Technical Engineering Portfolio Data
// Verified Fact-Checked System Architecture & Project Case Studies
// 100% Aligned with Official Resume
// =============================================================================

const OPERATOR_PROFILE = {
  name: "Gorang Purohit",
  title: "CSE Student (Cybersecurity)",
  tagline: "Building AI-driven security systems, edge computer vision, and practical backend software.",
  bio: "Computer Science Engineering student specializing in Cybersecurity (CGPA: 8.92 / 10.0, Graduating 2027) with a strong foundation in edge computer vision, high-performance distributed systems, and technical leadership. Proven ability to take engineering systems from user requirements to production deployment—achieving 14.8ms CUDA inference on tactical vision pipelines, ~35ms edge biometric verification, and zero raw image retention architectures. Experienced leader as Event Lead at Google Developer Groups (GDG) on Campus, coordinating hackathons for 80+ engineering teams, delivering architectural mentorship, and managing a community of 1,600+ developers.",
  location: "Ahmedabad, Gujarat, India • Open to Cybersecurity, Software & AI Roles",
  hobbies: [
    { label: "Distance Running", icon: "🏃", tag: "2-Time Half Marathon Finisher" },
    { label: "Road Cycling", icon: "🚴", tag: "Pacing & Focus" },
    { label: "Physical Fitness", icon: "🏋️", tag: "Daily Discipline & Consistency" },
    { label: "Motorcycling", icon: "🏍️", tag: "Open Road & Mechanics" },
    { label: "Blood Donor & Community", icon: "🩸", tag: "10-Time Blood Donor (Red Cross)" }
  ],
  links: {
    github: "https://github.com/purohitgorang",
    linkedin: "https://linkedin.com/in/gorangpurohit",
    x: "https://x.com/GorangPurohit",
    email: "gorangpurohit@gmail.com",
    resume: "Gorang_Purohit_Resume.pdf"
  },
  // Technical Skills — 100% Verified Match to Resume
  skillCategories: [
    {
      category: "AI & Computer Vision",
      tag: "Vision Core",
      color: "var(--pastel-yellow)",
      skills: [
        "PyTorch (CUDA)",
        "YOLOv8",
        "OpenCV",
        "ONNX Runtime (YuNet, SFace)",
        "Object Detection",
        "Biometric Liveness Verification (PAD)"
      ]
    },
    {
      category: "Languages & Frameworks",
      tag: "Full Stack",
      color: "var(--pastel-blue)",
      skills: [
        "Python (FastAPI, Flask)",
        "Scikit-Learn",
        "React 19",
        "TypeScript",
        "JavaScript",
        "C++",
        "Bash",
        "HTML5 / CSS3"
      ]
    },
    {
      category: "Systems & Security",
      tag: "Defense & Core",
      color: "var(--pastel-green)",
      skills: [
        "System Design",
        "Cryptography (HMAC-SHA256)",
        "Network Security",
        "TCP/IP & OSI Model",
        "OWASP Top 10 & RBAC",
        "Cloud & Container Security",
        "Linux (Kali, Ubuntu)",
        "Redis",
        "SQLite (WAL Mode)"
      ]
    },
    {
      category: "Infrastructure & Tools",
      tag: "Edge & DevOps",
      color: "var(--pastel-purple)",
      skills: [
        "Edge Serverless & Static CDN",
        "Docker",
        "WebSockets (Live Telemetry)",
        "Git & GitHub",
        "Postman (API Testing)",
        "Agile / Scrum Development"
      ]
    }
  ],
  skills: [
    "Python (FastAPI, Flask)", "PyTorch (CUDA)", "YOLOv8", "OpenCV", "ONNX Runtime", 
    "Biometric Liveness Verification", "React 19", "TypeScript", "JavaScript", "C++", 
    "System Design", "Cryptography (HMAC-SHA256)", "Network Security", "TCP/IP & OSI Model", 
    "Linux (Kali, Ubuntu)", "Edge Serverless & CDN", "Docker", "SQLite (WAL)", "Redis", 
    "WebSockets", "Git & GitHub", "Agile / Scrum"
  ]
};

const PROJECTS_DATA = [
  // 1st: Biometric Attendance System for ERP (Acespritech Internship / Odoo ERP)
  {
    id: "01",
    slug: "face-detection-v2",
    displayUrl: "face-detection-v2",
    title: "Biometric Attendance System for ERP — On-Device Face Recognition & Liveness",
    shortTitle: "Biometric Attendance for ERP",
    classification: "Enterprise Internship Deliverable — Acespritech Solutions (Odoo ERP)",
    classificationIcon: "🏢",
    classificationClass: "badge-enterprise",
    category: "Enterprise Systems & Computer Vision",
    summary: "Workforce attendance module engineered during my Software/AI internship at Acespritech Solutions for Odoo ERP. Eliminates proxy clock-ins ('buddy-punching') and replaces costly fingerprint hardware using standard office webcams.",
    image: "images/face-detection-v2.png",
    tags: ["Odoo ERP", "Workforce Verification", "Anti-Spoofing", "Python", "OpenCV", "Acespritech"],
    highlights: [
      "Direct Odoo ERP Integration: Built as a deployable module that syncs verified check-in timestamps straight into Odoo's hr.attendance records.",
      "Prevents Proxy Clock-Ins: Requires active eye-blink and pose verification before logging attendance, blocking printed photos and phone-screen replays.",
      "Runs on Everyday Office Hardware: Works on standard office webcams and PCs without expensive biometric scanners or dedicated GPU servers.",
      "Privacy-First Verification: Confirms employee identity in temporary memory and wipes visual frames immediately without saving raw face photos to disk."
    ],
    problemStatement: "Enterprises running Odoo ERP lose substantial payroll budget to 'buddy-punching' (coworkers clocking in for absent colleagues) and unverified remote attendance. Furthermore, proprietary biometric fingerprint scanners require expensive hardware leases, fail under humid or worn finger conditions, and cloud facial recognition services raise severe data compliance and employee privacy concerns.",
    solution: "Engineered an edge-native biometric verification module during my Software/AI internship at Acespritech Solutions, specifically tailored for Odoo ERP. Using standard office webcams, the system performs fast on-device face detection, verifies natural eye-blink liveness, converts facial features into encrypted 128-dimensional vectors, and commits authenticated check-in timestamps directly into Odoo's hr.attendance model in sub-35ms with zero external cloud dependencies.",
    systemDesignSpecs: [
      "On-Device Verification Latency: Sub-35 ms execution on standard office CPU hardware using 5-point YuNet detection and 128-d SFace ONNX embeddings.",
      "Benchmark Evaluation (15 Edge Scenarios): 100% genuine match (0.742 mean similarity score vs. 0.365 threshold) and 100% impostor rejection (max impostor score 0.231).",
      "Liveness & Anti-Spoofing Gate: Dynamic eye-aspect-ratio (EAR) blink gating and mirror-aware nose-to-eye pose symmetry analysis neutralizing 2D photo and screen replays.",
      "Privacy-Preserving Vector Matching: O(1) 1-to-1 cosine distance thresholding; raw facial imagery is wiped immediately from memory post-verification with zero disk persistence."
    ],
    gitLink: "https://github.com/purohitgorang/face-detection-biometrics",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        
        <!-- 1. Video Ingest -->
        <rect x="20" y="70" width="120" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="80" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Webcam Feed</text>
        <text x="80" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Flask Port 5000</text>
        <text x="80" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">1-to-1 Match Mode</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="140" y1="107" x2="185" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
        <text x="162" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Frames</text>

        <!-- 2. Liveness & Detection -->
        <rect x="190" y="60" width="150" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="265" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">YuNet + Blink Check</text>
        <text x="265" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">Haar Eye Detection</text>
        <text x="265" y="122" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">5-Point Alignment</text>
        <text x="265" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Anti-Spoof Verified</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="340" y1="107" x2="385" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
        <text x="362" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Crop</text>

        <!-- 3. SFace Vector -->
        <rect x="390" y="60" width="150" height="95" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="465" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">SFace Embedding</text>
        <text x="465" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#38BDF8">128-d Vector</text>
        <text x="465" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">Cosine Sim &gt;= 0.365</text>
        <text x="465" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">Photos Discarded</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="540" y1="107" x2="585" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr2)"/>
        <text x="562" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Auth</text>

        <!-- 4. Storage & Audit -->
        <rect x="590" y="70" width="150" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="665" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Audit &amp; Attendance</text>
        <text x="665" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">attendance.csv / Odoo ERP</text>
        <text x="665" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">hr.attendance Sync</text>
      </svg>
    `
  },

  // 2nd: Bluestar Employment Solutions (Commercial Client Production Deployment)
  {
    id: "05",
    slug: "bluestar-employment",
    displayUrl: "bluestaremployment.com",
    liveUrl: "https://bluestaremployment.com/",
    title: "Bluestar Employment Solutions — Enterprise Staffing Platform",
    shortTitle: "Bluestar Employment",
    classification: "Commercial Client Production Deployment — bluestaremployment.com",
    classificationIcon: "🌐",
    classificationClass: "badge-commercial",
    category: "Distributed Web & Systems",
    summary: "Live enterprise staffing platform built for Bluestar Employment Solutions across Healthcare, Hospitality, FMCG, and Aviation. Replaces slow, maintenance-heavy CMS setups so HR coordinators can publish jobs directly without database or server overhead.",
    image: "images/bluestar-employment.png",
    tags: ["Edge CDN", "Edge Serverless", "Jamstack", "Google Apps Script", "Zero OpEx"],
    highlights: [
      "Live Client Portal: Serving commercial recruitment operations at bluestaremployment.com across Healthcare, Hospitality, FMCG, and Aviation.",
      "Zero-Code HR Operations: Headless Google Sheets & Apps Script workflow lets recruiters post, update, and close vacancies without developer help.",
      "Fast Edge Delivery: Served via static Edge CDN to load reliably on mobile networks without database maintenance or recurring server fees.",
      "Streamlined Mobile Applications: Refined candidate intake flows with recruiters to cut drop-offs and route applications straight to coordinators."
    ],
    problemStatement: "Bluestar Employment Solutions needed a high-performance web platform to showcase vetted talent and live job openings. Traditional dynamic CMS platforms (such as WordPress) introduce ongoing hosting maintenance costs, slow mobile load times, and constant security vulnerabilities like SQL injection and plugin CVEs.",
    solution: "Architected and deployed a hardened Jamstack web platform on global Edge CDN and serverless edge functions. Integrated a headless Google Sheets database pipeline via Google Apps Script that serves sanitized data feeds directly to lightweight client browsers, delivering high reliability with zero database attack surface and $0 recurring server OpEx.",
    systemDesignSpecs: [
      "Edge Caching & Distribution: Global edge routing and static asset caching, decreasing page load latency by 45%.",
      "High-Capacity Vacancy Routing: Dynamic listing and routing framework supporting 500+ concurrent job postings via Google Apps Script JSON feeds.",
      "Conversion & UX Iteration: Streamlined mobile candidate application flow, increasing completed mobile submissions by 25%.",
      "Zero Recurring OpEx: Hardened Jamstack architecture operating with $0 recurring server hosting or database maintenance fees."
    ],
    gitLink: null,
    liveUrl: "https://bluestaremployment.com",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr5" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        
        <!-- 1. Google Sheets Input -->
        <rect x="20" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="85" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Google Sheets CMS</text>
        <text x="85" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Recruiter Job Postings</text>
        <text x="85" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Zero Tech Overhead</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="150" y1="107" x2="195" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr5)"/>
        <text x="172" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Webhook</text>

        <!-- 2. Apps Script ETL -->
        <rect x="200" y="60" width="150" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="275" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Apps Script Form Handler</text>
        <text x="275" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">Data Sanitization</text>
        <text x="275" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">Email Notifications</text>
        <text x="275" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Zero SQL Injection</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="350" y1="107" x2="395" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr5)"/>
        <text x="372" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Deploy</text>

        <!-- 3. Edge CDN & Serverless -->
        <rect x="400" y="60" width="160" height="95" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="480" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">Edge CDN &amp; Serverless</text>
        <text x="480" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#38BDF8">Edge Serverless Compute</text>
        <text x="480" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">-45% Load Latency</text>
        <text x="480" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">$0 Server OpEx</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="560" y1="107" x2="605" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr5)"/>
        <text x="582" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">HTTP</text>

        <!-- 4. Client Browser -->
        <rect x="610" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">bluestaremployment.com</text>
        <text x="675" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Candidate Portal</text>
        <text x="675" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Vanilla JS Engine</text>
      </svg>
    `
  },

  // 3rd: Drone Hawk X (Autonomous Edge AI & Defense Architecture)
  {
    id: "04",
    slug: "dronewatch",
    displayUrl: "dronewatch",
    title: "Drone Hawk X — C-UAS Drone Detection & Surveillance Platform",
    shortTitle: "Drone Hawk X",
    classification: "Autonomous Edge AI & Perimeter Defense Architecture",
    classificationIcon: "🛡️",
    classificationClass: "badge-defense",
    category: "Perimeter Defense & Computer Vision",
    summary: "Offline airspace security tool built to detect unauthorized low-altitude drones in real time. Designed for sensitive perimeters where conventional radar misses small multi-rotors and cloud video APIs cannot be trusted or reached.",
    image: "images/drone-hawk-x-black.png?v=4.0",
    tags: ["Perimeter Defense", "Edge Vision", "Air-Gapped", "FastAPI", "React 19", "PyTorch"],
    highlights: [
      "Low-Altitude Threat Detection: Spots incoming drones and FPV quadcopters in live optical feeds while filtering out birds and background aircraft.",
      "Air-Gapped On-Premise Execution: Runs locally with zero internet dependency, external API keys, or cloud video uploads.",
      "Anti-Spoofing Screen Defense: Rejects attempts to trick perimeter cameras using drone footage replayed on phones or monitors.",
      "Local Incident Logging: Records detection alerts and timestamps locally for offline audit and operator review."
    ],
    problemStatement: "Securing airspaces against unauthorized commercial drone incursions requires instant, reliable detection. Traditional radar systems struggle with low-altitude micro-drones, while cloud-based computer vision APIs introduce high latency, require constant internet connectivity that fails in field environments, and introduce critical data privacy risks in secured facilities.",
    solution: "Architected a zero-cloud, 100% offline perimeter defense system. Video streams from optical cameras are ingested locally and processed through a drone-specialized neural network running directly on local hardware. A high-throughput FastAPI backend processes live frames (with a 6-second sensor stabilization warmup on camera start) and serves a minimal pure-black single-process operator UI on Port 8000 alongside a full React 19 HUD on Port 5173.",
    systemDesignSpecs: [
      "Hardware Latency: 14.8 ms (~67.5 FPS) CUDA inference on NVIDIA GTX 1650; 42.1 ms CPU fallback on Intel i7.",
      "Benchmark Validation: 100% precision across 16-sample evaluation benchmark (8 multi-rotor/FPV drone targets, 8 environmental and aviation distractors).",
      "Presentation Attack Defense (PAD): Dual-head spatial bounding-box suppression algorithm detecting display bezels, refresh rate anomalies, and screen replays.",
      "Zero-Egress Data Architecture: Local SQLite/JSON incident telemetry with zero external network packets and zero remote API keys."
    ],
    gitLink: "https://github.com/purohitgorang/dronewatch-surveillance",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <!-- Background Card -->
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        
        <!-- Nodes -->
        <!-- 1. Video Input -->
        <rect x="20" y="70" width="125" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="82" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Optical Camera Feed</text>
        <text x="82" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Webcam / Snapshot</text>
        <text x="82" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">● Live Stream</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="145" y1="107" x2="190" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
        <text x="167" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Frames</text>

        <!-- 2. FastAPI Backend -->
        <rect x="195" y="60" width="150" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="270" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">FastAPI Server</text>
        <text x="270" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">Port 8000 /detect</text>
        <text x="270" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">In-Memory Buffer</text>
        <text x="270" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Zero Cloud Egress</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="345" y1="107" x2="390" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
        <text x="367" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">VRAM</text>

        <!-- 3. Local YOLOv8 Engine -->
        <rect x="395" y="60" width="160" height="95" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="475" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">YOLOv8 Aerial Vision</text>
        <text x="475" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#38BDF8">PyTorch CUDA / CPU</text>
        <text x="475" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">drone_yolov8n.pt</text>
        <text x="475" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">100% Offline</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="555" y1="107" x2="600" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr)"/>
        <text x="577" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">HUD Boxes</text>

        <!-- 4. UI Dashboard -->
        <rect x="605" y="70" width="140" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Operator Web UI</text>
        <text x="675" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">FastAPI :8000 / :5173</text>
        <text x="675" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#EF4444">Incident Ledger</text>
      </svg>
    `
  },

  // 4th: AuraAssess (Multimodal Telemetry & Self-Rehearsal Engine)
  {
    id: "02",
    slug: "auraassess",
    displayUrl: "auraassess",
    title: "AuraAssess — Multimodal Telemetry & Self-Rehearsal Engine",
    shortTitle: "AuraAssess",
    classification: "Multimodal Behavioral Telemetry & Applied ML Platform",
    classificationIcon: "🎙️",
    classificationClass: "badge-telemetry",
    category: "Communication Telemetry & DSP",
    summary: "Interactive rehearsal sandbox designed to help technical candidates and presenters overcome speech anxiety. Provides real-time visual feedback on pacing, vocal composure, and posture dynamics in a private, non-judgmental environment.",
    image: "images/auraassess.png",
    tags: ["Candidate Rehearsal", "Speech Pacing", "Audio DSP", "FastAPI", "WebSockets", "Private Sandbox"],
    highlights: [
      "Objective Presentation Rehearsal: Helps speakers detect speech rushing, voice modulation issues, and nervous posture habits before interviews and keynotes.",
      "Private In-Memory Processing: Protects sensitive rehearsals by analyzing audio and motion telemetry purely in temporary memory with zero disk recording.",
      "Individualized Baseline Calibration: Adapts to each speaker's natural pacing during a brief warm-up rather than judging against rigid stereotypes.",
      "Real-Time Composure Dashboard: Translates speech signals and motion dynamics into clear, actionable pacing feedback during practice."
    ],
    problemStatement: "Preparing for high-stakes interviews, executive pitches, and technical presentations is often hampered by blind spots in speaking pace, voice inflection, and nervous body language. Practicing in front of peers or mock interviewers can trigger performance anxiety, while existing automated tools often attempt to 'score' candidates unfairly or store sensitive user recordings on external servers.",
    solution: "Built a self-contained, client-calibrated rehearsal sandbox that analyzes speech prosody and body language dynamics in real-time. Instead of evaluating or ranking individuals, the engine computes individualized statistical deviations against a 15-second opening baseline, streaming real-time pacing feedback and session trend graphs over WebSockets with zero persistent media storage.",
    systemDesignSpecs: [
      "Multimodal Sensor Ingestion: 30 FPS client-side feature streaming capturing 468 facial landmark coordinates, 33 skeletal posture keypoints, and live acoustic audio frames.",
      "Audio DSP & Prosody Pipeline: Extracts rolling fundamental frequency (f0), jitter, shimmer, and vocal energy to track vocal stability and speech tempo.",
      "Fairness & Personal Calibration: Normalizes metrics against an individualized 15-second rolling Z-score baseline, preventing demographic or neurodivergent evaluation bias.",
      "Ephemeral Stream Architecture: Full-duplex WebSocket connection streaming live telemetry packets; raw audio and visual buffers are purged immediately upon processing."
    ],
    gitLink: "https://github.com/purohitgorang/auraassess-multimodal-ai",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr3" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        
        <!-- 1. Sensor Input -->
        <rect x="20" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="85" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Webcam &amp; Mic</text>
        <text x="85" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">30 FPS Video + Audio</text>
        <text x="85" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Candidate Stream</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="150" y1="107" x2="195" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr3)"/>
        <text x="172" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">AV Stream</text>

        <!-- 2. Feature Extraction -->
        <rect x="200" y="60" width="150" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="275" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">MediaPipe Vision</text>
        <text x="275" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">468 FaceMesh Points</text>
        <text x="275" y="122" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">BlazePose Angles</text>
        <text x="275" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Prosody DSP</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="350" y1="107" x2="395" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr3)"/>
        <text x="372" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Features</text>

        <!-- 3. Z-Score ML Engine -->
        <rect x="400" y="60" width="160" height="95" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="480" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">Behavior Classifier</text>
        <text x="480" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#38BDF8">15s Baseline Z-Score</text>
        <text x="480" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">4 Behavioral States</text>
        <text x="480" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">Fairness Normalized</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="560" y1="107" x2="605" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr3)"/>
        <text x="582" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">WS Telemetry</text>

        <!-- 4. Interactive Dashboard -->
        <rect x="610" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">WebSocket GUI</text>
        <text x="675" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Port 8080 Live</text>
        <text x="675" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Composure Telemetry</text>
      </svg>
    `
  },

  // 5th: HyTrace (Verified Green Hydrogen Credit Tokenization Platform)
  {
    id: "03",
    slug: "hytrace",
    displayUrl: "hytrace",
    title: "HyTrace — Verified Green Hydrogen Credit Tokenization Platform",
    shortTitle: "HyTrace",
    classification: "CleanTech Provenance & Automated Audit Infrastructure",
    classificationIcon: "🌱",
    classificationClass: "badge-cleantech",
    category: "CleanTech & Provenance Systems",
    summary: "CleanTech provenance platform tackling corporate greenwashing in the clean energy sector. Verifies green hydrogen production directly from power plant telemetry and permanently retires offset credits to prevent fraudulent double-counting.",
    image: "images/hytrace.png",
    tags: ["CleanTech", "Provenance", "Plant Telemetry", "Next.js 15", "Solidity ERC-721", "Audit Automation"],
    highlights: [
      "Eliminates Carbon Credit Fraud: Solves certificate double-counting by permanently burning offset tokens on-chain upon enterprise redemption, guaranteeing an immutable audit trail.",
      "Direct Plant Telemetry Validation: Bridges physical-to-digital trust by verifying that claimed hydrogen production directly matches actual clean power generation (solar/wind MWh).",
      "Automated Compliance Auditing: Replaces weeks of manual paper certification with automated verification flows that cross-check renewable grid certificates and environmental regulations.",
      "Peer-to-Peer Enterprise Trading: Allows certified green hydrogen producers to trade directly with industrial energy consumers, eliminating opaque broker fees and markups."
    ],
    problemStatement: "Green hydrogen trading markets suffer from certificate double-counting, lack of producer origin verification, and slow manual auditing of power plant telemetry logs, opening the door to corporate greenwashing and invalid environmental claims.",
    solution: "Architected a decentralized provenance and trading platform pairing verifiable ERC-721 credit tokens with automated plant telemetry audit flows. The system validates energy input against hydrogen output, automatically cross-checks regulatory compliance, and ensures tokens are permanently retired upon redemption so they can never be resold.",
    systemDesignSpecs: [
      "Smart Contract Lifecycle: ERC-721 token interface with verifiable provenance metadata and a permanent non-reversible retireCredit() burn function.",
      "Oracle Telemetry Validation: Ingests signed Modbus/MQTT power plant telemetry to validate physical energy conversion (MWh input vs. kg H2 produced).",
      "Automated Audit Engine: Automated compliance verification flows parsing renewable energy certificates and grid origin documents.",
      "Decoupled Web3 Architecture: Client-side wallet state management decoupled from Next.js 15 App Router server-side execution to avoid hydration collisions."
    ],
    gitLink: "https://github.com/purohitgorang/hytrace-marketplace",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr4" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
        
        <!-- 1. Producer Telemetry -->
        <rect x="20" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="85" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Clean Power Logs</text>
        <text x="85" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Solar / Wind MWh</text>
        <text x="85" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Producer Verification</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="150" y1="107" x2="195" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr4)"/>
        <text x="172" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Audit</text>

        <!-- 2. AI Compliance Flow -->
        <rect x="200" y="60" width="150" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="275" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Google Genkit AI</text>
        <text x="275" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">Telemetry Parsing</text>
        <text x="275" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">Provenance Validation</text>
        <text x="275" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Audit Passed</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="350" y1="107" x2="395" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr4)"/>
        <text x="372" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Mint</text>

        <!-- 3. Smart Contract -->
        <rect x="400" y="60" width="160" height="95" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="480" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">Solidity ERC-721</text>
        <text x="480" y="106" font-family="monospace" font-size="9" text-anchor="middle" fill="#38BDF8">GHC Token Contract</text>
        <text x="480" y="122" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">retireCredit() Burn</text>
        <text x="480" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">No Double Count</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="560" y1="107" x2="605" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr4)"/>
        <text x="582" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Trade</text>

        <!-- 4. Marketplace UI -->
        <rect x="610" y="70" width="130" height="75" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="98" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Next.js 15 P2P</text>
        <text x="675" y="115" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Port 9002 Trading</text>
        <text x="675" y="130" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Zero Broker Markup</text>
      </svg>
    `
  }
];

const UNDER_DEVELOPMENT_PROJECTS = [
  {
    id: "06",
    slug: "edith",
    displayUrl: "edith-security",
    title: "EDITH — Autonomous Cloud Posture & Cybersecurity Auditor",
    shortTitle: "EDITH",
    inDevelopment: true,
    classification: "Under Development — Cybersecurity & Cloud Posture Platform",
    classificationIcon: "🛡️",
    classificationClass: "badge-wip",
    category: "Cloud Security & Infrastructure Auditing",
    summary: "Autonomous multi-domain security auditing platform built to eliminate DevSecOps tool sprawl. Scans cloud configurations, exposed secrets, live web perimeters, and container definitions through one unified web dashboard and CLI.",
    image: "images/edith-console-black.png?v=4.1",
    tags: ["Cybersecurity", "Python", "FastAPI", "AWS / Boto3", "Docker Hardening", "In Progress"],
    highlights: [
      "Unified Multi-Domain Scanner: Consolidates cloud posture, web perimeter headers, codebase secrets, and container hardening checks into one local platform.",
      "Cloud & Container Hygiene: Flags public S3 buckets, missing IAM root MFA, open security-group ingress, root Dockerfile users, and mounted Docker sockets.",
      "Web Perimeter & Secret Detection: Checks live endpoints for missing CSP, HSTS, and TLS posture while scanning repositories for exposed API keys and database URIs.",
      "Executive & Pipeline Reporting: Outputs self-contained HTML security posture reports alongside structured JSON artifacts for automated CI/CD checks."
    ],
    problemStatement: "Security teams and developers typically rely on separate, fragmented tools for AWS posture audits, HTTP security header checks, repository secret scanning, and Dockerfile hardening—creating blind spots across infrastructure and slowing down remediation.",
    solution: "Engineering EDITH (built on the AegisAudit core engine) as an asynchronous Python security platform with both a FastAPI web dashboard and a standalone CLI. Modular domain plugins feed findings into a weighted posture-scoring engine that produces deterministic severity ratings and self-contained HTML/JSON executive reports.",
    systemDesignSpecs: [
      "4-Domain Async AuditEngine: Runs Cloud Posture (S3, IAM, Security Groups via boto3), Web Perimeter (CSP, HSTS, X-Frame-Options, SSL via httpx), Secret Exposure Regex, and Dockerfile hardening checks.",
      "Weighted 0–100 Posture Scoring: Applies deterministic severity deductions (Critical: -20 pts, High: -10 pts, Medium: -4 pts, Low: -1 pt) mapped to remediation SLA tiers.",
      "Dual Execution Surfaces: FastAPI web dashboard UI (Port 8013) plus standalone CLI supporting live URL targets, local repo paths, and AWS config dumps.",
      "Reporting & Verification: Exports executive HTML and machine-readable JSON audit reports, backed by pytest unit coverage across cloud, secret, web, and scoring modules."
    ],
    gitLink: "https://github.com/purohitgorang/edith-security",
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr6" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- 1. Targets -->
        <rect x="20" y="60" width="145" height="95" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="92" y="88" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Audit Targets</text>
        <text x="92" y="106" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#64748B">AWS IAM / S3 / SG</text>
        <text x="92" y="121" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#64748B">Web URL &amp; SSL</text>
        <text x="92" y="136" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#64748B">Repo &amp; Dockerfile</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="165" y1="107" x2="205" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr6)"/>
        <text x="185" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Scan</text>

        <!-- 2. AuditEngine -->
        <rect x="210" y="55" width="165" height="105" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="292" y="83" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">EDITH AuditEngine</text>
        <text x="292" y="101" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#38BDF8">4 Async Plugins</text>
        <text x="292" y="117" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">boto3 + httpx + Regex</text>
        <text x="292" y="135" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#F59E0B">In Active Development</text>

        <!-- Arrow 2 -> 3 -->
        <line x1="375" y1="107" x2="415" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr6)"/>
        <text x="395" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Score</text>

        <!-- 3. Scorer -->
        <rect x="420" y="65" width="145" height="85" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="492" y="92" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Posture Scorer</text>
        <text x="492" y="110" font-family="monospace" font-size="9" text-anchor="middle" fill="#0284C7">0–100 Normalizer</text>
        <text x="492" y="126" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">Crit -20 / High -10</text>
        <text x="492" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">Grade A+ to F</text>

        <!-- Arrow 3 -> 4 -->
        <line x1="565" y1="107" x2="605" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr6)"/>
        <text x="585" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Output</text>

        <!-- 4. UI & Reports -->
        <rect x="610" y="65" width="130" height="85" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="92" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">FastAPI + CLI</text>
        <text x="675" y="110" font-family="monospace" font-size="9" text-anchor="middle" fill="#64748B">Port 8013 UI</text>
        <text x="675" y="126" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">HTML Exec Report</text>
        <text x="675" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">CI/CD JSON Export</text>
      </svg>
    `
  },
  {
    id: "07",
    slug: "vivo-jarvis",
    displayUrl: "vivo-s1-jarvis",
    title: "JARVIS — Personal Offline AI Running on a Spare Phone (Vivo S1)",
    shortTitle: "Vivo S1 JARVIS",
    inDevelopment: true,
    classification: "Under Development — Offline Phone AI & Helper",
    classificationIcon: "📱",
    classificationClass: "badge-wip",
    category: "Edge AI & Personal Automation",
    summary: "Turned an old spare smartphone (Vivo S1) into a private, 100% offline AI assistant. Chat with it from your laptop over Wi-Fi or USB, ask it to run small tasks, or scan logs and scripts without sending data to the internet.",
    image: "images/vivo-jarvis-ui.png?v=2.0",
    tags: ["Offline AI", "Spare Phone Server", "Termux", "Qwen 2.5", "Python", "In Progress"],
    highlights: [
      "100% Offline & Private: Runs completely on the spare phone—no internet needed, no API cost, and private files stay on your own device.",
      "Tuned for Phone Hardware: Tested different speed settings so small Qwen models run smoothly on 6 GB RAM (~6 to 13 tokens per second).",
      "Simple Control Panel: A browser page lets you turn the AI on or off to save battery, switch models, and watch live phone memory and storage.",
      "Log Checker & Phone Helper: Can save notes, check free space, run small Python checks, or scan logs and scripts for errors and risky lines."
    ],
    problemStatement: "Online AI tools require internet access and send your private notes, logs, or scripts to outside servers. Meanwhile, old smartphones sitting unused in drawers already have plenty of power to run helpful local tools at home.",
    solution: "Built a lightweight AI setup inside Termux on a standard (non-rooted) Vivo S1 phone. It runs local Qwen AI models with llama.cpp, adds a friendly web dashboard so you can turn it on/off or pick roles easily, and combines simple Python pattern checks with AI summaries so small models don't guess wrong numbers.",
    systemDesignSpecs: [
      "Tuned Speed Settings: Uses 6 CPU cores for writing answers and 8 cores for reading prompts, keeping small Qwen 0.5B and 1.5B models responsive without slowing down.",
      "Easy Control Page (dashboard.py): Runs on port 8081 so you can open it on your laptop, switch between Fast Chat or Cybersecurity Tutor roles, and power off the heavy model when idle.",
      "Safe Phone Tools (agent.py): Lets the AI check free RAM/disk, save notes, and read or write files—safely locked inside one dedicated workspace folder.",
      "Auto Log & Script Checker (analyzer.py): Uses Python first to pull out exact IPs, ports, and error lines, then asks Qwen to write a clear summary (and watches an inbox folder automatically)."
    ],
    diagramSvg: `
      <svg viewBox="0 0 760 220" width="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr7" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
          </marker>
        </defs>
        <rect width="760" height="220" rx="6" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <rect x="20" y="65" width="140" height="85" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="90" y="92" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Laptop Browser</text>
        <text x="90" y="110" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#64748B">USB or Home Wi-Fi</text>
        <text x="90" y="126" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">No Internet Needed</text>
        <text x="90" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">100% Private</text>

        <line x1="160" y1="107" x2="195" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr7)"/>
        <text x="177" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Open</text>

        <rect x="200" y="55" width="160" height="105" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="280" y="83" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Control Page (:8081)</text>
        <text x="280" y="101" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#0284C7">Turn On/Off &amp; Roles</text>
        <text x="280" y="117" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">RAM &amp; Storage Bars</text>
        <text x="280" y="135" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#D97706">Under Development</text>

        <line x1="360" y1="107" x2="395" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr7)"/>
        <text x="377" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Ask</text>

        <rect x="400" y="55" width="170" height="105" rx="4" fill="#0F172A" stroke="#000000" stroke-width="2"/>
        <text x="485" y="83" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#F8FAFC">Local AI Engine</text>
        <text x="485" y="101" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#38BDF8">Qwen 2.5 (0.5B / 1.5B)</text>
        <text x="485" y="117" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#94A3B8">Compiled on Phone</text>
        <text x="485" y="135" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#10B981">Runs on 6 GB RAM</text>

        <line x1="570" y1="107" x2="605" y2="107" stroke="#000" stroke-width="2" marker-end="url(#arr7)"/>
        <text x="587" y="100" font-family="monospace" font-size="8" text-anchor="middle" fill="#64748B">Run</text>

        <rect x="610" y="65" width="130" height="85" rx="4" fill="#FFFFFF" stroke="#000000" stroke-width="2"/>
        <text x="675" y="92" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" fill="#000">Tools &amp; Auto-Checks</text>
        <text x="675" y="110" font-family="monospace" font-size="8.5" text-anchor="middle" fill="#64748B">Notes, Files, Python</text>
        <text x="675" y="126" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#64748B">Exact IP/Port Scan</text>
        <text x="675" y="140" font-family="sans-serif" font-size="8" text-anchor="middle" fill="#22C55E">Saves .report.md</text>
      </svg>
    `
  }
];
