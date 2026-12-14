import { Link } from "react-router-dom";
import type { Project } from "@/types";
import { StatusBadge } from "./StatusBadge";

export const ProjectCard = ({ project }: { project: Project }) => (
    <article className="h-full">
        <Link
            to={`/projects/${project.id}`}
            className="group glow flex h-full flex-col overflow-hidden rounded-2xl bg-black transition-shadow duration-300 hover:glow-strong focus-visible:glow-strong"
        >
            <img
                src={project.coverImage}
                alt=""
                loading="lazy"
                className="aspect-video w-full bg-zinc-950 object-contain"
            />
            <div className="flex flex-1 flex-col gap-3 p-5">
                <StatusBadge status={project.status} />
                <h3 className="text-lg leading-snug font-bold group-hover:text-red-400">{project.name}</h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-zinc-400">{project.description}</p>
                <p className="mt-auto pt-2 font-mono text-xs text-zinc-500">
                    {project.technologies.map((tech) => tech.name).join(" / ")}
                </p>
            </div>
        </Link>
    </article>
);
