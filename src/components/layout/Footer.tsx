import { SocialLinks } from "@/components";
import { PROFILE } from "@/data/profile";

export const Footer = () => (
    <footer className="relative z-10 border-t border-white/10 bg-black/80">
        <div className="page-container flex flex-col items-center gap-3 py-6 text-sm text-zinc-400 sm:flex-row sm:justify-between">
            <p>
                © {new Date().getFullYear()} {PROFILE.name}. Built with <span className="text-red-500">♥</span> and{" "}
                <span className="font-mono text-red-500">&lt;/&gt;</span>
            </p>
            <SocialLinks variant="subtle" />
        </div>
    </footer>
);
