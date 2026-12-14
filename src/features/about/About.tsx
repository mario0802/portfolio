import { Section, SectionHeading } from "@/components";
import { PROFILE } from "@/data/profile";
import { TOOLBOX } from "@/data/tools";
import { ToolGrid } from "./ToolGrid";

export const About = () => (
    <Section id="about">
        <div className="page-container grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col gap-8">
                <SectionHeading id="about-title">About me</SectionHeading>
                <div className="flex max-w-[62ch] flex-col gap-5 text-lg leading-relaxed text-zinc-300">
                    <p>
                        Hello, I'm <strong className="font-semibold text-white">{PROFILE.name}</strong>, an Information
                        and Communication Technologies Engineer with over 4 years of professional experience.
                    </p>
                    <p>
                        I work across the full stack, building APIs, databases and interfaces, and I focus on bringing
                        artificial intelligence into real products: computer vision systems that turn camera feeds into
                        data, chatbots and assistants powered by generative AI, and MCP servers that let language
                        models use tools and business data safely.
                    </p>
                    <p>
                        I enjoy tackling complex problems, learning new tools every day, and turning ideas into
                        reliable software that makes a real impact for the teams who use it.
                    </p>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                <h3 className="text-lg font-semibold">Tools I work with</h3>
                <ToolGrid tools={TOOLBOX} label="Tools I work with" />
            </div>
        </div>
    </Section>
);
