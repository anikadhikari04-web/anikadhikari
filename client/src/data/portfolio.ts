import img1 from "@assets/done_1771734894662.jpg";
import img2 from "@assets/fire_ball_(1)_1771734894663.jpg";
import img3 from "@assets/justt_reayy_1771734894663.jpg";
import img4 from "@assets/One_Block_3_1771734894673.jpg";
import img5 from "@assets/SHADOW_OF_THE_TOMB_RAIDER_1_1771734894674.jpg";
import img6 from "@assets/Snapshot_8_1771734894674.JPG";
import img7 from "@assets/squid_game_-_Copy_1771734894675.jpg";
import img8 from "@assets/tomb_raider_2_1771734894683.jpg";
import img12 from "@assets/portfolio-1.jpg";
import img13 from "@assets/portfolio-2.jpg";
import webGlisticWorksImg from "@/assets/web-glistic-works.png";
import webChaAChumukImg from "@/assets/web-cha-a-chumuk.png";
import webINomadicImg from "@/assets/web-inomadic.png";

export type ProjectCategory = "editing" | "thumbnail" | "web";

export interface PortfolioProject {
  id: number;
  image?: string;
  videoUrl?: string;
  title: string;
  subtitle?: string;
  description?: string;
  tags?: string[];
  category: ProjectCategory;
}

export interface LiveWebProject {
  id: string;
  label: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  url: string;
  previewImage: string;
}

export interface ExampleVideoItem {
  id: "portrait" | "landscape-1" | "landscape-2";
  src: string;
  aspect: "9/16" | "16/9";
  label: string;
  kicker: string;
  description: string;
  tags: string[];
}

export const LIVE_WEB_PROJECTS: LiveWebProject[] = [
  {
    id: "glistic-works",
    label: "Project 01",
    kicker: "CREATOR PORTFOLIO · GLISTIC WORKS",
    title: "Glistic Works",
    subtitle: "Personal creative studio & portfolio platform",
    description:
      "Dark-mode creative studio showcasing Video Editing, Thumbnail Designing, and Website Building with glowing violet accents, direct Hire Me CTA, and live WhatsApp & Discord channels.",
    tags: ["Portfolio UI", "Dark Mode", "WhatsApp & Discord"],
    url: "https://glisticworks.vercel.app/",
    previewImage: webGlisticWorksImg,
  },
  {
    id: "cha-a-chumuk",
    label: "Project 02",
    kicker: "FUSION CAFÉ · KHANAKUL, HOOGHLY",
    title: "Cha-a-Chumuk",
    subtitle: "Bilingual restaurant & café showcase",
    description:
      "Vibrant fusion café website for Khanakul, Hooghly featuring English/বাংলা language toggle, View Menu & Contact CTAs, 500+ Daily Guests stats, and an interactive menu marquee.",
    tags: ["Bilingual EN/BN", "Menu Showcase", "Vercel"],
    url: "https://cha-a-chumuk.vercel.app/",
    previewImage: webChaAChumukImg,
  },
  {
    id: "inomadic",
    label: "Project 03",
    kicker: "VISUAL STORYTELLING AGENCY · INTERACTIVE WEB",
    title: "iNomadic",
    subtitle: "Creative agency & brand film showcase",
    description:
      "Immersive emerald-accented agency site built around brand films, motion graphics, and interactive digital storytelling with dedicated Our Works, Submission, and Connect flows.",
    tags: ["Agency UI", "Motion Graphics", "Deployment"],
    url: "https://inomadic-2-eosin.vercel.app/",
    previewImage: webINomadicImg,
  },
];

export const EXAMPLE_VIDEOS: ExampleVideoItem[] = [
  {
    id: "portrait",
    src: "/videos/edit-portrait.mp4",
    aspect: "9/16",
    label: "Vertical Short-Form Edit (9:16)",
    kicker: "REELS & SHORTS · 9:16",
    description:
      "Fast-paced vertical storytelling engineered for immediate hook retention, punchy sound design, and dynamic kinetic framing.",
    tags: ["Premiere Pro", "After Effects", "Short-Form"],
  },
  {
    id: "landscape-1",
    src: "/videos/edit-landscape-1.mp4",
    aspect: "16/9",
    label: "Cinematic Landscape Edit 1 (16:9)",
    kicker: "YOUTUBE & GAMING · 16:9",
    description:
      "Tight rhythm cuts, atmospheric SFX layering, and custom visual accents that keep long-form audiences locked in.",
    tags: ["Pacing", "VFX", "Sound Design"],
  },
  {
    id: "landscape-2",
    src: "/videos/edit-landscape-2.mp4",
    aspect: "16/9",
    label: "Cinematic Landscape Edit 2 (16:9)",
    kicker: "STORYTELLING & COLOR · 16:9",
    description:
      "Balanced color grading, clean motion transitions, and structured narrative flow tailored for creator channels.",
    tags: ["Color Grading", "Motion Graphics", "Retention"],
  },
];

