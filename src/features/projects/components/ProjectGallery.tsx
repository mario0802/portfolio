import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
    images: string[];
    projectName: string;
}

const arrowButton =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white transition-colors hover:bg-red-500";

export const ProjectGallery = ({ images, projectName }: ProjectGalleryProps) => {
    const [current, setCurrent] = useState(0);
    if (images.length === 0) return null;

    const total = images.length;
    const hasMany = total > 1;
    const go = (step: number) => setCurrent((index) => (index + step + total) % total);

    return (
        <section aria-label={`${projectName} screenshots`} className="flex flex-col gap-4">
            <div className="relative">
                <img
                    src={images[current]}
                    alt={`${projectName}, screenshot ${current + 1} of ${total}`}
                    className="aspect-[4/3] w-full rounded-xl border border-white/10 bg-zinc-950 object-contain"
                />
                {hasMany && (
                    <>
                        <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={cn(arrowButton, "left-3")}>
                            <ChevronLeft size={24} aria-hidden />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={cn(arrowButton, "right-3")}>
                            <ChevronRight size={24} aria-hidden />
                        </button>
                    </>
                )}
            </div>

            {hasMany && (
                <ul className="flex gap-3 overflow-x-auto pb-2">
                    {images.map((image, index) => (
                        <li key={image} className="shrink-0">
                            <button
                                type="button"
                                onClick={() => setCurrent(index)}
                                aria-label={`Show screenshot ${index + 1}`}
                                aria-current={index === current}
                                className={cn(
                                    "block overflow-hidden rounded-md border-2 transition-colors",
                                    index === current ? "border-red-500" : "border-transparent opacity-60 hover:opacity-100",
                                )}
                            >
                                <img src={image} alt="" loading="lazy" className="h-14 w-20 bg-zinc-950 object-cover" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
};
