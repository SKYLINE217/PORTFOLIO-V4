export const projects = [
  {
    id: 'winvolauto',
    title: 'WinVolAuto',
    subtitle: 'Automated Windows Memory Forensics',
    description: 'An automated memory forensics framework that streamlines the extraction and analysis of volatile data from Windows memory dumps using Volatility 3. Features automated plugin orchestration, structured JSON output, and integrated YARA scanning for rapid incident triage.',
    stack: ['Python', 'Volatility 3', 'YARA', 'Memory Forensics'],
    link: 'https://github.com/SKYLINE217',
    featured: true,
  },
  {
    id: 'ctf-decoder',
    title: 'CTF Decoder',
    subtitle: 'Adaptive Multi-Layer Decoding Engine',
    description: 'An intelligent CTF challenge solver with adaptive heuristic detection for Bzip2, Zlib, Gzip, XOR, URL, Octal, and Base-encoded payloads. Uses chain-based automated decoding to peel through multiple layers of obfuscation in CTF challenges.',
    stack: ['Python', 'Flask', 'Heuristics', 'Compression'],
    link: 'https://github.com/SKYLINE217',
    featured: true,
  },
  {
    id: 'fraud-detection',
    title: 'Fraud Detection System',
    subtitle: 'ML-Powered Financial Anomaly Detection',
    description: 'A machine learning pipeline for real-time detection of fraudulent financial transactions. Implements ensemble models (Random Forest, XGBoost) with SMOTE oversampling for class imbalance, achieving 98.7% precision on the IEEE-CIS dataset.',
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'Pandas'],
    link: 'https://github.com/SKYLINE217',
    featured: true,
  },
  {
    id: 'blockchain-creds',
    title: 'Blockchain Credentials',
    subtitle: 'Decentralized Credential Verification',
    description: 'A blockchain-based credential verification system using Ethereum smart contracts (Solidity) for tamper-proof academic and professional credential storage. Integrates IPFS for decentralized document storage with a React frontend.',
    stack: ['Solidity', 'Ethereum', 'React', 'IPFS', 'Web3.js'],
    link: 'https://github.com/SKYLINE217',
    featured: true,
  },
]

export const experience = [
  {
    id: 'edureka',
    role: 'Cybersecurity Intern',
    company: 'Edureka',
    period: 'Jan 2024 — Apr 2024',
    description: 'Conducted vulnerability assessments and penetration testing on web applications using Burp Suite, Nmap, and Metasploit. Developed automated security scanning scripts and contributed to incident response procedures.',
    highlights: [
      'Performed OWASP Top 10 vulnerability assessments on client applications',
      'Automated reconnaissance and scanning workflows using Python and Bash',
      'Participated in incident response tabletop exercises',
      'Documented security findings and remediation recommendations',
    ],
  },
]

export const certifications = [
  {
    id: 'gcp',
    title: 'Google Cloud Cybersecurity Certificate',
    issuer: 'Google Cloud',
    date: '2024',
    icon: '🛡️',
  },
  {
    id: 'edureka-cert',
    title: 'Cybersecurity Certification',
    issuer: 'Edureka',
    date: '2024',
    icon: '🔐',
  },
  {
    id: 'cisco',
    title: 'Networking Essentials',
    issuer: 'Cisco Networking Academy',
    date: '2023',
    icon: '🌐',
  },
]

export const skills = {
  'Security': ['Penetration Testing', 'Malware Analysis', 'Memory Forensics', 'YARA Rules', 'OSINT', 'Incident Response'],
  'Tools': ['Volatility 3', 'Burp Suite', 'Metasploit', 'Nmap', 'Wireshark', 'Ghidra'],
  'Languages': ['Python', 'C', 'JavaScript', 'Bash', 'Solidity', 'SQL'],
  'Platforms': ['Linux', 'Windows', 'Docker', 'AWS', 'Vercel', 'Git'],
}

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/SKYLINE217',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/sumit-khadanga',
    icon: 'linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:sumit.khadanga22@st.niituniversity.in',
    icon: 'email',
  },
]
