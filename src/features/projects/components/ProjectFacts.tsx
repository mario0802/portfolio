import type { Project } from "@/types";

const STATUS_LABEL: Record<Project["status"], string> = {
    completed: "Completed",
    "in-development": "In development",
};

/** Side panel with the project's key facts: status and stack. */
export const ProjectFacts = ({ project }: { project: Project }) => (
    <aside aria-label="Project details" className="rounded-2xl border border-white/10 bg-zinc-950/80 p-6 backdrop-blur">
        <dl className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <dt className="text-sm text-zinc-400">Status</dt>
                <dd className="flex items-center gap-2 font-medium">
                    <span
                        aria-hidden
                        className={project.status === "completed" ? "size-2 bg-white" : "size-2 bg-red-500"}
                    />
                    {STATUS_LABEL[project.status]}
                </dd>
            </div>

            <div className="flex flex-col gap-3">
                <dt className="text-sm text-zinc-400">Technologies</dt>
                <dd>
                    <ul className="flex flex-col gap-3">
                        {project.technologies.map((tech) => (
                            <li key={tech.name} className="flex items-center gap-3">
                                <span className="flex size-9 items-center justify-center rounded-md bg-white/5">
                                    <img src={tech.logo} alt="" className="size-6 object-contain" />
                                </span>
                                {tech.name}
                            </li>
                        ))}
                    </ul>
                </dd>
            </div>
        </dl>
    </aside>
);
