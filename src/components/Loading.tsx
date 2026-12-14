import marioGif from "@/assets/image/marioGift.gif";

export const Loading = () => (
    <div role="status" className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 bg-black">
        <img src={marioGif} alt="" className="size-32 [image-rendering:pixelated]" />
        <p className="font-pixel text-xs text-white">
            Loading<span className="motion-safe:animate-blink">...</span>
        </p>
    </div>
);
