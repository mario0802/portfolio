import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getAdjacentProjects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const PagerLink = ({ project, direction }: { project: Project; direction: "previous" | "next" }) => {
    const isNext = direction === "next";
    return (
        <Link
            to={`/projects/${project.id}`}
            className={cn(
                "group flex items-center gap-4 rounded-2xl border border-white/10 p-5 transition-[border-color,box-shadow] duration-300 hover:border-red-500/60 hover:glow",
                isNext && "flex-row-reverse text-right",
            )}
        >
            <img src={project.coverImage} alt="" loading="lazy" className="hidden h-16 w-24 shrink-0 rounded-md bg-zinc-950 object-cover sm:block" />
            <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className={cn("flex items-center gap-2 text-sm text-zinc-400", isNext && "justify-end")}>
                    {!isNext && <ArrowLeft size={16} aria-hidden className="transition-transform group-hover:-translate-x-1" />}
                    {isNext ? "Next project" : "Previous project"}
                    {isNext && <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />}
                </span>
                <span className="truncate font-semibold group-hover:text-red-400">{project.name}</span>
            </span>
        </Link>
    );
};

export const ProjectPager = ({ project }: { project: Project }) => {
    const { previous, next } = getAdjacentProjects(project);
    return (
        <nav aria-label="More projects" className="grid gap-4 md:grid-cols-2">
            <PagerLink project={previous} direction="previous" />
            <PagerLink project={next} direction="next" />
        </nav>
    );
};
