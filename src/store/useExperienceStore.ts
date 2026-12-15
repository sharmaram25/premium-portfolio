import { create } from "zustand";

export type ZoneId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "experience"
  | "education"
  | "connect";

export type LightProfile = {
  ambient: number;
  key: number;
  fill: number;
  accentColor: string;
  fillColor: string;
};

export type ZoneConfig = {
  label: string;
  position: [number, number, number];
  lightProfile: LightProfile;
};

type ExperienceMeta = {
  tagline: string;
  onPrimary: string;
  onSecondary: string;
};

type ExperienceState = {
  activeZone: ZoneId;
  zones: Record<ZoneId, ZoneConfig>;
  meta: ExperienceMeta;
  setActiveZone: (zone: ZoneId) => void;
};

export const useExperienceStore = create<ExperienceState>((set) => ({
  activeZone: "home",
  zones: {
    home: {
      label: "Home",
      position: [0, 0, 0],
      lightProfile: { ambient: 0.4, key: 1.2, fill: 0.5, accentColor: "#b83bff", fillColor: "#cdd6f4" },
    },
    about: {
      label: "About",
      position: [4, 0.2, -2],
      lightProfile: { ambient: 0.38, key: 1.1, fill: 0.4, accentColor: "#f5e9d7", fillColor: "#b83bff" },
    },
    skills: {
      label: "Skills",
      position: [-3.5, -0.1, -2.5],
      lightProfile: { ambient: 0.35, key: 1.05, fill: 0.45, accentColor: "#7bdff2", fillColor: "#cdd6f4" },
    },
    projects: {
      label: "Projects",
      position: [2.5, 0, -6],
      lightProfile: { ambient: 0.36, key: 1.15, fill: 0.5, accentColor: "#b83bff", fillColor: "#f5e9d7" },
    },
    experience: {
      label: "Experience",
      position: [-6, 0.3, -6.5],
      lightProfile: { ambient: 0.33, key: 1.05, fill: 0.42, accentColor: "#f5e9d7", fillColor: "#cdd6f4" },
    },
    education: {
      label: "Education",
      position: [0.5, -0.2, -9],
      lightProfile: { ambient: 0.34, key: 1.0, fill: 0.4, accentColor: "#cdd6f4", fillColor: "#b83bff" },
    },
    connect: {
      label: "Connect",
      position: [-2.5, 0.1, 3.5],
      lightProfile: { ambient: 0.36, key: 1.1, fill: 0.48, accentColor: "#7bdff2", fillColor: "#f5e9d7" },
    },
  },
  meta: {
    tagline: "Full-Stack Developer | University of Lisbon",
    onPrimary: "Building scalable web applications with modern technologies and clean code practices.",
    onSecondary: "A passionate developer focused on creating impactful solutions through technology, with expertise in full-stack development and a keen eye for user experience.",
  },
  setActiveZone: (zone) => set({ activeZone: zone }),
}));
