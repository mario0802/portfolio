import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { NotFound } from "@/components";
import { findProject } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { ProjectGallery, ProjectInfo } from "./components";

export const ProjectDetail = () => {
    const { projectId } = useParams<{ projectId: string }>();
    const project = findProject(projectId);

    if (!project) return <NotFound />;

    return (
        <article className="page-container flex flex-col gap-10 py-12 md:py-16">
            <title>{`${project.name} | ${PROFILE.name}`}</title>
            <Link
                to={{ pathname: "/", hash: "projects" }}
                className="group inline-flex w-fit items-center gap-2 text-zinc-300 transition-colors hover:text-red-500"
            >
                <ArrowLeft size={20} aria-hidden className="transition-transform group-hover:-translate-x-1" />
                All projects
            </Link>
            <div className="grid items-start gap-12 lg:grid-cols-2">
                <ProjectInfo project={project} />
                <ProjectGallery images={project.images} projectName={project.name} />
            </div>
        </article>
    );
};
