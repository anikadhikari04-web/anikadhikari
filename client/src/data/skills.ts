export type SkillGroup = "all" | "web" | "creative" | "community" | "growth";

export interface SkillCategoryData {
  id: string;
  title: string;
  subtitle: string;
  group: Exclude<SkillGroup, "all">;
  items: string[];
}

export const SKILL_GROUPS: { id: SkillGroup; label: string }[] = [
  { id: "all", label: "All Skills" },
  { id: "web", label: "Web & AI" },
  { id: "creative", label: "Video & Design" },
  { id: "community", label: "Communities" },
  { id: "growth", label: "Growth & Core" },
];

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id: "frontend-web",
    title: "Frontend Web Development",
    subtitle: "Core Development",
    group: "web",
    items: [
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Landing Page Development",
      "Portfolio Website Development",
      "Business Website Development",
      "UI Layout Design",
      "Website Deployment",
      "Vercel Hosting",
    ],
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    subtitle: "AI Tools",
    group: "web",
    items: [
      "AI Prompt Engineering",
      "AI-Assisted Content Creation",
      "AI-Assisted Web Development",
      "AI-Assisted Design Workflow",
      "AI Research & Productivity Tools",
    ],
  },
  {
    id: "video-editing",
    title: "Video Editing",
    subtitle: "Creative Skills",
    group: "creative",
    items: [
      "Gaming Video Editing",
      "Vlog Editing",
      "Trading Content Editing",
      "Short-form Content Editing",
      "Content Structuring",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    subtitle: "Creative Skills",
    group: "creative",
    items: [
      "Thumbnail Design",
      "Social Media Graphics",
      "Banner Design",
      "Promotional Creatives",
    ],
  },
  {
    id: "minecraft-server",
    title: "Minecraft Server",
    subtitle: "Community Management",
    group: "community",
    items: [
      "Minecraft Server Setup",
      "Minecraft Server Configuration",
      "Minecraft Server Review & Testing",
      "Community Management",
    ],
  },
  {
    id: "discord-community",
    title: "Discord Community",
    subtitle: "Community Management",
    group: "community",
    items: [
      "Discord Server Setup",
      "Discord Server Configuration",
      "Community Moderation",
      "Role & Permission Management",
    ],
  },
  {
    id: "marketing-business",
    title: "Marketing & Business",
    subtitle: "Digital Marketing",
    group: "growth",
    items: [
      "Social Media Management",
      "Content Strategy",
      "Personal Branding",
      "Client Communication",
      "Freelance Outreach",
    ],
  },
  {
    id: "technical-tools",
    title: "Technical Tools",
    subtitle: "Development Tools",
    group: "web",
    items: [
      "GitHub",
      "Vercel",
      "AI Development Platforms",
      "Website Builders",
      "Browser Developer Tools",
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    subtitle: "Professional Skills",
    group: "growth",
    items: [
      "Self-Learning",
      "Problem Solving",
      "Research",
      "Communication",
      "Client Handling",
      "Adaptability",
    ],
  },
  {
    id: "emerging-skills",
    title: "Emerging Skills",
    subtitle: "Still Growing",
    group: "growth",
    items: [
      "React",
      "Spring Boot",
      "Trading Platform Analysis",
      "UI/UX Design",
      "Full-Stack Development",
      "SEO",
      "Copywriting",
    ],
  },
];
