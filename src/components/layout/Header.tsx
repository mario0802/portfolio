import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import logo from "@/assets/image/logo.jpg";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useActiveSection } from "@/context";
import { NAV_LINKS, PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

interface NavLinksProps {
    className?: string;
    onNavigate?: () => void;
}

const NavLinks = ({ className, onNavigate }: NavLinksProps) => {
    const { activeSection } = useActiveSection();
    const { pathname } = useLocation();
    const isLanding = pathname === "/";

    return (
        <ul className={className}>
            {NAV_LINKS.map(({ label, section }) => {
                const isActive = isLanding && activeSection === section;
                return (
                    <li key={section}>
                        <Link
                            to={{ pathname: "/", hash: section }}
                            onClick={onNavigate}
                            aria-current={isActive ? "location" : undefined}
                            className={cn(
                                "underline-offset-8 transition-colors hover:text-red-500",
                                isActive ? "text-red-500 underline decoration-2" : "text-white",
                            )}
                        >
                            {label}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
};

export const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
            <nav aria-label="Main" className="page-container flex h-16 items-center gap-6">
                <Link to="/" className="flex items-center gap-3 rounded-full">
                    <Avatar className="size-10">
                        <AvatarImage src={logo} alt="" />
                        <AvatarFallback>MU</AvatarFallback>
                    </Avatar>
                    <span className="leading-tight">
                        <span className="block font-bold text-red-500 [font-stretch:110%]">{PROFILE.name}</span>
                        <span className="block text-xs text-zinc-400">{PROFILE.role}</span>
                    </span>
                </Link>

                <NavLinks className="ml-auto hidden items-center gap-8 md:flex" />

                <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                    <SheetTrigger
                        aria-label="Open menu"
                        className="ml-auto rounded-md p-2 transition-colors hover:bg-white/10 md:hidden"
                    >
                        <Menu className="size-6" aria-hidden />
                    </SheetTrigger>
                    <SheetContent side="top" className="border-white/10 bg-zinc-950 text-white">
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                        <SheetDescription className="sr-only">Jump to a section of the page</SheetDescription>
                        <NavLinks
                            className="flex flex-col gap-6 px-6 py-8 text-lg"
                            onNavigate={() => setMenuOpen(false)}
                        />
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
};