export const PORTFOLIO_ITEMS: PortfolioProject[] = [
  {
    id: 1,
    image: img1,
    title: "Mission Complete",
    subtitle: "High-impact action thumbnail",
    description: "Bold focal framing and dramatic contrast crafted for high click-through performance.",
    tags: ["Photoshop", "Lighting", "CTR"],
    category: "thumbnail",
  },
  {
    id: 2,
    image: img2,
    title: "Fireball Effect",
    subtitle: "VFX compositing & energy glow",
    description: "Custom particle and fireball compositing designed for gaming highlight moments.",
    tags: ["After Effects", "VFX", "Compositing"],
    category: "editing",
  },
  {
    id: 3,
    image: img3,
    title: "Just Ready",
    subtitle: "Creator spotlight artwork",
    description: "Clean subject cutout, rim light separation, and crisp visual hierarchy.",
    tags: ["Photoshop", "Color Theory", "Branding"],
    category: "thumbnail",
  },
  {
    id: 4,
    image: img4,
    title: "One Block Challenge",
    subtitle: "Minecraft series thumbnail",
    description: "Vibrant Minecraft environment composition engineered for instant feed recognition.",
    tags: ["Blender", "Photoshop", "Gaming"],
    category: "thumbnail",
  },
  {
    id: 5,
    image: img5,
    title: "Shadow of Tomb Raider",
    subtitle: "Story-driven gaming cover",
    description: "Atmospheric adventure grading and clean focal depth for walkthrough series.",
    tags: ["Photoshop", "Mood Grading"],
    category: "thumbnail",
  },
  {
    id: 6,
    image: img6,
    title: "Cinematic Snapshot",
    subtitle: "Frame-graded edit still",
    description: "Cinematic tone mapping and visual polish from post-production workflow.",
    tags: ["Color Grading", "Post-Production"],
    category: "editing",
  },
  {
    id: 7,
    image: img7,
    title: "Squid Game Special",
    subtitle: "High-stakes challenge thumbnail",
    description: "High-tension visual storytelling combining recognizable iconography with bold contrast.",
    tags: ["Photoshop", "Visual Hierarchy"],
    category: "thumbnail",
  },
  {
    id: 8,
    image: img8,
    title: "Tomb Raider Legacy",
    subtitle: "Action-adventure key art",
    description: "Dynamic composition balancing environment scale and character focus.",
    tags: ["Photoshop", "Key Art"],
    category: "thumbnail",
  },
  {
    id: 9,
    image: webGlisticWorksImg,
    title: "Glistic Works Studio",
    subtitle: "Creator portfolio interface",
    description:
      "High-contrast personal portfolio with glowing accent typography, service CTAs, and direct WhatsApp & Discord contact actions.",
    tags: ["Portfolio", "Frontend"],
    category: "web",
  },
  {
    id: 10,
    image: webChaAChumukImg,
    title: "Cha-a-Chumuk Café",
    subtitle: "Bilingual restaurant storefront",
    description:
      "Fusion café landing page for Khanakul featuring EN/বাংলা switcher, rating stats (500+ Daily Guests), and live menu ticker.",
    tags: ["Hospitality", "Bilingual UI"],
    category: "web",
  },
  {
    id: 11,
    image: webINomadicImg,
    title: "iNomadic Agency",
    subtitle: "Visual storytelling platform",
    description:
      "Neon-emerald creative agency interface tailored for brand films, motion graphics, project submissions, and client inquiries.",
    tags: ["Agency Web", "Responsive"],
    category: "web",
  },
  {
    id: 12,
    image: img12,
    title: "Trading Liquidity",
    subtitle: "Finance & trading thumbnail",
    description: "Sharp, data-driven visual hooks tailored for trading education and market analysis.",
    tags: ["Trading Content", "Photoshop"],
    category: "thumbnail",
  },
  {
    id: 13,
    image: img13,
    title: "Trading Mastered",
    subtitle: "Strategy breakdown thumbnail",
    description: "Clean typographic framing and chart contrast designed for finance YouTube audiences.",
    tags: ["Finance", "High-CTR"],
    category: "thumbnail",
  },
  {
    id: 101,
    videoUrl: "https://www.youtube.com/embed/zPYbbk73LVk",
    title: "Video Edit 1",
    subtitle: "YouTube Gaming & Pacing",
    tags: ["YouTube", "Editing"],
    category: "editing",
  },
  {
    id: 102,
    videoUrl: "https://www.youtube.com/embed/htCLVGDNdZU",
    title: "Video Edit 2",
    subtitle: "Dynamic Cuts & VFX",
    tags: ["YouTube", "Motion"],
    category: "editing",
  },
  {
    id: 103,
    videoUrl: "https://www.youtube.com/embed/PKE0XyJQsms",
    title: "Video Edit 3",
    subtitle: "Sound Design & Flow",
    tags: ["YouTube", "SFX"],
    category: "editing",
  },
  {
    id: 104,
    videoUrl: "https://www.youtube.com/embed/FfWa7tYofKo",
    title: "Video Edit 4",
    subtitle: "Storytelling & Color",
    tags: ["YouTube", "Color"],
    category: "editing",
  },
];
