import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { AnimatedBackground, Loading } from "@/components";
import { ActiveSectionProvider } from "@/context";
import { Footer } from "./Footer";
import { Header } from "./Header";

const INTRO_DURATION_MS = 2000;

/** The Mario intro only plays on the first visit to the home page in a session. */
let introPlayed = false;

export const RootLayout = () => {
    const { pathname } = useLocation();
    const [showIntro, setShowIntro] = useState(() => pathname === "/" && !introPlayed);

    useEffect(() => {
        if (!showIntro) return;
        const timer = setTimeout(() => {
            introPlayed = true;
            setShowIntro(false);
        }, INTRO_DURATION_MS);
        return () => clearTimeout(timer);
    }, [showIntro]);

    return (
        <ActiveSectionProvider>
            <AnimatedBackground />
            {showIntro ? (
                <Loading />
            ) : (
                <div className="relative z-10 flex min-h-dvh flex-col">
                    <a
                        href="#main"
                        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-black"
                    >
                        Skip to content
                    </a>
                    <Header />
                    <main id="main" className="flex-1 pt-16">
                        <Outlet />
                    </main>
                    <Footer />
                </div>
            )}
            <ScrollRestoration />
        </ActiveSectionProvider>
    );
};
