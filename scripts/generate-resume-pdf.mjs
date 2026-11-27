import { writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const lines = [
  ['F24', 22, 'DHARSHAN S'],
  ['F16', 13, 'AI & Data Science Student  |  Full-Stack Developer'],
  ['F11', 10, 'KPR College of Arts Science and Research  |  Coimbatore, Tamil Nadu, India'],
  ['F11', 10, 'Email: dharshansv0007@gmail.com   |   GitHub: github.com/Dharshan-05'],
  ['F11', 10, 'LinkedIn: linkedin.com/in/dharshan-s-023560-/   |   HackerRank: dharshan2356'],
  ['F13', 12, 'EDUCATION'],
  ['F11', 10, 'Bachelor of Science in Artificial Intelligence & Data Science (2024-2027)'],
  ['F11', 10, 'KPR College of Arts Science and Research, Coimbatore, India'],
  ['F13', 12, 'CORE TECHNICAL STACK'],
  ['F11', 10, 'Languages: Java, Python, JavaScript, TypeScript, HTML5, CSS3'],
  ['F11', 10, 'Frontend: React, Next.js, Vite, Tailwind CSS'],
  ['F11', 10, 'Backend: FastAPI, Node.js, Express, Celery, RESTful APIs'],
  ['F11', 10, 'Databases: PostgreSQL, SQLite, Redis, MongoDB, Supabase'],
  ['F11', 10, 'AI & ML: XGBoost, SHAP / TreeSHAP, Scikit-learn, Pandas, NumPy, LLMs, RAG'],
  ['F11', 10, 'Tools & Testing: Git, GitHub, VS Code, Docker, Playwright, MCP'],
  ['F13', 12, 'KEY REPOSITORY PROJECTS (github.com/Dharshan-05)'],
  ['F11', 10, 'PayPilot-AI: Governed Autonomous Commerce with APIMatic & PayPal Sandbox'],
  ['F11', 10, 'AGENTPAY: AI-Native Autonomous Commerce with AgentGuard & Razorpay (Buildathon)'],
  ['F11', 10, 'FraudGuard XAI: Banking Fraud Detection with XGBoost & SHAP Local Interpretability'],
  ['F11', 10, 'TriMonarch ERP: Resilient Multi-Tenant ERP with Outbox Pattern & Holt-Winters AI'],
  ['F11', 10, 'DealFlow360: Intelligent Deal Governance Platform with 452 Automated Tests'],
  ['F11', 10, 'JANSETU: Multilingual Civic Digital Twin & Silent Need Detection Grid'],
  ['F13', 12, 'STATEMENT'],
  ['F11', 10, 'I BUILD. I EXPLORE. I ENGINEER.'],
];

let content = 'BT\n/F1 12 Tf\n72 720 Td\n15 TL\n';
for (const [font, size, text] of lines) {
  const escaped = text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  content += `/F${font} ${size} Tf\n(${escaped}) Tj\nT*\n`;
}
content += 'ET\n';

const objects = [];
objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
objects[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
objects[3] =
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F11 6 0 R /F13 7 0 R /F16 8 0 R /F24 10 0 R >> >> /Contents 4 0 R >>';
objects[4] = `<< /Length ${content.length} >>\nstream\n${content}endstream`;
objects[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
objects[6] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
objects[7] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';
objects[8] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
objects[10] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';

let pdf = '%PDF-1.4\n';
const offsets = [];
for (let i = 1; i < objects.length; i++) {
  if (!objects[i]) continue;
  offsets[i] = pdf.length;
  pdf += `${i} 0 obj\n${objects[i]}\nendobj\n`;
}
const xrefStart = pdf.length;
pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
for (let i = 1; i < objects.length; i++) {
  if (!objects[i]) {
    pdf += '0000000000 00000 f \n';
  } else {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
}
pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

writeFileSync('public/resume.pdf', pdf, 'latin1');
console.log(`Generated public/resume.pdf (${pdf.length} bytes)`);
