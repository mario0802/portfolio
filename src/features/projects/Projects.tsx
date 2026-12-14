import { Section, SectionHeading } from "@/components";
import { projects } from "@/data/projects";
import { ProjectCard } from "./components";

export const Projects = () => (
    <Section id="projects">
        <div className="page-container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
                <SectionHeading id="projects-title">Projects</SectionHeading>
                <p className="max-w-[60ch] text-lg text-zinc-300">
                    Most of my work combines computer vision with web platforms that turn what the camera sees into
                    useful data.
                </p>
            </div>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                    <li key={project.id}>
                        <ProjectCard project={project} />
                    </li>
                ))}
            </ul>
        </div>
    </Section>
);
