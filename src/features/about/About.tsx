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
                        I work across the full stack, from the database to the interface, and I like problems where the
                        hard part is behind the screen: thousands of buyers after the same seats, orders that must stay
                        consistent when a payment fails, or stock that several people move at once.
                    </p>
                    <p>
                        I also bring artificial intelligence into real products: computer vision that turns camera feeds
                        into data, models that read a receipt and record the expense, and agents that use tools through
                        MCP to work with real information.
                    </p>
                    <p>
                        I care about making complex systems easy to use, whether that means a live order tracker, a clear
                        dashboard or a warehouse you can explore in 3D.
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
