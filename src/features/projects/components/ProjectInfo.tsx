import { Github } from "lucide-react";
import type { Project } from "@/types";
import { StatusBadge } from "./StatusBadge";

export const ProjectInfo = ({ project }: { project: Project }) => (
    <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
            <StatusBadge status={project.status} />
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight [font-stretch:115%] md:text-5xl">
                {project.name}
            </h1>
            <p className="max-w-[62ch] text-lg leading-relaxed text-zinc-300">{project.description}</p>
        </div>

        <div className="flex flex-col gap-3">
            <h2 className="font-mono text-sm text-zinc-400">
                <span className="text-red-500">&lt;/&gt;</span> Technologies used
            </h2>
            <ul className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                    <li
                        key={tech.name}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 py-1.5 pr-4 pl-2 text-sm"
                    >
                        <img src={tech.logo} alt="" className="size-5 object-contain" />
                        {tech.name}
                    </li>
                ))}
            </ul>
        </div>

        <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 rounded-md bg-white px-6 py-3 font-semibold text-black transition-colors hover:bg-red-500 hover:text-white"
        >
            <Github size={20} aria-hidden />
            View code on GitHub
        </a>
    </div>
);
