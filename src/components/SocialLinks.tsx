import { SOCIAL_LINKS } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
    variant?: "glow" | "subtle";
    className?: string;
}

export const SocialLinks = ({ variant = "glow", className }: SocialLinksProps) => (
    <ul className={cn("flex items-center gap-3", className)}>
        {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={cn(
                        "inline-flex rounded-md text-white transition-[box-shadow,color,background-color] duration-300",
                        variant === "glow" && "glow bg-black p-3 hover:glow-strong",
                        variant === "subtle" && "p-2 text-zinc-400 hover:bg-white/10 hover:text-white",
                    )}
                >
                    <Icon size={variant === "glow" ? 22 : 18} aria-hidden />
                </a>
            </li>
        ))}
    </ul>
);
