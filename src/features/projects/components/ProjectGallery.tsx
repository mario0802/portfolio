import { useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { ImageLightbox } from "./ImageLightbox";

interface ProjectGalleryProps {
    images: string[];
    projectName: string;
}

const arrowButton =
    "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/70 p-2 text-white backdrop-blur transition-colors hover:bg-red-500";

/** Large screenshot viewer with thumbnails. Clicking the image opens it full screen. */
export const ProjectGallery = ({ images, projectName }: ProjectGalleryProps) => {
    const [current, setCurrent] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    if (images.length === 0) return null;

    const total = images.length;
    const hasMany = total > 1;
    const go = (step: number) => setCurrent((index) => (index + step + total) % total);

    return (
        <section aria-label={`${projectName} screenshots`} className="flex flex-col gap-4">
            <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label={`Open screenshot ${current + 1} full screen`}
                    className="block w-full cursor-zoom-in"
                >
                    <img
                        src={images[current]}
                        alt={`${projectName}, screenshot ${current + 1} of ${total}`}
                        className="aspect-video w-full object-contain"
                    />
                </button>

                <span
                    aria-hidden
                    className="pointer-events-none absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-black/70 px-3 py-1.5 text-xs text-zinc-200 backdrop-blur"
                >
                    <Maximize2 size={14} />
                    {hasMany ? `${current + 1} / ${total}` : "Expand"}
                </span>

                {hasMany && (
                    <>
                        <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot" className={cn(arrowButton, "left-4")}>
                            <ChevronLeft size={24} aria-hidden />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Next screenshot" className={cn(arrowButton, "right-4")}>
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
                                    "block overflow-hidden rounded-lg border-2 transition-[border-color,opacity]",
                                    index === current
                                        ? "border-red-500"
                                        : "border-white/10 opacity-50 hover:opacity-100",
                                )}
                            >
                                <img src={image} alt="" loading="lazy" className="h-16 w-28 bg-zinc-950 object-cover md:h-20 md:w-36" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <ImageLightbox
                images={images}
                index={current}
                projectName={projectName}
                open={lightboxOpen}
                onOpenChange={setLightboxOpen}
                onNavigate={go}
            />
        </section>
    );
};
