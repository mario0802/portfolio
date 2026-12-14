import type { ReactNode } from "react";

interface SectionHeadingProps {
    id: string;
    children: ReactNode;
}

/** Section title marked with a single red "pixel", a nod to the 8-bit logo. */
export const SectionHeading = ({ id, children }: SectionHeadingProps) => (
    <h2
        id={id}
        className="flex items-center gap-4 text-4xl font-extrabold tracking-tight [font-stretch:115%] md:text-5xl"
    >
        <span aria-hidden className="size-3 shrink-0 bg-red-500 md:size-4" />
        {children}
    </h2>
);
