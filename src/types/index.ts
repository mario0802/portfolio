import type { LucideIcon } from "lucide-react";

export type SectionId = "home" | "about" | "projects" | "contact";

export interface NavLink {
    label: string;
    section: SectionId;
}

export interface SocialLink {
    label: string;
    href: string;
    icon: LucideIcon;
}

export interface Tool {
    name: string;
    logo: string;
}

export type ProjectStatus = "completed" | "in-development";

export interface Project {
    id: number;
    name: string;
    description: string;
    /** Short bullet points shown on the detail page. Optional. */
    features?: string[];
    status: ProjectStatus;
    githubUrl: string;
    technologies: Tool[];
    images: string[];
    coverImage: string;
}
