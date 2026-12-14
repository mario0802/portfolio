import { About } from "@/features/about/About";
import { Contact } from "@/features/contact/Contact";
import { Hero } from "@/features/home/Hero";
import { Projects } from "@/features/projects/Projects";

export const LandingPage = () => (
    <>
        <Hero />
        <About />
        <Projects />
        <Contact />
    </>
);
