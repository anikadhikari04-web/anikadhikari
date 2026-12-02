export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  iconKey: "play" | "edit" | "monitor";
}

export interface EditingPillar {
  id: string;
  title: string;
  description: string;
  iconKey: "scissors" | "wand" | "music" | "film";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "video-editing",
    title: "Video Editing",
    description:
      "Cinematic cuts, engaging pacing, and professional color grading for content that stands out.",
    buttonText: "Contact for Editing",
    buttonLink: "/contact",
    iconKey: "play",
  },
  {
    id: "thumbnail-design",
    title: "Thumbnail Design",
    description:
      "High-CTR thumbnails that grab attention and drive clicks for your YouTube channel or brand.",
    buttonText: "Contact for Thumbnails",
    buttonLink: "/contact",
    iconKey: "edit",
  },
  {
    id: "website-building",
    title: "Website Building",
    description:
      "Modern, responsive, and performant websites built with the latest technologies and design trends.",
    buttonText: "Contact for Website",
    buttonLink: "/contact",
    iconKey: "monitor",
  },
];

export const EDITING_PILLARS: EditingPillar[] = [
  {
    id: "pacing",
    title: "Precise Cutting & Pacing",
    description:
      "Removing dead air, stutters, and mistakes to keep the viewer engaged from start to finish. Perfect pacing is key to retention.",
    iconKey: "scissors",
  },
  {
    id: "vfx",
    title: "Visual Effects & Motion Graphics",
    description:
      "Adding professional transitions, lower thirds, text animations, and special effects to increase production value.",
    iconKey: "wand",
  },
  {
    id: "sound",
    title: "Sound Design & Mixing",
    description:
      "Selecting the right copyright-free music and adding sound effects (SFX) to emphasize moments and evoke emotion.",
    iconKey: "music",
  },
  {
    id: "color",
    title: "Color Grading",
    description:
      "Enhancing the look of your footage with professional color correction and grading to achieve a cinematic or stylized look.",
    iconKey: "film",
  },
];
