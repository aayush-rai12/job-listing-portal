import { PDFParse } from "pdf-parse";

// Common technical skills to match against resume text
const KNOWN_SKILLS = [
  // Programming Languages
  "JavaScript", "TypeScript", "Python", "Java", "C#", "C++", "C",
  "Go", "Rust", "Ruby", "PHP", "Swift", "Kotlin", "Scala", "R",
  "Dart", "Perl", "MATLAB", "Shell", "Bash", "PowerShell",

  // Frontend
  "React", "Angular", "Vue", "Next.js", "Nuxt", "Svelte", "HTML", "CSS",
  "Tailwind CSS", "Bootstrap", "SASS", "LESS", "jQuery", "Redux",
  "Webpack", "Vite", "Gatsby",

  // Backend
  "Node.js", "Express", "NestJS", "Django", "Flask", "FastAPI",
  "Spring Boot", "ASP.NET", "Ruby on Rails", "Laravel",

  // Databases
  "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite",
  "Oracle", "Cassandra", "DynamoDB", "Firebase", "Supabase",

  // Cloud & DevOps
  "AWS", "Azure", "GCP", "Docker", "Kubernetes", "Terraform",
  "Jenkins", "CI/CD", "GitHub Actions", "GitLab CI", "Ansible",
  "Nginx", "Apache", "Linux",

  // Data & ML
  "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch",
  "Pandas", "NumPy", "Scikit-learn", "NLP", "Computer Vision",
  "Data Analysis", "Data Science", "Power BI", "Tableau",

  // Tools & Others
  "Git", "GitHub", "REST API", "GraphQL", "gRPC",
  "Agile", "Scrum", "Jira", "Figma", "Adobe XD",
  "Microservices", "System Design", "Data Structures", "Algorithms",
];

/**
 * Extract skills from text by matching against known skill keywords.
 * Uses case-insensitive word-boundary matching to avoid partial matches.
 */
function extractSkills(text: string): string[] {
  const normalizedText = text.toLowerCase();
  const matched: string[] = [];

  for (const skill of KNOWN_SKILLS) {
    // Build a regex with word boundaries for accurate matching
    // Escape special regex chars in skill names (e.g. "C++", "C#", "Next.js")
    const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escaped}\\b`, "i");
    if (regex.test(normalizedText)) {
      matched.push(skill);
    }
  }

  return matched;
}

/**
 * Server-side function to parse a PDF resume and extract text + skills.
 */
export async function processResume(file: File): Promise<{ text: string; skills: string[]; totalPages: number; }> {
  // Convert File to Uint8Array for pdf-parse
  const arrayBuffer = await file.arrayBuffer();
  const data = new Uint8Array(arrayBuffer);

  // Parse the PDF using pdf-parse v2
  const parser = new PDFParse({ data });
  const textResult = await parser.getText();

  const text = textResult.text.trim();
  const skills = extractSkills(text);

  // Clean up
  await parser.destroy();

  return {
    text,
    skills,
    totalPages: textResult.total,
  };
}
