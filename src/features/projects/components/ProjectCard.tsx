import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "@/types";
import { StatusBadge } from "./StatusBadge";

/** Project card: screenshot on top, summary below. */
export const ProjectCard = ({ project }: { project: Project }) => (
    <article className="h-full">
        <Link
            to={`/projects/${project.id}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-black transition-[box-shadow,border-color] duration-300 hover:border-red-500/60 hover:glow-strong focus-visible:glow-strong"
        >
            <img
                src={project.coverImage}
                alt=""
                loading="lazy"
                className="aspect-video w-full border-b border-white/10 bg-zinc-950 object-contain"
            />

            <div className="flex flex-1 flex-col gap-3 p-5 md:p-6">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg leading-snug font-bold transition-colors group-hover:text-red-400 md:text-xl">
                        {project.name}
                    </h3>
                    <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="mt-1 shrink-0 text-zinc-500 transition-[color,translate] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-500"
                    />
                </div>
                <StatusBadge status={project.status} />
                <p className="line-clamp-3 text-sm leading-relaxed text-zinc-400 md:text-base">{project.description}</p>
                <ul aria-label="Topics" className="mt-auto flex flex-wrap gap-2 pt-2 text-xs text-zinc-300">
                    {project.topics.map((topic) => (
                        <li key={topic} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
                            {topic}
                        </li>
                    ))}
                </ul>
            </div>
        </Link>
    </article>
);
