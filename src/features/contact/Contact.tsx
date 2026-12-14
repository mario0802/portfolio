import { Section, SectionHeading, SocialLinks } from "@/components";
import { ContactForm } from "./ContactForm";

export const Contact = () => (
    <Section id="contact">
        <div className="page-container grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <div className="flex flex-col gap-6">
                <SectionHeading id="contact-title">Contact me</SectionHeading>
                <p className="max-w-[48ch] text-lg leading-relaxed text-zinc-300">
                    Have a question or a project in mind? Send me a message and I'll get back to you.
                </p>
                <p className="text-zinc-400">You can also find me here:</p>
                <SocialLinks />
            </div>
            <ContactForm />
        </div>
    </Section>
);
