import { cn } from "@/lib/utils";
import type { Tool } from "@/types";

interface ToolGridProps {
    tools: Tool[];
    label: string;
    className?: string;
}

/** Must match the `grid-cols-3` class below. */
const COLUMNS = 3;

/** Logos laid out on a tight grid, like tiles on a pixel board. */
export const ToolGrid = ({ tools, label, className }: ToolGridProps) => (
    <ul
        aria-label={label}
        className={cn(
            "grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10",
            className,
        )}
    >
        {tools.map((tool) => (
            <li key={tool.name} className="flex flex-col items-center gap-3 bg-black px-3 py-6 text-center">
                <img src={tool.logo} alt="" loading="lazy" className={cn("size-12 object-contain md:size-14", tool.logoClassName)} />
                <span className="text-sm text-zinc-200">{tool.name}</span>
            </li>
        ))}
        {/* Fills the empty cells of the last row. */}
        {Array.from({ length: (COLUMNS - (tools.length % COLUMNS)) % COLUMNS }, (_, index) => (
            <li key={`empty-${index}`} aria-hidden className="bg-black" />
        ))}
    </ul>
);
