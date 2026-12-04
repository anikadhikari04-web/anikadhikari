export interface NavLinkItem {
  href: string;
  label: string;
  doorId?: DoorId;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  tags: string[];
}

export interface RoleFlipCard {
  index: string;
  title: string;
  doorId: DoorId;
}

export type DoorId = "web" | "editing" | "thumbnail" | "colabs";

export interface DoorSpec {
  id: DoorId;
  plateTitle: string;
  heading: string;
  subtitle: string;
  intro: string;
  colorHex: string;
  route: string;
  bullets: string[];
}

export interface StoryMilestone {
  year: string;
  period: string;
  index: string;
  role: string;
  company: string;
  bullets: string[];
}

export const SITE = {
  brand: "Glistic Works",
  owner: "Anik Adhikari",
  shortName: "Anik",
  availability: "Independent Freelancer",
  bottomLeftStatus: "AVAILABLE FOR WORK",
  bottomCenterStatus: "REMOTE-FIRST, WORLDWIDE",
  bottomRightStatus: "SCROLL TO EXPLORE",
  heroLead:
    "Professional Video Editor, Thumbnail Designer & Website Builder. I transform ideas into stunning digital reality.",
  location: "West Bengal, India",
  email: "glisticgamerofficial@gmail.com",
  phone: "+91 9434190516",
  phoneHref: "tel:+919434190516",
  whatsappNumber: "919434190516",
  whatsappUrl: "https://wa.me/919434190516",
  discordUrl: "https://discord.com/users/1237266648491233280",
  youtubeUrl: "https://www.youtube.com/@GlisticGamer",
  youtubeAboutEmbed: "https://www.youtube.com/embed/GzhQgFYSjmU",
  googleDriveMoreUrl:
    "https://drive.google.com/drive/folders/1bShXUBgyjYSSlbMs6ZlZcXMaRKUgKY4k?usp=sharing",
  serververseTeamUrl: "https://www.serververse.com/team",
  logoPath: "/logo.png",
  resumePath: "/resume/resume.jpg",
  colabsAssets: {
    webpageScreenshot: "/animation-assets/serververse-team.png",
    portraitCircle: "/animation-assets/portrait-circle.png",
    lightningEmblem: "/animation-assets/lightning-emblem.png",
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return SITE.whatsappUrl;
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export interface SkillNavOption {
  href: string;
  label: string;
  subtitle: string;
  doorId?: DoorId;
  colorHex: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { href: "/", label: "Home" },
  { href: "/colabs", label: "Colabs", doorId: "colabs" },
  { href: "/about", label: "My story" },
  { href: "/contact", label: "Contact" },
];

export const SKILLS_DROPDOWN_ITEMS: SkillNavOption[] = [
  {
    href: "/web-development",
    label: "Web Development",
    subtitle: "React, Tailwind, Vercel & UI",
    doorId: "web",
    colorHex: "#3b6ea5",
  },
  {
    href: "/video-editing",
    label: "Video Editing",
    subtitle: "Premiere Pro, After Effects, SFX",
    doorId: "editing",
    colorHex: "#515a66",
  },
  {
    href: "/thumbnail-design",
    label: "Graphic & Thumbnails",
    subtitle: "Photoshop, Blender, High-CTR",
    doorId: "thumbnail",
    colorHex: "#7ea67d",
  },
  {
    href: "/colabs",
    label: "Colabs & Servers",
    subtitle: "Minecraft, Discord & Serververse",
    doorId: "colabs",
    colorHex: "#d67736",
  },
  {
    href: "/portfolio",
    label: "All Skills & Portfolio",
    subtitle: "Complete work & skill archive",
    colorHex: "#d4af37",
  },
];

export const HERO_ROLES: RoleFlipCard[] = [
  { index: "01 / 04", title: "Video Editor", doorId: "editing" },
  { index: "02 / 04", title: "Thumbnail Designer", doorId: "thumbnail" },
  { index: "03 / 04", title: "Website Builder", doorId: "web" },
  { index: "04 / 04", title: "Server Developer", doorId: "colabs" },
];

export const DOORS: DoorSpec[] = [
  {
    id: "web",
    plateTitle: "WEB\nDEVELOPER",
    heading: "Web Development",
    subtitle: "MODERN INTERFACES, FAST CODE",
    intro:
      "Responsive websites, landing pages, and interactive portfolios designed and deployed with clean frontend craft.",
    colorHex: "#3b6ea5",
    route: "/web-development",
    bullets: [
      "Portfolio & business websites",
      "HTML5, CSS3, React & Tailwind CSS",
      "UI layout design & responsive architecture",
      "AI-assisted development workflows",
      "Vercel hosting & production deployment",
    ],
  },
  {
    id: "editing",
    plateTitle: "VIDEO\nEDITOR",
    heading: "Video Editing",
    subtitle: "RETENTION FIRST, FRAME BY FRAME",
    intro:
      "Transforming raw footage into engaging stories for YouTube creators, gamers, trading channels, and brands.",
    colorHex: "#515a66",
    route: "/video-editing",
    bullets: [
      "Precise cutting, pacing & viewer retention",
      "Gaming, vlog & trading video editing",
      "Short-form vertical (9:16) & landscape (16:9)",
      "Motion graphics, VFX & transitions",
      "Sound design, SFX & color grading",
    ],
  },
  {
    id: "thumbnail",
    plateTitle: "GRAPHIC\nDESIGNER",
    heading: "Graphic Design",
    subtitle: "VISUAL HIERARCHY & HIGH CTR",
    intro:
      "Thumbnails and promotional creatives crafted in Photoshop and Blender to stop the scroll and earn the click.",
    colorHex: "#7ea67d",
    route: "/thumbnail-design",
    bullets: [
      "High-CTR YouTube thumbnail design",
      "Gaming, challenge & trading creatives",
      "Social media graphics & channel banners",
      "Visual hierarchy & color theory",
      "Promotional campaign assets",
    ],
  },
  {
    id: "colabs",
    plateTitle: "COLABS &\nSERVERS",
    heading: "Colabs & Communities",
    subtitle: "SERVERS, BRANDS & COLLABORATIONS",
    intro:
      "Collaborations with teams like Serververse, full Minecraft & Discord server setups, and creative brand partnerships.",
    colorHex: "#d67736",
    route: "/colabs",
    bullets: [
      "Serververse team collaboration showcase",
      "Minecraft server setup & configuration",
      "Discord community setup & moderation",
      "Role, permission & security structure",
      "Brand identity & creator outreach",
    ],
  },
];

export const STORY_TIMELINE: StoryMilestone[] = [
  {
    year: "2026",
    period: "NOW",
    index: "01 / 04",
    role: "Independent Freelancer",
    company: "Glistic Works — Remote-first",
    bullets: [
      "Building modern websites, high-retention video edits, and high-CTR thumbnails for creators and businesses.",
      "Working directly with clients worldwide from West Bengal, India with 24/7 support.",
    ],
  },
  {
    year: "2025",
    period: "2024 — 2025",
    index: "02 / 04",
    role: "Creative Technologist & Collaborator",
    company: "Serververse & Client Projects",
    bullets: [
      "Collaborated on Serververse team experiences while shipping Vercel web apps including Cha-a-Chumuk and iNomadic.",
      "Integrated AI prompt engineering and automation into fast design and frontend delivery workflows.",
    ],
  },
  {
    year: "2024",
    period: "2023 — 2024",
    index: "03 / 04",
    role: "Video Editor & Thumbnail Designer",
    company: "@GlisticGamer & Creator Clients",
    bullets: [
      "Edited gaming highlights, vlogs, trading breakdowns, and short-form reels in Premiere Pro and After Effects.",
      "Designed scroll-stopping thumbnails with Photoshop and Blender, crossing 50+ completed projects.",
    ],
  },
  {
    year: "2023",
    period: "2022 — 2023",
    index: "04 / 04",
    role: "Web & Community Builder",
    company: "Minecraft, Discord & Early Web",
    bullets: [
      "Configured Minecraft servers and structured Discord communities, roles, and moderation systems.",
      "Mastered HTML5, CSS3, responsive layout design, and self-taught digital media craft.",
    ],
  },
];

export const STATS: StatItem[] = [
  { value: "3+", label: "Years Experience" },
  { value: "50+", label: "Projects Completed" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "24/7", label: "Support" },
];

export const ABOUT_HIGHLIGHTS: string[] = [
  "Video Editing",
  "Thumbnail Designing",
  "Website Building",
  "AI Prompt Engineering",
  "Social Media Manager",
  "Minecraft and Discord Server Developer",
];

export const EXPERTISE_CARDS: ExpertiseItem[] = [
  {
    title: "Video Editing",
    description:
      "From gaming highlights to cinematic vlogs, I create engaging video content that retains viewers. Proficient in Premiere Pro and After Effects.",
    tags: ["Premiere Pro", "After Effects", "Sound Design", "Color Grading"],
  },
  {
    title: "Thumbnail Design",
    description:
      "I design thumbnails that stop the scroll. Understanding YouTube psychology and visual hierarchy to maximize Click-Through Rate.",
    tags: ["Photoshop", "Blender", "Visual Hierarchy", "Color Theory"],
  },
  {
    title: "Web Development",
    description:
      "Building modern, responsive websites that look great on any device. Focusing on performance, SEO, and user experience.",
    tags: ["React", "Tailwind CSS", "TypeScript", "Responsive Design"],
  },
];
