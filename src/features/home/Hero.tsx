import { Link } from "react-router-dom";
import marioPortrait from "@/assets/image/Mario.png";
import { Section, SocialLinks, TypingText } from "@/components";
import { CORE_SKILLS, PROFILE } from "@/data/profile";

export const Hero = () => (
    <Section id="home" className="flex min-h-[calc(100svh-4rem)] items-center py-16 md:py-20">
        <div className="page-container grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <p className="text-lg text-zinc-400">Hi, I'm {PROFILE.name}</p>
                    <h1
                        id="home-title"
                        className="text-5xl leading-[1.05] font-extrabold tracking-tighter sm:text-6xl xl:text-7xl"
                    >
                        Full stack developer
                        <span
                            aria-hidden
                            className="ml-2 inline-block size-[0.32em] bg-red-500 align-baseline motion-safe:animate-blink"
                        />
                    </h1>
                    <TypingText />
                </div>

                <p className="max-w-[52ch] text-lg leading-relaxed text-zinc-300">
                    I build web applications and AI-powered systems: computer vision, generative AI features and
                    MCP integrations that connect language models to real data, from the database to the interface.
                </p>

                <ul aria-label="Main technologies" className="flex flex-wrap gap-2">
                    {CORE_SKILLS.map((skill) => (
                        <li key={skill} className="rounded-full border border-white/15 px-4 py-1.5 text-sm text-zinc-200">
                            {skill}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4">
                    <Link
                        to={{ hash: "projects" }}
                        className="rounded-md bg-red-600 px-6 py-3 font-semibold transition-colors hover:bg-red-700"
                    >
                        See my projects
                    </Link>
                    <Link
                        to={{ hash: "contact" }}
                        className="glow rounded-md bg-black px-6 py-3 font-semibold transition-shadow duration-300 hover:glow-strong"
                    >
                        Contact me
                    </Link>
                    <SocialLinks className="sm:ml-2" />
                </div>
            </div>

            <img
                src={marioPortrait}
                alt={`Portrait of ${PROFILE.name}`}
                className="mx-auto hidden aspect-square w-full max-w-md rounded-full object-cover glow-strong lg:block"
            />
        </div>
    </Section>
);
