import type { ProjectStatus } from "@/types";

/** Only unfinished work gets a badge; finished is the default and needs no label. */
export const StatusBadge = ({ status }: { status: ProjectStatus }) => {
    if (status !== "in-development") return null;
    return (
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-red-500/40 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300">
            <span aria-hidden className="size-1.5 bg-red-500" />
            In development
        </span>
    );
};
