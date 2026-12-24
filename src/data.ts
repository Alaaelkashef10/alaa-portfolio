export interface Project {
  name: string;
  category: string;
  filters: string[];
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  live?: string;
  /** Screenshot path inside public/, e.g. './shots/cashflow.png' */
  image?: string;
}

export const profile = {
  name: 'Alaa Elkashef',
  title: 'Backend Developer (.NET)',
  location: 'Egypt',
  email: 'alaaelk943@gmail.com',
  linkedin: 'https://www.linkedin.com/in/alaa-elkashef/',
  github: 'https://github.com/Alaaelkashef10',
  tagline:
    'Computer Science student building secure RESTful APIs and full-stack systems with ASP.NET Core, Node.js, and PostgreSQL.',
};

// Paste your Formspree endpoint here (https://formspree.io/f/xxxxxxx).
// While empty, the form falls back to opening the mail app.
export const formEndpoint = 'https://formspree.io/f/xrpkovyp';

export const projects: Project[] = [
  {
    name: 'CashFlow Calendar',
    category: 'Full-Stack Web App · Live on Azure',
    filters: ['.NET', 'React'],
    description:
      'A full-stack app for irregular income that projects your balance day by day, warns you about negative days, and categorizes entries with AI that you can correct.',
    highlights: [
      'Projected day-by-day balance with negative-day warnings',
      'AI entry categorization with user correction, installable PWA',
    ],
    tech: ['.NET 10', 'PostgreSQL', 'React', 'TypeScript', 'Azure'],
    github: 'https://github.com/Alaaelkashef10/cashflow',
    live: 'https://cashflowweb4821.z1.web.core.windows.net/',
  },
  {
    name: 'Sakany',
    category: 'Team Project · Real Estate Rental Platform',
    filters: ['.NET'],
    description:
      'A multi-role property rental platform for Admin, Owner, and Tenant, built with a 5-person team, with an end-to-end rental request workflow.',
    highlights: [
      'Auto-generated lease contracts with QuestPDF, email dispatch with MailKit',
      'RBAC, messaging, reviews, wishlist, PBKDF2-SHA256 password hashing',
    ],
    tech: ['ASP.NET Core MVC', 'EF Core', 'SQL Server'],
    github: 'https://github.com/Alaaelkashef10/SakanyApp',
  },
  {
    name: 'EdTech API',
    category: 'Backend API · Deployed on Railway',
    filters: ['Node.js'],
    description:
      'A RESTful API for an online learning platform with instructor and student roles, courses, lessons, enrollment, and per-lesson progress tracking.',
    highlights: [
      'JWT authentication with role-based access control',
      'Course and lesson CRUD with enrollment and progress tracking',
    ],
    tech: ['Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/Alaaelkashef10/EdTech-api',
    live: 'https://edtech-api-production.up.railway.app',
  },
  {
    name: 'FPL MCP',
    category: 'MCP Server · Python',
    filters: ['Python'],
    description:
      'A read-only Model Context Protocol server exposing Fantasy Premier League data and manager tools to Claude via Composio.',
    highlights: [
      'Player, fixture, and manager tools over the official FPL API',
      'Containerized with Docker, Streamable HTTP transport',
    ],
    tech: ['Python', 'MCP', 'Docker'],
    github: 'https://github.com/Alaaelkashef10/fpl-mcp',
  },
];

export const skillGroups: { title: string; skills: string[] }[] = [
  {
    title: 'Backend & Databases',
    skills: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'EF Core',
      'Node.js',
      'Express',
      'PostgreSQL',
      'SQL Server',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Docker', 'Azure', 'Git', 'GitHub Actions', 'Postman', 'Python'],
  },
];

export const principles: { title: string; text: string }[] = [
  {
    title: 'Clean Architecture',
    text: 'Layered, maintainable code with clear separation of concerns.',
  },
  {
    title: 'Data Integrity',
    text: 'Database-level constraints and careful modeling, so data stays correct.',
  },
  {
    title: 'Team Collaboration',
    text: 'Comfortable building in agile teams with branches, reviews, and shared ownership.',
  },
  {
    title: 'Attention to Detail',
    text: 'Edge cases, validation, and error handling are part of the feature, not an afterthought.',
  },
];
