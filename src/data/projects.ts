import type { Project } from "@/types";
import { PROFILE } from "./profile";
import { TOOLS } from "./tools";

import BOT1 from "@/assets/image/bot/001.jpeg";
import CONTADOR1 from "@/assets/image/contador/001.jpeg";
import CONTADOR2 from "@/assets/image/contador/002.jpeg";
import CONTADOR3 from "@/assets/image/contador/003.jpeg";
import PK1 from "@/assets/image/parking/001.jpg";
import PERSONAL1 from "@/assets/image/personal/001.jpeg";
import PERSONAL2 from "@/assets/image/personal/002.jpeg";
import PERSONAL3 from "@/assets/image/personal/003.jpeg";
import PERSONAL4 from "@/assets/image/personal/004.jpeg";
import RPS1 from "@/assets/image/rpsGame/001.png";
import RPS2 from "@/assets/image/rpsGame/002.png";
import RPS3 from "@/assets/image/rpsGame/003.png";
import RPS4 from "@/assets/image/rpsGame/004.png";
import RPS5 from "@/assets/image/rpsGame/005.png";
import RPS6 from "@/assets/image/rpsGame/006.png";
import RPS7 from "@/assets/image/rpsGame/007.png";
import ZONE1 from "@/assets/image/zone/001.jpg";

const RPS_REPO = "https://github.com/mario0802/rpsReactFrontend";

export const projects: Project[] = [
    {
        id: 1,
        name: "Rock, paper, scissors game",
        description:
            "Rock-paper-scissors game with computer vision, backend developed in Nest.js and frontend in React. It features login and authentication, guest play, and a results dashboard. All games are stored for statistics. Video processing from the webcam is handled through a Python API.",
        features: [
            "Recognises rock, paper or scissors from the webcam in real time through a Python vision API",
            "Login and authentication, plus guest play",
            "Results dashboard with statistics from every stored game",
        ],
        status: "completed",
        githubUrl: RPS_REPO,
        technologies: [TOOLS.nest, TOOLS.react, TOOLS.postgres, TOOLS.python],
        images: [RPS1, RPS2, RPS3, RPS4, RPS5, RPS6, RPS7],
        coverImage: RPS3,
    },
    {
        id: 2,
        name: "Personnel monitoring",
        description:
            "An automated system that uses computer vision to detect and count people in cleaning rooms. It includes advanced visualizations such as heat maps and a staff performance evaluation module, considering attendance, productivity, operational efficiency, and employee retention, centralizing the information on an analytics platform.",
        features: [
            "Detects and counts people in cleaning rooms with computer vision",
            "Heat map visualizations",
            "Staff performance evaluation: attendance, productivity, operational efficiency and retention",
            "All information centralized on an analytics platform",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        technologies: [TOOLS.postgres, TOOLS.python, TOOLS.dotnet, TOOLS.sqlServer],
        images: [PERSONAL1, PERSONAL2, PERSONAL3, PERSONAL4],
        coverImage: PERSONAL1,
    },
    {
        id: 3,
        name: "Object counting on the production line",
        description:
            "A computer vision application designed to detect and track objects on a production line, counting each unit that crosses a virtual counting line. The system ensures reliable, real-time production tracking.",
        features: [
            "Detects and tracks objects on the production line",
            "Counts each unit that crosses a virtual counting line",
            "Reliable, real-time production tracking",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        technologies: [TOOLS.postgres, TOOLS.python, TOOLS.dotnet, TOOLS.sqlServer],
        images: [CONTADOR1, CONTADOR2, CONTADOR3],
        coverImage: CONTADOR1,
    },
    {
        id: 4,
        name: "Contextual chatbots and general virtual assistant",
        description:
            "A suite of chatbots designed to assist users in accessing information displayed on screen, providing contextual answers based on the displayed data. It also includes a general virtual assistant capable of answering broader questions, facilitating interaction with the system and enhancing the user experience.",
        features: [
            "Chatbots that answer questions about the data shown on screen",
            "General virtual assistant for broader questions about the system",
        ],
        status: "completed",
        githubUrl: PROFILE.githubUrl,
        technologies: [TOOLS.python, TOOLS.postgres, TOOLS.dotnet, TOOLS.sqlServer],
        images: [BOT1],
        coverImage: BOT1,
    },
    {
        id: 5,
        name: "Smart parking",
        description:
            "Uses computer vision to detect and display parking space occupancy in real time, so available spaces can be managed more efficiently and automatically.",
        features: [
            "Detects parking space occupancy with computer vision",
            "Displays free and occupied spaces in real time",
        ],
        status: "in-development",
        githubUrl: RPS_REPO,
        technologies: [TOOLS.nest, TOOLS.react, TOOLS.postgres, TOOLS.python],
        images: [PK1],
        coverImage: PK1,
    },
    {
        id: 6,
        name: "Control of prohibited zones",
        description:
            "Detects and verifies that people are not entering or passing through restricted areas. It uses computer vision for real-time monitoring, helping to enhance security and compliance with operational procedures.",
        features: [
            "Detects people entering or passing through restricted areas",
            "Real-time monitoring to support security and procedure compliance",
        ],
        status: "in-development",
        githubUrl: RPS_REPO,
        technologies: [TOOLS.nest, TOOLS.react, TOOLS.postgres, TOOLS.python],
        images: [ZONE1],
        coverImage: ZONE1,
    },
];

export const findProject = (id: string | undefined): Project | undefined =>
    projects.find((project) => String(project.id) === id);

/** Previous and next project, wrapping around the list. */
export const getAdjacentProjects = (project: Project): { previous: Project; next: Project } => {
    const index = projects.findIndex((p) => p.id === project.id);
    const total = projects.length;
    return {
        previous: projects[(index - 1 + total) % total],
        next: projects[(index + 1) % total],
    };
};
