import { Github, Linkedin } from "lucide-react";
import type { NavLink, SocialLink } from "@/types";

export const PROFILE = {
    name: "Mario Ubilla",
    role: "Full stack developer",
    githubUrl: "https://github.com/mario0802",
    linkedinUrl: "https://www.linkedin.com/in/mario-ubilla-6428b0321",
} as const;

export const NAV_LINKS: NavLink[] = [
    { label: "Home", section: "home" },
    { label: "About", section: "about" },
    { label: "Projects", section: "projects" },
    { label: "Contact", section: "contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
    { label: "LinkedIn", href: PROFILE.linkedinUrl, icon: Linkedin },
    { label: "GitHub", href: PROFILE.githubUrl, icon: Github },
];

export const CORE_SKILLS = [
    "React",
    "Flutter",
    "Nest.js",
    ".NET",
    "Python",
    "SQL Server",
    "Redis",
    "Kafka",
    "AWS",
    "OpenAI",
    "Generative AI",
    "MCP",
    "Computer vision",
];
