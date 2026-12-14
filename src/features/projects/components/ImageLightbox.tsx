import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog } from "radix-ui";
import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

interface ImageLightboxProps {
    images: string[];
    index: number;
    projectName: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onNavigate: (step: number) => void;
}

const controlButton =
    "rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-red-500 focus-visible:bg-red-500";

/** Full-screen screenshot viewer. Arrow keys move between images, Escape closes. */
export const ImageLightbox = ({ images, index, projectName, open, onOpenChange, onNavigate }: ImageLightboxProps) => {
    const total = images.length;
    const hasMany = total > 1;

    const handleKeyDown = (event: KeyboardEvent) => {
        if (!hasMany) return;
        if (event.key === "ArrowLeft") onNavigate(-1);
        if (event.key === "ArrowRight") onNavigate(1);
    };

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
                <Dialog.Content
                    onKeyDown={handleKeyDown}
                    className="fixed inset-0 z-50 flex flex-col p-4 text-white outline-none md:p-8"
                >
                    <div className="flex items-center justify-between gap-4">
                        <Dialog.Title className="text-sm text-zinc-300">
                            {projectName}
                            <span className="ml-3 font-mono text-zinc-500">
                                {index + 1} / {total}
                            </span>
                        </Dialog.Title>
                        <Dialog.Description className="sr-only">
                            Use the left and right arrow keys to move between screenshots.
                        </Dialog.Description>
                        <Dialog.Close aria-label="Close" className={controlButton}>
                            <X size={20} aria-hidden />
                        </Dialog.Close>
                    </div>

                    <div className="flex min-h-0 flex-1 items-center gap-4 py-6">
                        {hasMany && (
                            <button
                                type="button"
                                onClick={() => onNavigate(-1)}
                                aria-label="Previous screenshot"
                                className={cn(controlButton, "hidden md:block")}
                            >
                                <ChevronLeft size={24} aria-hidden />
                            </button>
                        )}
                        <img
                            src={images[index]}
                            alt={`${projectName}, screenshot ${index + 1} of ${total}`}
                            className="mx-auto max-h-full min-w-0 flex-1 object-contain"
                        />
                        {hasMany && (
                            <button
                                type="button"
                                onClick={() => onNavigate(1)}
                                aria-label="Next screenshot"
                                className={cn(controlButton, "hidden md:block")}
                            >
                                <ChevronRight size={24} aria-hidden />
                            </button>
                        )}
                    </div>

                    {hasMany && (
                        <div className="flex justify-center gap-4 md:hidden">
                            <button type="button" onClick={() => onNavigate(-1)} aria-label="Previous screenshot" className={controlButton}>
                                <ChevronLeft size={24} aria-hidden />
                            </button>
                            <button type="button" onClick={() => onNavigate(1)} aria-label="Next screenshot" className={controlButton}>
                                <ChevronRight size={24} aria-hidden />
                            </button>
                        </div>
                    )}
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
