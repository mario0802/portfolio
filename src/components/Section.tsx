import { useEffect, useRef, type ReactNode } from "react";
import { useActiveSection } from "@/context";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types";

interface SectionProps {
    id: SectionId;
    className?: string;
    children: ReactNode;
}

/**
 * Landing page section. Reports itself as the active one to the navbar
 * when it crosses the middle of the viewport.
 */
export const Section = ({ id, className, children }: SectionProps) => {
    const ref = useRef<HTMLElement>(null);
    const { setActiveSection } = useActiveSection();

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setActiveSection(id);
            },
            { rootMargin: "-50% 0px -50% 0px" },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [id, setActiveSection]);

    return (
        <section
            ref={ref}
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn("scroll-mt-16 py-24 md:py-32", className)}
        >
            {children}
        </section>
    );
};
