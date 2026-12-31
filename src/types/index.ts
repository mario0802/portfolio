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
    /** Extra classes for the logo, e.g. to lighten a dark one on the black background. */
    logoClassName?: string;
}

export type ProjectStatus = "completed" | "in-development";

export interface Project {
    id: number;
    name: string;
    description: string;
    /** Short bullet points shown on the detail page. Optional. */
    features?: string[];
    /** Real-world problem the project can help solve. */
    problem: string;
    /** What the project teaches or demonstrates: a paragraph, or a list of points. */
    learnings: string | string[];
    status: ProjectStatus;
    githubUrl: string;
    /** Short subject tags shown on the project card. */
    topics: string[];
    images: string[];
    coverImage: string;
}
