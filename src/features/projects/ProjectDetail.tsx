import { ArrowLeft, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { NotFound } from "@/components";
import { findProject } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { ProjectGallery, ProjectPager, StatusBadge } from "./components";

const BulletList = ({ items }: { items: string[] }) => (
    <ul className="flex max-w-[65ch] flex-col gap-3">
        {items.map((item) => (
            <li key={item} className="flex gap-4 text-zinc-300">
                <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-red-500" />
                <span className="leading-relaxed">{item}</span>
            </li>
        ))}
    </ul>
);

export const ProjectDetail = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const project = findProject(projectId);

    if (!project) return <NotFound />;

    return (
        <article className="page-container flex flex-col gap-12 py-10 md:gap-16 md:py-14">
            <title>{`${project.name} | ${PROFILE.name}`}</title>

            <header className="flex flex-col gap-6">
                <Link
                    to={{ pathname: "/", hash: "projects" }}
                    className="group inline-flex w-fit items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-red-500"
                >
                    <ArrowLeft size={18} aria-hidden className="transition-transform group-hover:-translate-x-1" />
                    All projects
                </Link>
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div className="flex flex-col gap-4">
                        <StatusBadge status={project.status} />
                        <h1 className="max-w-[20ch] text-4xl leading-[1.1] font-extrabold tracking-tight md:text-5xl lg:text-6xl">
                            {project.name}
                        </h1>
                    </div>
                    <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glow inline-flex w-fit shrink-0 items-center gap-3 rounded-md bg-black px-5 py-3 font-semibold transition-shadow duration-300 hover:glow-strong"
                    >
                        <Github size={20} aria-hidden />
                        GitHub
                    </a>
                </div>
            </header>

            <ProjectGallery key={project.id} images={project.images} projectName={project.name} />

            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="flex flex-col gap-10">
                    <section aria-labelledby="overview-title" className="flex flex-col gap-4">
                        <h2 id="overview-title" className="flex items-center gap-3 text-2xl font-bold">
                            <span aria-hidden className="size-2.5 bg-red-500" />
                            Overview
                        </h2>
                        <p className="max-w-[65ch] text-lg leading-relaxed text-zinc-300">{project.description}</p>
                    </section>

                    {project.features && project.features.length > 0 && (
                        <section aria-labelledby="features-title" className="flex flex-col gap-4">
                            <h2 id="features-title" className="flex items-center gap-3 text-2xl font-bold">
                                <span aria-hidden className="size-2.5 bg-red-500" />
                                Key features
                            </h2>
                            <BulletList items={project.features} />
                        </section>
                    )}
                </div>

                <div className="flex flex-col gap-10">
                    <section aria-labelledby="problem-title" className="flex flex-col gap-4">
                        <h2 id="problem-title" className="flex items-center gap-3 text-2xl font-bold">
                            <span aria-hidden className="size-2.5 bg-red-500" />
                            Problem it solves
                        </h2>
                        <p className="max-w-[65ch] text-lg leading-relaxed text-zinc-300">{project.problem}</p>
                    </section>

                    <section aria-labelledby="learnings-title" className="flex flex-col gap-4">
                        <h2 id="learnings-title" className="flex items-center gap-3 text-2xl font-bold">
                            <span aria-hidden className="size-2.5 bg-red-500" />
                            What it teaches
                        </h2>
                        {Array.isArray(project.learnings) ? (
                            <BulletList items={project.learnings} />
                        ) : (
                            <p className="max-w-[65ch] text-lg leading-relaxed text-zinc-300">{project.learnings}</p>
                        )}
                    </section>
                </div>
            </div>

            <ProjectPager project={project} />
        </article>
    );
};
