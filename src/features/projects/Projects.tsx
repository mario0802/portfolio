import { Section, SectionHeading } from "@/components";
import { projects } from "@/data/projects";
import { ProjectCard } from "./components";

export const Projects = () => (
    <Section id="projects">
        <div className="page-container flex flex-col gap-12">
            <div className="flex flex-col gap-4">
                <SectionHeading id="projects-title">Projects</SectionHeading>
                <p className="max-w-[60ch] text-lg text-zinc-300">
                    From computer vision and AI agents to event-driven platforms and 3D interfaces. Each project starts
                    with a practical problem: open one to see what it solves and what it teaches.
                </p>
            </div>
            <ul className="grid gap-8 md:grid-cols-2">
                {projects.map((project) => (
                    <li key={project.id}>
                        <ProjectCard project={project} />
                    </li>
                ))}
            </ul>
        </div>
    </Section>
);
